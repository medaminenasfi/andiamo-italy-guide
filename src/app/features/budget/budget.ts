import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { SITE } from '../../core/config/site.config';
import { BUDGET_CATEGORIES, BudgetCategory, CostData, CostRange } from '../../core/models/budget';
import { ContentPage } from '../../core/models/content';
import { cityDefaults, monthly } from '../../core/services/budget';
import { BudgetService } from '../../core/services/budget.service';
import { formatEuro } from '../../core/services/format';
import { LanguageService } from '../../core/services/language.service';
import { ContentBody } from '../../shared/content/content-body';
import { PageHeader } from '../../shared/content/page-header';
import { VerificationNote } from '../../shared/content/verification-note';
import { StatusBadge } from '../../shared/ui/status-badge';

@Component({
  selector: 'app-budget',
  imports: [ContentBody, PageHeader, StatusBadge, TranslocoDirective, VerificationNote],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './budget.html',
})
export class Budget {
  /** Both inputs are bound from the route resolvers. */
  readonly content = input.required<ContentPage>();
  readonly costs = input.required<CostData>();

  protected readonly budget = inject(BudgetService);
  protected readonly language = inject(LanguageService).language;
  protected readonly categories = BUDGET_CATEGORIES;
  protected readonly rulesYear = SITE.rulesYear;
  protected readonly cityId = signal('');

  protected readonly city = computed(() =>
    this.costs().cities.find(({ id }) => id === this.cityId()),
  );

  /** Positive: the monthly transfer covers the budget; negative: what is missing. */
  protected readonly balance = computed(() => this.costs().monthlyTransfer - this.budget.total());

  protected range(category: BudgetCategory): CostRange | undefined {
    return this.city()?.items.find((item) => item.category === category);
  }

  protected fill(): void {
    const city = this.city();
    if (city) {
      this.budget.fill(cityDefaults(city));
    }
  }

  protected setAmount(category: BudgetCategory, raw: string): void {
    this.budget.set(category, Number(raw.replace(',', '.')));
  }

  protected euro(amount: number): string {
    return formatEuro(amount, this.language());
  }

  protected rangeText(range: CostRange): string {
    const [min, max] = [monthly(range, 'min'), monthly(range, 'max')];
    return min === max ? this.euro(max) : `${this.euro(min)} – ${this.euro(max)}`;
  }
}
