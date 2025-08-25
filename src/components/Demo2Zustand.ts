import { create } from "zustand";

interface CounterState {
  count: number;
  user: { id: number; name: string } | null;
}

interface CounterActions {
  inc: (by?: number) => void;
  setUser: (u: CounterState["user"]) => void;
  reset: () => void;
}

// รวมเป็นชนิดของ Store
type CounterStore = CounterState & CounterActions;

const initialState: CounterState = { count: 0, user: null };

export const useCounter = create<CounterStore>()((set) => ({
  ...initialState,
  inc: (by = 1) => set((s) => ({ count: s.count + by })),
  setUser: (u) => set({ user: u }),
  reset: () => set(initialState), // true = replace ทั้งก้อน
}));
