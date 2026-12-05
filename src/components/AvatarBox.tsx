import { useRef, useState } from "react";
import { AvatarItem } from "@/data/market";

/** An open 3D box that rotates by itself; drag to turn it. */
const AvatarBox = ({ item, size = 240 }: { item: AvatarItem; size?: number }) => {
  const [angle, setAngle] = useState<{ x: number; y: number } | null>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const half = size / 2;
  const face = (transform: string, shade: string) => (
    <div className="absolute inset-0 border-4 border-gray-400/70" style={{ transform, background: shade }} />
  );

  return (
    <div
      className="flex items-center justify-center rounded-xl touch-none select-none cursor-grab"
      style={{ perspective: 900, height: size * 1.7, background: `linear-gradient(135deg, ${item.colors[0]}, ${item.colors[1]})` }}
      onPointerDown={(e) => { start.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerUp={() => (start.current = null)}
      onPointerMove={(e) => {
        if (!start.current) return;
        setAngle({ y: (e.clientX - start.current.x) * 0.5, x: Math.max(-35, Math.min(35, (start.current.y - e.clientY) * 0.3)) });
      }}
      role="img"
      aria-label={`3D preview of ${item.name}`}
    >
      <div
        className={`relative ${angle ? "" : "avatar-spin"}`}
        style={{ width: size, height: size, transformStyle: "preserve-3d", transform: angle ? `rotateX(${angle.x}deg) rotateY(${angle.y}deg)` : undefined }}
      >
        {face(`translateZ(${-half}px)`, "#d6d3d1")}
        {face(`rotateY(90deg) translateZ(${-half}px)`, "#a8a29e")}
        {face(`rotateY(-90deg) translateZ(${-half}px)`, "#a8a29e")}
        {face(`rotateX(90deg) translateZ(${-half}px)`, "#78716c")}
        {face(`rotateX(-90deg) translateZ(${-half}px)`, "#e7e5e4")}
        <span className="absolute inset-0 flex items-center justify-center" style={{ fontSize: size * 0.5, transform: "translateZ(0px)" }}>{item.emoji}</span>
        <span className="absolute bottom-2 left-3" style={{ fontSize: size * 0.18, transform: `translateZ(${half * 0.6}px)` }}>{item.prop}</span>
      </div>
    </div>
  );
};

export default AvatarBox;
