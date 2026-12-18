import { LocalizedText } from './checklist';
import { VerificationStatus } from './content';

export const DEGREES = ['bachelor', 'master'] as const;
export const TEACHING_LANGUAGES = ['it', 'en', 'mixed'] as const;
export const FIELDS = [
  'computer-science',
  'engineering',
  'economics',
  'sciences',
  'social-sciences',
] as const;
export const ACCESS_TYPES = ['open', 'restricted'] as const;

export type Degree = (typeof DEGREES)[number];
/** `mixed`: some curricula are taught in Italian, others in English. */
export type TeachingLanguage = (typeof TEACHING_LANGUAGES)[number];
export type Field = (typeof FIELDS)[number];
/** `restricted`: numero programmato, limited places. */
export type Access = (typeof ACCESS_TYPES)[number];

export type AdmissionTest =
  | 'tolc'
  | 'tolc-e'
  | 'tolc-i'
  | 'sat'
  | 'entry-test'
  | 'assessment'
  | 'interview'
  | 'interview-optional'
  | 'cv'
  | 'italian-b2'
  | 'english-b2';

/** Application fee read on the university's own website. */
export interface OfficialFee {
  readonly amount: number;
  readonly academicYear: string | null;
  readonly note: LocalizedText | null;
  readonly sourceUrl: string;
  readonly lastVerified: string;
}

export interface University {
  readonly id: string;
  readonly name: string;
  readonly city: string;
  readonly region: string;
  /** Application portal named in section 15 of the source guide. */
  readonly portal: string;
  /** Fee cited in section 15 of the source guide (Facebook group list). */
  readonly guideFee: number;
  readonly fee: OfficialFee | null;
  readonly note: LocalizedText | null;
}

export interface Program {
  readonly id: string;
  /** Official name, as the university writes it. */
  readonly name: string;
  readonly nameLang: 'it' | 'en';
  readonly university: string;
  readonly degree: Degree;
  readonly language: TeachingLanguage;
  readonly field: Field;
  readonly city: string;
  /** Null when the official page does not say. */
  readonly access: Access | null;
  /** Empty when the official page does not say. */
  readonly tests: readonly AdmissionTest[];
  readonly note: LocalizedText | null;
  readonly officialUrl: string;
  /** ISO date the official page was read. */
  readonly lastVerified: string;
  readonly status: VerificationStatus;
}

export interface ProgramData {
  readonly universities: readonly University[];
  readonly programs: readonly Program[];
}
