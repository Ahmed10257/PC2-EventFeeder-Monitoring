import { Injectable, Logger } from '@nestjs/common';
import { EventProcessorService } from '../../core/events/event-processor.service';
import { Event } from '../../core/events/event-categorizer';

@Injectable()
export class Pc2StreamParser {
  private readonly logger = new Logger(Pc2StreamParser.name);

  constructor(private readonly processor: EventProcessorService) {}

  consume(buffer: string): string {
    let eventCount = 0;

    while (true) {
      const firstBrace = buffer.indexOf('{');
      if (firstBrace === -1) {
        break;
      }

      // Try to find a complete JSON object by counting braces
      let braceCount = 0;
      let inString = false;
      let escapeNext = false;
      let jsonEnd = -1;

      for (let i = firstBrace; i < buffer.length; i++) {
        const char = buffer[i];

        if (escapeNext) {
          escapeNext = false;
          continue;
        }

        if (char === '\\') {
          escapeNext = true;
          continue;
        }

        if (char === '"') {
          inString = !inString;
          continue;
        }

        if (!inString) {
          if (char === '{') {
            braceCount++;
          } else if (char === '}') {
            braceCount--;
            if (braceCount === 0) {
              jsonEnd = i;
              break;
            }
          }
        }
      }

      // If we haven't found a complete JSON object, wait for more data
      if (jsonEnd === -1) {
        buffer = buffer.slice(firstBrace);
        break;
      }

      const raw = buffer.slice(firstBrace, jsonEnd + 1);

      try {
        const json = JSON.parse(raw) as Event;
        this.processor.handleEvent(json);
        eventCount++;
        this.logger.debug(
          `Processed event: ${JSON.stringify(json).substring(0, 100)}...`,
        );
      } catch (err) {
        this.logger.warn(
          `Failed to parse JSON: ${raw.substring(0, 100)}..., Error: ${err instanceof Error ? err.message : String(err)}`,
        );
      }

      buffer = buffer.slice(jsonEnd + 1);
    }

    if (eventCount > 0) {
      this.logger.log(`Consumed ${eventCount} events from stream`);
    }

    return buffer;
  }
}
