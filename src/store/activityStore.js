import { create } from 'zustand';

export const useActivityStore = create((set) => ({
  activities: [],
  addActivity: (message) =>
    set((state) => ({
      activities: [
        {
          id: Date.now(),
          message,
          timestamp: new Date().toISOString(),
        },
        ...state.activities,
      ].slice(0, 10),
    })),
  clearActivities: () => set({ activities: [] }),
}));