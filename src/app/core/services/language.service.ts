import { DOCUMENT, inject, Injectable, signal } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import { DEFAULT_LANGUAGE, Language, LANGUAGE_INFO } from '../models/language';
import { StorageService } from './storage.service';

/** The URL decides the active language; storage only remembers the visitor's explicit choice. */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly root = inject(DOCUMENT).documentElement;
  private readonly transloco = inject(TranslocoService);
  private readonly storage = inject(StorageService);
  private readonly active = signal<Language>(DEFAULT_LANGUAGE);

  readonly language = this.active.asReadonly();

  async activate(language: Language): Promise<Language> {
    await firstValueFrom(this.transloco.load(language));
    this.transloco.setActiveLang(language);
    this.root.lang = language;
    this.root.dir = LANGUAGE_INFO[language].dir;
    this.active.set(language);
    return language;
  }

  remember(language: Language): void {
    this.storage.write('lang', language);
  }
}
