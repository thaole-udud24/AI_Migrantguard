import type { Ctx } from './context.js';
import type { Action, Block } from './model.js';

export interface Screen {
  slug: string;
  title: string;
  subtitle?: string;
  /** Sidebar group. Screens without one are reached through tabs or links. */
  group?: string;
  icon?: string;
  /** Slugs shown as a switcher above the screen. */
  tabs?: string[];
  actions?: (ctx: Ctx) => Action[];
  build: (ctx: Ctx) => Block[];
}
