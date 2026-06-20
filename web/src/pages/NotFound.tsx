import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import styles from './NotFound.module.scss';

export function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.main}>
      <div className={styles.container}>
        <span className={styles.code}>404</span>
        <h1 className={styles.title}>Page not found</h1>
        <p className={styles.desc}>The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className={styles.action}>
          <Button>Back to home</Button>
        </Link>
      </div>
    </main>
  );
}
