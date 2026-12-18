import { ChecklistGroup } from '../models/checklist';
import { ContentIndex } from '../models/content';
import {
  Journey,
  JourneyStage,
  Milestone,
  MilestoneItem,
  MilestoneProgress,
} from '../models/journey';

function progressOf(items: readonly MilestoneItem[]): MilestoneProgress {
  const done = items.filter(({ checked }) => checked).length;
  if (!items.length) {
    return 'untracked';
  }
  return done === items.length ? 'done' : done ? 'progress' : 'todo';
}

/**
 * The guide's steps in order, from Tunisia to Italy, with the progress the visitor
 * recorded in the checklists. Nothing is assumed: a step without checklist items is untracked.
 */
export function buildJourney(
  index: ContentIndex,
  groups: readonly ChecklistGroup[],
  isChecked: (id: string) => boolean,
): Journey {
  const allItems = groups.flatMap((group) => group.items);
  const steps: { stage: JourneyStage; step: ContentIndex['parcours'][number] }[] = [
    ...index.parcours.map((step) => ({ stage: 'tunisia' as const, step })),
    ...index['apres-arrivee'].map((step) => ({ stage: 'italy' as const, step })),
  ];
  const drafts = steps.map(({ stage, step }) => {
    const items = allItems
      .filter((item) => item.page === step.path)
      .map((item) => ({ item, checked: isChecked(item.id) }));
    return { stage, step, items, progress: progressOf(items) };
  });
  const firstOpen = drafts.findIndex(
    ({ progress }) => progress === 'progress' || progress === 'todo',
  );
  const current = firstOpen === -1 ? drafts.length : firstOpen;
  const milestones: Milestone[] = drafts.map((draft, position) => ({
    ...draft,
    number: position + 1,
    done: draft.items.filter(({ checked }) => checked).length,
    state: draft.progress === 'done' ? 'done' : position === current ? 'current' : 'upcoming',
  }));
  const tracked = milestones.filter(({ progress }) => progress !== 'untracked');
  return {
    milestones,
    current,
    tracked: tracked.length,
    completed: tracked.filter(({ progress }) => progress === 'done').length,
  };
}
