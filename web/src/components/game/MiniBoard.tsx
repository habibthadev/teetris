import { TETROMINOES } from '@/engine/tetrominos';
import type { TetrominoType, RotationState } from '@/engine/tetrominos';
import styles from './MiniBoard.module.scss';

type MiniBoardProps = {
  piece: TetrominoType | null;
  size?: 'sm' | 'md';
};

export function MiniBoard({ piece, size = 'md' }: MiniBoardProps) {
  const rows = 4;
  const cols = 4;

  const cells = new Set<string>();
  if (piece) {
    const def = TETROMINOES[piece];
    const state = def.states[0 as RotationState];
    if (state) {
      for (const [r, c] of state) {
        cells.add(`${r},${c}`);
      }
    }
  }

  return (
    <div className={[styles.mini, styles[size]].join(' ')}>
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const key = `${r},${c}`;
          const filled = cells.has(key);
          return (
            <div
              key={key}
              className={[styles.cell, filled ? styles.filled : styles.empty].join(' ')}
              style={
                filled && piece
                  ? {
                      backgroundColor: `var(--tetromino-${piece.toLowerCase()})`,
                      borderColor: `color-mix(in srgb, var(--tetromino-${piece.toLowerCase()}) 70%, #000 30%)`,
                    }
                  : undefined
              }
            />
          );
        }),
      )}
    </div>
  );
}
