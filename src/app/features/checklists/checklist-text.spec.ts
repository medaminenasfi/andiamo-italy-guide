import groups from '../../../generated/data/checklists';
import { checklistText } from './checklist-text';

describe('checklistText', () => {
  it('lists every item with its state and details', () => {
    const text = checklistText(groups, 'fr', (id) => id === 'passeport-photo', 'Note finale');
    expect(text).toContain('[x] Passeport et photo (Passeport valide plus de 15 mois');
    expect(text).toContain('[ ] Codice fiscale obtenu\r\n');
    expect(text.trimEnd().endsWith('Note finale')).toBe(true);
    expect(text.match(/^\[[x ]\]/gm)).toHaveLength(groups.flatMap((g) => g.items).length);
  });
});
