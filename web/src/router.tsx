import { useEffect, useRef } from 'react';
import { createBrowserRouter, Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Home } from '@/pages/Home';
import { ModeSelect } from '@/pages/ModeSelect';
import { Game } from '@/pages/Game';
import { Leaderboard } from '@/pages/Leaderboard';
import { Rules } from '@/pages/Rules';
import { NotFound } from '@/pages/NotFound';

const PAGE_TITLES: Record<string, string> = {
  '/': 'Tetris',
  '/leaderboard': 'Leaderboard — Tetris',
  '/rules': 'How to Play — Tetris',
  '/game': 'Choose Mode — Tetris',
  '/game/play': 'Play — Tetris',
};

const SITE_URL = 'https://teetris.vercel.app';

const PAGE_DESCRIPTIONS: Record<string, string> = {
  '/': 'Tetris — Classic and Sprint game modes with local leaderboards',
  '/leaderboard': 'View your best Tetris scores and sprint times',
  '/rules': 'Complete Tetris game guide covering pieces, controls, scoring, and modes',
  '/game': 'Choose Classic or Sprint mode and start playing Tetris',
};

const PAGE_OG_IMAGE: Record<string, string> = {
  '/': `${SITE_URL}/og/og-home.webp`,
  '/leaderboard': `${SITE_URL}/og/og-leaderboard.webp`,
  '/rules': `${SITE_URL}/og/og-rules.webp`,
  '/game': `${SITE_URL}/og/og-classic.webp`,
};

function PageTransition() {
  const location = useLocation();
  return (
    <div key={location.pathname} className="page-transition">
      <Outlet />
    </div>
  );
}

function SkipLink() {
  return (
    <a href="#main-content" className="skip-link">
      Skip to main content
    </a>
  );
}

function usePageMeta() {
  const location = useLocation();

  useEffect(() => {
    const title = PAGE_TITLES[location.pathname] ?? 'Tetris';
    document.title = title;

    const desc = PAGE_DESCRIPTIONS[location.pathname] ?? 'Tetris game';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', desc);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', desc);

    const ogImage = document.querySelector('meta[property="og:image"]');
    const ogImagePath = PAGE_OG_IMAGE[location.pathname] ?? `${SITE_URL}/og/og-home.webp`;
    if (ogImage) ogImage.setAttribute('content', ogImagePath);

    const twitterImage = document.querySelector('meta[name="twitter:image"]');
    if (twitterImage) twitterImage.setAttribute('content', ogImagePath);
  }, [location.pathname]);
}

function useScrollToTop() {
  const location = useLocation();
  const prevPath = useRef(location.pathname);
  useEffect(() => {
    if (prevPath.current !== location.pathname) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      prevPath.current = location.pathname;
    }
  }, [location.pathname]);
}

function RootLayout() {
  const location = useLocation();
  usePageMeta();
  useScrollToTop();
  return (
    <>
      <SkipLink />
      <Navbar />
      <div className="layout-content">
        <PageTransition />
      </div>
      <Footer />
    </>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'leaderboard', element: <Leaderboard /> },
      { path: 'rules', element: <Rules /> },
      { path: 'game', element: <ModeSelect /> },
      { path: 'game/play', element: <Game /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
