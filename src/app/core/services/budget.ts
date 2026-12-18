import { BUDGET_CATEGORIES, BudgetCategory, CityCosts, CostRange } from '../models/budget';

export type BudgetAmounts = Readonly<Record<BudgetCategory, number>>;

export const EMPTY_BUDGET: BudgetAmounts = Object.fromEntries(
  BUDGET_CATEGORIES.map((category) => [category, 0]),
) as Record<BudgetCategory, number>;

/** Weekly amounts become monthly: × 52 weeks ÷ 12 months, rounded to the euro. */
export function monthly(range: CostRange, bound: 'min' | 'max'): number {
  const amount = range[bound];
  return range.period === 'week' ? Math.round((amount * 52) / 12) : amount;
}

/** Starting amounts for a city: the top of each official range, to stay on the safe side. */
export function cityDefaults(city: CityCosts): BudgetAmounts {
  const amounts: Record<BudgetCategory, number> = { ...EMPTY_BUDGET };
  for (const range of city.items) {
    amounts[range.category] = monthly(range, 'max');
  }
  return amounts;
}

export function budgetTotal(amounts: BudgetAmounts): number {
  return BUDGET_CATEGORIES.reduce((sum, category) => sum + amounts[category], 0);
}

export function isBudget(value: unknown): value is BudgetAmounts {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return BUDGET_CATEGORIES.every(
    (category) => typeof record[category] === 'number' && Number.isFinite(record[category]),
  );
}
