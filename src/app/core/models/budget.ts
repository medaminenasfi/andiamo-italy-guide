import { LocalizedText } from './checklist';

export const BUDGET_CATEGORIES = [
  'housing',
  'food',
  'transport',
  'phone',
  'study',
  'leisure',
  'other',
] as const;
export type BudgetCategory = (typeof BUDGET_CATEGORIES)[number];

/** Amount as the official page gives it; weekly amounts are converted to months in the tool. */
export interface CostRange {
  readonly category: BudgetCategory;
  readonly min: number;
  readonly max: number;
  readonly period: 'month' | 'week';
  readonly note: LocalizedText | null;
}

export interface CityCosts {
  readonly id: string;
  readonly city: string;
  readonly source: string;
  readonly sourceUrl: string;
  readonly lastVerified: string;
  /** Monthly total stated by the source, if any. */
  readonly total: { readonly min: number; readonly max: number } | null;
  readonly items: readonly CostRange[];
}

export interface CostData {
  /** Monthly transfer from the blocked account, official 2026/27 rule. */
  readonly monthlyTransfer: number;
  readonly cities: readonly CityCosts[];
}
