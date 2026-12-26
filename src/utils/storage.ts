export const STORAGE_PREFIX = 'daily_reps_v1_';

export const STORAGE_KEYS = {
  PROGRESS: `${STORAGE_PREFIX}progress`,
  DAILY_STATE: `${STORAGE_PREFIX}daily_state`,
  ANNOTATIONS: `${STORAGE_PREFIX}annotations`,
  WRITING: `${STORAGE_PREFIX}writing`,
  BOOKS: `${STORAGE_PREFIX}books`,
  CUSTOM_STORIES: `${STORAGE_PREFIX}custom_story_texts`,
  COLORS: `${STORAGE_PREFIX}colors`,
  FASHION_PORTFOLIO: `${STORAGE_PREFIX}fashion_portfolio`,
  ARCHIVE_STATUS: `${STORAGE_PREFIX}archive_status`,
  TUTOR_CONFIG: `${STORAGE_PREFIX}tutor_config`,
} as const;

export function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error('Failed saving to localStorage:', key, err);
  }
}

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getWeekStartMondayISO(dateISO?: string): string {
  const d = dateISO ? new Date(`${dateISO}T12:00:00`) : new Date();
  const day = d.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dayStr = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${dayStr}`;
}

export function isFridayToday(): boolean {
  return new Date().getDay() === 5;
}

export function exportAllDailyRepsJSON(): string {
  const payload: Record<string, unknown> = {
    _meta: {
      app: 'The Daily Reps',
      version: '1.0.0',
      prefix: STORAGE_PREFIX,
      exportedAt: new Date().toISOString(),
    },
  };
  for (let i = 0; i < window.localStorage.length; i += 1) {
    const key = window.localStorage.key(i);
    if (key && key.startsWith(STORAGE_PREFIX)) {
      try {
        payload[key] = JSON.parse(window.localStorage.getItem(key) || 'null');
      } catch {
        payload[key] = window.localStorage.getItem(key);
      }
    }
  }
  return JSON.stringify(payload, null, 2);
}

export function importAllDailyRepsJSON(jsonText: string): { restoredKeys: number } {
  const parsed = JSON.parse(jsonText) as Record<string, unknown>;
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Backup payload must be a JSON object.');
  }
  const keys = Object.keys(parsed).filter((k) => k.startsWith(STORAGE_PREFIX));
  if (keys.length === 0) {
    throw new Error(`No keys starting with "${STORAGE_PREFIX}" were found in this backup file.`);
  }
  for (const key of keys) {
    window.localStorage.setItem(key, JSON.stringify(parsed[key]));
  }
  return { restoredKeys: keys.length };
}

export function clearAllDailyRepsStorage(): number {
  const keysToRemove: string[] = [];
  for (let i = 0; i < window.localStorage.length; i += 1) {
    const key = window.localStorage.key(i);
    if (key && key.startsWith(STORAGE_PREFIX)) {
      keysToRemove.push(key);
    }
  }
  for (const k of keysToRemove) {
    window.localStorage.removeItem(k);
  }
  return keysToRemove.length;
}

export function escapeCsvCell(val: unknown): string {
  const str = String(val ?? '').replace(/\r?\n/g, ' ');
  if (/[",]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}
