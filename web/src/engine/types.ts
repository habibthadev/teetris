import type { Board } from './board';
import type { TetrominoType, RotationState } from './tetrominos';
import type { Bag } from './randomizer';

export type GameMode = 'classic' | 'sprint';

export type GamePhase =
  | 'idle'
  | 'playing'
  | 'paused'
  | 'clearing'
  | 'game_over';

export type ActivePiece = {
  type: TetrominoType;
  rotation: RotationState;
  row: number;
  col: number;
};

export type GameState = {
  phase: GamePhase;
  mode: GameMode;
  board: Board;
  activePiece: ActivePiece | null;
  ghostRow: number | null;
  holdPiece: TetrominoType | null;
  holdUsed: boolean;
  bag: Bag;
  nextPieces: TetrominoType[];
  score: number;
  lines: number;
  level: number;
  clearingRows: number[];
  lastClearType: string | null;
  startTime: number | null;
  elapsedMs: number;
  softDropping: boolean;
};

export type GameAction =
  | { type: 'START'; mode: GameMode }
  | { type: 'MOVE_LEFT' }
  | { type: 'MOVE_RIGHT' }
  | { type: 'SOFT_DROP_START' }
  | { type: 'SOFT_DROP_END' }
  | { type: 'HARD_DROP' }
  | { type: 'ROTATE_CW' }
  | { type: 'ROTATE_CCW' }
  | { type: 'HOLD' }
  | { type: 'PAUSE' }
  | { type: 'RESUME' }
  | { type: 'GRAVITY_TICK' }
  | { type: 'LOCK_PIECE' }
  | { type: 'CLEAR_ANIMATION_DONE' }
  | { type: 'GAME_OVER' }
  | { type: 'RESET' };
