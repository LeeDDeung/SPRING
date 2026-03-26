"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { verifyAdminCode } from "@/lib/admin-api";

interface AdminCodeModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function AdminCodeModal({ open, onClose, onSuccess }: AdminCodeModalProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;

    setLoading(true);
    setError("");

    try {
      const result = await verifyAdminCode(code);
      localStorage.setItem("admin_token", result.token);
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "인증에 실패했습니다.");
    } finally {
      setLoading(false);
      setCode("");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-card border border-border rounded-2xl p-6 w-full max-w-sm mx-4 shadow-xl"
          >
            <h3 className="text-lg font-semibold text-foreground mb-1">관리자 인증</h3>
            <p className="text-xs text-muted-foreground mb-4">관리자 코드를 입력해주세요.</p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="password"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="코드 입력"
                autoFocus
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
              />
              {error && <p className="text-xs text-destructive">{error}</p>}
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 rounded-xl"
                  onClick={onClose}
                >
                  취소
                </Button>
                <Button
                  type="submit"
                  disabled={loading || !code.trim()}
                  className="flex-1 rounded-xl"
                >
                  {loading ? "확인 중..." : "확인"}
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
