import { BOARD_WIDTH, BOARD_HEIGHT } from './constants';
import { TETROMINOES } from './tetrominos';
import type { TetrominoType, RotationState, Cell } from './tetrominos';

export type Board = (TetrominoType | null)[][];

export function createEmptyBoard(): Board {
  return Array.from({ length: BOARD_HEIGHT }, () => Array<TetrominoType | null>(BOARD_WIDTH).fill(null));
}

export function getAbsoluteCells(
  type: TetrominoType,
  rotation: RotationState,
  row: number,
  col: number,
): Cell[] {
  const def = TETROMINOES[type];
  const cells = def.states[rotation];
  if (!cells) return [];
  return cells.map(([dr, dc]) => [row + dr, col + dc]);
}

export function canPlace(
  board: Board,
  type: TetrominoType,
  rotation: RotationState,
  row: number,
  col: number,
): boolean {
  const cells = getAbsoluteCells(type, rotation, row, col);
  for (const [r, c] of cells) {
    if (c < 0 || c >= BOARD_WIDTH) return false;
    if (r >= BOARD_HEIGHT) return false;
    if (r < 0) continue;
    if (board[r]?.[c] !== null) return false;
  }
  return true;
}

export function canMoveDown(
  board: Board,
  type: TetrominoType,
  rotation: RotationState,
  row: number,
  col: number,
): boolean {
  return canPlace(board, type, rotation, row + 1, col);
}

export function lockPiece(
  board: Board,
  type: TetrominoType,
  rotation: RotationState,
  row: number,
  col: number,
): Board {
  const next = board.map((r) => [...r]) as Board;
  const cells = getAbsoluteCells(type, rotation, row, col);
  for (const [r, c] of cells) {
    if (r >= 0 && r < BOARD_HEIGHT && c >= 0 && c < BOARD_WIDTH) {
      const row_ = next[r];
      if (row_) row_[c] = type;
    }
  }
  return next;
}

export function findFullRows(board: Board): number[] {
  const full: number[] = [];
  for (let r = 0; r < BOARD_HEIGHT; r++) {
    const row = board[r];
    if (row && row.every((cell) => cell !== null)) {
      full.push(r);
    }
  }
  return full;
}

export function removeRows(board: Board, rows: number[]): Board {
  const rowSet = new Set(rows);
  const kept = board.filter((_, idx) => !rowSet.has(idx));
  const empty = Array.from({ length: rows.length }, () => Array<TetrominoType | null>(BOARD_WIDTH).fill(null));
  return [...empty, ...kept] as Board;
}

export function computeGhost(
  board: Board,
  type: TetrominoType,
  rotation: RotationState,
  row: number,
  col: number,
): number {
  let ghostRow = row;
  while (canPlace(board, type, rotation, ghostRow + 1, col)) {
    ghostRow++;
  }
  return ghostRow;
}

export function isSpawnBlocked(
  board: Board,
  type: TetrominoType,
  rotation: RotationState,
  row: number,
  col: number,
): boolean {
  const cells = getAbsoluteCells(type, rotation, row, col);
  return cells.some(([r, c]) => r >= 0 && board[r]?.[c] !== null);
}
