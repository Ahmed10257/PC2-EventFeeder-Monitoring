import { Injectable } from '@nestjs/common';
import { Counter, Gauge, Histogram } from 'prom-client';

@Injectable()
export class MetricsRegistry {
  totalEvents = new Counter({
    name: 'pc2_events_total',
    help: 'Total events received',
    labelNames: ['type'],
  });

  total_submissions = new Counter({
    name: 'pc2_total_submissions',
    help: 'Total submissions across all languages',
  });

  cpp_submissions = new Counter({
    name: 'pc2_cpp_submissions_total',
    help: 'Total C++ submissions received',
  });

  java_submissions = new Counter({
    name: 'pc2_java_submissions_total',
    help: 'Total Java submissions received',
  });

  python_submissions = new Counter({
    name: 'pc2_python_submissions_total',
    help: 'Total Python submissions received',
  });

  correct_submissions = new Counter({
    name: 'pc2_correct_submissions_total',
    help: 'Total correct submissions received',
  });

  wrong_submissions = new Counter({
    name: 'pc2_wrong_submissions_total',
    help: 'Total wrong submissions received (non-AC verdicts)',
  });

  submissions_per_problem = new Counter({
    name: 'pc2_submissions_per_problem_total',
    help: 'Total submissions per problem',
    labelNames: ['problem_id'],
  });

  pending_submissions = new Gauge({
    name: 'pc2_pending_submissions',
    help: 'Number of submissions awaiting judgment',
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
