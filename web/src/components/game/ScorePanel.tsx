import { formatDuration } from '@/engine/scoring';
import { SPRINT_GOAL } from '@/engine/constants';
import type { GameMode } from '@/engine/types';
import styles from './ScorePanel.module.scss';

type ScorePanelProps = {
  mode: GameMode;
  score: number;
  lines: number;
  level: number;
  elapsedMs: number;
  startTime: number | null;
  isPlaying: boolean;
};

export function ScorePanel({ mode, score, lines, level, elapsedMs, startTime, isPlaying }: ScorePanelProps) {
  const liveMs = isPlaying && startTime ? elapsedMs + (Date.now() - startTime) : elapsedMs;

  if (mode === 'sprint') {
    return (
      <div className={styles.panel}>
        <div className={styles.stat}>
          <span className={styles.label}>TIME</span>
          <span className={[styles.value, styles.mono].join(' ')}>{formatDuration(liveMs)}</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.label}>LINES LEFT</span>
          <span className={[styles.value, styles.mono].join(' ')}>{Math.max(0, SPRINT_GOAL - lines)}</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.label}>LINES</span>
          <span className={[styles.value, styles.mono].join(' ')}>{lines}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      <div className={styles.stat}>
        <span className={styles.label}>SCORE</span>
        <span className={[styles.value, styles.mono].join(' ')}>{score.toLocaleString()}</span>
      </div>
      <div className={styles.stat}>
        <span className={styles.label}>LINES</span>
        <span className={[styles.value, styles.mono].join(' ')}>{lines}</span>
      </div>
      <div className={styles.stat}>
        <span className={styles.label}>LEVEL</span>
        <span className={[styles.value, styles.mono].join(' ')}>{level}</span>
      </div>
    </div>
  );
}
