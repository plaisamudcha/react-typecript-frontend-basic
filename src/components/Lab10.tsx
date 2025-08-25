import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UiState {
  theme: 'light' | 'dark';
  user: {
    id: number;
    name: string;
  } | null
}

interface UiAction {
  toggleTheme: () => void;
  login: () => void;
  logout: () => void;
  reset: () => void;
}

type UiStore = UiState & UiAction;

const UiInitial: UiState = {theme:'light',user:null}

export const useUi = create<UiStore>()(persist((set) => ({
  ...UiInitial,
  toggleTheme: () =>
    set((s) => ({ theme: s.theme === "light" ? "dark" : "light" })),
  login: () => set({ user: { id: 1, name: "Alice" } }),
  logout: () => set({ user: null }),
  reset: () => set(UiInitial),
}),{
  name: 'theme-store',
  partialize: (s) => ({theme: s.theme})
}));
