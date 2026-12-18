import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE } from '../config/site.config';
import { DEFAULT_LANGUAGE, Language, LANGUAGE_INFO } from '../models/language';
import { localePath } from '../routing/locale-path';

export interface SeoTags {
  readonly title: string;
  readonly description: string;
  readonly language: Language;
  /** Page path without language prefix. */
  readonly path: string;
  /** Languages in which this page really exists. */
  readonly alternates: readonly Language[];
  readonly indexable: boolean;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  update(tags: SeoTags): void {
    this.title.setTitle(tags.title);
    this.meta.updateTag({ name: 'description', content: tags.description });
    this.meta.updateTag({ name: 'robots', content: tags.indexable ? 'index, follow' : 'noindex' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: SITE.name });
    this.meta.updateTag({ property: 'og:title', content: tags.title });
    this.meta.updateTag({ property: 'og:description', content: tags.description });
    this.meta.updateTag({
      property: 'og:locale',
      content: LANGUAGE_INFO[tags.language].ogLocale,
    });
    this.updateLinks(tags);
  }

  private updateLinks(tags: SeoTags): void {
    const head = this.document.head;
    head.querySelectorAll('link[data-seo]').forEach((link) => link.remove());
    if (!SITE.url || !tags.indexable) {
      return;
    }
    const url = (language: Language) => SITE.url + localePath(tags.path, language);
    this.meta.updateTag({ property: 'og:url', content: url(tags.language) });
    this.addLink('canonical', url(tags.language));
    tags.alternates.forEach((language) => this.addLink('alternate', url(language), language));
    if (tags.alternates.includes(DEFAULT_LANGUAGE)) {
      this.addLink('alternate', url(DEFAULT_LANGUAGE), 'x-default');
    }
  }

  private addLink(rel: string, href: string, hreflang?: string): void {
    const link = this.document.createElement('link');
    link.rel = rel;
    link.href = href;
    link.dataset['seo'] = '';
    if (hreflang) {
      link.hreflang = hreflang;
    }
    this.document.head.appendChild(link);
  }
}
