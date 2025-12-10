import { Injectable } from '@nestjs/common';
import { Counter, Gauge, Histogram } from 'prom-client';

@Injectable()
export class MetricsRegistry {
  totalEvents = new Counter({
    name: 'pc2_events_total',
    help: 'Total events received',
    labelNames: ['type'],
  });

  cpp_sumbissions = new Counter({
    name: 'pc2_cpp_submissions_total',
    help: 'Total C++ submissions received',
    labelNames: ['cpp_sumbissions'],
  });

  correct_sumbissions = new Counter({
    name: 'pc2_correct_submissions_total',
    help: 'Total correct submissions received',
    labelNames: ['correct_sumbissions'],
  });

  lastEventTimestamp = new Gauge({
    name: 'pc2_last_event_time_seconds',
    help: 'Unix timestamp of last event',
  });

  processingDuration = new Histogram({
    name: 'pc2_event_processing_seconds',
    help: 'Processing latency',
    labelNames: ['type'],
    buckets: [0.005, 0.01, 0.05, 0.1, 0.5, 1],
  });
}
