import { DOCUMENT, inject, Injectable } from '@angular/core';
import { StorageService } from './storage.service';

export type Theme = 'light' | 'dark';

/** The initial theme is applied by the inline script in index.html, before first paint. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly root = inject(DOCUMENT).documentElement;
  private readonly storage = inject(StorageService);

  toggle(): void {
    const next: Theme = this.root.dataset['theme'] === 'dark' ? 'light' : 'dark';
    this.root.dataset['theme'] = next;
    this.storage.write('theme', next);
  }
}
