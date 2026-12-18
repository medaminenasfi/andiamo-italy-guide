import { LocalizedText } from './checklist';
import { VerificationStatus } from './content';

export type DeadlineKind = 'application' | 'opening' | 'visa' | 'enrolment';

export interface Deadline {
  readonly id: string;
  readonly label: LocalizedText;
  /** ISO date a period starts; absent for a single day. */
  readonly start?: string;
  /** ISO date: the deadline, or the last day of the period. */
  readonly date: string;
  readonly kind: DeadlineKind;
  /** Academic year the date belongs to, e.g. 2026/27. Never shown as another year. */
  readonly academicYear: string;
  /** University id; absent for visa rules that apply to everyone. */
  readonly university?: string;
  readonly sourceUrl: string;
  readonly lastVerified: string;
  readonly status: VerificationStatus;
}
