import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { Menu01Icon, Cancel01Icon, Settings01Icon } from '@hugeicons/core-free-icons';
import { useSettingsStore } from '@/stores/settings.store';
import { Button } from '@/components/ui/Button';
import { SettingsDialog } from '@/components/SettingsDialog';
import styles from './Navbar.module.scss';

const NAV_LINKS = [
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/rules', label: 'How to Play' },
] as const;

export function Navbar() {
  const username = useSettingsStore((s) => s.username);
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const isPlaying = location.pathname === '/game/play';
  const isGameRoute = location.pathname.startsWith('/game');

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (menuOpen && !el.open) {
      el.showModal();
    } else if (!menuOpen && el.open) {
      el.close();
    }
  }, [menuOpen]);

  const isActive = (to: string) => location.pathname === to || location.pathname.startsWith(to + '/');

  return (
    <>
      <header className={styles.header}>
        <nav className={styles.nav}>
          <Link to={isPlaying ? '/game/play' : '/'} className={styles.logo} aria-label="Tetris home">
            TETRIS
          </Link>

          <div className={styles.links}>
            {NAV_LINKS.map(({ to, label }) => (
              <Link
                key={to}
                to={isPlaying ? '/game/play' : to}
                className={[styles.link, isActive(to) ? styles.linkActive : '', isPlaying ? styles.linkDisabled : ''].filter(Boolean).join(' ')}
                onClick={isPlaying ? (e) => e.preventDefault() : undefined}
                tabIndex={isPlaying ? -1 : 0}
                aria-disabled={isPlaying}
              >
                {label}
              </Link>
            ))}
          </div>

          <div className={styles.actions}>
            <button
              className={styles.iconBtn}
              onClick={() => setSettingsOpen(true)}
              aria-label="Open settings"
            >
              <HugeiconsIcon icon={Settings01Icon} size={18} strokeWidth={1.5} />
            </button>

            <div className={styles.sep} aria-hidden="true" />

            <div className={styles.desktopAuth}>
              <span className={styles.username}>{username}</span>
              <Button
                size="sm"
                onClick={() => void navigate(isGameRoute ? '/game/play' : '/game')}
              >
                {isGameRoute ? 'In game' : 'Play'}
              </Button>
            </div>

            <button
              className={styles.hamburger}
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <HugeiconsIcon icon={Menu01Icon} size={20} strokeWidth={1.5} />
            </button>
          </div>
        </nav>
      </header>

      <dialog ref={dialogRef} className={styles.mobileDialog} onClose={() => setMenuOpen(false)}>
        <div className={styles.mobileDialogInner}>
          <div className={styles.mobileDialogHeader}>
            <span className={styles.mobileDialogTitle}>Menu</span>
            <button
              className={styles.mobileDialogClose}
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              <HugeiconsIcon icon={Cancel01Icon} size={20} strokeWidth={1.5} />
            </button>
          </div>

          <nav className={styles.mobileDialogNav}>
            {NAV_LINKS.map(({ to, label }) => (
              <Link
                key={to}
                to={isPlaying ? '/game/play' : to}
                className={[styles.mobileLink, isActive(to) ? styles.mobileLinkActive : '', isPlaying ? styles.mobileLinkDisabled : ''].filter(Boolean).join(' ')}
                onClick={isPlaying ? (e) => e.preventDefault() : () => setMenuOpen(false)}
                tabIndex={isPlaying ? -1 : 0}
                aria-disabled={isPlaying}
              >
                {label}
              </Link>
            ))}
            <span className={styles.mobileLinkUser}>{username}</span>
          </nav>

          <div className={styles.mobileDialogActions}>
            <button
              className={styles.mobileIconRow}
              onClick={() => {
                setMenuOpen(false);
                setSettingsOpen(true);
              }}
            >
              <HugeiconsIcon icon={Settings01Icon} size={16} strokeWidth={1.5} />
              Settings
            </button>
            <Button size="sm" fullWidth onClick={() => { setMenuOpen(false); void navigate('/game'); }}>
              {isGameRoute ? 'In game' : 'Play'}
            </Button>
          </div>
        </div>
      </dialog>

      <SettingsDialog open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
}
