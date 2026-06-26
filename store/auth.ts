import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Organization, User, UserRole } from "@/types";

interface AuthState {
  user: User | null;
  organization: Organization | null;
  role: UserRole | null;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setOrganization: (org: Organization | null) => void;
  setRole: (role: UserRole | null) => void;
  setLoading: (loading: boolean) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      organization: null,
      role: null,
      isLoading: false,
      setUser: (user) => set({ user }),
      setOrganization: (organization) => set({ organization }),
      setRole: (role) => set({ role }),
      setLoading: (isLoading) => set({ isLoading }),
      clearAuth: () => set({ user: null, organization: null, role: null }),
    }),
    { name: "architrack-auth" }
  )
);
