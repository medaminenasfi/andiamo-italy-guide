import { LocalizedText } from './checklist';
import { VerificationStatus } from './content';

export interface GuarantorDocument {
  readonly id: string;
  readonly label: LocalizedText;
  readonly status: VerificationStatus;
}

export interface GuarantorProfile {
  readonly id: string;
  readonly label: LocalizedText;
  readonly documents: readonly GuarantorDocument[];
}

export interface GuarantorData {
  /** Needed whatever the guarantor's situation. */
  readonly common: readonly GuarantorDocument[];
  readonly profiles: readonly GuarantorProfile[];
}
