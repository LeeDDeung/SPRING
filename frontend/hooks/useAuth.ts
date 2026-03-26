"use client";

import { useState, useEffect, useCallback, createContext, useContext } from "react";
import type { UserInfo } from "@/types/auth";
import { loginUser, registerUser, googleLogin as googleLoginApi, getMe } from "@/lib/auth-api";

interface AuthContextValue {
  user: UserInfo | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, nickname: string) => Promise<void>;
  googleLogin: (idToken: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  login: async () => {},
  register: async () => {},
  googleLogin: async () => {},
  logout: () => {},
});

export function useAuthState(): AuthContextValue {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (token) {
      getMe(token)
        .then((u) => {
          setUser(u);
          // Sync session_id for backward compatibility
          localStorage.setItem("session_id", u.session_id);
          localStorage.setItem("nickname", u.nickname);
        })
        .catch(() => {
          // Token expired or invalid
          localStorage.removeItem("auth_token");
          localStorage.removeItem("session_id");
          localStorage.removeItem("nickname");
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const res = await loginUser({ email, password });
    localStorage.setItem("auth_token", res.access_token);
    localStorage.setItem("session_id", res.user.session_id);
    localStorage.setItem("nickname", res.user.nickname);
    setUser(res.user);
  }, []);

  const register = useCallback(async (email: string, password: string, nickname: string) => {
    const res = await registerUser({ email, password, nickname });
    localStorage.setItem("auth_token", res.access_token);
    localStorage.setItem("session_id", res.user.session_id);
    localStorage.setItem("nickname", res.user.nickname);
    setUser(res.user);
  }, []);

  const googleLogin = useCallback(async (idToken: string) => {
    const res = await googleLoginApi(idToken);
    localStorage.setItem("auth_token", res.access_token);
    localStorage.setItem("session_id", res.user.session_id);
    localStorage.setItem("nickname", res.user.nickname);
    setUser(res.user);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("session_id");
    localStorage.removeItem("nickname");
    setUser(null);
  }, []);

  return { user, loading, login, register, googleLogin, logout };
}

export function useAuth() {
  return useContext(AuthContext);
}

export { AuthContext };
