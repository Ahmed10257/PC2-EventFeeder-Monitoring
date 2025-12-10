import { Injectable, OnModuleInit } from '@nestjs/common';
import { Pc2StreamParser } from './pc2.stream.parser';
import { ConfigService } from '@nestjs/config';
import * as https from 'https';

@Injectable()
export class Pc2IngestService implements OnModuleInit {
  private readonly url: string;
  private readonly httpsAgent: https.Agent;
  private readonly authHeader: string;

  constructor(
    private configService: ConfigService,
    private readonly parser: Pc2StreamParser,
  ) {
    this.url = this.configService.get<string>('PC2EF_END_POINT') ?? '';
    this.httpsAgent = new https.Agent({ rejectUnauthorized: false });

    const username = this.configService.get<string>('PC2_USERNAME') ?? '';
    const password = this.configService.get<string>('PC2_PASSWORD') ?? '';
    const credentials = Buffer.from(`${username}:${password}`).toString(
      'base64',
    );
    this.authHeader = `Basic ${credentials}`;
  }

  onModuleInit(): void {
    // Start the stream as a background task without blocking module initialization
    this.start();
  }

  private start(): void {
    console.log('Connecting to PC2 event stream...');

    const connectStream = async () => {
      while (true) {
        try {
          await this.fetchStream();
        } catch (err) {
          console.error('PC2 stream error → reconnecting:', err);
          await new Promise((r) => setTimeout(r, 2000));
        }
      }
    };

    // Fire and forget - don't await this
    void connectStream().catch((err) => {
      console.error('Fatal error in PC2 stream:', err);
    });
  }

  private fetchStream(): Promise<void> {
    return new Promise((resolve, reject) => {
      const req = https.get(
        this.url,
        {
          agent: this.httpsAgent,
          headers: {
            Authorization: this.authHeader,
          },
        },
        (res) => {
          if (!res || res.statusCode !== 200) {
            reject(new Error(`HTTP ${res?.statusCode}`));
            return;
          }

          let buffer = '';

          res.on('data', (chunk: Buffer) => {
            buffer += chunk.toString();
            // eslint-disable-next-line @typescript-eslint/no-unsafe-call,@typescript-eslint/no-unsafe-member-access,@typescript-eslint/no-unsafe-assignment
            buffer = this.parser.consume(buffer);
          });

          res.on('end', () => {
            resolve();
          });

          res.on('error', (err) => {
            reject(err);
          });
        },
      );

      req.on('error', (err) => {
        reject(err);
      });
    });
  }
}
