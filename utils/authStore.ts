import { create } from "zustand";

type UserState = {
  isLoggedIn: boolean;
  shouldCreateAccount: boolean;
  logIn: () => void;
  logOut: () => void;
};

export const useAuthStore = create((set) => ({
  isLoggedIn: false,
  shouldCreateAccount: false,
  logIn: () => {
    set((state: any) => {
      return {
        ...state,
        isLoggedIn: true,
      };
    });
  },
  logOut: () => {
    set((state: any) => {
      return {
        ...state,
        isLoggedIn: false,
      };
    });
  },
}));
