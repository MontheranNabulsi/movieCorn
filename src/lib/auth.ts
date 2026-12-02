// Demo-only account storage. There is no backend: accounts live in this browser's
// localStorage and nothing is sent anywhere. Passwords are salted + hashed (PBKDF2),
// never stored in plain text.

export type SortOption = "popularity" | "rating" | "year" | "title";

export interface UserSettings {
  defaultSort: SortOption;
  defaultGenre: string; // "all" or a genre name
  showHero: boolean;
  trailersNewTab: boolean;
}

export interface UserLinks {
  website: string;
  github: string;
  twitter: string;
  instagram: string;
}

export interface UserRecord {
  id: string;
  email: string;
  username: string;
  displayName: string;
  bio: string;
  salt: string;
  hash: string;
  createdAt: string;
  settings: UserSettings;
  links: UserLinks;
}

export const DEFAULT_SETTINGS: UserSettings = {
  defaultSort: "popularity",
  defaultGenre: "all",
  showHero: true,
  trailersNewTab: true,
};

export const EMPTY_LINKS: UserLinks = { website: "", github: "", twitter: "", instagram: "" };

const USERS_KEY = "moviescorn-users";
const SESSION_KEY = "moviescorn-session";

export const loadUsers = (): UserRecord[] => {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as UserRecord[]) : [];
  } catch {
    return [];
  }
};

export const saveUsers = (users: UserRecord[]) => {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    /* storage unavailable */
  }
};

export const getSessionId = (): string | null => {
  try {
    return localStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
};

export const setSessionId = (id: string | null) => {
  try {
    if (id) localStorage.setItem(SESSION_KEY, id);
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    /* storage unavailable */
  }
};

/** Settings of the signed-in user (or defaults), readable outside React. */
export const getCurrentSettings = (): UserSettings => {
  const id = getSessionId();
  const user = id ? loadUsers().find((u) => u.id === id) : undefined;
  return { ...DEFAULT_SETTINGS, ...(user?.settings ?? {}) };
};

const toHex = (buf: ArrayBuffer) =>
  Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

export const randomSalt = () => toHex(crypto.getRandomValues(new Uint8Array(16)).buffer);

export const hashPassword = async (password: string, salt: string): Promise<string> => {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: enc.encode(salt), iterations: 100_000, hash: "SHA-256" },
    key,
    256,
  );
  return toHex(bits);
};

export const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
export const isValidUsername = (v: string) => /^[a-zA-Z0-9_]{3,20}$/.test(v);
export const isValidUrl = (v: string) => {
  if (!v) return true;
  try {
    const u = new URL(v);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
};
