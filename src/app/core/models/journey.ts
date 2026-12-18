import { ChecklistItem } from './checklist';
import { ContentSummary } from './content';

/** Progress of a step, from the checklist boxes the visitor ticked on this device. */
export type MilestoneProgress = 'done' | 'progress' | 'todo' | 'untracked';

/** How the step is drawn: what is done, where the visitor is, what comes next. */
export type MilestoneState = 'done' | 'current' | 'upcoming';

export type JourneyStage = 'tunisia' | 'italy';

export interface MilestoneItem {
  readonly item: ChecklistItem;
  readonly checked: boolean;
}

export interface Milestone {
  readonly step: ContentSummary;
  /** 1-based position on the whole journey. */
  readonly number: number;
  readonly stage: JourneyStage;
  readonly items: readonly MilestoneItem[];
  readonly done: number;
  readonly progress: MilestoneProgress;
  readonly state: MilestoneState;
}

export interface Journey {
  readonly milestones: readonly Milestone[];
  /** Index of the first step left to do; equals the length when everything tracked is done. */
  readonly current: number;
  /** Steps that have checklist items, and how many of them are complete. */
  readonly tracked: number;
  readonly completed: number;
}
