import { ChecklistGroup, ChecklistItem } from '../models/checklist';
import { ContentIndex, ContentSummary } from '../models/content';
import { buildJourney } from './journey';

const step = (path: string): ContentSummary => ({
  path,
  title: path,
  description: '',
  status: 'official',
  period: '',
});

const item = (id: string, page: string): ChecklistItem => ({
  id,
  label: { fr: id, ar: id, en: id },
  page,
  required: true,
  status: 'official',
});

const index: ContentIndex = {
  parcours: [step('parcours/a'), step('parcours/b'), step('parcours/c')],
  'apres-arrivee': [step('apres-arrivee/d')],
};

const groups: ChecklistGroup[] = [
  {
    id: 'g',
    title: { fr: 'g', ar: 'g', en: 'g' },
    items: [item('a1', 'parcours/a'), item('b1', 'parcours/b'), item('b2', 'parcours/b')],
  },
];

describe('buildJourney', () => {
  it('orders Tunisia steps before Italy steps', () => {
    const { milestones } = buildJourney(index, groups, () => false);
    expect(milestones.map(({ number, stage }) => `${number}${stage}`)).toEqual([
      '1tunisia',
      '2tunisia',
      '3tunisia',
      '4italy',
    ]);
  });

  it('derives progress from ticked boxes and marks the first open step as current', () => {
    const ticked = new Set(['a1', 'b1']);
    const journey = buildJourney(index, groups, (id) => ticked.has(id));
    expect(journey.milestones.map(({ progress }) => progress)).toEqual([
      'done',
      'progress',
      'untracked',
      'untracked',
    ]);
    expect(journey.milestones.map(({ state }) => state)).toEqual([
      'done',
      'current',
      'upcoming',
      'upcoming',
    ]);
    expect(journey.current).toBe(1);
    expect(journey.milestones[1].done).toBe(1);
    expect([journey.completed, journey.tracked]).toEqual([1, 2]);
  });

  it('reaches the end when every tracked step is done', () => {
    expect(buildJourney(index, groups, () => true).current).toBe(4);
  });

  it('starts at the first step when nothing is ticked', () => {
    const journey = buildJourney(index, groups, () => false);
    expect(journey.current).toBe(0);
    expect(journey.milestones[0].state).toBe('current');
  });
});
