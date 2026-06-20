import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useGameEngine } from '@/hooks/useGameEngine';
import { useGameControls } from '@/hooks/useGameControls';
import { useTouchControls } from '@/hooks/useTouchControls';
import { useSettingsStore } from '@/stores/settings.store';
import { Board } from '@/components/game/Board';
import { MiniBoard } from '@/components/game/MiniBoard';
import { ScorePanel } from '@/components/game/ScorePanel';
import { GameOverlay } from '@/components/game/GameOverlay';
import { TouchControls } from '@/components/game/TouchControls';
import styles from './Game.module.scss';

export function Game() {
  const location = useLocation();
  const navigate = useNavigate();
  const controlScheme = useSettingsStore((s) => s.controlScheme);
  const ghostPiece = useSettingsStore((s) => s.ghostPiece);
  const holdEnabled = useSettingsStore((s) => s.holdEnabled);
  const mode = ((location.state as { mode?: string } | null)?.mode ?? 'classic') as 'classic' | 'sprint';

  const { state, dispatch, start, reset } = useGameEngine();
  const boardContainerRef = useRef<HTMLDivElement | null>(null);

  useGameControls({ dispatch, phase: state.phase, controlScheme, holdEnabled });
  useTouchControls({ dispatch, phase: state.phase, containerRef: boardContainerRef });

  useEffect(() => {
    start(mode);
    return () => {
      reset();
    };
  }, []);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (state.phase === 'playing') {
        e.preventDefault();
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [state.phase]);

  const handleRestart = () => {
    reset();
    setTimeout(() => start(mode), 0);
  };

  const handleHome = () => {
    reset();
    void navigate('/game');
  };

  const isPlaying = state.phase === 'playing';
  const isPaused = state.phase === 'paused';
  const isOver = state.phase === 'game_over';

  return (
    <main id="main-content" tabIndex={-1} className={styles.main}>
      <div className={styles.mobileTopBar}>
        <div className={[styles.mobileTopHold, !holdEnabled ? styles.hidden : ''].filter(Boolean).join(' ')}>
          <MiniBoard piece={state.holdPiece} size="sm" />
        </div>
        <div className={styles.mobileTopStats}>
          <div className={styles.mobileTopStat}>
            <span className={styles.mobileTopLabel}>Score</span>
            <span className={styles.mobileTopValue}>{state.score.toLocaleString()}</span>
          </div>
          <div className={styles.mobileTopStat}>
            <span className={styles.mobileTopLabel}>Level</span>
            <span className={styles.mobileTopValue}>{state.level}</span>
          </div>
          <div className={styles.mobileTopStat}>
            <span className={styles.mobileTopLabel}>Lines</span>
            <span className={styles.mobileTopValue}>{state.lines}</span>
          </div>
        </div>
        <button
          className={styles.mobileTopPause}
          onClick={() => dispatch({ type: isPaused ? 'RESUME' : 'PAUSE' })}
          aria-label={isPaused ? 'Resume game' : 'Pause game'}
        >
          {isPaused ? 'Resume' : 'Pause'}
        </button>
      </div>

      <div className={styles.layout}>
        <aside className={styles.leftPanel}>
          <div className={[styles.panelSection, !holdEnabled ? styles.hidden : ''].filter(Boolean).join(' ')}>
            <p className={styles.panelLabel}>HOLD</p>
            <MiniBoard piece={state.holdPiece} />
          </div>
          <div className={styles.panelSection}>
            <ScorePanel
              mode={mode}
              score={state.score}
              lines={state.lines}
              level={state.level}
              elapsedMs={state.elapsedMs}
              startTime={state.startTime}
              isPlaying={isPlaying}
            />
          </div>
          <div className={styles.panelSection}>
            <button
              className={styles.pauseBtn}
              onClick={() => dispatch({ type: isPaused ? 'RESUME' : 'PAUSE' })}
              aria-label={isPaused ? 'Resume game' : 'Pause game'}
            >
              {isPaused ? 'Resume' : 'Pause'}
            </button>
          </div>
        </aside>

        <div className={styles.boardWrapper} ref={boardContainerRef}>
          <Board
            board={state.board}
            activePiece={state.activePiece}
            ghostRow={ghostPiece ? state.ghostRow : null}
            clearingRows={state.clearingRows}
            dispatch={dispatch}
          />
          {(isPaused || isOver) && (
            <GameOverlay
              phase={state.phase}
              mode={mode}
              score={state.score}
              lines={state.lines}
              level={state.level}
              elapsedMs={state.elapsedMs}
              onResume={() => dispatch({ type: 'RESUME' })}
              onRestart={handleRestart}
              onHome={handleHome}
            />
          )}
        </div>

        <aside className={styles.rightPanel}>
          <div className={styles.panelSection}>
            <p className={styles.panelLabel}>NEXT</p>
            <div className={styles.nextList}>
              {state.nextPieces.map((piece, i) => (
                <MiniBoard key={`${piece}-${i}`} piece={piece} size={i === 0 ? 'md' : 'sm'} />
              ))}
            </div>
          </div>
        </aside>
      </div>

      <TouchControls dispatch={dispatch} />
    </main>
  );
}
