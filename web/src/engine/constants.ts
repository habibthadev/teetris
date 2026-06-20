export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;
export const LOCK_DELAY_MS = 500;
export const MAX_LOCK_RESETS = 15;
export const NEXT_PREVIEW_COUNT = 4;

export function gravityMs(level: number): number {
  return Math.max(100, 1000 - (level - 1) * 63);
}

export function computeLevel(lines: number): number {
  return Math.min(15, Math.floor(lines / 10) + 1);
}

export const SPAWN_COL = 3;
export const SPAWN_ROW = -1;

export const SPRINT_GOAL = 40;
