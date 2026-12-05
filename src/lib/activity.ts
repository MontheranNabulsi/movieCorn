// Per-account activity, stored in this browser only.
export interface WatchEntry {
  titleId: number;
  title: string;
  poster?: string;
  rating: number;
  comment: string;
  recommend: boolean;
  date: string;
}

const key = (userId: string) => `moviescorn-activity-${userId}`;

export const loadEntries = (userId: string): WatchEntry[] => {
  try {
    return JSON.parse(localStorage.getItem(key(userId)) ?? "[]") as WatchEntry[];
  } catch {
    return [];
  }
};

export const saveEntries = (userId: string, entries: WatchEntry[]) => {
  try {
    localStorage.setItem(key(userId), JSON.stringify(entries));
  } catch {
    /* storage unavailable */
  }
};
