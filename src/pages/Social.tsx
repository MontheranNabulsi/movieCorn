import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import PageShell, { cardClass } from "@/components/PageShell";
import { useAuth } from "@/hooks/useAuth";

const Social = () => {
  const { user } = useAuth();
  const [status, setStatus] = useState("");
  const url = window.location.origin + import.meta.env.BASE_URL;
  const links = Object.entries(user?.links ?? {}).filter(([, v]) => v);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Link copied.");
    } catch {
      setStatus(url);
    }
  };

  return (
    <PageShell title="Social" subtitle="Share the app and show where people can find you.">
      <section className={cardClass}>
        <h2 className="font-semibold">Tell a friend</h2>
        <Button className="mt-3 bg-purple-600 text-white hover:bg-purple-700" onClick={share}>Copy site link</Button>
        <p role="status" className="mt-2 text-sm text-gray-300">{status}</p>
      </section>
      <section className={cardClass}>
        <h2 className="font-semibold">Your links</h2>
        {links.length === 0 ? (
          <p className="mt-2 text-gray-400">Add them in <Link to="/settings" className="text-purple-300 underline">Settings</Link>.</p>
        ) : (
          <ul className="mt-2 space-y-1">{links.map(([k, v]) => <li key={k}><a className="capitalize text-purple-300 underline" href={v} target="_blank" rel="noopener noreferrer nofollow">{k}</a></li>)}</ul>
        )}
      </section>
    </PageShell>
  );
};

export default Social;
