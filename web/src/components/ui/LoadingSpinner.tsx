import styles from './LoadingSpinner.module.scss';

type LoadingSpinnerProps = {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
};

export function LoadingSpinner({ size = 'md', label = 'Loading…' }: LoadingSpinnerProps) {
  return (
    <div className={[styles.container, styles[size]].join(' ')} role="status" aria-label={label}>
      <div className={styles.ring} />
    </div>
  );
}
