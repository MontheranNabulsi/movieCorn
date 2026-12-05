import { useState } from "react";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import PageShell, { cardClass } from "@/components/PageShell";
import AvatarBox from "@/components/AvatarBox";
import { AVATARS, AvatarItem } from "@/data/market";
import { useAuth } from "@/hooks/useAuth";
import { INVITE_PRICE, buyInvite, buyItem, equipItem, useWallet } from "@/lib/wallet";

const Market = () => {
  const [preview, setPreview] = useState<AvatarItem | null>(null);
  const { user } = useAuth();
  const wallet = useWallet(user?.id);

  const action = (a: AvatarItem) => {
    if (!user) return <Button disabled className="bg-purple-600 text-white">Sign in to buy</Button>;
    if (wallet.equipped === a.id) return <Button disabled className="bg-green-700 text-white">In use</Button>;
    if (wallet.owned.includes(a.id)) return <Button className="bg-purple-600 text-white" onClick={() => equipItem(user.id, a.id)}>Use</Button>;
    return <Button disabled={wallet.points < a.price} className="bg-purple-600 text-white" onClick={() => buyItem(user.id, a.id, a.price)}>{a.price} pts</Button>;
  };

  return (
    <PageShell title="Market" subtitle="Spend your points on profile avatars.">
      <p className="font-semibold">Your points: {wallet.points}</p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {AVATARS.map((a) => (
          <article key={a.id} className={`${cardClass} text-center`}>
            <div className="flex h-36 items-center justify-center rounded-xl text-6xl" style={{ background: `linear-gradient(135deg, ${a.colors[0]}, ${a.colors[1]})` }}>{a.emoji}</div>
            <h2 className="mt-4 font-semibold uppercase">{a.name}</h2>
            <p className="mt-1 text-sm text-gray-400">{a.description}</p>
            <div className="mt-4 flex justify-center gap-2">
              <Button variant="outline" className="bg-transparent border-white/30 text-white hover:bg-white/10" onClick={() => setPreview(a)}><Eye className="mr-2 h-4 w-4" />Preview</Button>
              {action(a)}
            </div>
          </article>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <section className={cardClass}>
          <h2 className="font-semibold">Invitation code</h2>
          <p className="mt-1 text-sm text-gray-400">Give a friend a way in.</p>
          <Button className="mt-3 bg-purple-600 text-white" disabled={!user || wallet.points < INVITE_PRICE} onClick={() => user && buyInvite(user.id)}>{INVITE_PRICE} pts</Button>
          <ul className="mt-3 space-y-1 font-mono text-sm">{wallet.invites.map((c) => <li key={c}>{c}</li>)}</ul>
        </section>
        <section className={cardClass}>
          <h2 className="font-semibold">Premium</h2>
          <p className="mt-1 text-sm text-gray-400">Paid membership. No payments are taken in this demo.</p>
          <Button disabled className="mt-3 bg-purple-600 text-white">Coming soon</Button>
        </section>
      </div>
      <Dialog open={!!preview} onOpenChange={(o) => !o && setPreview(null)}>
        <DialogContent className="max-w-md border-white/10 bg-gray-900 text-white">
          <DialogTitle>{preview?.name}</DialogTitle>
          <DialogDescription className="text-gray-400">Drag to rotate.</DialogDescription>
          {preview && <AvatarBox item={preview} size={200} />}
        </DialogContent>
      </Dialog>
    </PageShell>
  );
};

export default Market;
