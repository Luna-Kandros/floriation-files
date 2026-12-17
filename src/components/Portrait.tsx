import { useState } from "react";
import { Floriation } from "./Floriation";
import { flowerById } from "../data/flowers";

const EXT = ["jpg", "png", "webp", "jpeg"];

type P = { slug: string; name: string; flower?: string };

/** 2:3 portrait (768×1152). Looks for portraits/<slug>.jpg|png|webp; shows a designed slot until one exists. */
export function Portrait({ p, className = "", tone = "#b794ff" }: { p: P; className?: string; tone?: string }) {
  const [i, setI] = useState(0);
  const f = flowerById(p.flower);
  const c = f?.color ?? tone;
  return (
    <div className={"relative aspect-[2/3] overflow-hidden bg-[#120c22] " + className}>
      {i < EXT.length ? (
        <img src={`portraits/${p.slug}.${EXT[i]}`} alt="" loading="lazy" onError={() => setI(i + 1)} className="absolute inset-0 z-10 h-full w-full object-cover object-top" />
      ) : null}
      <div className="absolute inset-0" style={{ background: `radial-gradient(120% 70% at 50% 100%, ${c}33, transparent 60%), linear-gradient(#1a1230, #0c0818)` }} />
      <svg viewBox="0 0 100 150" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
        <circle cx="50" cy="58" r="17" fill="#ffffff" opacity=".07" />
        <path d="M12 150 C14 110 30 94 50 94 C70 94 86 110 88 150Z" fill="#ffffff" opacity=".07" />
      </svg>
      <Floriation kind={f?.id ?? "lily"} color={c} size="62%" float className="absolute left-1/2 top-[22%] -translate-x-1/2 opacity-80" />
    </div>
  );
}

/** Ghost card prompting for a person who isn't filed yet. */
export function GhostSlot({ role, className = "" }: { role: string; className?: string }) {
  return (
    <div className={"relative flex aspect-[2/3] flex-col items-center justify-center gap-2 border border-dashed border-white/25 text-center " + className}>
      <div className="text-3xl opacity-50">＋</div>
      <div className="px-4 text-xs opacity-60">{role}</div>
      <div className="font-mono2 text-[9px] uppercase tracking-[0.2em] opacity-40">file pending</div>
    </div>
  );
}
