import { TestBed } from '@angular/core/testing';
import { ApplicationRef } from '@angular/core';
import { ChecklistGroup } from '../models/checklist';
import { ChecklistService } from './checklist.service';

const text = (fr: string) => ({ fr, ar: fr, en: fr });

function group(id: string, ...items: string[]): ChecklistGroup {
  return {
    id,
    title: text(id),
    items: items.map((item) => ({
      id: item,
      label: text(item),
      required: true,
      status: 'testimony',
    })),
  };
}

describe('ChecklistService', () => {
  const visa = group('visa', 'passeport', 'photo');
  const arrival = group('arrivee', 'kit');

  function start(): ChecklistService {
    const service = TestBed.inject(ChecklistService);
    TestBed.inject(ApplicationRef).tick();
    return service;
  }

  beforeEach(() => localStorage.clear());

  it('toggles items, counts them per group and saves them', () => {
    const service = start();
    service.toggle('passeport');
    service.toggle('photo');
    service.toggle('photo');
    expect(service.doneIn(visa)).toBe(1);
    expect(service.doneIn(arrival)).toBe(0);
    expect(localStorage.getItem('studia:checklist')).toBe('["passeport"]');
  });

  it('restores saved progress and ignores corrupted data', () => {
    localStorage.setItem('studia:checklist', '["kit"]');
    expect(start().isChecked('kit')).toBe(true);

    TestBed.resetTestingModule();
    localStorage.setItem('studia:checklist', '{"kit":true}');
    expect(start().isChecked('kit')).toBe(false);
  });

  it('resets only the requested groups', () => {
    const service = start();
    service.toggle('passeport');
    service.toggle('kit');
    service.reset([visa]);
    expect(service.doneIn(visa)).toBe(0);
    expect(service.isChecked('kit')).toBe(true);
  });
});
