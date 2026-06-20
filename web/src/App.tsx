import { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { useSettingsStore } from '@/stores/settings.store';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { useWebVitals } from '@/hooks/useWebVitals';

function ThemeSync() {
  const theme = useSettingsStore((s) => s.theme);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;

    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? 'dark' : 'light');
    }
  }, [theme]);

  return null;
}

export function App() {
  useWebVitals();

  return (
    <ErrorBoundary>
      <ThemeSync />
      <RouterProvider router={router} />
    </ErrorBoundary>
  );
}
