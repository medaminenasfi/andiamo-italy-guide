import { ChecklistGroup } from '../../core/models/checklist';
import { Language } from '../../core/models/language';

// The byte order mark lets every text editor detect UTF-8, which Arabic needs.
const BOM = '\ufeff';

/** Plain-text export, e.g. `[x] Passeport et photo (Passeport valide plus de 15 mois)`. */
export function checklistText(
  groups: readonly ChecklistGroup[],
  language: Language,
  isChecked: (id: string) => boolean,
  notice: string,
): string {
  const sections = groups.map((group) => {
    const lines = group.items.map(({ id, label, details }) => {
      const suffix = details ? ` (${details[language]})` : '';
      return `${isChecked(id) ? '[x]' : '[ ]'} ${label[language]}${suffix}`;
    });
    return [group.title[language], ...lines].join('\r\n');
  });
  return BOM + [...sections, notice].join('\r\n\r\n') + '\r\n';
}
