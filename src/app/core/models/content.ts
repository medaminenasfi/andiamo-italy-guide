import { Language } from './language';

export type VerificationStatus = 'official' | 'unverified' | 'testimony';

export type CalloutKind = 'info' | 'tip' | 'warning' | 'danger';

/** All `html` fields are produced at build time from the Markdown files in `content/`. */
export interface HtmlBlock {
  readonly type: 'html';
  readonly html: string;
}

export interface HeadingBlock {
  readonly type: 'heading';
  readonly level: 2 | 3;
  readonly id: string;
  readonly html: string;
}

export interface TableBlock {
  readonly type: 'table';
  readonly head: readonly string[];
  readonly rows: readonly (readonly string[])[];
}

export interface CalloutBlock {
  readonly type: 'callout';
  readonly kind: CalloutKind;
  readonly title: string;
  readonly blocks: readonly ContentBlock[];
}

export interface DocumentItem {
  readonly title: string;
  readonly status: VerificationStatus | null;
  /** Expected form, e.g. "Original + 1 copie". */
  readonly form: string;
  readonly html: string;
}

export interface DocumentsBlock {
  readonly type: 'documents';
  readonly items: readonly DocumentItem[];
}

/** Warning signs the visitor can tick; nothing is saved. */
export interface RedFlagsBlock {
  readonly type: 'redFlags';
  readonly items: readonly string[];
}

export type ContentBlock =
  HtmlBlock | HeadingBlock | TableBlock | CalloutBlock | DocumentsBlock | RedFlagsBlock;

export interface ContentFact {
  readonly kind: 'period' | 'where' | 'cost' | 'delay';
  readonly html: string;
}

export interface ContentSource {
  readonly label: string;
  readonly url: string;
}

export interface ContentSummary {
  /** Page path without language prefix, e.g. `parcours/dossier-visa`. */
  readonly path: string;
  readonly title: string;
  readonly description: string;
  readonly status: VerificationStatus;
  readonly period: string;
}

export interface ContentPage extends ContentSummary {
  /** Language of `blocks`: French when the page is not translated yet. */
  readonly bodyLanguage: Language;
  /** Languages in which the body exists, French first. */
  readonly languages: readonly Language[];
  /** False for an Arabic or English body not yet reviewed by a human reader. */
  readonly reviewed: boolean;
  /** ISO date of the last check against an official source, or null if never checked. */
  readonly lastVerified: string | null;
  readonly facts: readonly ContentFact[];
  readonly sources: readonly ContentSource[];
  readonly blocks: readonly ContentBlock[];
}

export interface ContentIndex {
  readonly parcours: readonly ContentSummary[];
  readonly 'apres-arrivee': readonly ContentSummary[];
}

export type ContentSection = keyof ContentIndex;
