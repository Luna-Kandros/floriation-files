import { useEffect, useState } from "react";
import { SITES, type Site } from "../data/sites";
import { Link } from "../router";
import { currentEra, eraHref, type Era } from "../era";
import { ambientLevel, cycleAmbient, duckAmbient } from "../lib/ambient";

const NAV: [string, string][] = [
  ["/", "Hub"],
  ["/setting", "Setting"],
  ["/floriation", "Floriation"],
  ["/people", "People"],
  ["/flowers", "Flowers"],
  ["/wire", "The Wire"],
];

const NAV25: [string, string][] = [
  ["/", "Horizon"],
  ["/protocol", "The Protocol"],
  ["/gen4", "Gen IV"],
  ["/factions", "Factions"],
  ["/files", "Files"],
];

const LEVEL_TITLE: Record<number, string> = {
  0: "silent — click to let the room breathe",
  1: "room tone · barely there",
  2: "room tone · the room breathes",
  3: "room tone · the room is close",
};

function SoundControl() {
  const [level, setLevel] = useState(ambientLevel());
  return (
    <button
      onClick={() => setLevel(cycleAmbient())}
      title={LEVEL_TITLE[level]}
      aria-label="ambient sound"
      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/12 text-white/55 transition hover:text-white"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 5 6 9H3v6h3l5 4V5z" />
        {level === 0 ? (
          <><path d="m16 9 5 6" /><path d="m21 9-5 6" /></>
        ) : (
          <>
            {level >= 1 && <path d="M15.5 8.5a5 5 0 0 1 0 7" />}
            {level >= 2 && <path d="M18.2 6.2a8.5 8.5 0 0 1 0 11.6" />}
            {level >= 3 && <path d="M20.8 4a12 12 0 0 1 0 16" />}
          </>
        )}
      </svg>
    </button>
  );
}

function EraSwitch() {
  const era = currentEra();
  return (
    <div className="flex shrink-0 items-center rounded-full border border-white/12 p-0.5" title="switch the era — the world changes">
      {(["2012", "2025"] as Era[]).map((e) => {
        const on = era === e;
        return (
          <a key={e} href={eraHref(e)} className={`rounded-full px-2.5 py-1.5 text-[11px] font-bold no-underline transition md:px-3 ${on ? (e === "2012" ? "bg-[#b794ff] text-[#150a30]" : "bg-[#7fe5c8] text-[#05251b]") : "text-white/50 hover:text-white"}`}>
            <span className="font-mono2">{e === "2012" ? "2010s" : e}</span>
            <span className="ml-1 hidden whitespace-nowrap lg:inline">{e === "2012" ? "· the rift" : "· quiet horizon"}</span>
          </a>
        );
      })}
    </div>
  );
}

const SOUND_SITES = new Set(["seraphina", "bnbc"]);

export function ArchiveBar({ site, path }: { site?: Site; path: string }) {
  const era = currentEra();
  useEffect(() => {
    duckAmbient(site && SOUND_SITES.has(site.id) ? 0.3 : 1);
  }, [site?.id]);
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0716]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-12 max-w-[1400px] items-center gap-4 px-4 md:px-6">
        <Link to="/" className="group flex shrink-0 items-center gap-2.5 text-white no-underline">
          {site ? <span className="font-mono2 text-xs text-white/60 group-hover:text-white">←</span> : <span className="h-2.5 w-2.5 rounded-full bg-[#b794ff] shadow-[0_0_14px_#b794ff]" />}
          <span className="font-fraunces text-[17px] font-semibold tracking-tight">The Floriation Files</span>
        </Link>
        <EraSwitch />
        {site ? (
          <>
            <div className="mx-auto flex min-w-0 max-w-xl flex-1 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-mono2 text-[11px] text-white/70">
              <span style={{ color: site.color }}>●</span>
              <span className="truncate">http://{site.url}/</span>
            </div>
            <div className="mono-label hidden shrink-0 text-[10px] text-white/45 md:block">
              capture №{String(site.no).padStart(2, "0")} · 14.03.2012
            </div>
          </>
        ) : (
          <>
            <nav className="noscroll ml-auto flex items-center gap-1 overflow-x-auto">
              {(era === "2025" ? NAV25 : NAV).map(([to, label]) => {
                const on = to === "/" ? path === "/" : path.startsWith(to);
                return (
                  <Link key={to} to={to} className={`relative whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] no-underline transition ${on ? "text-white" : "text-white/55 hover:text-white"}`}>
                    {label}
                    {on ? <span className="absolute inset-x-3 -bottom-[7px] h-[2px] rounded" style={{ background: era === "2025" ? "#7fe5c8" : "#b794ff", boxShadow: `0 0 10px ${era === "2025" ? "#7fe5c8" : "#b794ff"}` }} /> : null}
                  </Link>
                );
              })}
            </nav>
            <div className="mono-label hidden shrink-0 items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-[10px] text-white/55 lg:flex">
              <i className="h-1.5 w-1.5 rounded-full" style={{ animation: "pulse-dot 2.4s infinite", background: era === "2025" ? "#7fe5c8" : "#b794ff" }} />
              {era === "2025" ? <>era <b className="text-[#7fe5c8]">III</b> · the quiet horizon · 2025</> : <>era <b className="text-[#b794ff]">II</b> · the rift</>}
            </div>
          </>
        )}
        {era === "2012" ? <SoundControl /> : null}
      </div>
    </header>
  );
}

export function Dock({ currentId }: { currentId?: string }) {
  if (currentEra() === "2025") return null;
  return (
    <div className="fixed bottom-4 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-white/12 bg-[#0b0716]/80 p-1.5 shadow-2xl backdrop-blur-xl lg:flex">
      <Link to="/" className="group relative grid h-9 w-9 place-items-center rounded-full text-sm text-white/70 no-underline hover:bg-white/10">
        ◐
        <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black/80 px-2 py-1 text-[11px] opacity-0 transition group-hover:opacity-100">The Hub</span>
      </Link>
      <span className="mx-1 h-5 w-px bg-white/15" />
      {SITES.map((s) => {
        const on = s.id === currentId;
        return (
          <Link key={s.id} to={`/s/${s.id}`} className="group relative grid h-9 w-9 place-items-center rounded-full text-[15px] no-underline transition hover:scale-110" style={{ color: s.color, background: on ? s.color + "30" : "transparent", boxShadow: on ? `0 0 0 1px ${s.color}88, 0 0 18px ${s.color}55` : undefined }}>
            {s.glyph}
            <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black/85 px-2 py-1 text-[11px] text-white opacity-0 transition group-hover:opacity-100">{s.name}</span>
          </Link>
        );
      })}
    </div>
  );
}

export function CaptureFoot({ site }: { site: Site }) {
  const i = SITES.findIndex((s) => s.id === site.id);
  const prev = SITES[(i + SITES.length - 1) % SITES.length];
  const next = SITES[(i + 1) % SITES.length];
  return (
    <footer className="relative border-t border-white/10 bg-[#0b0716] px-4 pb-24 pt-10 text-white md:px-6">
      <div className="mx-auto grid max-w-[1400px] gap-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="mono-label mb-3 text-[#b794ff]">end of capture №{String(site.no).padStart(2, "0")}</div>
          <p className="max-w-md font-fraunces text-xl font-light italic leading-snug text-white/80">“{site.note}”</p>
          <p className="mono-label mt-3 text-[10px] text-white/35">— archivist's note · snapshot 14.03.2012</p>
        </div>
        {[prev, next].map((s, k) => (
          <Link key={s.id} to={`/s/${s.id}`} className="group relative overflow-hidden rounded-2xl border border-white/10 p-5 no-underline transition hover:-translate-y-1" style={{ background: `linear-gradient(135deg, ${s.color}22, transparent 70%)` }}>
            <div className="mono-label text-[10px] text-white/45">{k === 0 ? "← previous capture" : "next capture →"}</div>
            <div className="mt-2 font-fraunces text-2xl text-white">{s.name}</div>
            <div className="mt-1 text-sm text-white/55">{s.kind}</div>
            <div className="absolute -bottom-4 right-3 text-7xl opacity-20 transition group-hover:opacity-50" style={{ color: s.color }}>{s.glyph}</div>
          </Link>
        ))}
      </div>
    </footer>
  );
}

export function ArchiveFooter() {
  return <footer className="border-t border-white/10 px-4 pb-24 pt-0 md:px-6" />;
}

export function Veil({ p, site }: { p: "idle" | "in" | "out"; site?: Site }) {
  const era = currentEra();
  return (
    <div className="veil" data-p={p} data-v={site?.veil ?? "wipe"} style={{ ["--vbg" as string]: site?.vbg ?? "#2a1650", ["--vfg" as string]: site?.vfg ?? "#ffffff" }}>
      <div className="text-center">
        <div className="mono-label text-[11px] opacity-70">{site ? `loading capture №${String(site.no).padStart(2, "0")}` : era === "2025" ? "The Quiet Horizon" : "The Floriation Files"}</div>
        <div className="my-3 font-fraunces text-4xl font-light md:text-6xl">{site?.name ?? (era === "2025" ? "Quiet Horizon" : "Rift Era Archive")}</div>
        <div className="mono-label text-[11px] opacity-70">{site ? site.url : "retrieving…"}</div>
        <div key={p + (site?.id ?? "")} className="vbar mx-auto mt-6 h-[3px] w-48 bg-current" />
      </div>
    </div>
  );
}
