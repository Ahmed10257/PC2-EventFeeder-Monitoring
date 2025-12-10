import { Injectable } from '@nestjs/common';

export interface Event {
  id?: string;
  verdict?: unknown;
  problem_id?: unknown;
  from_team_id?: unknown;
  type?: string;
  data?: {
    [key: string]: unknown;
    language_id?: string;
    judgment_type_id?: string;
  };
}

@Injectable()
export class EventCategorizer {
  categorize(ev: Event): string {
    console.log(ev);
    if (ev.id?.startsWith('Clarification')) return 'clarification';
    if (ev.type == 'judgements') return 'judgement';
    if (ev.type == 'submissions') return 'submission';
    if (ev.type == 'state') return 'state';
    if (ev.type == 'contest') return 'contest';
    if (ev.data?.language_id == 'cpp' && ev.type == 'sumbissions')
      return 'CPP_submission';
    if (ev.data?.language_id == 'python') return 'Python_submission';
    if (ev.data?.language_id == 'java') return 'Java_submission';
    if (ev.data?.language_id == 'c') return 'C_submission';
    if (ev.type == 'judgments' && ev.data?.judgment_type_id == 'AC')
      return 'Correct Sumbissions';

    return 'other';
  }
}
