import { Injectable, Logger } from '@nestjs/common';
import { EventCategorizer, Event } from './event-categorizer';
import { MetricsRegistry } from '../../metrics/metrics.registry';

@Injectable()
export class EventProcessorService {
  private readonly logger = new Logger(EventProcessorService.name);

  constructor(
    private readonly categorizer: EventCategorizer,
    private readonly metrics: MetricsRegistry,
  ) {}

  handleEvent(ev: Event) {
    const type = this.categorizer.categorize(ev);

    this.logger.log(`Processing event of type: ${type}`);
    this.metrics.totalEvents.inc({ type });
    this.metrics.lastEventTimestamp.set(Date.now() / 1000);
    this.metrics.cpp_sumbissions.inc({ cpp_sumbissions: 'all' });
    this.metrics.correct_sumbissions.inc({ correct_sumbissions: 'all' });

    const end = this.metrics.processingDuration.startTimer({ type });

    // YOUR business logic here…

    end();
  }
}
