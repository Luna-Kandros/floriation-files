"use client";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Comments } from "../components/Comments";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Portrait } from "../components/Portrait";
import { PEOPLE } from "../data/people";

/* ───────────────────────── palette ───────────────────────── */
const C = {
  black: "#0E0204", wine: "#A30E2B", blush: "#DFBBCA", twilight: "#774972", old: "#7C5D72",
  plum: "#1A0711", deep: "#2A0B1D", mute: "#A98AA0", cream: "#FCEAF1",
};

/* ───────────────────────── helpers ───────────────────────── */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ───────────────────────── pines: tiled silhouettes, never cropped ───────────────────────── */
function pineSvg(seed: number, count: number, minH: number, maxH: number, color: string, opacity: number) {
  const W = 2400;
  const H = maxH;
  const r = rng(seed);
  let d = "";
  const f = (n: number) => n.toFixed(1);
  for (let i = 0; i < count; i++) {
    const h = minH + r() * (maxH - minH);
    const w = h * (0.3 + r() * 0.1);
    const x = Math.min(W - w / 2 - 2, Math.max(w / 2 + 2, ((i + 0.1 + r() * 0.8) / count) * W));
    const top = H - h;
    const n = 7;
    const left: string[] = [];
    const right: string[] = [];
    let yn = top;
    for (let t = 1; t <= n; t++) {
      const fr = t / n;
      const y = top + fr * h * 0.94;
      yn = y;
      const hwL = (w / 2) * (0.25 + 0.75 * fr) * (0.88 + r() * 0.24);
      const hwR = (w / 2) * (0.25 + 0.75 * fr) * (0.88 + r() * 0.24);
      left.push(`L${f(x - hwL)} ${f(y)}`);
      right.push(`L${f(x + hwR)} ${f(y)}`);
      if (t < n) {
        const ny = y - (h / n) * 0.18;
        left.push(`L${f(x - hwL * 0.42)} ${f(ny)}`);
        right.push(`L${f(x + hwR * 0.42)} ${f(ny)}`);
      }
    }
    d += `M${f(x)} ${f(top)}${left.join("")}L${f(x - 2.5)} ${f(yn - (h / n) * 0.1)}L${f(x - 2.5)} ${H}L${f(x + 2.5)} ${H}L${f(x + 2.5)} ${f(yn - (h / n) * 0.1)}${right.reverse().join("")}Z`;
  }
  return `<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='${H}' viewBox='0 0 ${W} ${H}'><path d='${d}' fill='${color}' fill-opacity='${opacity}'/></svg>`;
}

function Pines({ seed, count, minH, maxH, color, opacity = 1 }: { seed: number; count: number; minH: number; maxH: number; color: string; opacity?: number }) {
  const uri = useMemo(() => `url("data:image/svg+xml;utf8,${encodeURIComponent(pineSvg(seed, count, minH, maxH, color, opacity))}")`, [seed, count, minH, maxH, color, opacity]);
  return <div className="absolute inset-0" style={{ backgroundImage: uri, backgroundRepeat: "repeat-x", backgroundSize: "auto 100%", backgroundPosition: "50% 100%" }} aria-hidden />;
}

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`rv ${on ? "rv-on" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function Eyebrow({ n, children, dark = false }: { n: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`f-mono flex items-center gap-4 text-[11px] uppercase tracking-[.4em] ${dark ? "text-[#A30E2B]" : "text-[#E7C3D4]"}`}>
      <span className="h-px w-12 bg-current opacity-70" /><span>{n}</span><span>{children}</span>
    </div>
  );
}

function Dahlia({ size = 64, className = "", tones = ["#7A0E24", "#A30E2B", "#D8334F"], spin = 60, style }: {
  size?: number; className?: string; tones?: string[]; spin?: number; style?: React.CSSProperties;
}) {
  const layers = [
    { n: 18, rx: 6, ry: 22, cy: 26, fill: tones[0] }, { n: 14, rx: 6.5, ry: 18, cy: 30, fill: tones[1] },
    { n: 10, rx: 6, ry: 13, cy: 36, fill: tones[2] }, { n: 6, rx: 4.5, ry: 8, cy: 42, fill: tones[2] },
  ];
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden
      style={{ ...style, animation: spin ? `spin ${spin}s linear infinite` : undefined }}>
      {layers.map((L, li) => (
        <g key={li} transform={`rotate(${li * 9} 50 50)`}>
          {Array.from({ length: L.n }, (_, i) => (
            <ellipse key={i} cx="50" cy={L.cy} rx={L.rx} ry={L.ry} fill={L.fill} stroke="rgba(0,0,0,.16)" strokeWidth=".5"
              transform={`rotate(${(i * 360) / L.n} 50 50)`} />
          ))}
        </g>
      ))}
      <circle cx="50" cy="50" r="4" fill="#FCEAF1" opacity=".8" />
    </svg>
  );
}

function Seal({ size = 84 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      <defs>
        <radialGradient id="sealg" cx=".35" cy=".3" r=".9">
          <stop offset="0" stopColor="#E0364F" /><stop offset=".6" stopColor="#A30E2B" /><stop offset="1" stopColor="#5E0817" />
        </radialGradient>
      </defs>
      <path d="M50 5c10 0 14 8 24 8s16 8 14 18 8 16 4 26-12 12-12 22-12 14-22 14-14 8-24 4-8-12-18-16S2 74 6 64 4 46 10 36s10-14 20-16S40 5 50 5Z" fill="url(#sealg)" />
      <circle cx="50" cy="50" r="27" fill="none" stroke="rgba(255,200,215,.45)" strokeWidth="1.5" />
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={i} cx="50" cy="36" rx="5" ry="12" fill="rgba(255,205,220,.35)" transform={`rotate(${i * 45} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="5" fill="rgba(255,225,235,.7)" />
    </svg>
  );
}

/* ───────────────────────── site context (navigation without leaving the page) ───────────────────────── */
type Intent = { kind: "intro" | "seat" | "object"; label: string } | null;
type Ctx = {
  view: "house" | "warmth"; go: (id: string) => void; openWarmth: () => void; house: () => void;
  ask: (i: NonNullable<Intent>) => void; intent: Intent; setIntent: (i: Intent) => void;
};
const SiteCtx = createContext<Ctx>(null!);
const useSite = () => useContext(SiteCtx);

const smooth = () => (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth") as ScrollBehavior;

/* ───────────────────────── audio: synthesized sound (Web Audio — no files) ───────────────────────── */
let AC: AudioContext | null = null;
function actx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!AC) AC = new Ctor();
  if (AC.state === "suspended") void AC.resume();
  return AC;
}
function ramp(p: AudioParam, to: number, sec: number) {
  const a = AC;
  if (!a) return;
  const now = a.currentTime;
  p.cancelScheduledValues(now);
  p.setValueAtTime(p.value, now);
  p.linearRampToValueAtTime(Math.max(0.0001, to), now + sec);
}
function noiseBuffer(a: AudioContext, pops: boolean) {
  const len = Math.floor(a.sampleRate * 2);
  const buf = a.createBuffer(1, len, a.sampleRate);
  const d = buf.getChannelData(0);
  if (!pops) {
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 3.2;
    }
  } else {
    let next = 500;
    for (let i = 0; i < len; i++) {
      if (i >= next) {
        const amp = 0.2 + Math.random() * 0.8;
        for (let k = 0; k < 36 && i + k < len; k++) d[i + k] += (Math.random() * 2 - 1) * amp * Math.exp(-k / 6);
        next = i + 500 + Math.floor(Math.random() * 6800);
      }
    }
  }
  return buf;
}

/* Find your note: filtered room hum + two detuned lows, merging into a 432 Hz singing bowl */
type NoteVoice = { update: (lvl: number, tuned: boolean) => void; fadeOut: (sec?: number) => void };
function makeNoteVoice(): NoteVoice | null {
  const a = actx();
  if (!a) return null;
  const out = a.createGain(); out.gain.value = 0.0001; out.connect(a.destination);
  const noise = a.createBufferSource(); noise.buffer = noiseBuffer(a, false); noise.loop = true;
  const nf = a.createBiquadFilter(); nf.type = "lowpass"; nf.frequency.value = 320;
  const ng = a.createGain(); ng.gain.value = 0.0001;
  noise.connect(nf); nf.connect(ng); ng.connect(out);
  const o1 = a.createOscillator(); o1.type = "triangle"; o1.frequency.value = 58;
  const o2 = a.createOscillator(); o2.type = "triangle"; o2.frequency.value = 58.9;
  const g1 = a.createGain(); g1.gain.value = 0.0001;
  const g2 = a.createGain(); g2.gain.value = 0.0001;
  o1.connect(g1); g1.connect(out); o2.connect(g2); g2.connect(out);
  const bowl = a.createGain(); bowl.gain.value = 0.0001; bowl.connect(out);
  const bOsc = ([216, 432, 518.4, 648] as const).map((f, i) => {
    const o = a.createOscillator(); o.type = "sine"; o.frequency.value = f;
    const g = a.createGain(); g.gain.value = [0.55, 0.5, 0.22, 0.13][i];
    o.connect(g); g.connect(bowl); o.start();
    return o;
  });
  noise.start(); o1.start(); o2.start();
  let dead = false;
  return {
    update(lvl, tuned) {
      if (dead) return;
      const l = Math.min(100, Math.max(0, lvl)) / 100;
      ramp(out.gain, 0.42, 0.5);
      ramp(ng.gain, tuned ? 0.03 : 0.3 + 0.32 * l, 1.2);
      ramp(g1.gain, tuned ? 0.012 : 0.03 + 0.17 * l * l, 1.2);
      ramp(g2.gain, tuned ? 0.012 : 0.03 + 0.17 * l * l, 1.2);
      ramp(bowl.gain, tuned ? 0.85 : 0.0001, tuned ? 1.4 : 1.6);
      if (tuned) {
        ramp(o1.frequency, 216, 1.8);
        ramp(o2.frequency, 432, 1.8);
      } else {
        ramp(o1.frequency, 57 + 10 * l, 0.9);
        ramp(o2.frequency, 58.6 + 11 * l, 0.9);
      }
    },
    fadeOut(sec = 1.4) {
      if (dead) return;
      dead = true;
      ramp(out.gain, 0.0001, sec);
      window.setTimeout(() => {
        try { noise.stop(); o1.stop(); o2.stop(); bOsc.forEach((o) => o.stop()); out.disconnect(); } catch { /* already stopped */ }
      }, sec * 1000 + 150);
    },
  };
}

/* Warmth (HOLD): sub-bass + choir pad through an opening low-pass + crystal overtone */
type WarmVoice = { setLevel: (warm: number) => void; setHolding: (on: boolean) => void; fadeOut: (sec?: number) => void };
function makeWarmVoice(): WarmVoice | null {
  const a = actx();
  if (!a) return null;
  const out = a.createGain(); out.gain.value = 0.0001; out.connect(a.destination);
  const sub = a.createOscillator(); sub.type = "sine"; sub.frequency.value = 41.2;
  const subG = a.createGain(); subG.gain.value = 0.8;
  sub.connect(subG); subG.connect(out);
  const lp = a.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 180; lp.Q.value = 0.7;
  const padG = a.createGain(); padG.gain.value = 0.12;
  lp.connect(padG); padG.connect(out);
  const padOsc = ([216, 217.3, 324, 432] as const).map((f, i) => {
    const o = a.createOscillator(); o.type = i === 3 ? "sine" : "triangle"; o.frequency.value = f;
    const g = a.createGain(); g.gain.value = [0.5, 0.38, 0.28, 0.15][i];
    o.connect(g); g.connect(lp); o.start();
    return o;
  });
  const cr = a.createOscillator(); cr.type = "sine"; cr.frequency.value = 1296;
  const crG = a.createGain(); crG.gain.value = 0.0001;
  cr.connect(crG); crG.connect(out); cr.start();
  let holding = false;
  let level = 0;
  let dead = false;
  const master = () => (holding ? 0.13 + 0.4 * (level / 100) : 0.0001);
  return {
    setLevel(warm) {
      if (dead) return;
      level = Math.min(100, Math.max(0, warm));
      const tlev = level / 100;
      ramp(lp.frequency, 180 + 1300 * tlev * tlev, 0.3);
      ramp(subG.gain, 0.55 + 0.45 * tlev, 0.35);
      ramp(padG.gain, 0.1 + 0.24 * tlev, 0.35);
      ramp(crG.gain, tlev >= 0.85 ? ((tlev - 0.85) / 0.15) * 0.08 : 0.0001, 0.5);
      if (holding) ramp(out.gain, master(), 0.3);
    },
    setHolding(on) {
      if (dead) return;
      holding = on;
      ramp(out.gain, on ? master() : 0.0001, on ? 0.9 : 2.5);
    },
    fadeOut(sec = 2.5) {
      if (dead) return;
      dead = true;
      ramp(out.gain, 0.0001, sec);
      window.setTimeout(() => {
        try { sub.stop(); padOsc.forEach((o) => o.stop()); cr.stop(); out.disconnect(); } catch { /* already stopped */ }
      }, sec * 1000 + 150);
    },
  };
}

/* Her Voice, Vol. I: 8 seconds of vinyl crackle under a muffled evening note */
type VinylPreview = { stop: () => void };
function makeVinylPreview(): VinylPreview | null {
  const a = actx();
  if (!a) return null;
  const out = a.createGain(); out.gain.value = 0.0001; out.connect(a.destination);
  ramp(out.gain, 0.85, 0.8);
  const crk = a.createBufferSource(); crk.buffer = noiseBuffer(a, true); crk.loop = true;
  const cf = a.createBiquadFilter(); cf.type = "bandpass"; cf.frequency.value = 3000; cf.Q.value = 0.6;
  const cg = a.createGain(); cg.gain.value = 0.16;
  crk.connect(cf); cf.connect(cg); cg.connect(out);
  const noteG = a.createGain(); noteG.gain.value = 0.2;
  const nfil = a.createBiquadFilter(); nfil.type = "lowpass"; nfil.frequency.value = 780;
  noteG.connect(nfil); nfil.connect(out);
  const oscs = [216, 324].map((f) => {
    const o = a.createOscillator(); o.type = "triangle"; o.frequency.value = f;
    const g = a.createGain(); g.gain.value = 0.55;
    o.connect(g); g.connect(noteG); o.start();
    return o;
  });
  const lfo = a.createOscillator(); lfo.type = "sine"; lfo.frequency.value = 0.65;
  const lfoG = a.createGain(); lfoG.gain.value = 2.2;
  lfo.connect(lfoG); oscs.forEach((o) => lfoG.connect(o.frequency)); lfo.start();
  crk.start();
  let stopped = false;
  return {
    stop() {
      if (stopped) return;
      stopped = true;
      ramp(out.gain, 0.0001, 1.1);
      window.setTimeout(() => {
        try { crk.stop(); oscs.forEach((o) => o.stop()); lfo.stop(); out.disconnect(); } catch { /* already stopped */ }
      }, 1300);
    },
  };
}



/* ───────────────────────── overlay: grain, glow, click ring, scroll thread ───────────────────────── */
function Overlay() {
  const glow = useRef<HTMLDivElement>(null);
  const [rings, setRings] = useState<{ id: number; x: number; y: number }[]>([]);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0, tx = 0, ty = 0, x = 0, y = 0, id = 0;
    const mv = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; };
    const loop = () => {
      x += (tx - x) * 0.12; y += (ty - y) * 0.12;
      if (glow.current) glow.current.style.transform = `translate3d(${x - 210}px,${y - 210}px,0)`;
      raf = requestAnimationFrame(loop);
    };
    const click = (e: MouseEvent) => {
      const n = ++id;
      setRings((r) => [...r.slice(-4), { id: n, x: e.clientX, y: e.clientY }]);
      setTimeout(() => setRings((r) => r.filter((q) => q.id !== n)), 1200);
    };
    const sc = () => { const h = document.documentElement.scrollHeight - window.innerHeight; setP(h > 0 ? window.scrollY / h : 0); };
    window.addEventListener("pointermove", mv); window.addEventListener("click", click);
    window.addEventListener("scroll", sc, { passive: true }); sc(); raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", mv); window.removeEventListener("click", click); window.removeEventListener("scroll", sc); };
  }, []);
  return (
    <>
      <div className="grainfx pointer-events-none fixed inset-0 z-[80]" />
      <div ref={glow} className="glow pointer-events-none fixed left-0 top-0 z-[79] h-[420px] w-[420px] rounded-full" />
      {rings.map((r) => (
        <React.Fragment key={r.id}>
          <span className="ring" style={{ left: r.x, top: r.y, borderColor: "rgba(252,234,241,.75)" }} />
          <span className="ring r2" style={{ left: r.x, top: r.y, borderColor: "rgba(163,14,43,.8)" }} />
        </React.Fragment>
      ))}
      <div className="pointer-events-none fixed right-3 top-[18%] z-[78] hidden h-[64%] w-px bg-[#DFBBCA]/15 md:block">
        <span className="absolute -left-[5px] h-[11px] w-[11px] rounded-full bg-[#A30E2B] shadow-[0_0_14px_3px_rgba(163,14,43,.6)]" style={{ top: `calc(${p * 100}% - 5px)` }} />
      </div>
    </>
  );
}

/* ───────────────────────── header ───────────────────────── */

function Header() {
  const { go, openWarmth, view } = useSite();
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const link = "f-mono text-[11px] uppercase tracking-[.28em] text-[#F3D3E1]/80 transition-colors hover:text-white";
  return (
    <header className={`fixed inset-x-0 top-0 z-[45] pt-12 transition-colors duration-500 ${solid || menu ? "bg-[#0E0204] backdrop-blur-md" : ""}`}>
      <div className="mx-auto flex h-20 max-w-[1500px] items-center justify-between px-6 md:px-14">
        <button onClick={() => { setMenu(false); go("top"); }} className="flex items-center gap-4" aria-label="Seraphina — back to the top">
          <Dahlia size={44} spin={40} />
          <span className="f-display text-[24px] tracking-[.35em] text-[#F3D3E1] md:text-[28px]">SERAPHINA</span>
        </button>
        <nav className="hidden items-center gap-8 lg:flex">
          <button onClick={openWarmth} className={`${link} flex items-center gap-2 ${view === "warmth" ? "!text-white" : ""}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-[#E8A3BC] shadow-[0_0_10px_2px_rgba(232,163,188,.7)]" />Warmth
          </button>
          <button type="button" onClick={() => { setMenu(false); go("invitation"); }} className="f-mono flex items-center gap-3 rounded-full border border-[#DFBBCA]/40 px-6 py-3 text-[11px] uppercase tracking-[.28em] text-[#F3D3E1] transition hover:border-[#DFBBCA] hover:bg-[#A30E2B]/40">
            <span className="h-2 w-2 rounded-full bg-[#A30E2B]" />Invitation
          </button>
        </nav>
        <button className="f-mono text-[11px] uppercase tracking-[.3em] text-[#F3D3E1] lg:hidden" onClick={() => setMenu((m) => !m)} aria-expanded={menu}>{menu ? "Close" : "Menu"}</button>
      </div>
      {menu && (
        <div className="flex flex-col gap-5 px-6 pb-8 lg:hidden">
          <button onClick={() => { setMenu(false); openWarmth(); }} className={`${link} text-left`}>Warmth</button>
          <button type="button" onClick={() => { setMenu(false); go("invitation"); }} className={`${link} !text-[#E8A3BC] text-left`}>Invitation</button>
        </div>
      )}
    </header>
  );
}

/* ───────────────────────── hero (kept) ───────────────────────── */
function ResonantWord({ text }: { text: string }) {
  const refs = useRef<(HTMLSpanElement | null)[]>([]);
  useEffect(() => {
    const move = (e: MouseEvent) => {
      refs.current.forEach((s) => {
        if (!s) return;
        const r = s.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const k = Math.exp(-(dx * dx + dy * dy) / (2 * 180 * 180));
        s.style.transform = `translateY(${-k * 30}px) scale(${1 + k * 0.1})`;
        s.style.textShadow = `0 0 ${k * 44}px rgba(255,170,205,${k * 0.95})`;
      });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <h1 aria-label={text} className="f-display select-none text-[clamp(60px,14.5vw,230px)] leading-[.95] tracking-[.01em]" style={{ color: C.cream }}>
      {text.split("").map((ch, i) => (
        <span key={i} className="letter-in inline-block" style={{ animationDelay: `${0.3 + i * 0.07}s` }}>
          <span
            ref={(el) => {
              refs.current[i] = el;
            }}
            className="inline-block"
            style={{ transition: "transform .3s ease-out, text-shadow .3s ease-out" }}
          >
            {ch}
          </span>
        </span>
      ))}
    </h1>
  );
}

function Hero() {
  const { go, openWarmth } = useSite();
  const ref = useRef<HTMLElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const stars = useMemo(() => { const r = rng(3); return Array.from({ length: 70 }, () => ({ x: r() * 100, y: r() * 62, s: 1 + r() * 1.8, o: 0.25 + r() * 0.6 })); }, []);
  const motes = useMemo(() => { const r = rng(9); return Array.from({ length: 26 }, () => ({ x: r() * 100, y: 55 + r() * 40, d: 6 + r() * 8, dl: r() * 8, s: 2 + r() * 3 })); }, []);
  useEffect(() => {
    const el = ref.current!;
    const mv = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
      layers.current.forEach((l, i) => { if (l) l.style.transform = `translate3d(${-x * (i + 1) * 9}px,${-y * (i + 1) * 5}px,0)`; });
    };
    el.addEventListener("pointermove", mv);
    return () => el.removeEventListener("pointermove", mv);
  }, []);
  const L = (i: number) => (el: HTMLDivElement | null) => { layers.current[i] = el; };
  return (
    <section id="top" ref={ref} className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden"
      style={{ background: "linear-gradient(180deg,#C4689B 0%,#A8508C 22%,#7A2E78 45%,#4F1654 62%,#2A0B1D 86%,#0E0204 100%)" }}>
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 42% 34% at 50% 22%,rgba(255,215,236,.6),transparent 72%)" }} />
      {stars.map((s, i) => <span key={i} className="absolute rounded-full bg-white" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, opacity: s.o }} />)}
      <div ref={L(0)} className="absolute left-1/2 top-[12%] -ml-[min(137px,17vw)]">
        <div className="breathe relative h-[min(274px,34vw)] w-[min(274px,34vw)] rounded-full"
          style={{ background: "radial-gradient(circle at 38% 30%,#FFF6FA,#F6DCE8 55%,#E7BBD0)", boxShadow: "0 0 90px 30px rgba(255,205,232,.45)" }}>
          <span className="absolute rounded-full bg-[#A05A82]/25" style={{ left: "55%", top: "9%", width: "14%", height: "14%" }} />
          <span className="absolute rounded-full bg-[#A05A82]/25" style={{ left: "12%", top: "34%", width: "20%", height: "20%" }} />
          <span className="absolute rounded-full bg-[#A05A82]/25" style={{ left: "62%", top: "46%", width: "10%", height: "10%" }} />
        </div>
      </div>
      <div ref={L(1)} className="absolute inset-x-[-3%] bottom-[18%] h-[46%]">
        <svg viewBox="0 0 1440 400" preserveAspectRatio="none" className="h-full w-full"><path d="M0 230C160 160 300 170 460 215S760 300 980 230 1280 90 1440 180V400H0Z" fill="#7E3374" opacity=".85" /></svg>
      </div>
      <div ref={L(2)} className="absolute inset-x-[-3%] bottom-[10%] h-[40%]">
        <svg viewBox="0 0 1440 400" preserveAspectRatio="none" className="h-full w-full"><path d="M0 200C220 120 380 140 560 210S900 120 1100 150 1360 230 1440 190V400H0Z" fill="#5E2160" opacity=".9" /></svg>
      </div>
      <div ref={L(3)} className="absolute inset-x-[-2%] bottom-0 h-[46%] opacity-90"><Pines seed={11} count={30} minH={190} maxH={330} color="#2c0b27" /></div>
      <div ref={L(4)} className="absolute inset-x-[-2%] bottom-[-2%] h-[32%]"><Pines seed={29} count={15} minH={270} maxH={400} color="#0E0204" /></div>
      <div className="mist absolute inset-x-0 bottom-[22%] h-40" />
      {motes.map((m, i) => <span key={i} className="mote absolute rounded-full bg-[#FFD6E8]" style={{ left: `${m.x}%`, top: `${m.y}%`, width: m.s, height: m.s, animationDuration: `${m.d}s`, animationDelay: `${m.dl}s` }} />)}

      <div className="relative z-10 flex flex-col items-center px-5 pb-12 pt-[52vh] text-center">
        <p className="f-mono text-[11px] uppercase tracking-[.45em] text-[#F3D3E1]/85 md:text-[12px]">The first voice · a private villa</p>
        <p className="f-serif mt-6 text-[28px] italic text-[#F6DCE8] md:text-[38px]">come into</p>
        <ResonantWord text="RESONANCE" />
        <p className="f-serif mt-8 max-w-[560px] text-[22px] leading-[1.5] text-[#FCEAF1] md:text-[27px]">
          Seraphina is the one true note a crowded room tunes itself to.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button onClick={() => go("invitation")} className="f-mono rounded-full bg-[#A30E2B] px-8 py-4 text-[11px] uppercase tracking-[.3em] text-[#FCEAF1] transition hover:bg-[#C21236]">Request an invitation</button>
          <button onClick={openWarmth} className="f-mono rounded-full border border-[#F3D3E1]/50 px-8 py-4 text-[11px] uppercase tracking-[.3em] text-[#F3D3E1] transition hover:bg-white/10">Feel the warmth →</button>
        </div>
        <p className="f-mono mt-8 text-[10px] uppercase tracking-[.5em] text-[#DFBBCA]/70">By introduction only</p>
      </div>
    </section>
  );
}

/* ───────────────────────── dividers ───────────────────────── */
/** The only drip divider on the page: black melts into the blush section. Kept sparse. */
function Melt({ color }: { color: string }) {
  const g = useMemo(() => {
    const r = rng(21);
    const pts: string[] = ["-200,0", "1640,0"];
    for (let x = 1640; x >= -200; x -= 90) pts.push(`${x},${22 + r() * 16}`);
    const drips = [140, 330, 610, 790, 1010, 1240, 1400].map((x, i) => ({ x: x + r() * 30, L: 24 + r() * 50, w: 8 + r() * 5, anim: i === 2 || i === 5 }));
    return { poly: pts.join(" "), drips };
  }, []);
  return (
    <svg className="pointer-events-none absolute left-0 top-0 z-[1] h-[150px] w-full" viewBox="0 0 1440 150" preserveAspectRatio="xMidYMin slice" style={{ overflow: "visible" }} aria-hidden>
      <defs>
        <filter id="gooM" x="-5%" y="-20%" width="110%" height="170%">
          <feGaussianBlur stdDeviation="7" /><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" />
        </filter>
      </defs>
      <g filter="url(#gooM)" fill={color}>
        <polygon points={g.poly} />
        {g.drips.map((d, i) => (
          <g key={i} style={{ ["--L" as string]: `${d.L}px` }}>
            <rect className={d.anim ? "thread" : ""} x={d.x - d.w / 2} y="22" width={d.w} height={d.L} rx={d.w / 2} />
            <circle className={d.anim ? "bulb" : ""} cx={d.x} cy={d.anim ? 22 : 22 + d.L} r={d.w * 0.95} />
          </g>
        ))}
      </g>
      <circle cx="470" cy="104" r="6" fill={color} /><circle cx="1130" cy="92" r="4" fill={color} /><circle cx="920" cy="74" r="3" fill={color} />
    </svg>
  );
}

/** Soft organic edge, no drips. */
function Wave({ color, v = 0, h = 80 }: { color: string; v?: 0 | 1; h?: number }) {
  const d = v === 0
    ? "M0 0H1440V44C1280 92 1120 14 920 50S560 98 380 52 130 18 0 58Z"
    : "M0 0H1440V60C1250 18 1090 90 880 52S520 8 330 56 110 86 0 44Z";
  return (
    <svg className="pointer-events-none absolute left-0 top-0 z-[1] w-full" style={{ height: h }} viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden>
      <path d={d} fill={color} />
    </svg>
  );
}

/* ───────────────────────── I · premise ───────────────────────── */
function Manifesto() {
  return (
    <section id="premise" className="relative overflow-hidden px-6 pb-20 pt-40 md:px-14" style={{ background: C.blush }}>
      <Melt color={C.black} />
      <Dahlia size={820} spin={160} tones={["#A8566F", "#C97E95", "#E3AEC0"]} className="pointer-events-none absolute -right-72 top-4 opacity-90" />
      <div className="relative z-10 mx-auto max-w-[1300px]">
        <Reveal><Eyebrow n="I" dark>The premise</Eyebrow></Reveal>
        <Reveal delay={100}>
          <p className="f-serif mt-12 text-[clamp(34px,5.2vw,82px)] font-light leading-[1.1] text-[#0E0204]">
            You are simply <em className="text-[#A30E2B]">out of tune</em> with a world that never stops asking. Come into the circle, hear <em className="text-[#A30E2B]">one true note</em>, and let everything in you remember where it belongs.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── II · voice ───────────────────────── */
const TAGS = ["Hostess", "The first voice", "Pink Lotus", "Private circles"];

// ← если у твоего Portrait другие пропсы — поправь эту ОДНУ строку
function Face({ person }: { person: unknown }) {
  return <div className="h-full w-full [&>*]:h-full [&>*]:w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:object-top">
    <Portrait p={person as never} />
  </div>;
}

function Voice({ person }: { person: unknown }) {
  return (
    <section id="voice" className="relative overflow-hidden px-6 pb-24 pt-36 md:px-14" style={{ background: `radial-gradient(ellipse 60% 70% at 25% 55%,#3A0B22,${C.black} 70%)` }}>
      <Wave color={C.blush} />
      <div className="relative z-10 mx-auto grid max-w-[1300px] items-center gap-14 lg:grid-cols-[5fr_6fr]">
        <Reveal>
          <div className="relative mx-auto w-[min(460px,86vw)]" style={{ aspectRatio: "3 / 4.15" }}>
            <svg viewBox="0 0 400 400" className="absolute left-1/2 top-1/2 h-[128%] w-[128%] -translate-x-1/2 -translate-y-1/2" aria-hidden>
              <defs>
                <filter id="gooB"><feGaussianBlur stdDeviation="11" /><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" /></filter>
                <linearGradient id="blobG" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#D9587A" /><stop offset=".5" stopColor="#A30E2B" /><stop offset="1" stopColor="#9A6AA0" />
                  <animateTransform attributeName="gradientTransform" type="rotate" from="0 .5 .5" to="360 .5 .5" dur="20s" repeatCount="indefinite" />
                </linearGradient>
              </defs>
              <g filter="url(#gooB)" fill="url(#blobG)">
                <ellipse cx="200" cy="205" rx="120" ry="150" />
                <circle className="bl b1" cx="110" cy="100" r="52" /><circle className="bl b2" cx="300" cy="105" r="58" />
                <circle className="bl b3" cx="92" cy="305" r="50" /><circle className="bl b4" cx="312" cy="300" r="56" />
              </g>
            </svg>
            <div className="absolute inset-0 overflow-hidden border border-[#DFBBCA]/40 shadow-[0_0_80px_rgba(163,14,43,.45)]" style={{ borderRadius: "999px 999px 30px 30px" }}>
              <Face person={person} />
              <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#0E0204]/80 to-transparent" />
              <span className="f-mono absolute bottom-5 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[.45em] text-[#F3D3E1]">The first voice</span>
            </div>
            <Dahlia size={54} spin={30} tones={["#B58AA6", "#DFBBCA", "#F3D3E1"]} className="absolute -bottom-3 -right-4 opacity-80" />
          </div>
        </Reveal>
        <div>
          <Reveal><Eyebrow n="II">The first voice</Eyebrow></Reveal>
          <Reveal delay={80}><h2 className="f-display mt-6 text-[clamp(54px,9vw,140px)] leading-[.95] text-[#FCEAF1]">SERAPHINA</h2></Reveal>
          <Reveal delay={180} className="mt-7 flex flex-wrap gap-3">
            {TAGS.map((t) => <span key={t} className="f-mono rounded-full border border-[#DFBBCA]/30 px-4 py-2 text-[11px] uppercase tracking-[.22em] text-[#E7C3D4]">{t}</span>)}
          </Reveal>
          <Reveal delay={220}>
            <p className="f-serif mt-8 max-w-[600px] text-[22px] leading-[1.6] text-[#F3D3E1]/90">
              She holds the first voice at every circle — the one note the others find themselves around. No pills, no ledgers, no cameras, no questions you are not ready to answer. Only tea, dusk, and someone who waits for the real answer.
            </p>
          </Reveal>
          <Reveal delay={260}>
            <blockquote className="f-serif mt-9 max-w-[640px] border-l-2 border-[#A30E2B] pl-7 text-[30px] italic leading-[1.3] text-[#FCEAF1]">
              “Step inside, set your name down at the gate, and let the room carry the weight for an hour.”
            </blockquote>
          </Reveal>
          <Reveal delay={300} className="mt-9">
            <p className="f-mono text-[11px] uppercase tracking-[.35em] text-[#A98AA0]">Three things she will never ask</p>
            <ul className="f-serif mt-4 flex flex-wrap gap-x-9 gap-y-2 text-[22px] italic text-[#E7C3D4]">
              {["what happened to you", "what you signed", "why you are tired"].map((t) => <li key={t} className="line-through decoration-[#A30E2B] decoration-2">{t}</li>)}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── III · find your note ───────────────────────── */
function Note() {
  const [lvl, setLvl] = useState(55);
  const [tuned, setTuned] = useState(false);
  const [audible, setAudible] = useState(false);
  const youRef = useRef<SVGPathElement>(null);
  const herRef = useRef<SVGPathElement>(null);
  const st = useRef({ lvl: 55, tuned: 0, target: 0 });
  const voiceRef = useRef<NoteVoice | null>(null);
  const ensureVoice = () => (voiceRef.current ??= makeNoteVoice());
  const mute = () => {
    voiceRef.current?.fadeOut(1.2);
    voiceRef.current = null;
    setAudible(false);
  };
  useEffect(() => {
    const bye = () => { voiceRef.current?.fadeOut(1.2); voiceRef.current = null; };
    window.addEventListener("pagehide", bye);
    return () => { window.removeEventListener("pagehide", bye); bye(); };
  }, []);
  useEffect(() => { st.current.lvl = lvl; }, [lvl]);
  useEffect(() => { st.current.target = tuned ? 1 : 0; }, [tuned]);
  useEffect(() => {
    let raf = 0, t = 0;
    const W = 800, H = 300, N = 200;
    const loop = () => {
      t += 0.016;
      const s = st.current;
      s.tuned += (s.target - s.tuned) * 0.03;
      const Lv = (s.lvl / 100) * (1 - s.tuned);
      let d = "", dh = "";
      for (let i = 0; i <= N; i++) {
        const x = (i / N) * W, u = (i / N) * Math.PI * 2;
        const env = 0.3 + 0.7 * Math.sqrt(Math.sin((Math.PI * i) / N));
        const calm = Math.sin(u * 3 + t * 1.2) * 28 * (0.35 + 0.65 * s.tuned);
        const noise = (Math.sin(u * 23 + t * 7) * 0.5 + Math.sin(u * 41 - t * 5) * 0.35 + Math.sin(u * 67 + t * 11) * 0.25 + Math.sin(u * 9 + t * 2) * 0.6) * 95 * Lv;
        d += `${i ? "L" : "M"}${x.toFixed(1)},${(H / 2 + (calm + noise) * env).toFixed(1)}`;
        dh += `${i ? "L" : "M"}${x.toFixed(1)},${(H / 2 + Math.sin(u * 3 + t * 1.2) * 28 * env).toFixed(1)}`;
      }
      youRef.current?.setAttribute("d", d); herRef.current?.setAttribute("d", dh);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  const copy = tuned
    ? ["IN TUNE.", "Nothing was fixed. The room simply stopped asking."]
    : lvl < 20 ? ["A QUIET ROOM.", "Enough silence to hear yourself think. Rare — keep it."]
    : lvl < 48 ? ["A FULL ROOM.", "Many voices, all of them polite. You are managing, and managing is tiring."]
    : lvl < 76 ? ["A CROWDED ROOM.", "Everyone wants a piece of your voice, and none of them are listening to it. One evening in the circle lets the room empty out."]
    : ["STATIC.", "You can no longer hear yourself. This is the hour people come to the villa."];
  return (
    <section id="note" className="px-6 py-20 md:px-14" style={{ background: C.black }}>
      <div className="mx-auto grid max-w-[1300px] items-center gap-12 lg:grid-cols-[5fr_7fr]">
        <Reveal>
          <Eyebrow n="III">An instrument for the tired</Eyebrow>
          <h2 className="f-display mt-8 text-[clamp(48px,6.5vw,96px)] leading-[1] text-[#FCEAF1]">FIND YOUR<br /><em className="f-serif font-light text-[#E7C3D4]">note</em></h2>
          <p className="f-serif mt-6 max-w-[430px] text-[22px] leading-[1.55] text-[#F3D3E1]/90">How loud is your world right now? Drag. Watch the line. Then let her voice in.</p>
          <div className="mt-10 max-w-[460px]">
            <div className="f-mono mb-2 flex justify-between text-[10px] uppercase tracking-[.3em] text-[#A98AA0]"><span>A low hum</span><span>Static</span></div>
            <input type="range" min={0} max={100} value={lvl} onChange={(e) => { const v = +e.target.value; setLvl(v); setTuned(false); ensureVoice()?.update(v, false); setAudible(true); }} className="tune" aria-label="How loud is your world" />
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button onClick={() => { const nv = !tuned; setTuned(nv); ensureVoice()?.update(lvl, nv); setAudible(true); }} className="f-mono rounded-full border border-[#A30E2B] px-8 py-4 text-[11px] uppercase tracking-[.3em] text-[#F3D3E1] transition hover:bg-[#A30E2B]/30">
              {tuned ? "● Return to the noise" : "○ Let her voice in"}
            </button>
            {audible && (
              <button onClick={mute} className="f-mono rounded-full border border-[#DFBBCA]/40 px-6 py-4 text-[11px] uppercase tracking-[.3em] text-[#A98AA0] transition hover:border-[#DFBBCA] hover:text-[#F3D3E1]">Mute</button>
            )}
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="overflow-hidden rounded-[32px] border border-[#DFBBCA]/15 bg-[#1A0711]/70">
            <div className="relative px-7 pt-6">
              <div className="f-mono flex justify-between text-[11px] uppercase tracking-[.25em] text-[#A98AA0]">
                <span>You · {tuned ? 432 : Math.round(432 - lvl * 2.25)} Hz</span><span>Her note · 432 Hz</span>
              </div>
              <svg viewBox="0 0 800 300" className="mt-2 h-[230px] w-full" aria-hidden>
                <defs><linearGradient id="wl" x1="0" x2="1"><stop offset="0" stopColor="#B58AA6" /><stop offset="1" stopColor="#D9587A" /></linearGradient></defs>
                <path ref={herRef} fill="none" stroke="#DFBBCA" strokeOpacity=".28" strokeDasharray="4 6" strokeWidth="1.5" />
                <path ref={youRef} fill="none" stroke="url(#wl)" strokeWidth="2.4" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 6px rgba(217,88,122,.55))" }} />
              </svg>
            </div>
            <div className="border-t border-[#DFBBCA]/10 px-7 py-7">
              <h3 className="f-display text-[34px] text-[#FCEAF1]">{copy[0]}</h3>
              <p className="f-serif mt-3 max-w-[560px] text-[21px] leading-[1.5] text-[#F3D3E1]/85">{copy[1]}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── IV · seats ───────────────────────── */
const TIERS = [
  { n: "I", name: "The Overture", chairs: 24, span: "An evening", by: "Discretion", line: "Terms that need no paper, only manners.",
    text: "One evening in the circle. Tea, dusk, and the first voice.", items: ["A chair in the circle for one evening", "Dusk tea, poured in her house", "The stone bowl for your phone", "An unmarked car home"],
    quote: "Twenty-four chairs. Everyone begins with an evening.", cta: "Ask for the Overture",
    skin: { bg: "linear-gradient(160deg,#E9CDD8,#CFA2B7)", fg: "#2A0B1D", bd: "rgba(42,11,29,.25)" } },
  { n: "II", name: "The Chord", chairs: 12, span: "A weekend", by: "Patronage", line: "Terms that are honoured, not itemised.",
    text: "A weekend at the villa, from dusk to the second dawn.", items: ["Two nights under the villa roof", "A chair of your own at the long table", "A private hour with her", "A gift to the house — in a form you choose"],
    quote: "Twelve chairs at the long table. Each one is held by someone’s word.", cta: "Ask for the Chord",
    skin: { bg: "linear-gradient(160deg,#8A5384,#4A2148)", fg: "#FCEAF1", bd: "rgba(252,234,241,.25)" } },
  { n: "III", name: "The Choir", chairs: 5, span: "A season", by: "Silence", line: "Terms that are never written down, and never spoken of after.",
    text: "A season of retreats. A standing place, and a door that opens when you knock — however late.", items: ["A place at every circle", "The villa door — yours to open", "Her full attention, in private", "Terms known only to the two of you"],
    quote: "Five seats closest to the voice. They are not for sale — they are agreed.", cta: "Ask for the Choir",
    skin: { bg: "linear-gradient(160deg,#241018,#12050B)", fg: "#FCEAF1", bd: "rgba(223,187,202,.3)" } },
];

function Seats() {
  const [sel, setSel] = useState(0);
  const t = TIERS[sel];
  return (
    <section id="seats" className="relative px-6 py-24 md:px-14" style={{ background: `radial-gradient(ellipse 50% 60% at 25% 55%,#3A0B22,${C.black} 72%)` }}>
      <div className="mx-auto max-w-[1300px]">
        <Reveal><Eyebrow n="IV">The seats</Eyebrow></Reveal>
        <div className="mt-12 grid items-center gap-14 lg:grid-cols-[5fr_6fr]">
          <Reveal>
            <div className="relative mx-auto h-[min(430px,110vw)] w-[min(420px,92vw)]">
              {TIERS.map((x, i) => {
                const d = i - sel;
                return (
                  <button key={x.n} onClick={() => setSel(i)} aria-label={`Choose ${x.name}`}
                    className="absolute left-1/2 top-4 flex flex-col justify-between rounded-[22px] p-6 text-left transition-all duration-700 ease-[cubic-bezier(.2,.7,.2,1)]"
                    style={{ width: "min(290px,66vw)", height: "min(390px,92vw)", background: x.skin.bg, color: x.skin.fg, border: `1px solid ${x.skin.bd}`,
                      transform: `translateX(calc(-50% + ${d * 64}px)) rotate(${d * 5}deg)`, zIndex: 10 - Math.abs(d), opacity: d === 0 ? 1 : 0.92,
                      boxShadow: d === 0 ? "0 30px 60px rgba(0,0,0,.55)" : "0 12px 30px rgba(0,0,0,.4)" }}>
                    <span className="flex items-start justify-between"><span className="f-display text-[64px] leading-none">{x.n}</span><span className="f-mono text-[9px] uppercase tracking-[.3em] opacity-70">{x.span}</span></span>
                    <span>
                      <span className="f-display block text-[30px]">{x.name.toUpperCase()}</span>
                      <span className="f-mono mt-3 block text-[9px] uppercase tracking-[.3em] opacity-70">Settled by</span>
                      <span className="f-serif block text-[28px] italic">{x.by}</span>
                    </span>
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2"><Seal size={78} /></span>
                  </button>
                );
              })}
            </div>
            <p className="f-mono mt-6 text-center text-[11px] uppercase tracking-[.4em] text-[#A98AA0]">Choose a letter</p>
          </Reveal>
          <div key={sel} className="swap">
            <div className="flex gap-3">
              {TIERS.map((x, i) => (
                <button key={x.n} onClick={() => setSel(i)} className={`f-display h-12 w-14 rounded-full border text-[18px] transition ${i === sel ? "border-[#DFBBCA] bg-[#DFBBCA] text-[#0E0204]" : "border-[#DFBBCA]/35 text-[#F3D3E1] hover:border-[#DFBBCA]"}`}>{x.n}</button>
              ))}
            </div>
            <h3 className="f-display mt-6 text-[clamp(44px,6vw,88px)] leading-none text-[#FCEAF1]">{t.name.toUpperCase()}</h3>
            <p className="f-mono mt-4 text-[11px] uppercase tracking-[.35em] text-[#A98AA0]">Settled by · {t.chairs} chairs · {t.span}</p>
            <p className="f-display mt-2 text-[clamp(40px,5vw,72px)] leading-none text-[#E7C3D4]">{t.by.toUpperCase()}</p>
            <p className="f-serif mt-3 text-[22px] italic text-[#E7C3D4]">{t.line}</p>
            <p className="f-serif mt-6 max-w-[620px] text-[24px] leading-[1.4] text-[#FCEAF1]">{t.text}</p>
            <ul className="f-serif mt-6 space-y-2 text-[22px] text-[#F3D3E1]">
              {t.items.map((it) => <li key={it} className="flex items-center gap-4"><Dahlia size={16} spin={0} className="shrink-0" />{it}</li>)}
            </ul>
            <p className="f-mono mt-8 text-[11px] uppercase tracking-[.35em] text-[#A98AA0]">Rate</p>
            <p className="f-serif text-[26px] italic text-[#FCEAF1]">Agreed in private, after the first meeting.</p>
            <p className="f-serif mt-6 max-w-[620px] border-l-2 border-[#A30E2B] pl-5 text-[21px] italic text-[#E7C3D4]">{t.quote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── V · rules ───────────────────────── */
const RULES = [
  ["Arrive tired. Leave attended.", "Nothing is asked of you at the door but your presence. Everything else was settled before you arrived."],
  ["Nothing enters the ledger.", "No cameras, no recordings, and no trace of your visit in any registry."],
  ["What is sung in the circle stays in the circle.", "No names leave the room. No stories are told about those who sat beside you."],
  ["Titles are left at the gate.", "Inside, no one is counsel, chair, or minister. You are a guest, and the tea is the same for everyone."],
];
function Rules() {
  return (
    <section id="rules" className="px-6 py-24 md:px-14" style={{ background: C.black }}>
      <div className="mx-auto max-w-[1300px]">
        <Reveal><Eyebrow n="V">The house rules</Eyebrow></Reveal>
        <div className="mt-10 grid grid-cols-1 border-t border-[#DFBBCA]/20 md:grid-cols-2">
          {RULES.map(([h, b], i) => (
            <div key={h} className={`border-b border-[#DFBBCA]/20 px-2 py-7 md:px-8 ${i === 0 || i === 2 ? "md:border-r md:border-[#DFBBCA]/20" : ""}`}>
              <div className="f-mono text-[11px] tracking-[.45em] text-[#A30E2B]">{["I", "II", "III", "IV"][i]}</div>
              <h3 className="f-serif mt-3 text-[26px] italic leading-[1.15] text-[#FCEAF1]">{h}</h3>
              <p className="f-serif mt-3 max-w-[54ch] text-[19px] leading-[1.5] text-[#F3D3E1]/85">{b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── VI · objects ───────────────────────── */
function Glyph({ k }: { k: number }) {
  const s = { stroke: C.wine, strokeWidth: 1.6, fill: "none" } as const;
  return (
    <svg viewBox="0 0 100 100" className="h-24 w-24" aria-hidden>
      {k === 0 && <g {...s}><rect x="28" y="30" width="44" height="52" rx="6" /><rect x="26" y="22" width="48" height="12" rx="4" /><rect x="36" y="46" width="28" height="22" rx="2" /></g>}
      {k === 1 && <g {...s}><path d="M14 46h72c0 22-16 38-36 38S14 68 14 46Z" /><ellipse cx="50" cy="46" rx="36" ry="7" /></g>}
      {k === 2 && <g {...s}><circle cx="50" cy="50" r="38" /><circle cx="50" cy="50" r="28" /><circle cx="50" cy="50" r="16" /><circle cx="50" cy="50" r="3" /></g>}
      {k === 3 && <g {...s}><rect x="38" y="46" width="24" height="38" rx="3" /><path d="M50 18c8 10 8 16 0 24-8-8-8-14 0-24Z" /></g>}
    </svg>
  );
}
const OBJECTS = [
  { name: "Dusk Tea No. 7", price: "$140", text: "The blend poured at the villa every evening. A tin of fifty grams." },
  { name: "The Stone Bowl", price: "$420", text: "Hand-carved, for phones, keys, and titles — everything left at the door." },
  { name: "Her Voice, Vol. I", price: "$180", text: "A numbered pressing. One side, unlabelled." },
  { name: "Wick of Silence", price: "$95", text: "A candle that burns for the length of one honest conversation." },
];
function Objects() {
  const prevRef = useRef<VinylPreview | null>(null);
  const prevTimer = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const stopPreview = () => {
    prevRef.current?.stop();
    prevRef.current = null;
    if (prevTimer.current) window.clearTimeout(prevTimer.current);
    prevTimer.current = null;
    setPlaying(false);
  };
  const startPreview = () => {
    if (playing) { stopPreview(); return; }
    prevRef.current?.stop();
    prevRef.current = makeVinylPreview();
    if (prevTimer.current) window.clearTimeout(prevTimer.current);
    prevTimer.current = window.setTimeout(() => { prevRef.current?.stop(); prevRef.current = null; prevTimer.current = null; setPlaying(false); }, 8000);
    setPlaying(!!prevRef.current);
  };
  useEffect(() => () => {
    if (prevTimer.current) window.clearTimeout(prevTimer.current);
    prevRef.current?.stop();
  }, []);
  return (
    <section id="objects" className="relative px-6 pb-24 pt-36 md:px-14" style={{ background: C.blush }}>
      <Wave color={C.black} v={1} />
      <div className="relative z-10 mx-auto max-w-[1300px]">
        <Reveal><Eyebrow n="VI" dark>Objects from the house</Eyebrow></Reveal>
        <Reveal delay={80}><h2 className="f-display mt-6 text-[clamp(40px,5.5vw,80px)] leading-[1.02] text-[#0E0204]">Small things, <em className="f-serif font-light text-[#A30E2B]">quietly sent.</em></h2></Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {OBJECTS.map((o, i) => (
            <Reveal key={o.name} delay={i * 80}>
              <div className="flex h-full flex-col rounded-[26px] border border-[#A30E2B]/20 bg-white/35 p-7 transition hover:-translate-y-1 hover:bg-white/55">
                <Glyph k={i} />
                <h3 className="f-display mt-6 text-[28px] leading-tight text-[#0E0204]">{o.name}</h3>
                <p className="f-serif mt-3 flex-1 text-[20px] leading-[1.45] text-[#2A0B1D]">{o.text}</p>
                <div className="mt-6 flex items-center justify-between gap-2">
                  <span className="f-mono text-[13px] tracking-[.15em] text-[#774972]">{o.price}</span>
                  {o.name === "Her Voice, Vol. I" && (
                    <button type="button" onClick={startPreview} aria-pressed={playing} className={`f-mono rounded-full border px-4 py-3 text-[10px] uppercase tracking-[.22em] transition ${playing ? "border-[#A30E2B] bg-[#A30E2B]/15 text-[#A30E2B]" : "border-[#A30E2B]/50 text-[#A30E2B] hover:bg-[#A30E2B]/10"}`}>{playing ? "■ Playing" : "♪ Preview"}</button>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="f-serif mt-8 text-[19px] italic text-[#774972]">
          <button type="button" onClick={() => (document.getElementById("inv-note") ?? document.getElementById("invitation"))?.scrollIntoView({ behavior: "smooth", block: "center" })} className="italic underline decoration-[#A30E2B]/30 underline-offset-[6px] transition hover:text-[#A30E2B] hover:decoration-[#A30E2B]">Shipped unmarked, and billed under the name of the house florist. Mention any object in your note below ↓</button>
        </p>
      </div>
    </section>
  );
}

/* ───────────────────────── VII · guest book ───────────────────────── */
const GUESTS = [
  { name: "M.", text: "Seventy-two hours with my phone locked in the stone bowl, and for the first time all year I took off the blockers without checking the windows. Contribution: an endowment to the east wing, and she acted as though my presence were enough." },
  { name: "A senior counsel", text: "Came straight from a week of closed hearings. Slept fourteen hours without a single pill. Nobody asked for my card, my NDA, or my surname." },
  { name: "Anonymous", text: "The tea is real. The silence is real. In my line of work, discretion is the only currency left — and here it is kept without an invoice." },
];
function GuestBook() {
  return (
    <section id="guestbook" className="relative px-6 pb-20 pt-32 md:px-14" style={{ background: C.black }}>
      <Wave color={C.blush} v={1} />
      <div className="relative z-10 mx-auto max-w-[1000px]">
        <Comments
          id="seraphina"
          readOnly
          title="The Guest Book"
          sub="Left by those who stayed. Names are optional."
          slot={
            <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-dashed px-5 py-4" style={{ borderColor: "rgba(223,187,202,.3)" }}>
              <span className="f-serif text-xl italic" style={{ color: "#EBD8E0" }}>To leave a word, ask your host — or request an invitation below.</span>
              <span className="f-mono ml-auto text-[9px] tracking-[0.25em]" style={{ color: C.mute }}>BY INVITATION ONLY</span>
            </div>
          }
          likeIcon="✿"
          seed={[
            { n: GUESTS[0].name, t: GUESTS[0].text, d: "spring", l: 24 },
            { n: GUESTS[1].name, t: GUESTS[1].text, d: "autumn", l: 31 },
            { n: GUESTS[2].name, t: GUESTS[2].text, d: "winter", l: 17 },
          ]}
          cls={{
            head: "f-display text-5xl uppercase text-[#FCEAF1] md:text-7xl",
            sub: "f-serif mt-4 text-xl italic text-[#DFBBCA]",
            form: "mt-8",
            list: "mt-12 grid w-full grid-cols-1 gap-5 overflow-visible sm:grid-cols-2 lg:grid-cols-3",
            item: "min-w-0 rounded-[28px] border border-[#DFBBCA]/15 bg-[#DFBBCA]/[0.04] p-7 transition duration-500 hover:-translate-y-1 hover:border-[#DFBBCA]/40 hover:bg-[#A30E2B]/10",
            name: "f-display text-xl tracking-[0.18em] text-[#DFBBCA]",
            text: "f-serif mt-3 text-xl leading-relaxed text-[#EBD8E0]",
            meta: "f-mono mt-5 flex justify-between text-[9px] tracking-[0.2em] text-[#A98AA0]",
            like: "text-[#C4587A]",
          }}
        />
      </div>
    </section>
  );
}

/* ───────────────────────── VIII · invitation ───────────────────────── */
const OPTIONS: NonNullable<Intent>[] = [
  { kind: "intro", label: "An introduction, nothing more" },
  ...TIERS.map((t) => ({ kind: "seat" as const, label: t.name })),
  ...OBJECTS.map((o) => ({ kind: "object" as const, label: o.name })),
];

function Invitation() {
  const { intent, setIntent } = useSite();
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ name: "", reach: "", by: "", note: "" });
  const field = "w-full border-0 border-b border-[#DFBBCA]/40 bg-transparent px-0 py-3 f-serif text-[22px] text-[#FCEAF1] placeholder:text-[#A98AA0]/70 focus:border-[#E8A3BC] focus:outline-none focus:ring-0";
  const lab = "f-mono mb-1 block text-[11px] uppercase tracking-[.3em] text-[#E7C3D4]";
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: подключи сюда настоящую отправку формы (f + intent)
    setSent(true);
  };
  return (
    <section id="invitation" className="relative overflow-hidden px-6 pb-56 pt-24 md:px-14" style={{ background: `linear-gradient(180deg,${C.black},#2A0B1D 70%,#12050B)` }}>
      <div className="relative z-10 mx-auto grid max-w-[1300px] gap-14 lg:grid-cols-[5fr_6fr]">
        <Reveal>
          <Eyebrow n="VIII">The invitation</Eyebrow>
          <h2 className="f-display mt-8 text-[clamp(44px,6vw,92px)] leading-[1] text-[#FCEAF1]">Ask to be <em className="f-serif font-light text-[#E7C3D4]">expected.</em></h2>
          <p className="f-serif mt-6 max-w-[460px] text-[23px] leading-[1.5] text-[#F3D3E1]/90">Introductions are made in person. If no one has spoken for you yet, write — each note is read by the house itself.</p>
          <ol className="mt-10 space-y-6">
            {[["Introduction", "A name is offered, or a note is written."], ["A private meeting", "Short, unhurried, and without a form."], ["A seat is agreed", "Through discretion, patronage, or silence."]].map(([h, b], i) => (
              <li key={h} className="flex gap-5">
                <span className="f-display text-[34px] leading-none text-[#A30E2B]">{i + 1}</span>
                <span><span className="f-mono block text-[11px] uppercase tracking-[.3em] text-[#E7C3D4]">{h}</span><span className="f-serif text-[20px] text-[#F3D3E1]/85">{b}</span></span>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={120}>
          <div className="rounded-[32px] border border-[#DFBBCA]/20 bg-[#0E0204]/55 p-8 backdrop-blur-sm md:p-12">
            {sent ? (
              <div className="py-10 text-center">
                <Dahlia size={70} className="mx-auto" />
                <h3 className="f-display mt-6 text-[40px] text-[#FCEAF1]">Received.</h3>
                <p className="f-serif mt-3 text-[22px] italic text-[#E7C3D4]">If a chair is free, you will hear from the house — discreetly.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-8">
                <div><label className={lab} htmlFor="inv-name">Your name, or initials</label><input id="inv-name" required className={field} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="M." /></div>
                <div><label className={lab} htmlFor="inv-reach">How may she reach you</label><input id="inv-reach" required className={field} value={f.reach} onChange={(e) => setF({ ...f, reach: e.target.value })} placeholder="An address you trust" /></div>
                <div><label className={lab} htmlFor="inv-by">Introduced by — if anyone</label><input id="inv-by" className={field} value={f.by} onChange={(e) => setF({ ...f, by: e.target.value })} placeholder="Leave empty if no one has spoken for you" /></div>
                <div>
                  <label className={lab} htmlFor="inv-door">Which door</label>
                  <select id="inv-door" className={`${field} cursor-pointer`} value={intent?.label ?? OPTIONS[0].label}
                    onChange={(e) => setIntent(OPTIONS.find((o) => o.label === e.target.value) ?? null)}>
                    {OPTIONS.map((o) => <option key={o.label} value={o.label} className="bg-[#1A0711] text-[#FCEAF1]">{o.label}</option>)}
                  </select>
                </div>
                <div><label className={lab} htmlFor="inv-note">A line for her — optional</label><textarea id="inv-note" rows={3} className={`${field} resize-none`} value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} /></div>
                <button type="submit" className="f-mono rounded-full bg-[#A30E2B] px-9 py-5 text-[11px] uppercase tracking-[.3em] text-[#FCEAF1] transition hover:bg-[#C21236]">Send the note →</button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[260px] opacity-95"><Pines seed={5} count={40} minH={140} maxH={300} color="#2c0b27" opacity={0.85} /></div>
      <div className="pointer-events-none absolute inset-x-0 -bottom-1 h-[190px]"><Pines seed={17} count={18} minH={200} maxH={400} color="#0E0204" /></div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-6 py-8 text-center md:px-14" style={{ background: "#070102" }}>
      <p className="f-mono text-[10px] uppercase tracking-[.45em] text-[#A98AA0]">The door is open · by introduction · rates unpublished</p>
    </footer>
  );
}

/* ───────────────────────── Warmth tab (BLISS) ───────────────────────── */
const BLISS_LINES: [number, string][] = [
  [0, "Hold. Nothing is asked of you."],
  [15, "Something in the room is softening."],
  [40, "You have forgotten what you were about to check."],
  [65, "This is what guests cannot describe the same way twice."],
  [88, "Stay. Nobody is waiting for your reply."],
];

function DripWord() {
  const textRef = useRef<SVGTextElement>(null);
  const [drips, setDrips] = useState<{ x: number; y: number; L: number; w: number; dur: number; delay: number }[]>([]);
  const [stains, setStains] = useState<{ x: number; y: number; w: number; h: number }[]>([]);
  useEffect(() => {
    let dead = false;
    const measure = () => {
      const el = textRef.current;
      if (!el || dead) return;
      // живые капли: по одной на каждую букву BLISS — dur 7..13s, отрицательный delay
      const live = [
        { L: 70, w: 12, dur: 9, delay: -2, at: 0.42 },
        { L: 56, w: 10, dur: 13, delay: -6, at: 0.52 },
        { L: 118, w: 11, dur: 7, delay: -1, at: 0.5 },
        { L: 92, w: 11, dur: 11, delay: -8, at: 0.38 },
        { L: 22, w: 14, dur: 10, delay: -4, at: 0.46 },
      ];
      // короткие неподвижные наплывы по краям букв
      const stain = [
        { i: 0, at: 0.78, w: 15, h: 12 },
        { i: 1, at: 0.86, w: 13, h: 10 },
        { i: 3, at: 0.72, w: 14, h: 11 },
        { i: 4, at: 0.76, w: 12, h: 9 },
      ];
      try {
        setDrips(live.map((t, i) => { const b = el.getExtentOfChar(i); return { x: b.x + b.width * t.at, y: b.y + b.height * 0.8, L: t.L, w: t.w, dur: t.dur, delay: t.delay }; }));
        setStains(stain.map((t) => { const b = el.getExtentOfChar(t.i); return { x: b.x + b.width * t.at, y: b.y + b.height * 0.8, w: t.w, h: t.h }; }));
      } catch { /* no extents available */ }
    };
    (document.fonts?.ready ?? Promise.resolve()).then(() => requestAnimationFrame(measure));
    return () => { dead = true; };
  }, []);
  return (
    <svg viewBox="0 0 1000 340" className="mx-auto w-full max-w-[980px]" style={{ filter: "drop-shadow(0 0 40px rgba(163,14,43,.45))", overflow: "visible" }} role="img" aria-label="Bliss">
      <defs>
        <linearGradient id="bl" gradientUnits="userSpaceOnUse" x1="0" y1="20" x2="0" y2="330">
          <stop offset="0" stopColor="#FCEAF1" /><stop offset=".3" stopColor="#E5A0B8" /><stop offset=".68" stopColor="#A30E2B" /><stop offset="1" stopColor="#5a1640" />
        </linearGradient>
        <filter id="gooW" x="-10%" y="-10%" width="120%" height="140%"><feGaussianBlur stdDeviation="6" /><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" /></filter>
      </defs>
      <g filter="url(#gooW)" fill="url(#bl)">
        <text ref={textRef} x="500" y="230" textAnchor="middle" fontSize="260" className="f-fat" letterSpacing="4" stroke="url(#bl)" strokeWidth="2">BLISS</text>
        {stains.map((t, i) => (
          <g key={`s${i}`}>
            <rect x={t.x - t.w / 2} y={t.y - 8} width={t.w} height={t.h} rx={t.w / 2} />
            <circle cx={t.x} cy={t.y + t.h - 4} r={t.w * 0.95} />
          </g>
        ))}
        {drips.map((d, i) => (
          <g key={`d${i}`} style={{ ["--L" as string]: `${d.L + 14}px` }}>
            <rect className="thread" x={d.x - d.w / 2} y={d.y - 14} width={d.w} height={d.L + 14} rx={d.w / 2} style={{ animationDuration: `${d.dur}s`, animationDelay: `${d.delay}s` }} />
            <circle className="bulb" cx={d.x} cy={d.y - 14} r={d.w * 1.2} style={{ animationDuration: `${d.dur}s`, animationDelay: `${d.delay}s` }} />
          </g>
        ))}
      </g>
    </svg>
  );
}

function Warmth() {
  const { house, ask } = useSite();
  const [warm, setWarm] = useState(0);
  const hold = useRef(false);
  const w = useRef(0);
  const voiceRef = useRef<WarmVoice | null>(null);
  const ensureVoice = () => (voiceRef.current ??= makeWarmVoice());
  const lastA = useRef(-1);
  useEffect(() => {
    const bye = () => { voiceRef.current?.fadeOut(2.5); voiceRef.current = null; };
    window.addEventListener("pagehide", bye);
    return () => { window.removeEventListener("pagehide", bye); bye(); };
  }, []);
  useEffect(() => {
    let raf = 0, last = performance.now();
    const loop = (n: number) => {
      const dt = Math.min(0.05, (n - last) / 1000); last = n;
      w.current = hold.current ? Math.min(100, w.current + dt * 14) : Math.max(0, w.current - dt * 7);
      setWarm((p) => (Math.abs(p - w.current) < 0.05 ? p : w.current));
      const wv = Math.round(w.current);
      if (wv !== lastA.current) { lastA.current = wv; voiceRef.current?.setLevel(wv); }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  const line = [...BLISS_LINES].reverse().find(([t]) => warm >= t)![1];
  const light = warm > 52;
  const down = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    hold.current = true;
    const av = ensureVoice();
    av?.setLevel(Math.round(w.current));
    av?.setHolding(true);
  };
  const up = () => { hold.current = false; voiceRef.current?.setHolding(false); };
  const key = (v: boolean) => (e: React.KeyboardEvent) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      hold.current = v;
      if (v) { const av = ensureVoice(); av?.setLevel(Math.round(w.current)); av?.setHolding(true); }
      else voiceRef.current?.setHolding(false);
    }
  };
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center overflow-hidden px-6 pb-20 pt-32" style={{ background: `radial-gradient(ellipse 70% 50% at 50% 20%,#2A0B1D,${C.black} 70%)` }}>
      <div className="absolute inset-x-0 bottom-0" style={{ height: `${warm}%` }} aria-hidden>
        <svg className="absolute -top-[46px] left-0 h-[48px] w-[200%]" viewBox="0 0 2880 48" preserveAspectRatio="none" style={{ animation: "slide 9s linear infinite" }}>
          <path d="M0 24C120 0 240 48 360 24S600 0 720 24 960 48 1080 24 1320 0 1440 24 1680 48 1800 24 2040 0 2160 24 2400 48 2520 24 2760 0 2880 24V48H0Z" fill="#E8A3BC" opacity=".85" />
        </svg>
        <svg className="absolute -top-[30px] left-0 h-[34px] w-[200%]" viewBox="0 0 2880 48" preserveAspectRatio="none" style={{ animation: "slide 14s linear infinite reverse" }}>
          <path d="M0 24C160 48 320 0 480 24S800 48 960 24 1280 0 1440 24 1760 48 1920 24 2240 0 2400 24 2720 48 2880 24V48H0Z" fill="#C94872" />
        </svg>
        <div className="h-full w-full" style={{ background: "linear-gradient(0deg,#A30E2B,#C94872 60%,#E8A3BC)" }} />
      </div>

      <button onClick={house} className="f-mono absolute left-6 top-24 z-10 text-[11px] uppercase tracking-[.3em] text-[#F3D3E1] hover:text-white md:left-14">← The house</button>

      <div className="relative z-10 flex w-full flex-col items-center text-center">
        <p className="f-mono text-[11px] uppercase tracking-[.45em] text-[#E7C3D4]">One minute of an evening</p>
        <div className="mt-4 w-full"><DripWord /></div>
        <p className="f-serif mx-auto mt-10 max-w-[620px] text-[23px] leading-[1.5]" style={{ color: light ? C.black : "#F3D3E1" }}>
          Some rooms go warm. Nobody can say exactly how. Those who have felt it never describe it the same way twice.
        </p>
        <button
          onPointerDown={down} onPointerUp={up} onPointerCancel={up} onContextMenu={(e) => e.preventDefault()}
          onKeyDown={key(true)} onKeyUp={key(false)} onBlur={up} aria-label="Hold to feel the warmth"
          className="relative mt-12 h-[184px] w-[184px] select-none rounded-full transition-transform active:scale-[.96]"
          style={{ touchAction: "none", background: "radial-gradient(circle at 35% 28%,#fff,#E8A3BC 50%,#A30E2B)", boxShadow: `0 0 ${30 + warm}px ${6 + warm / 4}px rgba(217,88,122,${0.35 + warm / 200})` }}>
          <span className="f-mono text-[12px] uppercase tracking-[.4em] text-[#2A0B1D]">Hold</span>
        </button>
        <p className="f-serif mt-10 min-h-[40px] text-[28px] italic transition-colors" style={{ color: light ? C.black : C.cream }}>{line}</p>
        <p className="f-mono mt-3 text-[11px] uppercase tracking-[.4em]" style={{ color: light ? "#2A0B1D" : "#A98AA0" }}>Warmth {Math.round(warm)}%</p>
        <div className="mt-10 flex min-h-[56px] flex-wrap items-center justify-center gap-4">
          {warm > 94 && (
            <button onClick={() => ask({ kind: "intro", label: OPTIONS[0].label })} className="f-mono rounded-full bg-[#0E0204] px-8 py-4 text-[11px] uppercase tracking-[.3em] text-[#FCEAF1] transition hover:bg-[#2A0B1D]">
              That was a minute. Ask for the rest →
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── page ───────────────────────── */
export default function Seraphina() {
  const person = PEOPLE.find((p: { slug: string }) => p.slug === "seraphina");
  const [view, setView] = useState<"house" | "warmth">("house");
  const [veil, setVeil] = useState(false);
  const [intent, setIntent] = useState<Intent>(null);
  const pending = useRef<{ id?: string; y?: number } | null>(null);
  const savedY = useRef(0);

  const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: smooth(), block: "start" });

  const change = useCallback((next: "house" | "warmth", p: { id?: string; y?: number }) => {
    pending.current = p;
    setVeil(true);
    setTimeout(() => setView(next), 380);
    setTimeout(() => setVeil(false), 820);
  }, []);

  useEffect(() => {
    const p = pending.current;
    if (!p) return;
    pending.current = null;
    if (view === "warmth") window.scrollTo(0, 0);
    else if (p.id) requestAnimationFrame(() => scrollToId(p.id!));
    else if (p.y != null) window.scrollTo(0, p.y);
  }, [view]);

  const go = useCallback((id: string) => {
    if (view === "house") scrollToId(id); else change("house", { id });
  }, [view, change]);
  const openWarmth = useCallback(() => {
    if (view === "warmth") return;
    savedY.current = window.scrollY; change("warmth", {});
  }, [view, change]);
  const house = useCallback(() => change("house", { y: savedY.current }), [change]);
  const ask = useCallback((i: NonNullable<Intent>) => { setIntent(i); go("invitation"); }, [go]);

  const ctx = useMemo<Ctx>(() => ({ view, go, openWarmth, house, ask, intent, setIntent }), [view, go, openWarmth, house, ask, intent]);

  return (
    <SiteCtx.Provider value={ctx}>
      <style>{CSS}</style>
      <div className="f-serif relative overflow-x-clip bg-[#0E0204] text-[#FCEAF1]">
        <Overlay />
        <Header />
        {view === "house" ? (
          <main>
            <Hero />
            <Manifesto />
            <Voice person={person} />
            <Note />
            <Seats />
            <Rules />
            <Objects />
            <GuestBook />
            <Invitation />
            <Footer />
          </main>
        ) : (
          <main><Warmth /><Footer /></main>
        )}
        <div className="pointer-events-none fixed inset-0 z-[95] transition-opacity duration-[400ms]"
          style={{ opacity: veil ? 1 : 0, background: "radial-gradient(circle at 50% 55%,#E8A3BC,#A30E2B 60%,#2A0B1D)" }} />
      </div>
    </SiteCtx.Provider>
  );
}

/* ───────────────────────── css ───────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=DM+Mono:wght@300;400&family=Italiana&display=swap');
.f-display{font-family:'Italiana',serif}
.f-serif{font-family:'Cormorant Garamond',serif}
.f-mono{font-family:'DM Mono',ui-monospace,monospace}
.f-fat{font-family:'Abril Fatface',serif}
html{scroll-behavior:auto}
.rv{opacity:0;transform:translateY(22px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}
.rv-on{opacity:1;transform:none}
.ghost{color:transparent;-webkit-text-stroke:1px rgba(223,187,202,.45)}
.fold{display:grid;grid-template-rows:0fr;transition:grid-template-rows .5s ease}
.fold.open{grid-template-rows:1fr}
.fold>div{overflow:hidden}
.swap{animation:swap .6s cubic-bezier(.2,.7,.2,1)}
@keyframes swap{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.grainfx{opacity:.07;mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>")}")}
.glow{background:radial-gradient(circle,rgba(232,163,188,.16),transparent 65%);mix-blend-mode:screen}
@media (hover:none){.glow{display:none}}
.ring{position:fixed;z-index:81;width:130px;height:130px;margin:0;border:1.5px solid;border-radius:9999px;pointer-events:none;transform:translate(-50%,-50%) scale(.08);opacity:0;animation:ring 1s cubic-bezier(.2,.7,.2,1) forwards}
.ring.r2{width:90px;height:90px;animation-delay:.12s}
@keyframes ring{0%{transform:translate(-50%,-50%) scale(.08);opacity:.95}100%{transform:translate(-50%,-50%) scale(1);opacity:0}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes slide{to{transform:translateX(-50%)}}
@keyframes rise{from{opacity:0;transform:translateY(40px) rotate(2deg);filter:blur(8px)}to{opacity:1;transform:none;filter:none}}
.letter-in{animation:rise 1.5s cubic-bezier(.2,.7,.2,1) backwards}
.breathe{animation:breathe 7s ease-in-out infinite}
@keyframes breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.025)}}
.mist{background:linear-gradient(180deg,transparent,rgba(223,160,200,.18),transparent);filter:blur(18px);animation:mist 16s ease-in-out infinite alternate}
@keyframes mist{from{transform:translateX(-3%)}to{transform:translateX(3%)}}
.mote{opacity:0;animation:float linear infinite;box-shadow:0 0 8px 2px rgba(255,214,232,.6)}
@keyframes float{0%{transform:translate(0,0);opacity:0}20%{opacity:.85}100%{transform:translate(18px,-140px);opacity:0}}
.thread{transform-box:fill-box;transform-origin:50% 0;animation:thr 10s ease-in-out infinite}
.bulb{transform-box:fill-box;transform-origin:50% 50%;animation:bul 10s ease-in-out infinite}
@keyframes thr{0%{transform:scaleY(.04)}52%,76%{transform:scaleY(1)}90%,100%{transform:scaleY(.04)}}
@keyframes bul{0%{transform:translateY(0) scale(.55);opacity:1}52%{transform:translateY(var(--L)) scale(1);opacity:1}76%{transform:translateY(var(--L)) scale(1.1);opacity:1}96%{transform:translateY(calc(var(--L) + 110px)) scale(.8);opacity:.7}100%{transform:translateY(calc(var(--L) + 110px)) scale(.8);opacity:0}}
.bl{transform-box:fill-box;transform-origin:center;animation:blob 11s ease-in-out infinite}
.b2{animation-delay:-3s}.b3{animation-delay:-6s}.b4{animation-delay:-9s}
@keyframes blob{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(10px,-12px) scale(1.12)}}
.tune{-webkit-appearance:none;appearance:none;width:100%;height:28px;background:transparent;cursor:pointer}
.tune::-webkit-slider-runnable-track{height:2px;background:linear-gradient(90deg,#774972,#A30E2B)}
.tune::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;margin-top:-12px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#DFBBCA 60%,#A98AA0);box-shadow:0 0 0 8px rgba(223,187,202,.12),0 0 24px rgba(223,187,202,.5)}
.tune::-moz-range-track{height:2px;background:linear-gradient(90deg,#774972,#A30E2B)}
.tune::-moz-range-thumb{width:26px;height:26px;border:0;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#DFBBCA 60%,#A98AA0);box-shadow:0 0 0 8px rgba(223,187,202,.12),0 0 24px rgba(223,187,202,.5)}
@media (prefers-reduced-motion:reduce){
  *{animation-duration:.001s!important;animation-iteration-count:1!important;transition-duration:.001s!important}
  .rv{opacity:1;transform:none}
}
`;