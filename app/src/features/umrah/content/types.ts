import type { IconName } from '@/components/Icon';

export type DuaId = keyof typeof import('./duas').DUAS;

export interface Dua {
  title: string;
  arabic: string;
  transliteration: string;
  translation: string;
  source?: string;
  /** Extra guidance shown under the du'a, e.g. when to say it. */
  note?: string;
}

/** The building blocks a guide chapter is made of. */
export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'bullets'; items: string[] }
  | { type: 'steps'; items: string[] }
  | { type: 'dua'; id: DuaId }
  | { type: 'callout'; tone: 'tip' | 'note' | 'warning'; title?: string; text: string }
  | { type: 'table'; rows: { label: string; value: string }[] }
  | { type: 'compare'; headers: [string, string]; rows: { label: string; a: string; b: string }[] }
  | { type: 'checklist'; id: string; title?: string; items: string[] }
  | { type: 'tracker'; kind: 'tawaf' | 'sai' }
  | { type: 'mataf' };

export type SectionGroup = 'prepare' | 'rites' | 'help' | 'reference';

export interface Section {
  id: string;
  /** Chapter number in the original guide. */
  number: number;
  title: string;
  subtitle: string;
  icon: IconName;
  group: SectionGroup;
  /** 1-5 for the five rites of Umrah (drives the progress tracker). */
  rite?: number;
  blocks: Block[];
}
