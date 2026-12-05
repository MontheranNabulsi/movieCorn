import { useSyncExternalStore } from "react";

export interface Wallet {
  points: number;
  rated: number[];
  commented: number[];
  owned: string[];
  equipped: string | null;
  invites: string[];
}

const EMPTY: Wallet = { points: 0, rated: [], commented: [], owned: [], equipped: null, invites: [] };
const POINTS_RATE = 10;
const POINTS_COMMENT = 5;
export const INVITE_PRICE = 50;
export const OPEN_SEATS = 1000;

const key = (id: string) => `moviescorn-wallet-${id}`;
const USED_KEY = "moviescorn-used-invites";
const listeners = new Set<() => void>();

const read = (k: string) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};

export const loadWallet = (id: string): Wallet => {
  try {
    return { ...EMPTY, ...JSON.parse(read(key(id)) ?? "{}") };
  } catch {
    return EMPTY;
  }
};

const save = (id: string, w: Wallet) => {
  localStorage.setItem(key(id), JSON.stringify(w));
  listeners.forEach((l) => l());
};

export const useWallet = (id?: string): Wallet => {
  const raw = useSyncExternalStore(
    (l) => (listeners.add(l), () => void listeners.delete(l)),
    () => (id ? read(key(id)) : null),
  );
  return raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY;
};

/** Awards points once per title, however often it is edited or deleted. */
export const reward = (id: string, titleId: number, hasComment: boolean): number => {
  const w = loadWallet(id);
  let gained = 0;
  const next = { ...w };
  if (!w.rated.includes(titleId)) {
    gained += POINTS_RATE;
    next.rated = [...w.rated, titleId];
  }
  if (hasComment && !w.commented.includes(titleId)) {
    gained += POINTS_COMMENT;
    next.commented = [...w.commented, titleId];
  }
  if (gained) save(id, { ...next, points: w.points + gained });
  return gained;
};

export const buyItem = (id: string, itemId: string, price: number): boolean => {
  const w = loadWallet(id);
  if (w.owned.includes(itemId) || w.points < price) return false;
  save(id, { ...w, points: w.points - price, owned: [...w.owned, itemId], equipped: itemId });
  return true;
};

export const equipItem = (id: string, itemId: string) => save(id, { ...loadWallet(id), equipped: itemId });

export const buyInvite = (id: string): boolean => {
  const w = loadWallet(id);
  if (w.points < INVITE_PRICE) return false;
  const code = crypto.randomUUID().slice(0, 8).toUpperCase();
  save(id, { ...w, points: w.points - INVITE_PRICE, invites: [...w.invites, code] });
  return true;
};

const usedInvites = (): string[] => JSON.parse(read(USED_KEY) ?? "[]");

export const isValidInvite = (code: string, userIds: string[]) => {
  const c = code.trim().toUpperCase();
  return !!c && !usedInvites().includes(c) && userIds.some((id) => loadWallet(id).invites.includes(c));
};

export const consumeInvite = (code: string) =>
  localStorage.setItem(USED_KEY, JSON.stringify([...usedInvites(), code.trim().toUpperCase()]));
