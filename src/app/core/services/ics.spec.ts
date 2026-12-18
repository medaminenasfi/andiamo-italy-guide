import { toIcs } from './ics';

describe('toIcs', () => {
  const stamp = new Date('2026-12-18T10:15:30.123Z');

  it('writes all-day events with an exclusive end date and CRLF lines', () => {
    const ics = toIcs(
      [
        {
          uid: 'call-2@studiaitalia',
          start: '2027-02-28',
          end: '2027-03-01',
          summary: 'Appel; visa, Messina',
          description: 'Ligne 1\nLigne 2',
          url: 'https://example.org',
        },
      ],
      stamp,
    );
    const lines = ics.split('\r\n');
    expect(lines[0]).toBe('BEGIN:VCALENDAR');
    expect(lines).toContain('DTSTAMP:20261218T101530Z');
    expect(lines).toContain('DTSTART;VALUE=DATE:20270228');
    expect(lines).toContain('DTEND;VALUE=DATE:20270302');
    expect(lines).toContain('SUMMARY:Appel\\; visa\\, Messina');
    expect(lines).toContain('DESCRIPTION:Ligne 1\\nLigne 2');
    expect(ics.endsWith('END:VCALENDAR\r\n')).toBe(true);
  });

  it('folds long lines at 75 bytes without splitting Arabic letters', () => {
    const summary = 'آخر أجل لمواعيد التأشيرة لدى Almaviva '.repeat(3);
    const ics = toIcs(
      [
        {
          uid: 'x',
          start: '2026-11-30',
          end: '2026-11-30',
          summary,
          description: '',
          url: 'https://x.it',
        },
      ],
      stamp,
    );
    const encoder = new TextEncoder();
    for (const line of ics.split('\r\n')) {
      expect(encoder.encode(line).length).toBeLessThanOrEqual(75);
    }
    const unfolded = ics.replace(/\r\n /g, '');
    expect(unfolded).toContain(`SUMMARY:${summary}`);
  });
});
