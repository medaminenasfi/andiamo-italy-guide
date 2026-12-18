import { afterNextRender, computed, inject, Injectable, signal } from '@angular/core';
import { StorageService } from './storage.service';

const KEY = 'favourites';

function isIdList(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((id) => typeof id === 'string');
}

/** Favourite programmes, kept on the visitor's device. */
@Injectable({ providedIn: 'root' })
export class FavouritesService {
  private readonly storage = inject(StorageService);
  private readonly saved = signal<readonly string[]>([]);

  readonly ids = this.saved.asReadonly();
  readonly set = computed(() => new Set(this.saved()));

  constructor() {
    // After hydration, so the first render matches the prerendered HTML.
    afterNextRender(() => this.saved.set(this.storage.read(KEY, isIdList, [])));
  }

  has(id: string): boolean {
    return this.set().has(id);
  }

  toggle(id: string): void {
    const next = this.has(id)
      ? this.saved().filter((saved) => saved !== id)
      : [...this.saved(), id];
    this.saved.set(next);
    this.storage.write(KEY, next);
  }
}
