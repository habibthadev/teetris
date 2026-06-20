import { BOARD_WIDTH, BOARD_HEIGHT } from './constants';
import type { Board } from './board';
import type { RotationState } from './tetrominos';

export type LineClearType = 'single' | 'double' | 'triple' | 'tetris' | 'tspin-single' | 'tspin-double' | 'tspin-mini';

export type ScoreDelta = {
  points: number;
  clearType: LineClearType | null;
};

const LINE_SCORES: Record<number, number> = {
  1: 100,
  2: 300,
  3: 500,
  4: 800,
};

const TSPIN_SCORES: Record<number, number> = {
  1: 200,
  2: 400,
};

export function scoreLineClear(
  lines: number,
  level: number,
  isTSpin: boolean,
): ScoreDelta {
  if (lines === 0) {
    return { points: 0, clearType: null };
  }

  if (isTSpin) {
    const base = TSPIN_SCORES[lines] ?? 0;
    const clearType: LineClearType = lines === 1 ? 'tspin-single' : 'tspin-double';
    return { points: base * level, clearType };
  }

  const base = LINE_SCORES[lines] ?? 0;
  const clearTypes: Record<number, LineClearType> = {
    1: 'single',
    2: 'double',
    3: 'triple',
    4: 'tetris',
  };
  return { points: base * level, clearType: clearTypes[lines] ?? null };
}

export function scoreSoftDrop(cells: number): number {
  return cells;
}

export function scoreHardDrop(cells: number): number {
  return cells * 2;
}

export function detectTSpin(
  board: Board,
  rotation: RotationState,
  row: number,
  col: number,
): boolean {
  const corners: [number, number][] = [
    [row, col],
    [row, col + 2],
    [row + 2, col],
    [row + 2, col + 2],
  ];

  let filledCount = 0;
  for (const [r, c] of corners) {
    if (r < 0 || r >= BOARD_HEIGHT || c < 0 || c >= BOARD_WIDTH) {
      filledCount++;
    } else if (board[r]?.[c] !== null) {
      filledCount++;
    }
  }

  return filledCount >= 3;
}

export function formatDuration(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const centiseconds = Math.floor((ms % 1000) / 10);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
}
