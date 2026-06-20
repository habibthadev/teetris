import { createEmptyBoard, canPlace, canMoveDown, lockPiece, findFullRows, removeRows, computeGhost, isSpawnBlocked } from './board';
import { TETROMINOES } from './tetrominos';
import { getKickOffsets, nextRotation } from './srs';
import { createInitialBag, drawFromBag, peekBag } from './randomizer';
import { scoreLineClear, scoreHardDrop, scoreSoftDrop, detectTSpin } from './scoring';
import { computeLevel, NEXT_PREVIEW_COUNT, SPAWN_COL, SPRINT_GOAL } from './constants';
import type { GameState, GameAction, ActivePiece } from './types';
import type { RotationState } from './tetrominos';

export function createInitialState(): GameState {
  return {
    phase: 'idle',
    mode: 'classic',
    board: createEmptyBoard(),
    activePiece: null,
    ghostRow: null,
    holdPiece: null,
    holdUsed: false,
    bag: [],
    nextPieces: [],
    score: 0,
    lines: 0,
    level: 1,
    clearingRows: [],
    lastClearType: null,
    startTime: null,
    elapsedMs: 0,
    softDropping: false,
  };
}

function spawnPiece(state: GameState): GameState {
  const { piece, bag } = drawFromBag(state.bag);
  const def = TETROMINOES[piece];
  const row = def.spawnRow;
  const col = SPAWN_COL;
  const rotation: RotationState = 0;
  const nextPieces = peekBag(bag, NEXT_PREVIEW_COUNT);

  if (isSpawnBlocked(state.board, piece, rotation, row, col)) {
    return { ...state, bag, phase: 'game_over' };
  }

  const ghost = computeGhost(state.board, piece, rotation, row, col);
  const activePiece: ActivePiece = { type: piece, rotation, row, col };

  return {
    ...state,
    bag,
    nextPieces,
    activePiece,
    ghostRow: ghost,
    holdUsed: false,
  };
}

function tryMove(state: GameState, dRow: number, dCol: number): GameState {
  const { activePiece, board } = state;
  if (!activePiece) return state;

  const newRow = activePiece.row + dRow;
  const newCol = activePiece.col + dCol;

  if (!canPlace(board, activePiece.type, activePiece.rotation, newRow, newCol)) {
    return state;
  }

  const ghost = computeGhost(board, activePiece.type, activePiece.rotation, newRow, newCol);

  return {
    ...state,
    activePiece: { ...activePiece, row: newRow, col: newCol },
    ghostRow: ghost,
  };
}

function tryRotate(state: GameState, direction: 'cw' | 'ccw'): GameState {
  const { activePiece, board } = state;
  if (!activePiece) return state;

  const toRotation = nextRotation(activePiece.rotation, direction);
  const kicks = getKickOffsets(activePiece.type, activePiece.rotation, toRotation);

  for (const [dCol, dRow] of kicks) {
    const testRow = activePiece.row + dRow;
    const testCol = activePiece.col + dCol;
    if (canPlace(board, activePiece.type, toRotation, testRow, testCol)) {
      const ghost = computeGhost(board, activePiece.type, toRotation, testRow, testCol);
      return {
        ...state,
        activePiece: { ...activePiece, rotation: toRotation, row: testRow, col: testCol },
        ghostRow: ghost,
      };
    }
  }

  return state;
}

function performLock(state: GameState): GameState {
  const { activePiece, board, lines, level } = state;
  if (!activePiece) return state;

  const newBoard = lockPiece(board, activePiece.type, activePiece.rotation, activePiece.row, activePiece.col);
  const fullRows = findFullRows(newBoard);

  if (fullRows.length === 0) {
    const next = spawnPiece({ ...state, board: newBoard });
    if (next.phase === 'game_over') return next;
    return next;
  }

  const isTSpin = activePiece.type === 'T' && detectTSpin(board, activePiece.rotation, activePiece.row, activePiece.col);
  const { points, clearType } = scoreLineClear(fullRows.length, level, isTSpin);
  const newLines = lines + fullRows.length;
  const newLevel = computeLevel(newLines);

  return {
    ...state,
    board: newBoard,
    activePiece: null,
    ghostRow: null,
    clearingRows: fullRows,
    score: state.score + points,
    lines: newLines,
    level: newLevel,
    lastClearType: clearType,
    phase: 'clearing',
  };
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START': {
      const bag = createInitialBag();
      const base: GameState = {
        ...createInitialState(),
        phase: 'playing',
        mode: action.mode,
        bag,
        startTime: Date.now(),
        nextPieces: peekBag(bag, NEXT_PREVIEW_COUNT),
      };
      return spawnPiece(base);
    }

    case 'RESET':
      return createInitialState();

    case 'PAUSE':
      if (state.phase !== 'playing') return state;
      return { ...state, phase: 'paused', elapsedMs: state.elapsedMs + (Date.now() - (state.startTime ?? Date.now())) };

    case 'RESUME':
      if (state.phase !== 'paused') return state;
      return { ...state, phase: 'playing', startTime: Date.now() };

    case 'MOVE_LEFT':
      if (state.phase !== 'playing') return state;
      return tryMove(state, 0, -1);

    case 'MOVE_RIGHT':
      if (state.phase !== 'playing') return state;
      return tryMove(state, 0, 1);

    case 'SOFT_DROP_START':
      if (state.phase !== 'playing') return state;
      return { ...state, softDropping: true };

    case 'SOFT_DROP_END':
      return { ...state, softDropping: false };

    case 'GRAVITY_TICK': {
      if (state.phase !== 'playing' || !state.activePiece) return state;
      const { activePiece, board } = state;
      if (canMoveDown(board, activePiece.type, activePiece.rotation, activePiece.row, activePiece.col)) {
        const addPoints = state.softDropping ? scoreSoftDrop(1) : 0;
        return {
          ...tryMove(state, 1, 0),
          score: state.score + addPoints,
        };
      }
      return state;
    }

    case 'LOCK_PIECE':
      if (state.phase !== 'playing') return state;
      return performLock(state);

    case 'HARD_DROP': {
      if (state.phase !== 'playing' || !state.activePiece) return state;
      const { activePiece, board } = state;
      const ghost = computeGhost(board, activePiece.type, activePiece.rotation, activePiece.row, activePiece.col);
      const dropped = ghost - activePiece.row;
      const droppedState = {
        ...state,
        activePiece: { ...activePiece, row: ghost },
        ghostRow: ghost,
        score: state.score + scoreHardDrop(dropped),
      };
      return performLock(droppedState);
    }

    case 'ROTATE_CW':
      if (state.phase !== 'playing') return state;
      return tryRotate(state, 'cw');

    case 'ROTATE_CCW':
      if (state.phase !== 'playing') return state;
      return tryRotate(state, 'ccw');

    case 'HOLD': {
      if (state.phase !== 'playing' || !state.activePiece || state.holdUsed) return state;
      const { activePiece, holdPiece } = state;

      if (holdPiece === null) {
        const withoutActive = { ...state, activePiece: null, holdPiece: activePiece.type, holdUsed: true };
        return spawnPiece(withoutActive);
      }

      const swapped: GameState = {
        ...state,
        activePiece: null,
        holdPiece: activePiece.type,
        holdUsed: true,
        bag: [holdPiece, ...state.bag],
      };
      return spawnPiece(swapped);
    }

    case 'CLEAR_ANIMATION_DONE': {
      if (state.phase !== 'clearing') return state;
      const cleanBoard = removeRows(state.board, state.clearingRows);

      if (state.mode === 'sprint' && state.lines >= SPRINT_GOAL) {
        const elapsed = state.elapsedMs + (Date.now() - (state.startTime ?? Date.now()));
        return { ...state, board: cleanBoard, clearingRows: [], phase: 'game_over', elapsedMs: elapsed };
      }

      return spawnPiece({ ...state, board: cleanBoard, clearingRows: [], phase: 'playing' });
    }

    case 'GAME_OVER':
      return {
        ...state,
        phase: 'game_over',
        activePiece: null,
        elapsedMs: state.elapsedMs + (Date.now() - (state.startTime ?? Date.now())),
      };

    default:
      return state;
  }
}
