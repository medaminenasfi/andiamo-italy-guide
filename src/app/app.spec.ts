import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { localizationProviders } from './app.config';
import { routes } from './app.routes';
import { App } from './app';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding()), ...localizationProviders],
    });
  });

  async function visit(url: string): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('renders French by default', async () => {
    const page = await visit('/parcours');
    expect(page.querySelector('h1')?.textContent).toContain('Parcours');
    expect(document.documentElement.lang).toBe('fr');
    expect(document.documentElement.dir).toBe('ltr');
    expect(document.title).toBe('Parcours | StudiaItalia');
  });

  it('renders Arabic right to left, with links kept in Arabic', async () => {
    const page = await visit('/ar/logement');
    expect(page.querySelector('h1')?.textContent).toContain('السكن');
    expect(document.documentElement.lang).toBe('ar');
    expect(document.documentElement.dir).toBe('rtl');
    expect(page.querySelector('footer a')?.getAttribute('href')).toBe('/ar/parcours');
  });

  it('links to the same page in the other languages', async () => {
    const page = await visit('/en/budget');
    const links = [...page.querySelectorAll('app-language-switcher a')];
    expect(links.map((link) => link.getAttribute('href'))).toEqual(['/budget', '/ar/budget']);
  });

  it('shows the 404 page for an unknown address and keeps it out of search engines', async () => {
    const page = await visit('/en/nothing-here');
    expect(page.querySelector('h1')?.textContent).toContain('Page not found');
    expect(document.querySelector('meta[name=robots]')?.getAttribute('content')).toBe('noindex');
  });
});
