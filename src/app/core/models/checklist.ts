import { VerificationStatus } from './content';
import { Language } from './language';

export type LocalizedText = Readonly<Record<Language, string>>;

export interface ChecklistItem {
  /** Unique across all lists: it is the key saved on the visitor's device. */
  readonly id: string;
  readonly label: LocalizedText;
  readonly details?: LocalizedText;
  /** Page path that explains the item. */
  readonly page?: string;
  readonly required: boolean;
  readonly status: VerificationStatus;
}

export interface ChecklistGroup {
  readonly id: string;
  readonly title: LocalizedText;
  readonly items: readonly ChecklistItem[];
}
