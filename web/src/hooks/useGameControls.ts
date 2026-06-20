import { useEffect, useRef } from 'react';
import type { GameAction } from '@/engine/types';
import type { GamePhase } from '@/engine/types';

type ControlScheme = 'arrows' | 'wasd';

type UseGameControlsOptions = {
  dispatch: React.Dispatch<GameAction>;
  phase: GamePhase;
  controlScheme: ControlScheme;
  holdEnabled?: boolean;
};

const DAS_DELAY = 170;
const DAS_INTERVAL = 50;

export function useGameControls({ dispatch, phase, controlScheme, holdEnabled = true }: UseGameControlsOptions): void {
  const dasTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dasIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const activeKeyRef = useRef<string | null>(null);

  const clearDAS = () => {
    if (dasTimerRef.current !== null) clearTimeout(dasTimerRef.current);
    if (dasIntervalRef.current !== null) clearInterval(dasIntervalRef.current);
    dasTimerRef.current = null;
    dasIntervalRef.current = null;
  };

  useEffect(() => {
    const moveLeft = () => dispatch({ type: 'MOVE_LEFT' });
    const moveRight = () => dispatch({ type: 'MOVE_RIGHT' });

    const isLeft = (key: string) =>
      controlScheme === 'arrows' ? key === 'ArrowLeft' : key === 'a' || key === 'A';
    const isRight = (key: string) =>
      controlScheme === 'arrows' ? key === 'ArrowRight' : key === 'd' || key === 'D';
    const isDown = (key: string) =>
      controlScheme === 'arrows' ? key === 'ArrowDown' : key === 's' || key === 'S';
    const isUp = (key: string) =>
      controlScheme === 'arrows' ? key === 'ArrowUp' : key === 'w' || key === 'W';

    const onKeyDown = (e: KeyboardEvent) => {
      if (phase !== 'playing' && phase !== 'paused') return;

      if (e.repeat) return;

      if (phase === 'paused') {
        if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
          dispatch({ type: 'RESUME' });
        }
        return;
      }

      if (isLeft(e.key)) {
        e.preventDefault();
        moveLeft();
        activeKeyRef.current = e.key;
        clearDAS();
        dasTimerRef.current = setTimeout(() => {
          dasIntervalRef.current = setInterval(moveLeft, DAS_INTERVAL);
        }, DAS_DELAY);
        return;
      }

      if (isRight(e.key)) {
        e.preventDefault();
        moveRight();
        activeKeyRef.current = e.key;
        clearDAS();
        dasTimerRef.current = setTimeout(() => {
          dasIntervalRef.current = setInterval(moveRight, DAS_INTERVAL);
        }, DAS_DELAY);
        return;
      }

      if (isDown(e.key)) {
        e.preventDefault();
        dispatch({ type: 'SOFT_DROP_START' });
        return;
      }

      if (isUp(e.key) || e.key === 'x' || e.key === 'X') {
        e.preventDefault();
        dispatch({ type: 'ROTATE_CW' });
        return;
      }

      if (e.key === 'z' || e.key === 'Z' || e.key === 'Control') {
        e.preventDefault();
        dispatch({ type: 'ROTATE_CCW' });
        return;
      }

      if (e.key === ' ') {
        e.preventDefault();
        dispatch({ type: 'HARD_DROP' });
        return;
      }

      if ((e.key === 'c' || e.key === 'C' || e.key === 'Shift') && holdEnabled) {
        e.preventDefault();
        dispatch({ type: 'HOLD' });
        return;
      }

      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        dispatch({ type: 'PAUSE' });
        return;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (isLeft(e.key) || isRight(e.key)) {
        if (activeKeyRef.current === e.key) {
          clearDAS();
          activeKeyRef.current = null;
        }
      }
      if (isDown(e.key)) {
        dispatch({ type: 'SOFT_DROP_END' });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      clearDAS();
    };
  }, [dispatch, phase, controlScheme, holdEnabled]);
}
