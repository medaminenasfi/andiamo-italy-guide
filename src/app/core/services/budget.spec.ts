import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CityCosts } from '../models/budget';
import { budgetTotal, cityDefaults, EMPTY_BUDGET, isBudget, monthly } from './budget';
import { BudgetService } from './budget.service';

const city: CityCosts = {
  id: 'venezia',
  city: 'Venezia',
  source: 'Ca’ Foscari',
  sourceUrl: 'https://x.it',
  lastVerified: '2026-12-18',
  total: null,
  items: [
    { category: 'housing', min: 300, max: 550, period: 'month', note: null },
    { category: 'food', min: 50, max: 80, period: 'week', note: null },
  ],
};

describe('budget', () => {
  it('converts weekly amounts to months and prefills the top of each range', () => {
    expect(monthly(city.items[1], 'min')).toBe(217);
    expect(monthly(city.items[1], 'max')).toBe(347);
    const amounts = cityDefaults(city);
    expect(amounts.housing).toBe(550);
    expect(amounts.transport).toBe(0);
    expect(budgetTotal(amounts)).toBe(897);
  });

  it('accepts only complete numeric budgets', () => {
    expect(isBudget(EMPTY_BUDGET)).toBe(true);
    expect(isBudget({ ...EMPTY_BUDGET, food: '200' })).toBe(false);
    expect(isBudget({ housing: 1 })).toBe(false);
  });
});

describe('BudgetService', () => {
  function start(): BudgetService {
    const service = TestBed.inject(BudgetService);
    TestBed.inject(ApplicationRef).tick();
    return service;
  }

  beforeEach(() => localStorage.clear());

  it('saves amounts, ignores negative values and restores them', () => {
    const service = start();
    service.set('housing', 450);
    service.set('food', -20);
    expect(service.total()).toBe(450);

    TestBed.resetTestingModule();
    const restored = start();
    expect(restored.amounts().housing).toBe(450);
    expect(restored.hasSaved()).toBe(true);
    restored.reset();
    expect(localStorage.getItem('studia:budget')).toBeNull();
  });
});
