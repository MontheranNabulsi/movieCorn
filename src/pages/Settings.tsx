import { FormEvent, ReactNode, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import AccountLayout from "@/components/AccountLayout";
import FormField, { inputClass } from "@/components/FormField";
import { useAuth } from "@/hooks/useAuth";
import { useWatchlist } from "@/hooks/useWatchlist";
import { useToast } from "@/hooks/use-toast";
import { SortOption, isValidUrl } from "@/lib/auth";

const GENRES = ["Action", "Comedy", "Drama", "Horror", "Sci-Fi", "Romance", "Thriller", "Adventure", "Fantasy", "Crime", "Animation"];
const selectTriggerClass = "bg-white/10 border-white/20 text-white";

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="overflow-hidden rounded-2xl border border-white/10 bg-black/40 backdrop-blur-lg">
    <h2 className="border-b border-white/10 bg-white/5 px-6 py-3 text-center text-base font-semibold text-purple-300">{title}</h2>
    <div className="space-y-5 p-6">{children}</div>
  </section>
);

const ToggleRow = ({ id, label, hint, checked, onChange }: { id: string; label: string; hint: string; checked: boolean; onChange: (v: boolean) => void }) => (
  <div className="flex items-center justify-between gap-4">
    <div>
      <Label htmlFor={id} className="text-sm text-gray-200">{label}</Label>
      <p className="text-xs text-gray-500">{hint}</p>
    </div>
    <Switch id={id} checked={checked} onCheckedChange={onChange} />
  </div>
);

const Settings = () => {
  const { user, updateAccount, changePassword, deleteAccount } = useAuth();
  const { clearWatchlist, watchlistCount } = useWatchlist();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(() => ({
    email: user?.email ?? "", username: user?.username ?? "", displayName: user?.displayName ?? "", bio: user?.bio ?? "",
  }));
  const [settings, setSettings] = useState(user?.settings);
  const [links, setLinks] = useState(user?.links);
  const [error, setError] = useState("");
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [pwError, setPwError] = useState("");

  if (!user || !settings || !links) return <AccountLayout><></></AccountLayout>;

  const save = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    for (const [k, v] of Object.entries(links)) {
      if (!isValidUrl(v)) return setError(`The ${k} link must be a full URL starting with https://`);
    }
    const res = updateAccount({ ...profile, settings, links });
    if (res.ok === false) return setError(res.error);
    toast({ title: "Settings saved", description: "Your changes are stored in this browser." });
  };

  const submitPassword = async (e: FormEvent) => {
    e.preventDefault();
    setPwError("");
    if (pw.next !== pw.confirm) return setPwError("New passwords do not match.");
    const res = await changePassword(pw.current, pw.next);
    if (res.ok === false) return setPwError(res.error);
    setPw({ current: "", next: "", confirm: "" });
    toast({ title: "Password updated" });
  };

  return (
    <AccountLayout>
      <form onSubmit={save} className="space-y-6" noValidate>
        <h1 className="text-2xl font-bold">Settings</h1>

        <Section title="Account">
          <FormField id="email" label="Email">
            <Input id="email" type="email" autoComplete="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} className={inputClass} />
          </FormField>
        </Section>

        <Section title="Personal info">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField id="displayName" label="Display name">
              <Input id="displayName" value={profile.displayName} onChange={(e) => setProfile({ ...profile, displayName: e.target.value })} className={inputClass} />
            </FormField>
            <FormField id="username" label="Username" hint="3-20 letters, numbers or underscores.">
              <Input id="username" value={profile.username} onChange={(e) => setProfile({ ...profile, username: e.target.value })} className={inputClass} />
            </FormField>
          </div>
          <FormField id="bio" label="About you" hint={`${profile.bio.length}/300 characters`}>
            <Textarea id="bio" rows={4} maxLength={300} placeholder="Tell other movie fans what you love to watch…" value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} className={inputClass} />
          </FormField>
        </Section>

        <Section title="Browsing preferences">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField id="sort" label="Default sort order">
              <Select value={settings.defaultSort} onValueChange={(v) => setSettings({ ...settings, defaultSort: v as SortOption })}>
                <SelectTrigger id="sort" className={selectTriggerClass}><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="popularity">Popularity</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
                  <SelectItem value="year">Release year</SelectItem>
                  <SelectItem value="title">Title (A-Z)</SelectItem>
                </SelectContent>
              </Select>
            </FormField>
            <FormField id="genre" label="Default genre">
              <Select value={settings.defaultGenre} onValueChange={(v) => setSettings({ ...settings, defaultGenre: v })}>
                <SelectTrigger id="genre" className={selectTriggerClass}><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All genres</SelectItem>
                  {GENRES.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                </SelectContent>
              </Select>
            </FormField>
          </div>
          <ToggleRow id="hero" label="Show the featured movie banner" hint="The large banner at the top of the home page." checked={settings.showHero} onChange={(v) => setSettings({ ...settings, showHero: v })} />
          <ToggleRow id="newtab" label="Open trailers in a new tab" hint="Trailers play on YouTube. Turn off to open in the same tab." checked={settings.trailersNewTab} onChange={(v) => setSettings({ ...settings, trailersNewTab: v })} />
        </Section>

        <Section title="Social links">
          {([
            ["website", "Website", "https://your-site.com"],
            ["github", "GitHub", "https://github.com/username"],
            ["twitter", "X / Twitter", "https://x.com/username"],
            ["instagram", "Instagram", "https://instagram.com/username"],
          ] as const).map(([k, label, ph]) => (
            <FormField key={k} id={`link-${k}`} label={label}>
              <Input id={`link-${k}`} type="url" inputMode="url" placeholder={ph} value={links[k]} onChange={(e) => setLinks({ ...links, [k]: e.target.value })} className={inputClass} />
            </FormField>
          ))}
          <p className="text-xs text-gray-500">Shown on your profile page. Leave blank to hide.</p>
        </Section>

        {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
        <Button type="submit" className="w-full bg-gradient-to-r from-red-600 to-purple-600 py-6 text-base font-semibold text-white hover:from-red-700 hover:to-purple-700">
          Save changes
        </Button>
      </form>

      <form onSubmit={submitPassword} noValidate>
        <Section title="Change password">
          <FormField id="pw-current" label="Current password">
            <Input id="pw-current" type="password" autoComplete="current-password" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} className={inputClass} />
          </FormField>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField id="pw-new" label="New password" hint="At least 8 characters.">
              <Input id="pw-new" type="password" autoComplete="new-password" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} className={inputClass} />
            </FormField>
            <FormField id="pw-confirm" label="Confirm new password">
              <Input id="pw-confirm" type="password" autoComplete="new-password" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} className={inputClass} />
            </FormField>
          </div>
          {pwError && <p role="alert" className="text-sm text-red-400">{pwError}</p>}
          <Button type="submit" variant="outline" className="bg-transparent border-white/30 text-white hover:bg-white/10">Update password</Button>
        </Section>
      </form>

      <Section title="Danger zone">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-gray-200">Clear watchlist</p>
            <p className="text-xs text-gray-500">Removes all {watchlistCount} saved movies.</p>
          </div>
          <Button type="button" variant="outline" disabled={watchlistCount === 0} onClick={() => { clearWatchlist(); toast({ title: "Watchlist cleared" }); }}
            className="bg-transparent border-red-500/50 text-red-400 hover:bg-red-500/10 hover:text-red-300">Clear</Button>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-gray-200">Delete account</p>
            <p className="text-xs text-gray-500">Permanently removes your account from this browser.</p>
          </div>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button type="button" variant="outline" className="bg-transparent border-red-500/50 text-red-400 hover:bg-red-500/10 hover:text-red-300">Delete account</Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="border-white/10 bg-gray-900 text-white">
              <AlertDialogHeader>
                <AlertDialogTitle>Delete your account?</AlertDialogTitle>
                <AlertDialogDescription className="text-gray-400">This cannot be undone. Your profile and settings will be erased from this browser.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white">Cancel</AlertDialogCancel>
                <AlertDialogAction className="bg-red-600 hover:bg-red-700" onClick={() => { deleteAccount(); navigate("/"); }}>Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </Section>
    </AccountLayout>
  );
};

export default Settings;
