import { useEffect } from 'react';
import { onCLS, onLCP, onINP, onFCP, onTTFB } from 'web-vitals';

type VitalMetric = {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
};

function rateCLS(v: number): VitalMetric['rating'] {
  if (v <= 0.1) return 'good';
  if (v <= 0.25) return 'needs-improvement';
  return 'poor';
}

function rateLCP(v: number): VitalMetric['rating'] {
  if (v <= 2500) return 'good';
  if (v <= 4000) return 'needs-improvement';
  return 'poor';
}

function rateINP(v: number): VitalMetric['rating'] {
  if (v <= 200) return 'good';
  if (v <= 500) return 'needs-improvement';
  return 'poor';
}

function rateFCP(v: number): VitalMetric['rating'] {
  if (v <= 1800) return 'good';
  if (v <= 3000) return 'needs-improvement';
  return 'poor';
}

function rateTTFB(v: number): VitalMetric['rating'] {
  if (v <= 800) return 'good';
  if (v <= 1800) return 'needs-improvement';
  return 'poor';
}

const RATERS: Record<string, (v: number) => VitalMetric['rating']> = {
  CLS: rateCLS,
  LCP: rateLCP,
  INP: rateINP,
  FCP: rateFCP,
  TTFB: rateTTFB,
};

function logMetric(name: string, value: number) {
  const rating = RATERS[name]?.(value) ?? 'needs-improvement';
  const icon = rating === 'good' ? '\u2705' : rating === 'needs-improvement' ? '\u26A0\uFE0F' : '\u274C';

  if (import.meta.env.DEV) {
    console.log(
      `%c${icon} ${name}: %c${metricDisplay(name, value)} %c(${rating})`,
      'font-weight:bold',
      'font-weight:bold;font-family:monospace',
      'color:#888',
    );
  }

  if (import.meta.env.PROD) {
    // Send to analytics endpoint if configured
    // navigator.sendBeacon('/analytics/vitals', JSON.stringify({ name, value, rating }));
  }
}

function metricDisplay(name: string, value: number): string {
  if (name === 'CLS') return value.toFixed(3);
  return `${Math.round(value)} ms`;
}

export function useWebVitals() {
  useEffect(() => {
    onCLS((m) => logMetric('CLS', m.value));
    onLCP((m) => logMetric('LCP', m.value));
    onINP((m) => logMetric('INP', m.value));
    onFCP((m) => logMetric('FCP', m.value));
    onTTFB((m) => logMetric('TTFB', m.value));
  }, []);
}
