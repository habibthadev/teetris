import { useState } from 'react';
import { Dialog } from '@/components/ui/Dialog';
import { useSettingsStore } from '@/stores/settings.store';
import { useScoresStore } from '@/stores/scores.store';
import styles from './SettingsDialog.module.scss';

type Props = {
  open: boolean;
  onClose: () => void;
};

export function SettingsDialog({ open, onClose }: Props) {
  const username = useSettingsStore((s) => s.username);
  const setUsername = useSettingsStore((s) => s.setUsername);
  const controlScheme = useSettingsStore((s) => s.controlScheme);
  const setControlScheme = useSettingsStore((s) => s.setControlScheme);
  const ghostPiece = useSettingsStore((s) => s.ghostPiece);
  const setGhostPiece = useSettingsStore((s) => s.setGhostPiece);
  const holdEnabled = useSettingsStore((s) => s.holdEnabled);
  const setHoldEnabled = useSettingsStore((s) => s.setHoldEnabled);
  const resetSettings = useSettingsStore((s) => s.resetSettings);
  const clearScores = useScoresStore((s) => s.clearScores);
  const scoresCount = useScoresStore((s) => s.scores.length);

  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [cleared, setCleared] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  const handleClearScores = () => {
    clearScores();
    setCleared(true);
    setConfirmClear(false);
    setTimeout(() => setCleared(false), 2000);
  };

  const handleResetSettings = () => {
    resetSettings();
    setResetDone(true);
    setConfirmReset(false);
    setTimeout(() => setResetDone(false), 2000);
  };

  return (
    <Dialog open={open} onClose={onClose} title="Settings">
      <div className={styles.sections}>
        <section className={styles.section}>
          <h3 className={styles.sectionLabel}>Player</h3>
          <div className={styles.row}>
            <label htmlFor="settings-name" className={styles.rowLabel}>Name</label>
            <input
              id="settings-name"
              className={styles.nameInput}
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Player"
              maxLength={20}
            />
          </div>
        </section>

        <section className={styles.section}>
          <h3 className={styles.sectionLabel}>Controls</h3>
          <div className={styles.row}>
            <span className={styles.rowLabel}>Key layout</span>
            <div className={styles.toggle}>
              <button
                className={[styles.toggleOption, controlScheme === 'arrows' ? styles.active : ''].join(' ')}
                onClick={() => setControlScheme('arrows')}
              >
                Arrows
              </button>
              <button
                className={[styles.toggleOption, controlScheme === 'wasd' ? styles.active : ''].join(' ')}
                onClick={() => setControlScheme('wasd')}
              >
                WASD
              </button>
            </div>
          </div>
          <div className={styles.hint}>
            {controlScheme === 'arrows'
              ? 'Left/Right to move \u00b7 Up to rotate \u00b7 Down to soft drop \u00b7 Space to hard drop'
              : 'A/D to move \u00b7 W to rotate \u00b7 S to soft drop \u00b7 Space to hard drop'}
          </div>
        </section>

        <section className={styles.section}>
          <h3 className={styles.sectionLabel}>Gameplay</h3>
          <div className={styles.row}>
            <span className={styles.rowLabel}>Ghost piece</span>
            <button
              className={[styles.toggleSingle, ghostPiece ? styles.active : ''].join(' ')}
              onClick={() => setGhostPiece(!ghostPiece)}
              aria-label="Toggle ghost piece"
            >
              {ghostPiece ? 'On' : 'Off'}
            </button>
          </div>
          <div className={styles.row}>
            <span className={styles.rowLabel}>Hold piece</span>
            <button
              className={[styles.toggleSingle, holdEnabled ? styles.active : ''].join(' ')}
              onClick={() => setHoldEnabled(!holdEnabled)}
              aria-label="Toggle hold piece"
            >
              {holdEnabled ? 'On' : 'Off'}
            </button>
          </div>
        </section>

        <section className={styles.section}>
          <h3 className={styles.sectionLabel}>Data</h3>

          <div className={styles.row}>
            <span className={styles.rowLabel}>Clear scores</span>
            <div className={styles.actionSlot}>
              <div aria-hidden={confirmClear ? true : undefined} className={!confirmClear ? styles.actionVisible : styles.actionHidden}>
                <button
                  className={styles.dangerBtn}
                  onClick={() => setConfirmClear(true)}
                  disabled={scoresCount === 0}
                >
                  {scoresCount === 0 ? 'Empty' : `Clear (${scoresCount})`}
                </button>
              </div>
              <div aria-hidden={!confirmClear ? true : undefined} className={confirmClear ? styles.actionVisible : styles.actionHidden}>
                <div className={styles.confirmRow}>
                  <span className={styles.confirmText}>Sure?</span>
                  <button className={styles.dangerBtn} onClick={handleClearScores}>Yes</button>
                  <button className={styles.cancelBtn} onClick={() => setConfirmClear(false)}>No</button>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.statusSlot}>
            <p className={[styles.statusMsg, cleared ? styles.statusVisible : ''].filter(Boolean).join(' ')}>Scores cleared</p>
          </div>

          <div className={styles.row}>
            <span className={styles.rowLabel}>Reset settings</span>
            <div className={styles.actionSlot}>
              <div aria-hidden={confirmReset ? true : undefined} className={!confirmReset ? styles.actionVisible : styles.actionHidden}>
                <button className={styles.dangerBtn} onClick={() => setConfirmReset(true)}>Reset</button>
              </div>
              <div aria-hidden={!confirmReset ? true : undefined} className={confirmReset ? styles.actionVisible : styles.actionHidden}>
                <div className={styles.confirmRow}>
                  <span className={styles.confirmText}>Sure?</span>
                  <button className={styles.dangerBtn} onClick={handleResetSettings}>Yes</button>
                  <button className={styles.cancelBtn} onClick={() => setConfirmReset(false)}>No</button>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.statusSlot}>
            <p className={[styles.statusMsg, resetDone ? styles.statusVisible : ''].filter(Boolean).join(' ')}>Settings reset</p>
          </div>
        </section>
      </div>
    </Dialog>
  );
}
