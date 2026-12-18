import { inject, Injectable } from '@angular/core';
import { INDEX_LOADERS, PAGE_LOADERS } from '../../../generated/content-loaders';
import { ContentPath } from '../../../generated/content-paths';
import { ContentIndex, ContentPage } from '../models/content';
import { LanguageService } from './language.service';

/** Loads compiled content in the active language. Each page is its own lazy chunk. */
@Injectable({ providedIn: 'root' })
export class ContentService {
  private readonly language = inject(LanguageService).language;

  page(path: ContentPath): Promise<ContentPage> {
    return PAGE_LOADERS[path][this.language()]().then((module) => module.default);
  }

  index(): Promise<ContentIndex> {
    return INDEX_LOADERS[this.language()]().then((module) => module.default);
  }
}
