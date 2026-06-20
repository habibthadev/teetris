import styles from './TetrisGameDemo.module.scss';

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
  [null, null, null, null, 'i', null, null, null, null, null],
  [null, null, null, null, 'i', null, null, null, null, null],
  [null, null, null, null, 'i', null, null, null, null, null],
  [null, null, null, null, 'i', null, null, null, null, null],
  [null, null, 'j', 'j', 'j', null, null, null, null, null],
  [null, null, null, 'j', null, null, 'l', 'l', 'l', null],
  [null, null, null, 'l', null, 's', 's', null, null, null],
  [null, null, null, null, 's', 's', null, null, null, null],
  ['o', 'o', null, null, null, 'z', 'z', null, null, null],
  ['o', 'o', 't', 't', 't', 'z', 'z', null, null, null],
  [null, null, null, 't', null, null, null, null, null, null],
];

const NEXT_PIECE = 't';

export function TetrisGameDemo() {
  return (
    <div className={styles.shell} aria-hidden="true">
      <div className={styles.panelLeft}>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Score</span>
          <span className={styles.statValue}>12,400</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Lines</span>
          <span className={styles.statValue}>24</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Level</span>
          <span className={styles.statValue}>3</span>
        </div>
      </div>

      <div className={styles.boardWrap}>
        <div className={styles.board}>
          {BOARD.flat().map((cell, i) => (
            <div
              key={i}
              className={[styles.cell, cell ? styles.filled : styles.empty].join(' ')}
              style={cell ? { backgroundColor: `var(--tetromino-${cell})` } : undefined}
            />
          ))}
        </div>
        <div className={styles.indicator}>
          <span className={styles.indicatorDot} />
          <span>Demo</span>
        </div>
      </div>

      <div className={styles.panelRight}>
        <div className={styles.nextSection}>
          <span className={styles.statLabel}>Next</span>
          <div className={styles.nextBoard}>
            <div className={[styles.nextCell, styles.nextFilled].join(' ')} style={{ '--piece-color': 'var(--tetromino-t)' } as React.CSSProperties} />
            <div className={[styles.nextCell, styles.nextEmpty].join(' ')} />
            <div className={[styles.nextCell, styles.nextEmpty].join(' ')} />
            <div className={[styles.nextCell, styles.nextFilled].join(' ')} style={{ '--piece-color': 'var(--tetromino-t)' } as React.CSSProperties} />
            <div className={[styles.nextCell, styles.nextFilled].join(' ')} style={{ '--piece-color': 'var(--tetromino-t)' } as React.CSSProperties} />
            <div className={[styles.nextCell, styles.nextFilled].join(' ')} style={{ '--piece-color': 'var(--tetromino-t)' } as React.CSSProperties} />
          </div>
        </div>
      </div>
    </div>
  );
}
