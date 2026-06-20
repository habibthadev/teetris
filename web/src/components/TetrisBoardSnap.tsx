import styles from './TetrisBoardSnap.module.scss';

type Cell = string | null;

type Props = {
  board: Cell[][];
  width?: number;
};

export function TetrisBoardSnap({ board, width }: Props) {
  const cols = board[0]?.length ?? 10;

  return (
    <div
      className={styles.board}
      style={{
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        ...(width ? { width: `${width}px` } : {}),
      }}
      aria-hidden="true"
    >
      {board.flat().map((cell, i) => (
        <div
          key={i}
          className={[styles.cell, cell ? styles.filled : styles.empty].join(' ')}
          style={cell ? { backgroundColor: `var(--tetromino-${cell})` } : undefined}
        />
      ))}
    </div>
  );
}
