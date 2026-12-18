import { IconName } from '../../shared/ui/icon';

/** One icon per guide step; unknown steps fall back to a map pin. */
const STEP_ICONS: Readonly<Record<string, IconName>> = {
  'parcours/traduction-diplomes': 'translate',
  'parcours/declaration-de-valeur': 'stamp',
  'parcours/choisir-programme': 'search',
  'parcours/tests': 'pencil',
  'parcours/candidature-universitaly': 'send',
  'parcours/bourse-foyer': 'home',
  'parcours/dossier-visa': 'folder',
  'parcours/rendez-vous-visa': 'calendar',
  'apres-arrivee/voyage-et-transport': 'plane',
  'apres-arrivee/premiere-semaine': 'key',
  'apres-arrivee/permesso-di-soggiorno': 'idcard',
  'apres-arrivee/codice-fiscale': 'hash',
  'apres-arrivee/inscription-universite': 'school',
  'apres-arrivee/sante': 'health',
  'apres-arrivee/banque-et-sim': 'card',
  'apres-arrivee/travail': 'briefcase',
  'apres-arrivee/apprendre-italien': 'chat',
};

export function stepIcon(path: string): IconName {
  return STEP_ICONS[path] ?? 'pin';
}
