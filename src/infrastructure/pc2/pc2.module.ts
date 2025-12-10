import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { Pc2IngestService } from './pc2.ingest.service';
import { Pc2StreamParser } from './pc2.stream.parser';
import { EventProcessorModule } from '../../core/events/event-processor.module';

@Module({
  imports: [ConfigModule, EventProcessorModule],
  providers: [Pc2IngestService, Pc2StreamParser],
})
export class Pc2Module {}
