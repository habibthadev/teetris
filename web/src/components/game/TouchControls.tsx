import { HugeiconsIcon } from '@hugeicons/react';
import {
  RotateLeft01Icon,
  RotateClockwiseIcon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  ArrowDown01Icon,
  ArrowDownDoubleIcon,
} from '@hugeicons/core-free-icons';
import type { GameAction } from '@/engine/types';
import styles from './TouchControls.module.scss';

type TouchControlsProps = {
  dispatch: React.Dispatch<GameAction>;
};

export function TouchControls({ dispatch }: TouchControlsProps) {
  return (
    <div className={styles.controls}>
      <div className={styles.row}>
        <button
          className={styles.btn}
          onPointerDown={() => dispatch({ type: 'ROTATE_CCW' })}
          aria-label="Rotate counter-clockwise"
        >
          <HugeiconsIcon icon={RotateLeft01Icon} size={22} strokeWidth={1.5} />
        </button>
        <button
          className={styles.btn}
          onPointerDown={() => dispatch({ type: 'ROTATE_CW' })}
          aria-label="Rotate clockwise"
        >
          <HugeiconsIcon icon={RotateClockwiseIcon} size={22} strokeWidth={1.5} />
        </button>
        <button
          className={styles.btn}
          onPointerDown={() => dispatch({ type: 'HOLD' })}
          aria-label="Hold piece"
        >
          Hold
        </button>
      </div>
      <div className={styles.row}>
        <button
          className={styles.btn}
          onPointerDown={() => dispatch({ type: 'MOVE_LEFT' })}
          aria-label="Move left"
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} size={22} strokeWidth={1.5} />
        </button>
        <button
          className={[styles.btn, styles.hardDrop].join(' ')}
          onPointerDown={() => dispatch({ type: 'HARD_DROP' })}
          aria-label="Hard drop"
        >
          <HugeiconsIcon icon={ArrowDownDoubleIcon} size={22} strokeWidth={1.5} />
        </button>
        <button
          className={styles.btn}
          onPointerDown={() => dispatch({ type: 'MOVE_RIGHT' })}
          aria-label="Move right"
        >
          <HugeiconsIcon icon={ArrowRight01Icon} size={22} strokeWidth={1.5} />
        </button>
      </div>
      <div className={styles.row}>
        <button
          className={[styles.btn, styles.softDrop].join(' ')}
          onPointerDown={() => dispatch({ type: 'SOFT_DROP_START' })}
          onPointerUp={() => dispatch({ type: 'SOFT_DROP_END' })}
          onPointerLeave={() => dispatch({ type: 'SOFT_DROP_END' })}
          aria-label="Soft drop"
        >
          <HugeiconsIcon icon={ArrowDown01Icon} size={22} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
