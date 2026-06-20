import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type ControlScheme = 'arrows' | 'wasd';

type SettingsState = {
  theme: 'light' | 'dark';
  controlScheme: ControlScheme;
  username: string;
  ghostPiece: boolean;
  holdEnabled: boolean;
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
  setControlScheme: (scheme: ControlScheme) => void;
  setUsername: (username: string) => void;
  setGhostPiece: (enabled: boolean) => void;
  setHoldEnabled: (enabled: boolean) => void;
  resetSettings: () => void;
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      theme: 'light',
      controlScheme: 'arrows',
      username: 'Player',
      ghostPiece: true,
      holdEnabled: true,
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set({ theme: get().theme === 'dark' ? 'light' : 'dark' }),
      setControlScheme: (scheme) => set({ controlScheme: scheme }),
      setUsername: (username) => set({ username }),
      setGhostPiece: (enabled) => set({ ghostPiece: enabled }),
      setHoldEnabled: (enabled) => set({ holdEnabled: enabled }),
      resetSettings: () => set({ theme: 'light', controlScheme: 'arrows', username: 'Player', ghostPiece: true, holdEnabled: true }),
    }),
    {
      name: 'tetris-settings',
      partialize: (state) => ({
        theme: state.theme,
        controlScheme: state.controlScheme,
        username: state.username,
        ghostPiece: state.ghostPiece,
        holdEnabled: state.holdEnabled,
      }),
    },
  ),
);
