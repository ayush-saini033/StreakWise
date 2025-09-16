import { create } from "zustand";

export interface User {
  _id: string;
  name: string;
  email: string;
  avatarUrl: string;
  bio: string;
  location: string;
  followers: string[];
  following: string[];
  createdAt: string;
}

interface UserStore {
  user: User | null;
  getUser: () => User | null;
  setUser: (user: User) => void;
  clearUser: () => void;
  updateUser: (updatedFields: Partial<User>) => void;
}

export const useUserStore = create<UserStore>((set, get) => ({
  user: null,

  getUser: () => get().user,

  setUser: (user) => set({ user }),

  clearUser: () => set({ user: null }),

  updateUser: (updatedFields) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...updatedFields } : null,
    })),
}));
