// localStorage helpers for confession tracking

export const STORAGE_KEYS = {
  LAST_CONFESSION: "reconcile_last_confession",
  CONFESSION_LOG: "reconcile_confession_log",
  REMINDER_INTERVAL: "reconcile_reminder_interval",
  CUSTOM_INTERVAL_DAYS: "reconcile_custom_interval_days",
} as const;

export type ReminderInterval = "weekly" | "biweekly" | "monthly" | "custom";

export interface ConfessionEntry {
  id: string;
  timestamp: number;
  note?: string;
}

export function getLastConfession(): ConfessionEntry | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(STORAGE_KEYS.LAST_CONFESSION);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function recordConfession(note?: string): ConfessionEntry {
  const entry: ConfessionEntry = {
    id: crypto.randomUUID(),
    timestamp: Date.now(),
    note,
  };
  
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.LAST_CONFESSION, JSON.stringify(entry));
    
    // Also append to log
    const log = getConfessionLog();
    log.unshift(entry);
    localStorage.setItem(STORAGE_KEYS.CONFESSION_LOG, JSON.stringify(log.slice(0, 50)));
  }
  
  return entry;
}

export function getConfessionLog(): ConfessionEntry[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEYS.CONFESSION_LOG);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function getReminderInterval(): ReminderInterval {
  if (typeof window === "undefined") return "monthly";
  return (localStorage.getItem(STORAGE_KEYS.REMINDER_INTERVAL) as ReminderInterval) || "monthly";
}

export function setReminderInterval(interval: ReminderInterval): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.REMINDER_INTERVAL, interval);
}

export function getCustomIntervalDays(): number {
  if (typeof window === "undefined") return 30;
  const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_INTERVAL_DAYS);
  return raw ? parseInt(raw, 10) : 30;
}

export function setCustomIntervalDays(days: number): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.CUSTOM_INTERVAL_DAYS, String(days));
}

// Human-readable time since
export function formatTimeSince(timestamp: number): { primary: string; secondary: string } {
  const now = Date.now();
  const diffMs = now - timestamp;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);
  
  if (diffDays === 0) {
    return { primary: "Today", secondary: "You went to confession today" };
  } else if (diffDays === 1) {
    return { primary: "Yesterday", secondary: "One day since your last confession" };
  } else if (diffDays < 7) {
    return { primary: `${diffDays} days`, secondary: `${diffDays} days since your last confession` };
  } else if (diffWeeks === 1) {
    return { primary: "1 week", secondary: "One week since your last confession" };
  } else if (diffWeeks < 5) {
    return { primary: `${diffWeeks} weeks`, secondary: `${diffWeeks} weeks since your last confession` };
  } else if (diffMonths === 1) {
    return { primary: "1 month", secondary: "About one month since your last confession" };
  } else if (diffMonths < 12) {
    return { primary: `${diffMonths} months`, secondary: `${diffMonths} months since your last confession` };
  } else {
    const years = Math.floor(diffMonths / 12);
    return { primary: `${years}+ year${years > 1 ? 's' : ''}`, secondary: `It's been over ${years} year${years > 1 ? 's' : ''}` };
  }
}

export function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function formatShortDate(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// How many days until reminder fires
export function getDaysUntilReminder(): number | null {
  const last = getLastConfession();
  if (!last) return null;
  
  const interval = getReminderInterval();
  let intervalDays: number;
  
  switch (interval) {
    case "weekly": intervalDays = 7; break;
    case "biweekly": intervalDays = 14; break;
    case "monthly": intervalDays = 30; break;
    case "custom": intervalDays = getCustomIntervalDays(); break;
  }
  
  const daysSince = Math.floor((Date.now() - last.timestamp) / (1000 * 60 * 60 * 24));
  return Math.max(0, intervalDays - daysSince);
}
