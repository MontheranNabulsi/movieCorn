import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import {
  DEFAULT_SETTINGS,
  EMPTY_LINKS,
  UserLinks,
  UserRecord,
  UserSettings,
  getSessionId,
  hashPassword,
  isValidEmail,
  isValidUsername,
  loadUsers,
  randomSalt,
  saveUsers,
  setSessionId,
} from "@/lib/auth";
import { OPEN_SEATS, consumeInvite, isValidInvite } from "@/lib/wallet";

export type PublicUser = Omit<UserRecord, "salt" | "hash">;
type Result = { ok: true } | { ok: false; error: string };

interface AuthContextValue {
  user: PublicUser | null;
  signUp: (d: { email: string; username: string; displayName: string; password: string; invite?: string }) => Promise<Result>;
  signIn: (identifier: string, password: string) => Promise<Result>;
  signOut: () => void;
  updateAccount: (patch: {
    email?: string;
    username?: string;
    displayName?: string;
    bio?: string;
    settings?: UserSettings;
    links?: UserLinks;
  }) => Result;
  changePassword: (current: string, next: string) => Promise<Result>;
  deleteAccount: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const strip = ({ salt: _s, hash: _h, ...rest }: UserRecord): PublicUser => rest;

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<PublicUser | null>(() => {
    const id = getSessionId();
    const found = id ? loadUsers().find((u) => u.id === id) : undefined;
    return found ? strip(found) : null;
  });

  // Keep tabs in sync.
  useEffect(() => {
    const onStorage = () => {
      const id = getSessionId();
      const found = id ? loadUsers().find((u) => u.id === id) : undefined;
      setUser(found ? strip(found) : null);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const signUp: AuthContextValue["signUp"] = useCallback(async ({ email, username, displayName, password, invite = "" }) => {
    email = email.trim().toLowerCase();
    username = username.trim();
    displayName = displayName.trim() || username;
    if (!isValidEmail(email)) return { ok: false, error: "Enter a valid email address." };
    if (!isValidUsername(username)) return { ok: false, error: "Username must be 3-20 letters, numbers or underscores." };
    if (password.length < 8) return { ok: false, error: "Password must be at least 8 characters." };
    const users = loadUsers();
    if (users.some((u) => u.email === email)) return { ok: false, error: "An account with this email already exists." };
    if (users.some((u) => u.username.toLowerCase() === username.toLowerCase()))
      return { ok: false, error: "That username is taken." };
    const needsInvite = users.length >= OPEN_SEATS;
    if (needsInvite && !isValidInvite(invite, users.map((u) => u.id)))
      return { ok: false, error: "A valid invitation code from a member is required." };
    const salt = randomSalt();
    const record: UserRecord = {
      id: crypto.randomUUID(),
      email,
      username,
      displayName,
      bio: "",
      salt,
      hash: await hashPassword(password, salt),
      createdAt: new Date().toISOString(),
      settings: { ...DEFAULT_SETTINGS },
      links: { ...EMPTY_LINKS },
    };
    saveUsers([...users, record]);
    if (needsInvite) consumeInvite(invite);
    setSessionId(record.id);
    setUser(strip(record));
    return { ok: true };
  }, []);

  const signIn: AuthContextValue["signIn"] = useCallback(async (identifier, password) => {
    const id = identifier.trim().toLowerCase();
    const found = loadUsers().find((u) => u.email === id || u.username.toLowerCase() === id);
    // Same message for both failures so accounts can't be probed.
    const fail: Result = { ok: false, error: "Incorrect email/username or password." };
    if (!found) return fail;
    if ((await hashPassword(password, found.salt)) !== found.hash) return fail;
    setSessionId(found.id);
    setUser(strip(found));
    return { ok: true };
  }, []);

  const signOut = useCallback(() => {
    setSessionId(null);
    setUser(null);
  }, []);

  const updateAccount: AuthContextValue["updateAccount"] = useCallback(
    (patch) => {
      if (!user) return { ok: false, error: "You are not signed in." };
      const users = loadUsers();
      const idx = users.findIndex((u) => u.id === user.id);
      if (idx < 0) return { ok: false, error: "Account not found." };
      const next = { ...users[idx] };
      if (patch.email !== undefined) {
        const email = patch.email.trim().toLowerCase();
        if (!isValidEmail(email)) return { ok: false, error: "Enter a valid email address." };
        if (users.some((u, i) => i !== idx && u.email === email)) return { ok: false, error: "That email is already in use." };
        next.email = email;
      }
      if (patch.username !== undefined) {
        const username = patch.username.trim();
        if (!isValidUsername(username)) return { ok: false, error: "Username must be 3-20 letters, numbers or underscores." };
        if (users.some((u, i) => i !== idx && u.username.toLowerCase() === username.toLowerCase()))
          return { ok: false, error: "That username is taken." };
        next.username = username;
      }
      if (patch.displayName !== undefined) next.displayName = patch.displayName.trim() || next.username;
      if (patch.bio !== undefined) next.bio = patch.bio.slice(0, 300);
      if (patch.settings) next.settings = patch.settings;
      if (patch.links) next.links = patch.links;
      users[idx] = next;
      saveUsers(users);
      setUser(strip(next));
      return { ok: true };
    },
    [user],
  );

  const changePassword: AuthContextValue["changePassword"] = useCallback(
    async (current, next) => {
      if (!user) return { ok: false, error: "You are not signed in." };
      if (next.length < 8) return { ok: false, error: "New password must be at least 8 characters." };
      const users = loadUsers();
      const idx = users.findIndex((u) => u.id === user.id);
      if (idx < 0) return { ok: false, error: "Account not found." };
      if ((await hashPassword(current, users[idx].salt)) !== users[idx].hash)
        return { ok: false, error: "Current password is incorrect." };
      const salt = randomSalt();
      users[idx] = { ...users[idx], salt, hash: await hashPassword(next, salt) };
      saveUsers(users);
      return { ok: true };
    },
    [user],
  );

  const deleteAccount = useCallback(() => {
    if (!user) return;
    saveUsers(loadUsers().filter((u) => u.id !== user.id));
    setSessionId(null);
    setUser(null);
  }, [user]);

  const value = useMemo(
    () => ({ user, signUp, signIn, signOut, updateAccount, changePassword, deleteAccount }),
    [user, signUp, signIn, signOut, updateAccount, changePassword, deleteAccount],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
