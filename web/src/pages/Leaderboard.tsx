import { useState } from 'react';
import { LeaderboardTable } from '@/components/LeaderboardTable';
import styles from './Leaderboard.module.scss';

type Mode = 'classic' | 'sprint';

export function Leaderboard() {
  const [mode, setMode] = useState<Mode>('classic');

  return (
    <main id="main-content" tabIndex={-1} className={styles.main}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>LEADERBOARD</h1>
          <div className={styles.tabs} role="tablist">
            <button
              role="tab"
              aria-selected={mode === 'classic'}
              className={[styles.tab, mode === 'classic' ? styles.active : ''].filter(Boolean).join(' ')}
              onClick={() => setMode('classic')}
            >
              Classic
            </button>
            <button
              role="tab"
              aria-selected={mode === 'sprint'}
              className={[styles.tab, mode === 'sprint' ? styles.active : ''].filter(Boolean).join(' ')}
              onClick={() => setMode('sprint')}
            >
              Sprint
            </button>
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <LeaderboardTable mode={mode} />
        </div>
      </div>
    </main>
  );
}
