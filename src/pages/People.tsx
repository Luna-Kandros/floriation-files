import { useMemo, useState } from "react";
import { PEOPLE, type Person } from "../data/people";
import { SITES, siteById, type Site } from "../data/sites";
import { flowerById } from "../data/flowers";
import { Portrait } from "../components/Portrait";
import { SecHead } from "../components/Common";
import { Link } from "../router";

/* a person whose home capture is unfiled (e.g. deleted) still renders */
const UNFILED: Pick<Site, "id" | "name" | "color" | "glyph"> = { id: "", name: "Unfiled", color: "#7f8ea3", glyph: "\u25c7" };
const siteOf = (p: Person) => siteById(p.site) ?? UNFILED;

/** Card shapes: hidden carriers pose as ordinary; gifted (gen 2–3) get the two-corner cut. */
const HIDDEN_NORMIES = new Set(["irene", "victor", "roxanne", "ezra"]);
const shapeOf = (p: Person) => (HIDDEN_NORMIES.has(p.slug) || !p.gen ? "rounded-[6px]" : "m-cut18");

function Dossier({ p, onClose }: { p: Person; onClose: () => void }) {
  const s = siteOf(p);
  const f = flowerById(p.flower);
  return (
    <div className="fixed inset-0 z-[120] grid place-items-center bg-black/80 p-4 backdrop-blur-md" onClick={onClose}>
      <div className="pop relative grid max-h-[90vh] w-full max-w-4xl overflow-auto rounded-[2rem] border bg-[#120c22] md:grid-cols-[300px_1fr]" style={{ borderColor: s.color + "88" }} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/50">✕</button>
        <div className="p-5 pb-0 md:pb-5">
          <Portrait p={p} tone={s.color} className={shapeOf(p)} />
        </div>
        <div className="p-8">
          <div className="mono-label text-[10px]" style={{ color: s.color }}>dossier · {s.name}</div>
          <h3 className="mt-2 font-fraunces text-4xl leading-tight">{p.name}</h3>
          <div className="mt-1 text-white/55">{p.role}</div>
          <div className="mt-5 flex flex-wrap gap-2">
            {f ? <span className="mono-label rounded-full border px-3 py-1 text-[10px]" style={{ borderColor: f.color + "88", color: f.color }}>✿ {f.name}</span> : <span className="mono-label rounded-full border border-dashed border-white/25 px-3 py-1 text-[10px] text-white/40">flower unfiled</span>}
            {p.gen ? <span className="mono-label rounded-full border border-white/20 px-3 py-1 text-[10px] text-white/70">generation {p.gen}</span> : null}
          </div>
          <p className="mt-6 text-lg leading-relaxed text-white/75">{p.bio}</p>
          {p.quote ? <blockquote className="mt-6 border-l-2 pl-5 font-fraunces text-xl italic text-white/90" style={{ borderColor: s.color }}>“{p.quote}”</blockquote> : null}
          {s.id ? <Link to={`/s/${s.id}`} className="mt-8 inline-flex rounded-full px-5 py-2.5 text-sm font-semibold no-underline" style={{ background: s.color, color: "#0b0716" }}>Open {s.name} →</Link> : null}
        </div>
      </div>
    </div>
  );
}

export default function People() {
  const [f, setF] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<Person | null>(null);
  const list = useMemo(() => PEOPLE.filter((p) => (!f || p.site === f) && (p.name + p.role).toLowerCase().includes(q.toLowerCase())), [f, q]);
  const used = SITES.filter((s) => PEOPLE.some((p) => p.site === s.id));
  return (
    <div className="px-4 md:px-6">
      <section className="mx-auto max-w-[1400px] pt-14">
        <SecHead eyebrow="people index" title="Faces on" em="file."></SecHead>
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="search names, roles…" className="w-64 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm outline-none focus:border-[#b794ff]" />
          <button onClick={() => setF(null)} className={`mono-label rounded-full border px-3 py-2 text-[10px] ${!f ? "border-white bg-white text-black" : "border-white/20 text-white/60"}`}>everyone</button>
          {used.map((s) => (
            <button key={s.id} onClick={() => setF(f === s.id ? null : s.id)} className="mono-label flex items-center gap-2 rounded-full border px-3 py-2 text-[10px] transition" style={{ borderColor: f === s.id ? s.color : "#ffffff30", color: f === s.id ? "#0b0716" : "#ffffffaa", background: f === s.id ? s.color : "transparent" }}>
              <span style={{ color: f === s.id ? "#0b0716" : s.color }}>{s.glyph}</span> {s.name}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
          {list.map((p) => {
            const s = siteOf(p);
            return (
              <button key={p.slug} onClick={() => setOpen(p)} className="group relative text-left transition hover:-translate-y-2">
                <div className={`relative overflow-hidden ${shapeOf(p)}`} style={{ background: s.color + "33" }}>
                  <Portrait p={p} tone={s.color} className="transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 pt-14">
                    <div className="font-fraunces text-xl leading-tight">{p.name}</div>
                    <div className="mt-1 text-[11px] leading-snug text-white/60">{p.role}</div>
                  </div>
                  <div className="absolute left-3 top-3 z-20 grid h-7 w-7 place-items-center rounded-full bg-black/60 text-sm" style={{ color: s.color }}>{s.glyph}</div>
                </div>
              </button>
            );
          })}
        </div>
        {list.length === 0 ? <p className="pt-20 text-center text-white/45">No one on file by that name. Yet.</p> : null}
      </section>
      {open ? <Dossier p={open} onClose={() => setOpen(null)} /> : null}
    </div>
  );
}
