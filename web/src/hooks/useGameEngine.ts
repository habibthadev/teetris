import { useReducer, useRef, useEffect, useCallback } from 'react';
import { gameReducer, createInitialState } from '@/engine/reducer';
import { canMoveDown } from '@/engine/board';
import { gravityMs, LOCK_DELAY_MS, MAX_LOCK_RESETS } from '@/engine/constants';
import type { GameState, GameAction } from '@/engine/types';
import type { GameMode } from '@/engine/types';

type UseGameEngineReturn = {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  start: (mode: GameMode) => void;
  reset: () => void;
};

export function useGameEngine(): UseGameEngineReturn {
  const [state, dispatch] = useReducer(gameReducer, createInitialState());

  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  });

  const rafRef = useRef<number | null>(null);
  const lastGravityRef = useRef<number>(0);
  const lockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lockResetsRef = useRef<number>(0);
  const isGroundedRef = useRef<boolean>(false);

  const clearLockTimer = useCallback(() => {
    if (lockTimerRef.current !== null) {
      clearTimeout(lockTimerRef.current);
      lockTimerRef.current = null;
    }
  }, []);

  const scheduleLock = useCallback(() => {
    clearLockTimer();
    lockTimerRef.current = setTimeout(() => {
      const s = stateRef.current;
      if (s.phase === 'playing' && s.activePiece) {
        dispatch({ type: 'LOCK_PIECE' });
      }
    }, LOCK_DELAY_MS);
  }, [clearLockTimer]);

  const tick = useCallback((now: number) => {
    const s = stateRef.current;

    if (s.phase !== 'playing' || !s.activePiece) {
      rafRef.current = requestAnimationFrame(tick);
      return;
    }

    const interval = gravityMs(s.level) / (s.softDropping ? 20 : 1);
    const grounded = !canMoveDown(s.board, s.activePiece.type, s.activePiece.rotation, s.activePiece.row, s.activePiece.col);

    if (grounded && !isGroundedRef.current) {
      isGroundedRef.current = true;
      lockResetsRef.current = 0;
      scheduleLock();
    } else if (!grounded && isGroundedRef.current) {
      isGroundedRef.current = false;
      clearLockTimer();
    }

    if (!grounded && now - lastGravityRef.current >= interval) {
      lastGravityRef.current = now;
      dispatch({ type: 'GRAVITY_TICK' });
    }

    rafRef.current = requestAnimationFrame(tick);
  }, [scheduleLock, clearLockTimer]);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      clearLockTimer();
    };
  }, [tick, clearLockTimer]);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden && stateRef.current.phase === 'playing') {
        dispatch({ type: 'PAUSE' });
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [dispatch]);

  useEffect(() => {
    if (state.phase !== 'playing') return;
    if (!state.activePiece) return;

    const grounded = !canMoveDown(state.board, state.activePiece.type, state.activePiece.rotation, state.activePiece.row, state.activePiece.col);

    if (grounded && isGroundedRef.current && lockResetsRef.current < MAX_LOCK_RESETS) {
      lockResetsRef.current++;
      scheduleLock();
    } else if (!grounded) {
      clearLockTimer();
    }
  }, [state.activePiece, state.board, state.phase, scheduleLock, clearLockTimer]);

  const start = useCallback((mode: GameMode) => {
    lastGravityRef.current = performance.now();
    isGroundedRef.current = false;
    lockResetsRef.current = 0;
    clearLockTimer();
    dispatch({ type: 'START', mode });
  }, [clearLockTimer]);

  const reset = useCallback(() => {
    clearLockTimer();
    isGroundedRef.current = false;
    lockResetsRef.current = 0;
    dispatch({ type: 'RESET' });
  }, [clearLockTimer]);

  return { state, dispatch, start, reset };
}
