import { afterNextRender, inject, Injectable, signal } from '@angular/core';
import { ChecklistGroup } from '../models/checklist';
import { StorageService } from './storage.service';

const KEY = 'checklist';

function isIdList(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((id) => typeof id === 'string');
}

/** Ticked items, kept on the visitor's device. */
@Injectable({ providedIn: 'root' })
export class ChecklistService {
  private readonly storage = inject(StorageService);
  private readonly checked = signal<ReadonlySet<string>>(new Set());

  constructor() {
    // After hydration, so the first render matches the prerendered HTML.
    afterNextRender(() => this.checked.set(new Set(this.storage.read(KEY, isIdList, []))));
  }

  isChecked(id: string): boolean {
    return this.checked().has(id);
  }

  doneIn(group: ChecklistGroup): number {
    return group.items.filter(({ id }) => this.isChecked(id)).length;
  }

  toggle(id: string): void {
    const next = new Set(this.checked());
    if (!next.delete(id)) {
      next.add(id);
    }
    this.save(next);
  }

  reset(groups: readonly ChecklistGroup[]): void {
    const cleared = new Set(groups.flatMap((group) => group.items.map(({ id }) => id)));
    this.save(new Set([...this.checked()].filter((id) => !cleared.has(id))));
  }

  private save(checked: ReadonlySet<string>): void {
    this.checked.set(checked);
    this.storage.write(KEY, [...checked]);
  }
}
