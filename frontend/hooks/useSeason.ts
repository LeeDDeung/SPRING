"use client";

import { useState, useEffect, useCallback, createContext, useContext } from "react";

export type Season = "spring" | "summer" | "autumn" | "winter";

interface SeasonContextValue {
  season: Season;
  setSeason: (s: Season) => void;
  characterName: string;
  characterEmoji: string;
}

const SEASON_CHARACTERS: Record<Season, { name: string; emoji: string }> = {
  spring: { name: "봄이", emoji: "🌸" },
  summer: { name: "여름이", emoji: "🌊" },
  autumn: { name: "가을이", emoji: "🍂" },
  winter: { name: "겨울이", emoji: "❄️" },
};

function detectSeason(): Season {
  const month = new Date().getMonth() + 1;
  if (month >= 3 && month <= 5) return "spring";
  if (month >= 6 && month <= 8) return "summer";
  if (month >= 9 && month <= 11) return "autumn";
  return "winter";
}

const SeasonContext = createContext<SeasonContextValue>({
  season: "spring",
  setSeason: () => {},
  characterName: "봄이",
  characterEmoji: "🌸",
});

export function useSeasonState(): SeasonContextValue {
  const [season, setSeasonRaw] = useState<Season>("spring");

  useEffect(() => {
    const saved = localStorage.getItem("season") as Season | null;
    setSeasonRaw(saved && ["spring", "summer", "autumn", "winter"].includes(saved) ? saved : detectSeason());
  }, []);

  const setSeason = useCallback((s: Season) => {
    setSeasonRaw(s);
    localStorage.setItem("season", s);
  }, []);

  const char = SEASON_CHARACTERS[season];

  return { season, setSeason, characterName: char.name, characterEmoji: char.emoji };
}

export function useSeason() {
  return useContext(SeasonContext);
}

export { SeasonContext, SEASON_CHARACTERS };
