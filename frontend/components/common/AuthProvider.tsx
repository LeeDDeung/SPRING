"use client";

import type { ReactNode } from "react";
import { useAuthState, AuthContext } from "@/hooks/useAuth";

export function AuthProvider({ children }: { children: ReactNode }) {
  const authState = useAuthState();

  return (
    <AuthContext value={authState}>
      {children}
    </AuthContext>
  );
}
