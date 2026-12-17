import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  it('switches the document theme and remembers it', () => {
    document.documentElement.dataset['theme'] = 'light';
    const theme = TestBed.inject(ThemeService);

    theme.toggle();
    expect(document.documentElement.dataset['theme']).toBe('dark');
    expect(localStorage.getItem('studia:theme')).toBe('"dark"');

    theme.toggle();
    expect(document.documentElement.dataset['theme']).toBe('light');
  });
});
