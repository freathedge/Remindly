// lib/streak.ts
import { Completion } from '../types';

/** Hilfsfunktion: Datum auf Mitternacht normalisieren (lokale Zeit) */
const startOfDay = (isoString: string): number => {
  const d = new Date(isoString);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
};

/**
 * Berechnet die aktuelle Streak in Tagen.
 * Ein Tag zaehlt wenn an diesem Tag mindestens eine Completion existiert.
 */
export function berechneStreak(completions: Completion[]): number {
  if (completions.length === 0) return 0;

  // Einzigartige Tage als Set von Timestamps (Mitternacht)
  const tage = new Set(completions.map((c) => startOfDay(c.erledigtAm)));
  const sortiert = Array.from(tage).sort((a, b) => b - a); // neueste zuerst

  const heute = startOfDay(new Date().toISOString());
  if (sortiert[0] !== heute) return 0; // heute nicht erledigt -> Streak 0

  let streak = 1;
  const einTag = 86400000; // ms
  for (let i = 1; i < sortiert.length; i++) {
    if (sortiert[i - 1] - sortiert[i] === einTag) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

/** Prueft ob ein bestimmter Reminder heute schon erledigt wurde */
export function heuteErledigt(completions: Completion[], reminderId: string): boolean {
  const heute = startOfDay(new Date().toISOString());
  return completions.some(
    (c) => c.reminderId === reminderId && startOfDay(c.erledigtAm) === heute
  );
}

/** Berechnet Abschlussrate (0-1) fuer einen Reminder in den letzten 7 Tagen */
export function abschlussrate7Tage(completions: Completion[], reminderId: string): number {
  const heute = startOfDay(new Date().toISOString());
  const einTag = 86400000;
  let erledigt = 0;
  for (let i = 0; i < 7; i++) {
    const tag = heute - i * einTag;
    if (completions.some((c) => c.reminderId === reminderId && startOfDay(c.erledigtAm) === tag)) {
      erledigt++;
    }
  }
  return erledigt / 7;
}
