import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { localizationProviders } from '../../app.config';
import { ContentBlock } from '../../core/models/content';
import { LanguageService } from '../../core/services/language.service';
import { ContentBlocks } from './content-blocks';

@Component({
  imports: [ContentBlocks],
  template: `<app-content-blocks [blocks]="blocks()" />`,
})
class Host {
  readonly blocks = signal<readonly ContentBlock[]>([]);
}

describe('ContentBlocks', () => {
  async function render(...blocks: ContentBlock[]): Promise<HTMLElement> {
    TestBed.configureTestingModule({ providers: [provideRouter([]), ...localizationProviders] });
    await TestBed.inject(LanguageService).activate('ar');
    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.blocks.set(blocks);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('gives headings an anchor and nests blocks inside callouts', async () => {
    const page = await render(
      { type: 'heading', level: 2, id: 'frais', html: 'Frais' },
      {
        type: 'callout',
        kind: 'danger',
        title: 'Stop',
        blocks: [{ type: 'html', html: '<p>Texte</p>' }],
      },
    );
    expect(page.querySelector('h2#frais')?.textContent).toBe('Frais');
    expect(page.querySelector('.callout-danger p + app-content-blocks')?.textContent).toContain(
      'Texte',
    );
  });

  it('keeps internal links in the active language and inside the app', async () => {
    const page = await render({
      type: 'html',
      html: '<a href="/logement">A</a><a href="https://www.poste.it/">B</a>',
    });
    const [internal, external] = page.querySelectorAll('a');
    expect(internal.getAttribute('href')).toBe('/ar/logement');
    expect(external.getAttribute('href')).toBe('https://www.poste.it/');

    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    internal.click();
    expect(navigate).toHaveBeenCalledWith('/ar/logement');
  });

  it('labels table cells for the card layout', async () => {
    const page = await render({ type: 'table', head: ['Test', 'Note'], rows: [['CELI', 'ok']] });
    const cells = page.querySelectorAll('td');
    expect(cells[0].textContent).not.toContain('Test');
    expect(cells[1].textContent).toContain('Note');
  });
});
