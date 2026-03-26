"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { AdminCodeModal } from "@/components/admin/AdminCodeModal";

export function Footer() {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const clickCountRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleCopyrightClick = () => {
    clickCountRef.current += 1;

    if (timerRef.current) clearTimeout(timerRef.current);

    if (clickCountRef.current >= 5) {
      clickCountRef.current = 0;
      setShowModal(true);
      return;
    }

    timerRef.current = setTimeout(() => {
      clickCountRef.current = 0;
    }, 5000);
  };

  const handleAdminSuccess = () => {
    setShowModal(false);
    router.push("/admin");
  };

  return (
    <>
      <footer className="border-t border-border/50 py-6 text-center text-xs text-muted-foreground">
        <span
          onClick={handleCopyrightClick}
          className="cursor-default select-none"
        >
          Mood Seasons &copy; {new Date().getFullYear()}
        </span>
      </footer>
      <AdminCodeModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onSuccess={handleAdminSuccess}
      />
    </>
  );
}
