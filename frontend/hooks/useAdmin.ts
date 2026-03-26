"use client";

import { useState, useEffect, useCallback } from "react";

export function useAdmin() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    setIsAdmin(!!token);
    setLoading(false);
  }, []);

  const login = useCallback(() => {
    setIsAdmin(true);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("admin_token");
    setIsAdmin(false);
  }, []);

  return { isAdmin, loading, login, logout };
}
