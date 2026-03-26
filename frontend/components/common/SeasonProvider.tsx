"use client";

import type { ReactNode } from "react";
import { useSeasonState, SeasonContext } from "@/hooks/useSeason";
import { SeasonParticles } from "./SeasonParticles";

export function SeasonProvider({ children }: { children: ReactNode }) {
  const seasonState = useSeasonState();

  const seasonClass = `season-${seasonState.season}`;

  return (
    <SeasonContext value={seasonState}>
      <div className={`${seasonClass} bg-background text-foreground min-h-full flex flex-col transition-colors duration-700`}>
        <SeasonParticles />
        {children}
      </div>
    </SeasonContext>
  );
}
