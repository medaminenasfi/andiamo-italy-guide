import { afterNextRender, computed, inject, Injectable, signal } from '@angular/core';
import { BudgetCategory } from '../models/budget';
import { BudgetAmounts, budgetTotal, EMPTY_BUDGET, isBudget } from './budget';
import { StorageService } from './storage.service';

const KEY = 'budget';

/** The visitor's monthly budget, kept on the device. */
@Injectable({ providedIn: 'root' })
export class BudgetService {
  private readonly storage = inject(StorageService);
  private readonly state = signal<BudgetAmounts>(EMPTY_BUDGET);
  private readonly saved = signal(false);

  readonly amounts = this.state.asReadonly();
  readonly total = computed(() => budgetTotal(this.state()));
  /** False until the visitor has entered or loaded amounts. */
  readonly hasSaved = this.saved.asReadonly();

  constructor() {
    // After hydration, so the first render matches the prerendered HTML.
    afterNextRender(() => {
      const stored = this.storage.read<BudgetAmounts | null>(
        KEY,
        (value): value is BudgetAmounts | null => isBudget(value),
        null,
      );
      if (stored) {
        this.state.set(stored);
        this.saved.set(true);
      }
    });
  }

  set(category: BudgetCategory, amount: number): void {
    const value = Number.isFinite(amount) && amount > 0 ? Math.round(amount * 100) / 100 : 0;
    this.save({ ...this.state(), [category]: value });
  }

  fill(amounts: BudgetAmounts): void {
    this.save(amounts);
  }

  reset(): void {
    this.state.set(EMPTY_BUDGET);
    this.saved.set(false);
    this.storage.remove(KEY);
  }

  private save(amounts: BudgetAmounts): void {
    this.state.set(amounts);
    this.saved.set(true);
    this.storage.write(KEY, amounts);
  }
}
