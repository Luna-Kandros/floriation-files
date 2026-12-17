import { useEffect, useRef, useState } from "react";
import { SITES, EDGES, EDGE_STYLE, siteById } from "../data/sites";
import { PEOPLE } from "../data/people";
import { FLOWERS } from "../data/flowers";
import { Link } from "../router";
import { Floriation } from "../components/Floriation";
import { CountUp, Reveal, SecHead } from "../components/Common";

const PUB = SITES;

/** Tetris packing + house style for each capture tile. */
const TILE: Record<string, { c: string; bg: string; fg: string; line: string; font: string }> = {
  asklepios: { c: "col-span-2 md:col-span-2 lg:col-span-2 lg:row-span-2", bg: "#e9f6f5", fg: "#0b3b3a", line: "#0b3b3a22", font: "font-fraunces text-[26px] md:text-[34px] font-bold" },
  openroot: { c: "col-span-2 md:col-span-2 lg:col-span-2", bg: "#FBF7F4", fg: "#221E1D", line: "#C2593F33", font: "font-cormorant text-[28px] md:text-[34px] italic text-[#C2593F]" },
  hyacinth: { c: "col-span-1 md:col-span-2 lg:col-span-1 lg:row-span-2", bg: "#fbfaff", fg: "#4a2bc0", line: "#4a2bc033", font: "font-fraunces text-[22px] md:text-[26px] font-semibold leading-tight" },
  clearmind: { c: "col-span-1 md:col-span-2 lg:col-span-2 lg:row-span-2", bg: "#152249", fg: "#f2f4ff", line: "#f2f4ff1c", font: "font-anton text-[26px] md:text-[34px] uppercase leading-[0.92]" },
  motherroot: { c: "col-span-1 md:col-span-1 lg:col-span-1 lg:row-span-2", bg: "#1c3524", fg: "#e6efd2", line: "#e6efd222", font: "font-fraunces text-[22px] md:text-[26px]" },
  ashenvow: { c: "col-span-1 md:col-span-1 lg:col-span-1", bg: "#0f1214", fg: "#dfe2e6", line: "#dfe2e622", font: "font-anton text-[22px] md:text-[26px] uppercase leading-[0.92]" },
  seraphina: { c: "col-span-2 md:col-span-2 lg:col-span-2", bg: "#3b1e33", fg: "#f2c9d4", line: "#f2c9d422", font: "font-fraunces text-[26px] md:text-[32px] italic font-light" },
  bnbc: { c: "col-span-1 md:col-span-2 lg:col-span-2", bg: "#e2e7d6", fg: "#25301f", line: "#25301f26", font: "font-mono2 text-[20px] md:text-[24px] font-bold" },
  schools: { c: "col-span-1 md:col-span-2 lg:col-span-2", bg: "#e0a83c", fg: "#2e2008", line: "#2e200833", font: "font-anton text-[22px] md:text-[28px] uppercase leading-[0.92]" },
  harlow: { c: "col-span-2 md:col-span-2 lg:col-span-2", bg: "#cfe3f5", fg: "#19364f", line: "#19364f22", font: "font-fraunces text-[24px] md:text-[30px] font-bold" },
  media: { c: "col-span-2 md:col-span-2 lg:col-span-2", bg: "#ef5fa7", fg: "#170018", line: "#17001822", font: "font-anton text-[26px] md:text-[32px] uppercase leading-[0.92]" },
  city: { c: "col-span-1 md:col-span-1 lg:col-span-1", bg: "#27313f", fg: "#dde6f0", line: "#dde6f01f", font: "font-oswald text-[19px] md:text-[22px] uppercase tracking-wide" },
  petals: { c: "col-span-2 md:col-span-2 lg:col-span-3", bg: "#ffdcf2", fg: "#a81f66", line: "#a81f6622", font: "font-playfair text-[30px] md:text-[40px] font-black italic leading-[0.95]" },
  tigerseye: { c: "col-span-2 md:col-span-4 lg:col-span-1", bg: "#142230", fg: "#e0a82e", line: "#e0a82e33", font: "font-cinzel text-[22px] md:text-[26px] font-extrabold tracking-wider" },
};

function MapSection() {
  const [sel, setSel] = useState<string | null>(null);
  const [hov, setHov] = useState<string | null>(null);
  const act = hov ?? sel;
  const s = act ? siteById(act)! : null;
  const rel = EDGES.filter((e) => e.a === act || e.b === act);
  const connectedIds = new Set([act, ...rel.flatMap((e) => [e.a, e.b])]);
  const placed: { x: number; y: number; w: number }[] = [];
  const pos = (id: string) => siteById(id)!.pos;
  const wrapRef = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(900);
  useEffect(() => {
    const f = () => setW(wrapRef.current?.clientWidth || 900);
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  // Edge geometry: curve control point + endpoints trimmed to the node border,
  // so a line never runs under a circle it is not connected to.
  const geom = (a: [number, number], b: [number, number], bend: number) => {
    const mx = (a[0] + b[0]) / 2 + (b[1] - a[1]) * bend;
    const my = (a[1] + b[1]) / 2 - (b[0] - a[0]) * bend;
    const pxX = w / 100, pxY = 680 / 100;
    const dxp = (b[0] - a[0]) * pxX, dyp = (b[1] - a[1]) * pxY;
    const len = Math.hypot(dxp, dyp) || 1;
    const ax = a[0] + (dxp / len) * 26 / pxX, ay = a[1] + (dyp / len) * 26 / pxY;
    const bx = b[0] - (dxp / len) * 26 / pxX, by = b[1] - (dyp / len) * 26 / pxY;
    // label sits on the curve at parameter t, pushed off the line along the bend side
    const lab = (t: number, side: number, off = 15) => {
      const qx = (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * mx + t ** 2 * b[0];
      const qy = (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * my + t ** 2 * b[1];
      const pdx = b[1] - a[1], pdy = -(b[0] - a[0]);
      const plen = Math.hypot(pdx, pdy) || 1;
      const lvx = (pdx / plen) * pxX, lvy = (pdy / plen) * pxY;
      const ll = Math.hypot(lvx, lvy) || 1;
      return { lx: qx + side * (lvx / ll) * off / pxX, ly: qy + side * (lvy / ll) * off / pxY };
    };
    return { d: `M${ax} ${ay} Q${mx} ${my} ${bx} ${by}`, lab };
  };

  // pick a relation-chip position that clears node circles, node captions and sibling chips;
  // when every candidate collides, fall back to the least-overlapping one
  function overlapArea(
    a: [number, number, number, number],
    b: [number, number, number, number],
  ) {
    const ox = Math.min(a[1], b[1]) - Math.max(a[0], b[0]);
    const oy = Math.min(a[3], b[3]) - Math.max(a[2], b[2]);
    return ox > 0 && oy > 0 ? ox * oy : 0;
  }
  function placeLabel(
    labFn: (t: number, side: number, off?: number) => { lx: number; ly: number },
    chipW: number,
    wH: number,
    nodes: { x: number; y: number; cap: number }[],
    used: { x: number; y: number; w: number }[],
    i: number,
  ) {
    const cands: Array<[number, number, number]> = [];
    for (const off of [12, 20, 28, 36, 44]) {
      for (const t of [0.85, 0.15, 0.5, 0.7, 0.3, 0.35, 0.65, 0.6, 0.4, 0.9, 0.1, 0.95, 0.05, 0.45, 0.55, 0.75, 0.25, 0.8, 0.2]) {
        cands.push([t, 1, off], [t, -1, off]);
      }
    }
    let best: { lx: number; ly: number } | null = null;
    let bestScore = Infinity;
    for (const [t, side, off] of cands) {
      const base = labFn(t, side, off);
      const p1 = labFn(Math.min(0.99, t + 0.02), side, off);
      const p2 = labFn(Math.max(0.01, t - 0.02), side, off);
      const tvx = ((p1.lx - p2.lx) / 100) * wH;
      const tvy = ((p1.ly - p2.ly) / 100) * 680;
      const tl = Math.hypot(tvx, tvy) || 1;
      for (const slide of [-60, -30, 0, 30, 60]) {
      const px = (base.lx / 100) * wH + (tvx / tl) * slide;
      const py = (base.ly / 100) * 680 + (tvy / tl) * slide;
      const chip: [number, number, number, number] = [px - chipW / 2, px + chipW / 2, py - 10, py + 10];
      let score = 0;
      for (const n of nodes) {
        // the node button bbox is centered on the anchor (circle + caption stacked)
        const hw = Math.max(27, n.cap * 2.9 + 7);
        const box: [number, number, number, number] = [n.x - hw, n.x + hw, n.y - 38, n.y + 38];
        score += overlapArea(chip, box) * 2;
      }
      for (const u of used) {
        const box: [number, number, number, number] = [u.x - u.w / 2 - 8, u.x + u.w / 2 + 8, u.y - 20, u.y + 20];
        score += overlapArea(chip, box);
      }
      const out = { lx: base.lx + ((tvx / tl) * slide * 100) / wH, ly: base.ly + ((tvy / tl) * slide * 100) / 680 };
      if (score === 0) {
        used.push({ x: px, y: py, w: chipW });
        return out;
      }
      if (score < bestScore) {
        bestScore = score;
        best = out;
      }
      }
    }
    const { lx, ly } = best ?? labFn(0.5 + i * 0.05, i % 2 === 0 ? 1 : -1);
    used.push({ x: (lx / 100) * wH, y: (ly / 100) * 680, w: chipW });
    return { lx, ly };
  }
  return (
    <section className="relative px-4 py-24 md:px-6">
      <div className="mx-auto max-w-[1400px]">
        <SecHead eyebrow="01 · the rift map" title="Who stands" em="where.">
          The rift map — a scheme of relations and interconnections between the organizations of the era: allies, enemies, paymasters.
        </SecHead>
        <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
          <div className="noscroll overflow-x-auto rounded-3xl border border-white/10 bg-[#0e0919]">
            <div ref={wrapRef} onClick={(e) => { if (!(e.target as HTMLElement).closest("button")) setSel(null); }} className="relative h-[680px] min-w-[900px]">
              <div className="pointer-events-none absolute inset-0 pat-grid opacity-60" />
              <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-white/10" />
              <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-white/10" />
              <div className="mono-label pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[9px] text-white/35 [writing-mode:vertical-rl] rotate-180">fear · contain · medicalize</div>
              <div className="mono-label pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[9px] text-white/35 [writing-mode:vertical-rl]">accept · integrate · live free</div>
              <div className="mono-label pointer-events-none absolute left-1/2 top-3 -translate-x-1/2 text-[9px] text-white/35">institutional</div>
              <div className="mono-label pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 text-[9px] text-white/35">fringe · underground</div>
              <div className="pointer-events-none absolute left-[22%] top-[34%] font-fraunces text-8xl font-black italic text-white/[0.025]">panic</div>
              <div className="pointer-events-none absolute right-[10%] bottom-[8%] font-fraunces text-8xl font-black italic text-white/[0.025]">refuge</div>
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {EDGES.map((e, i) => {
                  const g = geom(pos(e.a), pos(e.b), e.bend ?? 0.12);
                  const on = e.a === act || e.b === act;
                  const st = EDGE_STYLE[e.type];
                  return <path key={i} d={g.d} fill="none" stroke={st.color} strokeWidth={on ? 2.2 : 1} strokeDasharray={st.dash} vectorEffect="non-scaling-stroke" opacity={act === null ? 0 : on ? 0.95 : 0.14} style={{ transition: "opacity .25s" }} />;
                })}
              </svg>
              {(hov ? rel : []).map((e, i) => {
                const g = geom(pos(e.a), pos(e.b), e.bend ?? 0.12);
                // collision-aware placement: clears node circles and sibling relation chips
                const chipW = Math.min(240, 14 + e.label.length * 8.5);
                const nodesPx = PUB.map((n) => {
                  const q = pos(n.id);
                  const cap = n.name.replace("Church of the ", "").replace("Order of the ", "").replace(" Coalition", "").replace(" University", "").length;
                  return { x: (q[0] / 100) * w, y: (q[1] / 100) * 680, cap };
                });
                const { lx, ly } = placeLabel(g.lab, chipW, w, nodesPx, placed, i);
                return (
                  <span key={i} className="mono-label pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded bg-[#0e0919] px-1.5 py-0.5 text-[9px] shadow" style={{ left: `${lx}%`, top: `${ly}%`, color: EDGE_STYLE[e.type].color }}>
                    {e.label}
                  </span>
                );
              })}
              {PUB.map((n) => {
                const on = n.id === act;
                const label = (
                  <span className={`block whitespace-nowrap rounded bg-[#0e0919] px-1 text-[11px] font-medium transition-opacity ${n.lp === "top" ? "mb-1.5" : "mt-1.5"}`}>
                    <span style={{ color: n.id === act ? n.color : "rgba(255,255,255,.8)" }}>{n.name.replace("Church of the ", "").replace("Order of the ", "").replace(" Coalition", "").replace(" University", "")}</span>
                  </span>
                );
                return (
                  <button key={n.id} onMouseEnter={() => setHov(n.id)} onMouseLeave={() => setHov(null)} onFocus={() => setHov(n.id)} onBlur={() => setHov(null)} onClick={() => setSel(sel === n.id ? null : n.id)} className="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center transition" style={{ left: `${n.pos[0]}%`, top: `${n.pos[1]}%`, opacity: act === null ? 1 : connectedIds.has(n.id) ? 1 : 0.2 }}>
                    {n.lp === "top" && label}
                    <span className="relative mx-auto">
                      <span aria-hidden className="absolute left-1/2 top-1/2 h-[56px] w-[56px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0e0919]" />
                      <span className="relative grid h-12 w-12 place-items-center rounded-full border text-xl transition-transform" style={{ borderColor: n.color, color: n.color, background: n.color + "1f", transform: on ? "scale(1.25)" : "scale(1)", boxShadow: on ? `0 0 0 7px ${n.color}22, 0 0 34px ${n.color}77` : `0 0 18px ${n.color}22` }}>
                        {n.glyph}
                      </span>
                    </span>
                    {n.lp !== "top" && label}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-5 border-t border-white/10 px-5 py-3">
              {Object.entries(EDGE_STYLE).map(([k, v]) => (
                <span key={k} className="mono-label flex items-center gap-2 text-[9px] text-white/50">
                  <svg width="26" height="6"><line x1="0" y1="3" x2="26" y2="3" stroke={v.color} strokeWidth="2" strokeDasharray={v.dash} /></svg>
                  {v.name}
                </span>
              ))}
            </div>
          </div>

          <aside className="self-start overflow-hidden rounded-3xl border border-white/12 bg-[#120c22] lg:sticky lg:top-20">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
              <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="mono-label ml-2 truncate text-[9px] text-white/45">{s ? s.url : "the rift map"}</span>
            </div>
            {s ? (
            <div key={s.id} className="pop p-6" style={{ background: `radial-gradient(120% 80% at 100% 0%, ${s.color}33, transparent 60%)` }}>
              <div className="flex items-start justify-end">
                <div className="text-5xl leading-none" style={{ color: s.color }}>{s.glyph}</div>
              </div>
              <h3 className="mt-2 font-fraunces text-3xl font-medium leading-tight">{s.name}</h3>
              <div className="mt-1 text-sm text-white/55">{s.kind}</div>
              <p className="mt-4 text-[15px] leading-relaxed text-white/80">{s.blurb}</p>
              <div className="mt-5 space-y-2">
                {rel.map((e, i) => {
                  const o = siteById(e.a === act ? e.b : e.a)!;
                  return (
                    <button key={i} onClick={() => setSel(o.id)} className="flex w-full items-center gap-2 rounded-lg bg-white/[0.04] px-3 py-2 text-left text-xs text-white/75 hover:bg-white/10">
                      <span className="h-2 w-2 rounded-full" style={{ background: EDGE_STYLE[e.type].color }} />
                      <b className="font-semibold text-white">{o.name}</b>
                      <span className="ml-auto text-white/45">{e.label}</span>
                    </button>
                  );
                })}
              </div>
              <Link to={`/s/${s.id}`} className="mt-6 flex items-center justify-between rounded-full px-5 py-3 text-sm font-semibold no-underline transition hover:brightness-110" style={{ background: s.color, color: "#0b0716" }}>
                Open capture <span>→</span>
              </Link>
            </div>
            ) : (
              <div className="pop p-6" style={{ background: "radial-gradient(120% 80% at 100% 0%, rgba(183,148,255,0.12), transparent 60%)" }}>
                <h3 className="font-fraunces text-3xl font-medium leading-tight">The Rift Map</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-white/80">Hover or click any node on the field to inspect its alliances, funding, and conflicts</p>
                <div className="mono-label mt-6 text-[10px] text-white/45">{PUB.length} organizations · {EDGES.length} documented ties</div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}

export default function Hub() {
  return (
    <div>
      {/* hero */}
      <section className="relative overflow-hidden px-4 pb-24 pt-14 md:px-6 md:pt-20">
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(900px 500px at 15% 0%, #3b1f7a66, transparent 60%), radial-gradient(700px 500px at 95% 30%, #7a1f6a40, transparent 60%)" }} />
        <div className="pointer-events-none absolute inset-0 pat-dots opacity-40" />
        <Floriation kind="lily" color="#d9c4ff" size={380} float className="absolute -right-10 top-4 opacity-80" />
        <Floriation kind="poppy" color="#ff7ac8" size={200} float className="absolute right-[30%] top-[4%] opacity-40" style={{ animationDelay: "-3s" }} />
        <Floriation kind="iris" color="#7de3ff" size={150} float className="absolute left-[38%] top-[2%] opacity-30" style={{ animationDelay: "-6s" }} />
        <div className="relative mx-auto max-w-[1400px]">
          <div className="mono-label flex items-center gap-3 text-[#b794ff]">
            <span className="h-px w-10 bg-[#b794ff]/60" /> a citizen's guide to the rift era
          </div>
          <h1 className="mt-6 select-none font-fraunces leading-[0.82] tracking-tighter">
            <span className="block pl-2 font-light italic text-white/70 text-[clamp(28px,4vw,56px)]">the</span>
            <span className="block text-[clamp(56px,12.5vw,210px)] font-black uppercase" style={{ background: "linear-gradient(180deg,#fff 0%,#d9c4ff 45%,#8b5cf6 100%)", WebkitBackgroundClip: "text", color: "transparent" }}>Floriation</span>
            <span className="-mt-[0.18em] block text-right text-[clamp(60px,13vw,200px)] font-light italic stroke-text text-[#ff8ad8]">Files</span>
          </h1>
          <div className="mt-10 grid gap-10 md:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="max-w-xl text-lg leading-relaxed text-white/75">
                Under acute emotion or cognitive strain, translucent flowers of light manifest on the skin of gifted carriers. This archive preserves the era's web intact — clinic, commission, church, tabloid, zine, and town portal — captured in each organization's own voice.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#map" onClick={(e) => { e.preventDefault(); document.getElementById("map")?.scrollIntoView({ behavior: "smooth" }); }} className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black no-underline transition hover:scale-105">Enter the map ↓</a>
                <Link to="/setting" className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white no-underline transition hover:border-white">Read the setting</Link>
                <Link to="/floriation" className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white no-underline transition hover:border-white">How floriation works</Link>
              </div>
            </div>
            <div>
              <div className="mono-label mb-3 text-[10px] text-white/45">where in time are we</div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  ["I", "1880s–2009", "quiet", "past"],
                  ["II", "2010s", "The Rift · public", "now"],
                  ["III", "?", "sealed", "locked"],
                ].map(([n, y, l, st]) => (
                  <div key={n} className={`relative rounded-2xl border p-4 ${st === "now" ? "border-[#b794ff] bg-[#b794ff]/12 shadow-[0_0_40px_#b794ff33]" : st === "locked" ? "border-dashed border-white/20 text-white/40" : "border-white/12 text-white/60"}`}>
                    <div className="font-fraunces text-3xl font-black italic">{n}</div>
                    <div className="mono-label mt-1 text-[10px]">{y}</div>
                    <div className="mt-1 text-xs opacity-70">{l}</div>
                    {st === "now" ? <span className="mono-label absolute right-3 top-3 text-[8px] text-[#b794ff]">you are here</span> : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div id="map" />
      <MapSection />

      {/* numbers */}
      <section className="relative overflow-hidden border-y border-white/10 bg-gradient-to-b from-[#120a24] to-[#0b0716] px-4 py-24 md:px-6">
        <div className="mx-auto max-w-[1400px]">
          <SecHead eyebrow="02 · by the numbers" title="What is" em="known." >As far as anyone in the archive can tell.</SecHead>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-5">
            {[
              [PUB.length, "sites in the capture", "still answering"],
              [PEOPLE.length, "people on file", "dossiers, rumours"],
              [FLOWERS.length, "flowers on file", "meanings, misreadings"],
              [0, "tests that find a dormant carrier", "no scan, no radar, no gene"],
              [1, "formula that actually blocks floriation", "everything else only helps you sleep"],
            ].map(([n, a, b], i) => (
              <Reveal key={i} delay={i * 80} className="bg-[#0e0919] p-6">
                <div className="font-fraunces text-7xl font-light leading-none text-[#d9c4ff] md:text-8xl"><CountUp to={n as number} /></div>
                <div className="mt-4 text-sm font-semibold">{a}</div>
                <div className="mt-1 text-xs text-white/45">{b}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* directory — the capture reel, packed like the era's own bookmarks bar */}
      <section className="px-4 pt-24 md:px-6">
        <div className="mx-auto max-w-[1400px]">
          <SecHead eyebrow="03 · the capture reel" title="The web of" em="the 2010s.">
            Portals, forums, zines and shrines — preserved as they answered.
          </SecHead>
          <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 lg:grid-cols-6 lg:auto-rows-[152px]" style={{ gridAutoFlow: "dense" }}>
            {[...PUB.filter((x) => !["petals", "media", "tigerseye"].includes(x.id)), ...["petals", "media", "tigerseye"].map((id) => PUB.find((x) => x.id === id)!)].map((s) => {
              const t = TILE[s.id];
              return (
                <Link key={s.id} to={`/s/${s.id}`} className={`group relative flex flex-col overflow-hidden rounded-2xl border p-4 no-underline transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${t.c}`} style={{ background: t.bg, color: t.fg, borderColor: t.line, boxShadow: `inset 0 0 0 1px ${t.line}` }}>
                  {/* window chrome */}
                  <div className="flex items-center gap-1.5 opacity-60">
                    <i className="h-2 w-2 rounded-full" style={{ background: t.fg }} />
                    <i className="h-2 w-2 rounded-full" style={{ background: t.fg }} />
                    <i className="h-2 w-2 rounded-full" style={{ background: t.fg }} />
                    <span className="ml-2 truncate font-mono2 text-[8px] tracking-wider">{s.url}</span>
                  </div>
                  {/* name */}
                  <div className={`mt-3 leading-[0.95] ${t.font}`}>{s.name}</div>
                  <div className="mt-auto">
                    <div className="font-mono2 text-[8.5px] uppercase tracking-[0.22em] opacity-65">{s.kind}</div>
                    <p className="mt-1.5 text-[11px] leading-snug opacity-85 md:text-[12px]">{s.blurb}</p>
                    <div className="mt-2 flex items-center gap-2 font-mono2 text-[9px] uppercase tracking-[0.25em] opacity-0 transition group-hover:opacity-80">enter →</div>
                  </div>
                  <span className="pointer-events-none absolute -bottom-5 -right-3 text-[92px] leading-none opacity-[0.13] transition duration-500 group-hover:opacity-30 group-hover:rotate-6" style={{ color: t.fg }}>{s.glyph}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
