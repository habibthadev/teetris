import styles from './TetrisPreview.module.scss';

const ROWS = 20;
const COLS = 10;

const BOARD: (string | null)[][] = [
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, 'j', null, null, null, null, null, null, null],
  [null, 'j', 'j', 'j', null, null, null, null, null, null],
  ['l', 'l', null, null, null, 'z', 'z', null, null, null],
  ['o', 'o', 's', 's', null, 'z', 'z', 't', 't', 't'],
];

export function TetrisPreview() {
  return (
    <div
      className={styles.board}
      style={{
        gridTemplateColumns: `repeat(${COLS}, 1fr)`,
        gridTemplateRows: `repeat(${ROWS}, 1fr)`,
      }}
      aria-hidden="true"
    >
      {BOARD.flat().map((cell, i) => (
        <div
          key={i}
          className={[styles.cell, cell ? styles.filled : styles.empty].join(' ')}
          style={cell ? { backgroundColor: `var(--tetromino-${cell})` } : undefined}
        />
      ))}
    </div>
  );
}
