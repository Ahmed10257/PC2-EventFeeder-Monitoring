import { Module } from '@nestjs/common';
import { EventProcessorService } from './event-processor.service';
import { EventCategorizer } from './event-categorizer';
import { MetricsModule } from '../../metrics/metrics.module';

@Module({
  imports: [MetricsModule],
  providers: [EventProcessorService, EventCategorizer],
  exports: [EventProcessorService],
})
export class EventProcessorModule {}
