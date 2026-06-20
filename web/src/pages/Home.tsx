import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight01Icon } from '@hugeicons/core-free-icons';
import { TetrisPreview } from '@/components/TetrisPreview';
import { TetrisBoardSnap } from '@/components/TetrisBoardSnap';
import { TetrisGameDemo } from '@/components/TetrisGameDemo';
import { Button } from '@/components/ui/Button';
import styles from './Home.module.scss';

type Cell = string | null;

const CLASSIC_SNAP: Cell[][] = [
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, 'i', 'i', 'i', 'i', null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, 'j', null, null, null, null, null, null, null, null],
  ['j', 'j', 'j', null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, 'o', 'o', null],
  [null, null, null, null, null, null, null, 'o', 'o', null],
  [null, null, 's', 's', null, 'z', 'z', null, null, null],
  [null, 's', 's', null, 'z', 'z', null, null, null, null],
  [null, null, null, 't', null, null, null, null, 'l', null],
  [null, null, 't', 't', 't', null, null, 'l', 'l', 'l'],
  ['i', 'i', 'i', 'i', null, 'o', 'o', null, null, null],
];

const SPRINT_SNAP: Cell[][] = [
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, 'i', 'i', 'i', 'i', null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null, null, null],
  [null, 'o', 'o', null, null, null, null, null, null, null],
  ['s', 's', null, 'j', 'j', 'j', 'l', 'l', 'l', null],
];

const CONTROLS = [
  { k: '←\u00A0→', l: 'Move' },
  { k: '↑', l: 'Rotate' },
  { k: 'Space', l: 'Drop' },
  { k: 'C', l: 'Hold' },
] as const;

const DEMO_FEATURES = [
  { dot: 'var(--tetromino-i)', label: 'Ghost piece projection to landing row' },
  { dot: 'var(--tetromino-s)', label: '7-bag randomization for fair distribution' },
  { dot: 'var(--tetromino-t)', label: 'SRS wall kicks on every rotation' },
  { dot: 'var(--tetromino-l)', label: 'Speed and multiplier scale with level' },
] as const;

export function Home() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.titleWrap}>
            <span className={styles.badge}>SRS · 7-bag · Ghost piece · Lock delay</span>
            <h1 className={styles.title}>
              THE DEFINITIVE<br />TETRIS EXPERIENCE
            </h1>
          </div>
          <p className={styles.tagline}>
            Ghost piece, hold piece, lock delay, and real-time local competition. Score as high as you can, or race 40 lines against the clock.
          </p>
          <div className={styles.cta}>
            <Link to="/game">
              <Button size="lg">PLAY NOW</Button>
            </Link>
          </div>
          <div className={styles.controls}>
            {CONTROLS.map(({ k, l }) => (
              <span key={k} className={styles.controlGroup}>
                <kbd className={styles.kbd}>{k}</kbd>
                <span className={styles.controlLabel}>{l}</span>
              </span>
            ))}
          </div>
        </div>
        <div className={styles.heroVisual} aria-hidden="true">
          <div className={styles.boardFrame}>
            <TetrisPreview />
          </div>
        </div>
      </section>

      <section className={styles.modes}>
        <div className={styles.modesInner}>
          <div className={styles.modesHead}>
            <p className={styles.modesLabel}>TWO WAYS TO PLAY</p>
            <Link to="/rules" className={styles.rulesLink}>
              Full guide
              <HugeiconsIcon icon={ArrowRight01Icon} size={13} strokeWidth={1.5} />
            </Link>
          </div>
          <div className={styles.modesGrid}>
            <div className={styles.modeCard}>
              <div className={styles.modeCardHeader}>
                <span className={styles.modeTag}>CLASSIC</span>
                <span className={styles.modeMeta}>Score as high as possible</span>
              </div>
              <div className={styles.modeBoardWrap}>
                <TetrisBoardSnap board={CLASSIC_SNAP} width={200} />
              </div>
              <div className={styles.modeCardBody}>
                <p className={styles.modeDesc}>
                  Survive the escalating speed. Every 10 lines cleared levels you up — pieces fall faster and the score multiplier grows with each level.
                </p>
                <Link to="/leaderboard" className={styles.modeAction}>
                  View leaderboard
                  <HugeiconsIcon icon={ArrowRight01Icon} size={12} strokeWidth={1.5} />
                </Link>
              </div>
            </div>

            <div className={styles.modeCard}>
              <div className={styles.modeCardHeader}>
                <span className={[styles.modeTag, styles.modeTagSprint].join(' ')}>SPRINT</span>
                <span className={styles.modeMeta}>40 lines, fastest time</span>
              </div>
              <div className={styles.modeBoardWrap}>
                <TetrisBoardSnap board={SPRINT_SNAP} width={160} />
              </div>
              <div className={styles.modeCardBody}>
                <p className={styles.modeDesc}>
                  Clear 40 lines as fast as you can. No level escalation — pure precision and speed. Your best time goes on the local board.
                </p>
                <Link to="/leaderboard" className={styles.modeAction}>
                  View leaderboard
                  <HugeiconsIcon icon={ArrowRight01Icon} size={12} strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.demo}>
        <div className={styles.demoInner}>
          <div className={styles.demoText}>
            <p className={styles.demoEyebrow}>AUTO-PLAYING DEMO</p>
            <h2 className={styles.demoTitle}>
              THE GAME,<br />LIVE ON THE PAGE
            </h2>
            <p className={styles.demoBody}>
              Watch ghost pieces, 7-bag randomization, and line clears happen in real time.
              The same engine that powers your matches plays itself here.
            </p>
            <div className={styles.demoList}>
              {DEMO_FEATURES.map(({ dot, label }) => (
                <div key={label} className={styles.demoListItem}>
                  <span className={styles.demoListDot} style={{ backgroundColor: dot }} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <Link to="/game" className={styles.demoAction}>
              Play now
              <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.5} />
            </Link>
          </div>
          <div className={styles.demoVisual}>
            <TetrisGameDemo />
          </div>
        </div>
      </section>
    </main>
  );
}
