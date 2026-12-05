import { useState } from "react";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import PageShell, { cardClass } from "@/components/PageShell";
import AvatarBox from "@/components/AvatarBox";
import { AVATARS, AvatarItem } from "@/data/market";

const Market = () => {
  const [preview, setPreview] = useState<AvatarItem | null>(null);
  return (
    <PageShell title="Market" subtitle="Profile avatars with a 3D preview. The store opens soon.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {AVATARS.map((a) => (
          <article key={a.id} className={`${cardClass} text-center`}>
            <div className="flex h-36 items-center justify-center rounded-xl text-6xl" style={{ background: `linear-gradient(135deg, ${a.colors[0]}, ${a.colors[1]})` }}>{a.emoji}</div>
            <h2 className="mt-4 font-semibold uppercase">{a.name}</h2>
            <p className="mt-1 text-sm text-gray-400">{a.description}</p>
            <div className="mt-4 flex justify-center gap-2">
              <Button variant="outline" className="bg-transparent border-white/30 text-white hover:bg-white/10" onClick={() => setPreview(a)}><Eye className="mr-2 h-4 w-4" />Preview</Button>
              <Button disabled className="bg-purple-600 text-white">Coming soon</Button>
            </div>
          </article>
        ))}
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
