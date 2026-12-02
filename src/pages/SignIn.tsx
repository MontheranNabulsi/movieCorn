import { FormEvent, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AuthShell from "@/components/AuthShell";
import FormField, { inputClass } from "@/components/FormField";
import { useAuth } from "@/hooks/useAuth";

const SignIn = () => {
  const { user, signIn } = useAuth();
  const navigate = useNavigate();
  const from = (useLocation().state as { from?: string } | null)?.from ?? "/profile";
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={from} replace />;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await signIn(identifier, password);
    setBusy(false);
    if (res.ok === false) setError(res.error);
    else navigate(from, { replace: true });
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to your MoviesCorn account.">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <FormField id="identifier" label="Email or username">
          <Input id="identifier" autoComplete="username" required value={identifier} onChange={(e) => setIdentifier(e.target.value)} className={inputClass} />
        </FormField>
        <FormField id="password" label="Password">
          <Input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} />
        </FormField>
        {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
        <Button type="submit" disabled={busy} className="w-full bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-700 hover:to-purple-700 text-white">
          {busy ? "Signing in…" : "Sign in"}
        </Button>
      </form>
      <p className="mt-4 text-center text-sm text-gray-400">
        New here? <Link to="/signup" className="text-purple-400 hover:underline">Create an account</Link>
      </p>
    </AuthShell>
  );
};

export default SignIn;
