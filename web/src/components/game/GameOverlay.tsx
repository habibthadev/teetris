import { useState } from 'react';
import { useScoresStore } from '@/stores/scores.store';
import { useSettingsStore } from '@/stores/settings.store';
import { formatDuration } from '@/engine/scoring';
import { Button } from '@/components/ui/Button';
import type { GamePhase } from '@/engine/types';
import type { GameMode } from '@/engine/types';
import styles from './GameOverlay.module.scss';

type GameOverlayProps = {
  phase: GamePhase;
  mode: GameMode;
  score: number;
  lines: number;
  level: number;
  elapsedMs: number;
  onResume: () => void;
  onRestart: () => void;
  onHome: () => void;
};

export function GameOverlay({
  phase,
  mode,
  score,
  lines,
  level,
  elapsedMs,
  onResume,
  onRestart,
  onHome,
}: GameOverlayProps) {
  const username = useSettingsStore((s) => s.username);
  const addScore = useScoresStore((s) => s.addScore);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    addScore({
      username,
      mode,
      score,
      lines,
      level,
      durationMs: elapsedMs,
    });
    setSubmitted(true);
  };

  if (phase === 'paused') {
    return (
      <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="Game paused">
        <div className={styles.card}>
          <h2 className={styles.title}>PAUSED</h2>
          <p className={styles.subtitle}>Press Esc or P to resume</p>
          <div className={styles.actions}>
            <Button onClick={onResume} size="lg" fullWidth>
              Resume
            </Button>
            <Button variant="ghost" onClick={onHome} size="md" fullWidth>
              Quit to menu
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'game_over') {
    return (
      <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="Game over">
        <div className={styles.card}>
          <h2 className={styles.title}>GAME OVER</h2>
          <div className={styles.stats}>
            {mode === 'classic' ? (
              <>
                <div className={styles.statRow}>
                  <span className={styles.statLabel}>Score</span>
                  <span className={styles.statValue}>{score.toLocaleString()}</span>
                </div>
                <div className={styles.statRow}>
                  <span className={styles.statLabel}>Lines</span>
                  <span className={styles.statValue}>{lines}</span>
                </div>
                <div className={styles.statRow}>
                  <span className={styles.statLabel}>Level</span>
                  <span className={styles.statValue}>{level}</span>
                </div>
              </>
            ) : (
              <>
                <div className={styles.statRow}>
                  <span className={styles.statLabel}>Time</span>
                  <span className={styles.statValue}>{formatDuration(elapsedMs)}</span>
                </div>
                <div className={styles.statRow}>
                  <span className={styles.statLabel}>Lines</span>
                  <span className={styles.statValue}>{lines}</span>
                </div>
              </>
            )}
          </div>
          <div className={styles.actions}>
            <Button onClick={submitted ? undefined : handleSubmit} size="md" fullWidth disabled={submitted}>
              {submitted ? 'Score saved!' : 'Save Score'}
            </Button>
            <Button onClick={onRestart} variant="secondary" size="md" fullWidth>
              Play Again
            </Button>
            <Button variant="ghost" onClick={onHome} size="md" fullWidth>
              Menu
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
