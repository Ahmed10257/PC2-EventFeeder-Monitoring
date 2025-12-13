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
    judgement_type_id?: string;
    problem_id?: string;
  };
}

@Injectable()
export class EventCategorizer {
  categorize(ev: Event): string {
    console.log(ev);
    if (ev.id?.startsWith('Clarification')) return 'clarification';
    if (ev.type == 'state') return 'state';
    if (ev.type == 'contest') return 'contest';

    // Check for correct submissions (AC verdicts) before generic judgement
    if (ev.type == 'judgements' && ev.data?.judgement_type_id == 'AC') {
      console.log(
        'Correct submission detected. Full event:',
        JSON.stringify(ev),
      );
      return 'Correct_submission';
    }

    if (ev.type == 'judgements') return 'judgement';

    if (ev.type == 'submissions') {
      console.log(
        'Submission event detected. Full data:',
        JSON.stringify(ev.data),
      );
      const langId = ev.data?.language_id as string;
      if (langId?.toLowerCase() === 'cpp') return 'CPP_submission';
      if (langId?.toLowerCase() === 'python3') return 'Python_submission';
      if (langId?.toLowerCase() === 'java') return 'Java_submission';
      if (langId?.toLowerCase() === 'c') return 'C_submission';
      console.log('Language ID not matched:', langId);
      return 'submission';
    }

    return 'other';
  }
}
