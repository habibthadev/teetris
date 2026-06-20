import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type LocalScore = {
  id: string;
  username: string;
  mode: 'classic' | 'sprint';
  score: number;
  lines: number;
  level: number;
  durationMs: number;
  createdAt: string;
};

type ScoresState = {
  scores: LocalScore[];
  addScore: (score: Omit<LocalScore, 'id' | 'createdAt'>) => void;
  clearScores: () => void;
};

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export const useScoresStore = create<ScoresState>()(
  persist(
    (set) => ({
      scores: [],
      addScore: (score) => {
        const entry: LocalScore = {
          ...score,
          id: generateId(),
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ scores: [...state.scores, entry] }));
      },
      clearScores: () => set({ scores: [] }),
    }),
    {
      name: 'tetris-scores',
    },
  ),
);
