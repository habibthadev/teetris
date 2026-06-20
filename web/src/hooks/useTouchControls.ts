import { useEffect, useRef } from 'react';
import type { GameAction } from '@/engine/types';
import type { GamePhase } from '@/engine/types';

const SWIPE_THRESHOLD = 20;
const TAP_MAX_DURATION = 200;
const TAP_MAX_DISTANCE = 10;

type UseTouchControlsOptions = {
  dispatch: React.Dispatch<GameAction>;
  phase: GamePhase;
  containerRef: React.RefObject<HTMLElement | null>;
};

export function useTouchControls({ dispatch, phase, containerRef }: UseTouchControlsOptions): void {
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      touchStartRef.current = { x: t.clientX, y: t.clientY, time: Date.now() };
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (phase !== 'playing') return;
      const start = touchStartRef.current;
      const t = e.changedTouches[0];
      if (!start || !t) return;

      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      const duration = Date.now() - start.time;
      const dist = Math.sqrt(dx * dx + dy * dy);

      touchStartRef.current = null;

      if (dist < TAP_MAX_DISTANCE && duration < TAP_MAX_DURATION) {
        dispatch({ type: 'ROTATE_CW' });
        return;
      }

      if (Math.abs(dx) > Math.abs(dy)) {
        if (Math.abs(dx) >= SWIPE_THRESHOLD) {
          if (dx > 0) {
            dispatch({ type: 'MOVE_RIGHT' });
          } else {
            dispatch({ type: 'MOVE_LEFT' });
          }
        }
      } else {
        if (dy > SWIPE_THRESHOLD) {
          dispatch({ type: 'HARD_DROP' });
        } else if (dy < -SWIPE_THRESHOLD) {
          dispatch({ type: 'HOLD' });
        }
      }
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchend', onTouchEnd);
    };
  }, [dispatch, phase, containerRef]);
}
