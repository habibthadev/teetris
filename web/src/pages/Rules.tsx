import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowLeft01Icon } from '@hugeicons/core-free-icons';
import styles from './Rules.module.scss';

type PieceKey = 'i' | 'o' | 't' | 's' | 'z' | 'j' | 'l';

const PIECES: { key: PieceKey; name: string; shape: (0 | 1)[][] }[] = [
  {
    key: 'i',
    name: 'I-piece',
    shape: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
  },
  {
    key: 'o',
    name: 'O-piece',
    shape: [
      [1, 1],
      [1, 1],
    ],
  },
  {
    key: 't',
    name: 'T-piece',
    shape: [
      [0, 1, 0],
      [1, 1, 1],
    ],
  },
  {
    key: 's',
    name: 'S-piece',
    shape: [
      [0, 1, 1],
      [1, 1, 0],
    ],
  },
  {
    key: 'z',
    name: 'Z-piece',
    shape: [
      [1, 1, 0],
      [0, 1, 1],
    ],
  },
  {
    key: 'j',
    name: 'J-piece',
    shape: [
      [1, 0, 0],
      [1, 1, 1],
    ],
  },
  {
    key: 'l',
    name: 'L-piece',
    shape: [
      [0, 0, 1],
      [1, 1, 1],
    ],
  },
];

const SCORING_ROWS = [
  { action: 'Single', formula: '100 × Level' },
  { action: 'Double', formula: '300 × Level' },
  { action: 'Triple', formula: '500 × Level' },
  { action: 'Tetris', formula: '800 × Level' },
  { action: 'T-Spin Single', formula: '200 × Level' },
  { action: 'T-Spin Double', formula: '400 × Level' },
  { action: 'Soft Drop', formula: '1 per cell' },
  { action: 'Hard Drop', formula: '2 per cell' },
];

const ARROWS_CONTROLS = [
  { key: '← →', action: 'Move left / right' },
  { key: '↑', action: 'Rotate clockwise' },
  { key: '↓', action: 'Soft drop' },
  { key: 'Space', action: 'Hard drop' },
  { key: 'C', action: 'Hold piece' },
  { key: 'P / Esc', action: 'Pause' },
];

const WASD_CONTROLS = [
  { key: 'A / D', action: 'Move left / right' },
  { key: 'W', action: 'Rotate clockwise' },
  { key: 'S', action: 'Soft drop' },
  { key: 'Space', action: 'Hard drop' },
  { key: 'C', action: 'Hold piece' },
  { key: 'P / Esc', action: 'Pause' },
];

function PieceIllustration({ piece }: { piece: (typeof PIECES)[number] }) {
  const cols = piece.shape[0]!.length;
  return (
    <div className={styles.pieceCard}>
      <div
        className={styles.pieceGrid}
        style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
      >
        {piece.shape.flat().map((cell, i) => (
          <div
            key={i}
            className={[styles.pieceCell, cell ? styles.pieceFilled : styles.pieceEmpty].join(' ')}
            style={cell ? { backgroundColor: `var(--tetromino-${piece.key})` } : undefined}
          />
        ))}
      </div>
      <span className={styles.pieceName}>{piece.name}</span>
    </div>
  );
}

export function Rules() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.main}>
      <div className={styles.container}>
        <div className={styles.topNav}>
          <Link to="/" className={styles.backLink}>
            <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={1.5} />
            Back
          </Link>
        </div>

        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>How to Play</h1>
          <p className={styles.pageSubtitle}>
            Complete game guide covering pieces, controls, scoring, and modes.
          </p>
        </div>

        <div className={styles.grid}>
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>Game Modes</h2>
            <div className={styles.modes}>
              <div className={styles.modeItem}>
                <div className={styles.modeHeader}>
                  <span className={[styles.modeBadge, styles.classic].join(' ')}>Classic</span>
                </div>
                <p className={styles.modeDesc}>
                  Endless play. Pieces fall faster as you level up. Score as high as possible
                  before the board fills. Every 10 lines cleared advances the level.
                </p>
                <ul className={styles.modeFeatures}>
                  <li>Unlimited duration</li>
                  <li>Speed increases per level</li>
                  <li>Score tracked on leaderboard</li>
                </ul>
              </div>
              <div className={styles.modeItem}>
                <div className={styles.modeHeader}>
                  <span className={[styles.modeBadge, styles.sprint].join(' ')}>Sprint</span>
                </div>
                <p className={styles.modeDesc}>
                  Clear 40 lines as fast as possible. Time is your score — lowest time wins.
                  No level progression; piece speed stays constant.
                </p>
                <ul className={styles.modeFeatures}>
                  <li>40-line target</li>
                  <li>Time-based ranking</li>
                  <li>Consistent piece speed</li>
                </ul>
              </div>
            </div>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>Tetrominoes</h2>
            <p className={styles.cardDesc}>
              7 unique pieces, each randomly distributed via the 7-bag algorithm — every piece
              appears exactly once before any repeats.
            </p>
            <div className={styles.pieces}>
              {PIECES.map((piece) => (
                <PieceIllustration key={piece.key} piece={piece} />
              ))}
            </div>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>Scoring</h2>
            <p className={styles.cardDesc}>
              Points scale with your current level. Chain multiple line clears for maximum impact.
            </p>
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th className={styles.th}>Action</th>
                    <th className={[styles.th, styles.right].join(' ')}>Points</th>
                  </tr>
                </thead>
                <tbody>
                  {SCORING_ROWS.map((row) => (
                    <tr key={row.action} className={styles.tr}>
                      <td className={styles.td}>{row.action}</td>
                      <td className={[styles.td, styles.right, styles.mono].join(' ')}>
                        {row.formula}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>Controls</h2>
            <div className={styles.controlSets}>
              <div>
                <h3 className={styles.controlScheme}>Arrow Keys</h3>
                <div className={styles.controlList}>
                  {ARROWS_CONTROLS.map((c) => (
                    <div key={c.key} className={styles.controlRow}>
                      <kbd className={styles.kbd}>{c.key}</kbd>
                      <span className={styles.controlAction}>{c.action}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className={styles.controlScheme}>WASD</h3>
                <div className={styles.controlList}>
                  {WASD_CONTROLS.map((c) => (
                    <div key={c.key} className={styles.controlRow}>
                      <kbd className={styles.kbd}>{c.key}</kbd>
                      <span className={styles.controlAction}>{c.action}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>Game Mechanics</h2>
            <div className={styles.mechanics}>
              {[
                {
                  title: 'Ghost Piece',
                  desc: 'A translucent preview shows exactly where your piece will land. Use it to plan placements precisely.',
                },
                {
                  title: 'Hold Piece',
                  desc: 'Store one piece for later using C. Swap once per lock — a held piece cannot be swapped again until the next piece locks.',
                },
                {
                  title: 'Lock Delay',
                  desc: '500ms after touching the floor before locking. You can move or rotate up to 15 times to adjust position.',
                },
                {
                  title: 'SRS Rotation',
                  desc: 'Super Rotation System with standard wall kicks allows pieces to rotate against walls and other pieces.',
                },
                {
                  title: '7-Bag Randomizer',
                  desc: 'Each piece appears exactly once per set of 7. Preview the next piece to plan ahead.',
                },
                {
                  title: 'T-Spin',
                  desc: 'Rotate a T-piece into a tight space to score T-Spin bonus points. Detected via the 3-corner rule.',
                },
              ].map((m) => (
                <div key={m.title} className={styles.mechanic}>
                  <h3 className={styles.mechanicTitle}>{m.title}</h3>
                  <p className={styles.mechanicDesc}>{m.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
