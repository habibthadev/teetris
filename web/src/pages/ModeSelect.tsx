import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight01Icon, ArrowLeft01Icon } from '@hugeicons/core-free-icons';
import { useScoresStore } from '@/stores/scores.store';
import type { LocalScore } from '@/stores/scores.store';
import { formatDuration } from '@/engine/scoring';
import { Button } from '@/components/ui/Button';
import styles from './ModeSelect.module.scss';

function getBest(scores: LocalScore[], mode: 'classic' | 'sprint') {
  const modeScores = scores.filter((s) => s.mode === mode);
  if (modeScores.length === 0) return undefined;
  return mode === 'classic'
    ? modeScores.reduce((best, curr) => (curr.score > best.score ? curr : best))
    : modeScores.reduce((best, curr) => (curr.durationMs < best.durationMs ? curr : best));
}

export function ModeSelect() {
  const navigate = useNavigate();
  const scores = useScoresStore((state) => state.scores);
  const classicBest = useMemo(() => getBest(scores, 'classic'), [scores]);
  const sprintBest = useMemo(() => getBest(scores, 'sprint'), [scores]);

  const handleSelect = (mode: 'classic' | 'sprint') => {
    void navigate('/game/play', { state: { mode } });
  };

  return (
    <main id="main-content" tabIndex={-1} className={styles.main}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>CHOOSE MODE</h1>
          <p className={styles.subtitle}>Select a game mode to start playing.</p>
        </div>
        <div className={styles.modes}>
          <button
            className={styles.modeCard}
            onClick={() => handleSelect('classic')}
          >
            <div className={styles.modeHeader}>
              <h2 className={styles.modeName}>CLASSIC</h2>
              <p className={styles.modeDesc}>Endless play. Score as high as you can before the board fills.</p>
            </div>
            <div className={styles.best}>
              <span className={styles.bestLabel}>{classicBest ? 'Your best' : '\u00A0'}</span>
              {classicBest && <span className={styles.bestValue}>{classicBest.score.toLocaleString()}</span>}
            </div>
            <div className={styles.modeFooter}>
              <span className={styles.startHint}>
                Play
                <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.5} />
              </span>
            </div>
          </button>

          <button
            className={styles.modeCard}
            onClick={() => handleSelect('sprint')}
          >
            <div className={styles.modeHeader}>
              <h2 className={styles.modeName}>SPRINT</h2>
              <p className={styles.modeDesc}>Clear 40 lines as fast as possible. Time is the score.</p>
            </div>
            <div className={styles.best}>
              <span className={styles.bestLabel}>{sprintBest ? 'Your best' : '\u00A0'}</span>
              {sprintBest && <span className={styles.bestValue}>{formatDuration(sprintBest.durationMs)}</span>}
            </div>
            <div className={styles.modeFooter}>
              <span className={styles.startHint}>
                Play
                <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.5} />
              </span>
            </div>
          </button>
        </div>
        <Button variant="ghost" size="sm" onClick={() => void navigate('/')}>
          <HugeiconsIcon icon={ArrowLeft01Icon} size={14} strokeWidth={1.5} />
          Back
        </Button>
      </div>
    </main>
  );
}
