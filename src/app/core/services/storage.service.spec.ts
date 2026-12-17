import { TestBed } from '@angular/core/testing';
import { StorageService } from './storage.service';

const isString = (value: unknown): value is string => typeof value === 'string';

describe('StorageService', () => {
  let storage: StorageService;

  beforeEach(() => {
    localStorage.clear();
    storage = TestBed.inject(StorageService);
  });

  afterEach(() => vi.restoreAllMocks());

  it('reads back what it wrote, under the site prefix', () => {
    storage.write('lang', 'ar');
    expect(storage.read('lang', isString, 'fr')).toBe('ar');
    expect(localStorage.getItem('studia:lang')).toBe('"ar"');
  });

  it('returns the fallback for missing, corrupted or invalid values', () => {
    localStorage.setItem('studia:corrupted', '{oops');
    localStorage.setItem('studia:number', '42');
    expect(storage.read('missing', isString, 'x')).toBe('x');
    expect(storage.read('corrupted', isString, 'x')).toBe('x');
    expect(storage.read('number', isString, 'x')).toBe('x');
  });

  it('keeps values in memory when localStorage is blocked', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    storage.write('lang', 'en');
    expect(storage.read('lang', isString, 'fr')).toBe('en');
    storage.remove('lang');
    expect(storage.read('lang', isString, 'fr')).toBe('fr');
  });
});
