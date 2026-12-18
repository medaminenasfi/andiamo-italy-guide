import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FavouritesService } from './favourites.service';

describe('FavouritesService', () => {
  function start(): FavouritesService {
    const service = TestBed.inject(FavouritesService);
    TestBed.inject(ApplicationRef).tick();
    return service;
  }

  beforeEach(() => localStorage.clear());

  it('toggles favourites and saves them in order', () => {
    const service = start();
    service.toggle('pv-ai');
    service.toggle('me-data');
    service.toggle('pv-ai');
    expect(service.has('me-data')).toBe(true);
    expect(service.has('pv-ai')).toBe(false);
    expect(localStorage.getItem('studia:favourites')).toBe('["me-data"]');
  });

  it('restores saved favourites and ignores corrupted data', () => {
    localStorage.setItem('studia:favourites', '["ve-cs"]');
    expect(start().ids()).toEqual(['ve-cs']);

    TestBed.resetTestingModule();
    localStorage.setItem('studia:favourites', '"ve-cs"');
    expect(start().ids()).toEqual([]);
  });
});
