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

    // Extract problem_id from event
    const problemId = (ev.data?.problem_id as string) || 'unknown';

    // Increment language-specific submission counters and track pending submissions
    if (type === 'CPP_submission') {
      this.logger.log('Incrementing C++ submission counter');
      this.metrics.total_submissions.inc();
      this.metrics.cpp_submissions.inc();
      this.metrics.pending_submissions.inc();
      this.metrics.submissions_per_problem.inc({ problem_id: problemId });
    } else if (type === 'Java_submission') {
      this.logger.log('Incrementing Java submission counter');
      this.metrics.total_submissions.inc();
      this.metrics.java_submissions.inc();
      this.metrics.pending_submissions.inc();
      this.metrics.submissions_per_problem.inc({ problem_id: problemId });
    } else if (type === 'Python_submission') {
      this.logger.log('Incrementing Python submission counter');
      this.metrics.total_submissions.inc();
      this.metrics.python_submissions.inc();
      this.metrics.pending_submissions.inc();
      this.metrics.submissions_per_problem.inc({ problem_id: problemId });
    } else if (type === 'submission') {
      this.logger.log('Incrementing generic submission counter');
      this.metrics.total_submissions.inc();
      this.metrics.pending_submissions.inc();
      this.metrics.submissions_per_problem.inc({ problem_id: problemId });
    }

    // Handle judgments - decrement pending submissions
    if (type === 'judgement') {
      this.logger.log('Decrementing pending submissions (judgment received)');
      this.metrics.pending_submissions.dec();
      this.metrics.wrong_submissions.inc();
    }

    // Increment correct submission counter and decrement pending
    if (type === 'Correct_submission') {
      this.logger.log('Incrementing correct submission counter');
      this.metrics.correct_submissions.inc();
      this.metrics.pending_submissions.dec();
    }

    const end = this.metrics.processingDuration.startTimer({ type });

    // YOUR business logic here…

    end();
  }
}
