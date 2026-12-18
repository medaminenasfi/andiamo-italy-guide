import { LocalizedText } from './checklist';
import { VerificationStatus } from './content';

export const STATUS_TONES = ['draft', 'waiting', 'refused', 'forwarded'] as const;
export type StatusTone = (typeof STATUS_TONES)[number];

/** A pre-enrolment status as Universitaly shows it in "Lista domande". */
export interface UniversitalyStatus {
  readonly id: string;
  /** Italian label, exactly as on Universitaly. */
  readonly label: string;
  readonly tone: StatusTone;
  readonly status: VerificationStatus;
  readonly meaning: LocalizedText;
  readonly next: LocalizedText;
}
