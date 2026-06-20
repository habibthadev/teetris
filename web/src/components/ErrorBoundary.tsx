import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import styles from './ErrorBoundary.module.scss';

type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
  error: Error | null;
};

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info.componentStack);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className={styles.main}>
          <div className={styles.container}>
            <span className={styles.code}>!</span>
            <h1 className={styles.title}>Something went wrong</h1>
            <p className={styles.desc}>
              An unexpected error occurred. Try reloading the page.
            </p>
            <div className={styles.actions}>
              <Button onClick={this.handleReset}>Try again</Button>
              <Button variant="ghost" onClick={() => window.location.href = '/'}>
                Back to home
              </Button>
            </div>
            {this.state.error && (
              <details className={styles.details}>
                <summary className={styles.summary}>Error details</summary>
                <pre className={styles.pre}>{this.state.error.message}</pre>
              </details>
            )}
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
