import { Link } from 'react-router-dom';
import styles from './Footer.module.scss';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Link to="/" className={styles.brandName}>TETRIS</Link>
        </div>
        <nav className={styles.nav} aria-label="Footer navigation">
          <Link to="/leaderboard" className={styles.navLink}>Leaderboard</Link>
          <Link to="/rules" className={styles.navLink}>How to Play</Link>
          <Link to="/game" className={styles.navLink}>Play</Link>
        </nav>
      </div>
      <p className={styles.credit}>
        Built by <a href="https://habibthadev.tech" target="_blank" rel="noopener noreferrer">habibthadev</a>
      </p>
    </footer>
  );
}
