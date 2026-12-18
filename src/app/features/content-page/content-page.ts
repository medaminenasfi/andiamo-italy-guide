import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { ContentIndex, ContentPage, ContentSection } from '../../core/models/content';
import { ContentBody } from '../../shared/content/content-body';
import { PageFacts } from '../../shared/content/page-facts';
import { PageHeader } from '../../shared/content/page-header';
import { PageNavigation } from '../../shared/content/page-navigation';
import { TableOfContents } from '../../shared/content/table-of-contents';
import { VerificationNote } from '../../shared/content/verification-note';

/** Long guide page: facts, body, table of contents, sources and previous/next links. */
@Component({
  selector: 'app-content-page',
  imports: [
    ContentBody,
    PageFacts,
    PageHeader,
    PageNavigation,
    TableOfContents,
    TranslocoDirective,
    VerificationNote,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './content-page.html',
})
export class ContentPageView {
  /** Both inputs are bound from the route resolvers. */
  readonly content = input.required<ContentPage>();
  readonly index = input<ContentIndex>();

  private readonly siblings = computed(() => {
    const section = this.content().path.split('/')[0];
    const index = this.index();
    return index && section in index ? index[section as ContentSection] : [];
  });

  private readonly position = computed(() =>
    this.siblings().findIndex(({ path }) => path === this.content().path),
  );

  protected readonly stepNumber = computed(() =>
    this.content().path.startsWith('parcours/') && this.position() >= 0 ? this.position() + 1 : 0,
  );

  protected readonly previous = computed(() => this.siblings()[this.position() - 1]);

  protected readonly next = computed(() =>
    this.position() < 0 ? undefined : this.siblings()[this.position() + 1],
  );
}
