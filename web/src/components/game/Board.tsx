import { useCallback } from 'react';
import { BOARD_WIDTH, BOARD_HEIGHT } from '@/engine/constants';
import { getAbsoluteCells } from '@/engine/board';
import type { Board } from '@/engine/board';
import type { ActivePiece } from '@/engine/types';
import type { GameAction } from '@/engine/types';
import styles from './Board.module.scss';

type BoardProps = {
  board: Board;
  activePiece: ActivePiece | null;
  ghostRow: number | null;
  clearingRows: number[];
  dispatch: React.Dispatch<GameAction>;
};

type CellState = { color: string; isGhost: boolean } | null;

function buildRenderGrid(
  board: Board,
  activePiece: ActivePiece | null,
  ghostRow: number | null,
): CellState[][] {
  const grid: CellState[][] = Array.from({ length: BOARD_HEIGHT }, () =>
    Array<CellState>(BOARD_WIDTH).fill(null),
  );

  for (let r = 0; r < BOARD_HEIGHT; r++) {
    for (let c = 0; c < BOARD_WIDTH; c++) {
      const cell = board[r]?.[c];
      if (cell) {
        const row = grid[r];
        if (row) row[c] = { color: cell.toLowerCase(), isGhost: false };
      }
    }
  }

  if (activePiece) {
    const { type, rotation, row, col } = activePiece;

    if (ghostRow !== null && ghostRow !== row) {
      const ghostCells = getAbsoluteCells(type, rotation, ghostRow, col);
      for (const [gr, gc] of ghostCells) {
        if (gr >= 0 && gr < BOARD_HEIGHT && gc >= 0 && gc < BOARD_WIDTH) {
          const gridRow = grid[gr];
          if (gridRow && !gridRow[gc]) {
            gridRow[gc] = { color: type.toLowerCase(), isGhost: true };
          }
        }
      }
    }

    const activeCells = getAbsoluteCells(type, rotation, row, col);
    for (const [ar, ac] of activeCells) {
      if (ar >= 0 && ar < BOARD_HEIGHT && ac >= 0 && ac < BOARD_WIDTH) {
        const gridRow = grid[ar];
        if (gridRow) gridRow[ac] = { color: type.toLowerCase(), isGhost: false };
      }
    }
  }

  return grid;
}

export function Board({ board, activePiece, ghostRow, clearingRows, dispatch }: BoardProps) {
  const clearingSet = new Set(clearingRows);
  const grid = buildRenderGrid(board, activePiece, ghostRow);

  const onAnimationEnd = useCallback(() => {
    if (clearingRows.length > 0) {
      dispatch({ type: 'CLEAR_ANIMATION_DONE' });
    }
  }, [clearingRows.length, dispatch]);

  return (
    <div className={styles.board} aria-label="Tetris board">
      {grid.map((row, r) => (
        <div
          key={r}
          className={[styles.row, clearingSet.has(r) ? styles.clearing : ''].filter(Boolean).join(' ')}
          onAnimationEnd={clearingSet.has(r) ? onAnimationEnd : undefined}
        >
          {row.map((cell, c) => (
            <div
              key={c}
              className={[
                styles.cell,
                cell ? styles.filled : styles.empty,
                cell?.isGhost ? styles.ghost : '',
              ]
                .filter(Boolean)
                .join(' ')}
              style={
                cell
                  ? {
                      backgroundColor: cell.isGhost
                        ? `var(--tetromino-ghost)`
                        : `var(--tetromino-${cell.color})`,
                      borderColor: cell.isGhost ? 'transparent' : `color-mix(in srgb, var(--tetromino-${cell.color}) 70%, #000 30%)`,
                    }
                  : undefined
              }
            />
          ))}
        </div>
      ))}
    </div>
  );
}
