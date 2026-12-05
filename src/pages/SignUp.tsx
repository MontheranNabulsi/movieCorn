import { FormEvent, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AuthShell from "@/components/AuthShell";
import FormField, { inputClass } from "@/components/FormField";
import { useAuth } from "@/hooks/useAuth";
import { loadUsers } from "@/lib/auth";
import { OPEN_SEATS } from "@/lib/wallet";

const SignUp = () => {
  const { user, signUp } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ displayName: "", username: "", email: "", password: "", confirm: "", invite: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value });

  if (user) return <Navigate to="/profile" replace />;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) return setError("Passwords do not match.");
    setBusy(true);
    const res = await signUp(form);
    setBusy(false);
    if (res.ok === false) setError(res.error);
    else navigate("/profile", { replace: true });
  };

  return (
    <AuthShell title="Create your account" subtitle="Save your watchlist and tune the site to your taste.">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <FormField id="displayName" label="Display name">
          <Input id="displayName" autoComplete="name" value={form.displayName} onChange={set("displayName")} className={inputClass} />
        </FormField>
        <FormField id="username" label="Username" hint="3-20 letters, numbers or underscores.">
          <Input id="username" autoComplete="username" required value={form.username} onChange={set("username")} className={inputClass} />
        </FormField>
        <FormField id="email" label="Email">
          <Input id="email" type="email" autoComplete="email" required value={form.email} onChange={set("email")} className={inputClass} />
        </FormField>
        <FormField id="password" label="Password" hint="At least 8 characters.">
          <Input id="password" type="password" autoComplete="new-password" required value={form.password} onChange={set("password")} className={inputClass} />
        </FormField>
        <FormField id="confirm" label="Confirm password">
          <Input id="confirm" type="password" autoComplete="new-password" required value={form.confirm} onChange={set("confirm")} className={inputClass} />
        </FormField>
        {loadUsers().length >= OPEN_SEATS && (
          <FormField id="invite" label="Invitation code">
            <Input id="invite" required value={form.invite} onChange={set("invite")} className={inputClass} />
          </FormField>
        )}
        {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
        <Button type="submit" disabled={busy} className="w-full bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-700 hover:to-purple-700 text-white">
          {busy ? "Creating account…" : "Sign up"}
        </Button>
      </form>
      <p className="mt-4 text-center text-sm text-gray-400">
        Already have an account? <Link to="/signin" className="text-purple-400 hover:underline">Sign in</Link>
      </p>
    </AuthShell>
  );
};

export default SignUp;
