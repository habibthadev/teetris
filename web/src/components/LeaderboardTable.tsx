import { useMemo } from 'react';
import { useScoresStore } from '@/stores/scores.store';
import { formatDuration } from '@/engine/scoring';
import styles from './LeaderboardTable.module.scss';

function computeLeaderboard(
  scores: { mode: string; score: number; lines: number; level: number; durationMs: number; createdAt: string }[],
  mode: 'classic' | 'sprint',
  limit = 10,
) {
  const modeScores = scores.filter((s) => s.mode === mode);
  const sorted =
    mode === 'classic'
      ? [...modeScores].sort((a, b) => b.score - a.score)
      : [...modeScores].sort((a, b) => a.durationMs - b.durationMs);
  return sorted.slice(0, limit);
}

type LeaderboardTableProps = {
  mode: 'classic' | 'sprint';
};

export function LeaderboardTable({ mode }: LeaderboardTableProps) {
  const scores = useScoresStore((state) => state.scores);
  const data = useMemo(() => computeLeaderboard(scores, mode), [scores, mode]);

  if (data.length === 0) {
    return (
      <div className={styles.state}>
        <p className={styles.empty}>No scores yet. Play a game to set one!</p>
      </div>
    );
  }

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th className={styles.th}>#</th>
          <th className={styles.th}>Date</th>
          {mode === 'classic' ? (
            <>
              <th className={[styles.th, styles.right].join(' ')}>Score</th>
              <th className={[styles.th, styles.right].join(' ')}>Lines</th>
              <th className={[styles.th, styles.right].join(' ')}>Level</th>
            </>
          ) : (
            <>
              <th className={[styles.th, styles.right].join(' ')}>Time</th>
              <th className={[styles.th, styles.right].join(' ')}>Lines</th>
            </>
          )}
        </tr>
      </thead>
      <tbody>
        {data.map((entry, i) => (
          <tr key={`${entry.createdAt}-${i}`} className={[styles.tr, styles.trAnimate, i === 0 ? styles.first : ''].filter(Boolean).join(' ')}>
            <td className={styles.td}>
              <span className={[styles.rank, i < 3 ? styles.top : ''].join(' ')}>
                {i + 1}
              </span>
            </td>
            <td className={styles.td}>
              {new Date(entry.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
            </td>
            {mode === 'classic' ? (
              <>
                <td className={[styles.td, styles.right, styles.mono].join(' ')}>
                  {entry.score.toLocaleString()}
                </td>
                <td className={[styles.td, styles.right, styles.mono].join(' ')}>
                  {entry.lines}
                </td>
                <td className={[styles.td, styles.right, styles.mono].join(' ')}>
                  {entry.level}
                </td>
              </>
            ) : (
              <>
                <td className={[styles.td, styles.right, styles.mono].join(' ')}>
                  {formatDuration(entry.durationMs)}
                </td>
                <td className={[styles.td, styles.right, styles.mono].join(' ')}>
                  {entry.lines}
                </td>
              </>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
