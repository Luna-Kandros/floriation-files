import { useEffect, useState } from "react";
import type { ReactNode } from "react";
const img = "media/motherroot.jpg";
import { Floriation } from "../components/Floriation";
import { GhostSlot, Portrait } from "../components/Portrait";
import { PEOPLE } from "../data/people";
void Floriation;
void GhostSlot;
/* ───────────────────────── palette ─────────────────────────
   room   #1A0E1B  deep aubergine (the dark house)
   band   #231227  second dark, for alternating rooms
   paper  #E9DDC2  / #F3EAD4  parchment pages
   ink    #3A2238  plum ink on paper
   gold   #E2B563  beeswax / candle light – only where something burns
   sage   #9FB07A  (on paper: #3F6232) – only living things / active state
   wax    #7E2F3F  seal and stamps
*/
const C = {
  room: "#1A0E1B",
  card: "#241329",
  lilac: "#A592A8",
  sage: "#9FB07A",
  cream: "#EFE4CC",
  text: "#F3EBDA",
  gold: "#E2B563",
  paperLt: "#F3EAD4",
  ink: "#3A2238",
  inkSoft: "#6E5870",
  deep: "#3F6232",
  wine: "#8C3B4A",
};
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";
const WRAP = "mx-auto w-full max-w-6xl px-5 md:px-8";
/* ───────────────────────── geometry ───────────────────────── */
const f = (n: number) => +n.toFixed(1);
const rad = (d: number) => (d * Math.PI) / 180;
const pt = (cx: number, cy: number, r: number, deg: number): [number, number] => [
  cx + r * Math.cos(rad(deg)),
  cy + r * Math.sin(rad(deg)),
];
function sector(cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) {
  const [x0, y0] = pt(cx, cy, r1, a0);
  const [x1, y1] = pt(cx, cy, r1, a1);
  const [x2, y2] = pt(cx, cy, r0, a1);
  const [x3, y3] = pt(cx, cy, r0, a0);
  return `M${f(x0)} ${f(y0)}A${r1} ${r1} 0 0 1 ${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}A${r0} ${r0} 0 0 0 ${f(x3)} ${f(y3)}Z`;
}
const mid = (i: number) => -90 + (i - 2) * 72;
const petalPath = (r: number, w: number) =>
  `M0 0C${f(-w * 0.95)} ${f(-r * 0.2)} ${f(-w * 0.9)} ${f(-r * 0.82)} ${f(-w * 0.3)} ${f(-r * 0.97)}Q0 ${f(-r * 1.03)} ${f(w * 0.3)} ${f(-r * 0.97)}C${f(w * 0.9)} ${f(-r * 0.82)} ${f(w * 0.95)} ${f(-r * 0.2)} 0 0Z`;
const leafPath = (len: number, wid: number) =>
  `M0 0C${f(wid * 0.7)} ${f(-len * 0.2)} ${f(wid * 0.6)} ${f(-len * 0.75)} 0 ${f(-len)}C${f(-wid * 0.6)} ${f(-len * 0.75)} ${f(-wid * 0.7)} ${f(-len * 0.2)} 0 0Z`;
const veins = (r: number, w: number) =>
  `M0 ${f(-r * 0.12)}L0 ${f(-r * 0.8)}M0 ${f(-r * 0.15)}Q${f(w * 0.3)} ${f(-r * 0.4)} ${f(w * 0.38)} ${f(-r * 0.78)}M0 ${f(-r * 0.15)}Q${f(-w * 0.3)} ${f(-r * 0.4)} ${f(-w * 0.38)} ${f(-r * 0.78)}`;
function wavy(cx: number, cy: number, R: number, A: number, n = 120) {
  let d = "";
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    const r = R + A * Math.sin(7 * t) + A * 0.6 * Math.cos(13 * t + 1);
    const [x, y] = pt(cx, cy, r, (t * 180) / Math.PI);
    d += `${i ? "L" : "M"}${f(x)} ${f(y)}`;
  }
  return d + "Z";
}
/* ───────────────────────── data ───────────────────────── */
type PartKey = "roots" | "stem" | "branches";
const PARTS: { k: PartKey; fig: string; title: string; text: string; fnTitle: string; fn: string }[] = [
  {
    k: "roots",
    fig: "FIG. 1",
    title: "The Roots",
    text: "The newspapers call it floriation and file it under the nervous system. We call it the Flowering: the voice of the one Root, summoning every bearer to gather under a single roof.",
    fnTitle: "On the first flower",
    fn: "When a new flower opens in the house, the whole table rises to greet it. The bearer is seated at the head, bread is broken, and each of us speaks the welcome once, in turn.",
  },
  {
    k: "stem",
    fig: "FIG. 2",
    title: "The Stem",
    text: "Every flower rises from the primordial Mother Stem. Synthetic blockers cut the thread that joins a person to their own self and to the resonance of the whole, and the bearer goes silent inside.",
    fnTitle: "The rule of the threshold",
    fn: "The house judges no one who arrives on pills. Every flask is surrendered to the brass casket beside the green door, so that no synthetic ever crosses into the living rooms.",
  },
  {
    k: "branches",
    fig: "FIG. 3",
    title: "The Branches",
    text: "A cut flower fades fast in the lonely vase of the outside world. In the shared garden each flower draws strength from its neighbours, and the one who carries it is never emptied.",
    fnTitle: "On those who return to the city",
    fn: "When someone speaks of leaving, the whole house gathers around them and asks softly who is waiting for them out there, and whether they can bear to go after everything the table has given. Most of those who walk back into the city return before the first frost.",
  },
];
const PHASES = [
  { k: "Dawn", t: "05:30", title: "Chamomile at the green door", text: "Chamomile tea and warm bread are shared in one common silence, which lasts until the first bell. Telephones and letters rest in a basket by the door, so the outside noise does not follow anyone to the table." },
  { k: "Morning", t: "09:00", title: "Hands in the work", text: "At the second bell everyone goes to the conservatory or the candle workshop. Hands busy with soil and wax ground the mind and let each of us hear the rhythm of the house." },
  { k: "Midday", t: "13:00", title: "The long table", text: "A shared meal at the long oak table. Mother Agnes greets each newcomer by the name chosen for their new life, while surnames, documents and past biography stay behind at the threshold. Who you were before the green door was only a draft." },
  { k: "Dusk", t: "19:00", title: "The circle of resonance", text: "Nobody carries fears, doubts or secrets away to a room of their own. Everything is brought into the centre of the circle, and the shared breath and song dissolve each private worry into the single voice of the house." },
  { k: "Night", t: "23:30", title: "The night watch", text: "Two elders keep vigil beside the candle and the green door, holding the light for anyone who knocks in the dark." },
];
const ROMAN = ["I", "II", "III", "IV", "V"];
const SKY: [string, string][] = [
  ["#33203E", "#B9805F"],
  ["#3A3556", "#C2AE7C"],
  ["#40395A", "#D2BE86"],
  ["#2A1538", "#A8624F"],
  ["#0F0714", "#2A1838"],
];
const SEED = [
  { n: "Wren", t: "Please hold our youngest sister in tonight's circle. She still hides her wrists under long sleeves. Let her feel the breath of the whole house around her.", d: 1, l: 9 },
  { n: "Old Mr. Hale", t: "Thank you for the chair by the window. My grown children turned away when my light shone at supper. Here the whole table glows with me, and I eat among family again.", d: 3, l: 14 },
  { n: "Ines", t: "I took blockers for a year and lived behind glass. I poured the last bottle into the brass casket at the door, and found a family waiting at the table.", d: 6, l: 21 },
];
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='.55'/></svg>\")";
const PROBE_MS = 2400;
const REG_KEY = "mr-candidate-logged";
const TOAST_MS = 3600;
const WIN_ADMIN = false; // true: заголовок "Administrator:" и приглашение C:\Windows\system32>

type Plat = "win" | "mac" | "android";
type ProbeLine = { at: number; text: string; warn?: boolean };

const readLogged = (): string | null => {
  try { return sessionStorage.getItem(REG_KEY); } catch { return null; }
};
const writeLogged = (v: string) => {
  try { sessionStorage.setItem(REG_KEY, v); } catch { /* private mode: ignore */ }
};

// ?term=win|mac|android принудительно выбирает окно (для проверки)
function detectPlat(): Plat {
  if (typeof window === "undefined") return "win";
  const force = new URLSearchParams(window.location.search).get("term");
  if (force === "win" || force === "mac" || force === "android") return force;
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) return "android";
  if (/Macintosh|Mac OS X|iPhone|iPad|iPod/i.test(ua)) return "mac";
  return "win";
}

const PROBE_CMD: Record<Plat, string> = {
  win: "probe.exe /silent",
  mac: "./probe --silent",
  android: "./probe --silent",
};
const PROMPT: Record<Plat, string> = {
  win: WIN_ADMIN ? "C:\\Windows\\system32>" : "C:\\Users\\Tobias>",
  mac: "tobias@Tobiass-MacBook-Pro ~ % ",
  android: "~ $ ",
};
const TERM_FG: Record<Plat, string> = { win: "#cccccc", mac: "#e5e5e5", android: "#f5f5f5" };
const TERM_WARN: Record<Plat, string> = { win: "#e74856", mac: "#ff453a", android: "#ff5252" };

const FONT_WIN = 'Consolas, "Cascadia Mono", "Lucida Console", monospace';
const FONT_MAC = 'Menlo, Monaco, "SF Mono", Consolas, monospace';
const FONT_AND = '"Droid Sans Mono", "Roboto Mono", "DejaVu Sans Mono", Menlo, Consolas, monospace';
const UI_WIN = '"Segoe UI Variable", "Segoe UI", system-ui, sans-serif';
const UI_MAC = '-apple-system, "SF Pro Text", system-ui, sans-serif';

const TERMUX_BANNER = [
  "Welcome to Termux", "",
  "Docs:       https://termux.dev/docs",
  "Donate:     https://termux.dev/donate",
  "Community:  https://termux.dev/community", "",
  "Working with packages:", "",
  " - Search:  pkg search <query>",
  " - Install: pkg install <package>",
  " - Upgrade: pkg upgrade", "",
  "Report issues at https://termux.dev/issues", "",
  "~ $ ls",
  "probe  storage",
];

// строка как в ipconfig: "   IPv4 Address. . . . . . . . . . . : value"
const kv = (k: string, v: string) => {
  let s = `   ${k}`;
  while (s.length < 37) s += ". ";
  return `${s.slice(0, 37).padEnd(37, " ")}: ${v}`;
};

const pad2 = (n: number) => String(n).padStart(2, "0");
const lastLogin = () => {
  const d = new Date(Date.now() - 47 * 60 * 1000);
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()];
  const mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getMonth()];
  return `${day} ${mon} ${d.getDate()} ${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
};
const clockNow = () => {
  const d = new Date();
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
};

function buildProbe(plat: Plat): ProbeLine[] {
  // всё читается локально из браузера и никуда не отправляется
  const scr = typeof window !== "undefined" ? `${window.screen.width}x${window.screen.height}` : "1920x1080";
  const tz = typeof Intl !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone : "UTC";
  const lang = typeof navigator !== "undefined" ? navigator.language : "en-US";
  const head: ProbeLine[] = [
    { at: 700, text: "probe 0.3.1 (build 2012-03-14)" },
    { at: 860, text: "RESOLVING ENDPOINT..." },
    { at: 1050, text: "" },
  ];
  const tail: ProbeLine[] = [
    { at: 1050, text: "" },
    { at: 1500, text: "PROXIMITY: TRIANGULATED", warn: true },
    { at: 1850, text: "NIGHT WATCH NOTIFIED. KEEP YOUR GATE UNLATCHED.", warn: true },
  ];
  const body: string[] =
    plat === "win"
      ? [
          kv("IPv4 Address", "192.168.14.88"),
          kv("Physical Address", "00-1B-21-84-45-E6"),
          kv("Display", scr),
          kv("Time Zone", tz),
          kv("Language", lang),
        ]
      : plat === "mac"
      ? [
          "en0: flags=8863<UP,BROADCAST,SMART,RUNNING,SIMPLEX,MULTICAST> mtu 1500",
          "\tether 00:1b:21:84:45:e6",
          "\tinet 192.168.14.88 netmask 0xffffff00 broadcast 192.168.14.255",
          `display:  ${scr}`,
          `timezone: ${tz}`,
          `locale:   ${lang}`,
        ]
      : [
          "wlan0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500",
          "        inet 192.168.14.88  netmask 255.255.255.0  broadcast 192.168.14.255",
          "        ether 00:1b:21:84:45:e6  txqueuelen 3000  (Ethernet)",
          `display:  ${scr}`,
          `timezone: ${tz}`,
          `locale:   ${lang}`,
        ];
  return [...head, ...body.map((text) => ({ at: 1050, text })), ...tail];
}

function Caret({ kind, color }: { kind: "bar" | "block"; color: string }) {
  return kind === "bar" ? (
    <span aria-hidden className="mr-caret inline-block h-[3px] w-[0.62em]" style={{ background: color }} />
  ) : (
    <span aria-hidden className="mr-caret inline-block h-[1.15em] w-[0.6em]" style={{ background: color, verticalAlign: "-0.2em" }} />
  );
}

function ProbeWindow({ plat, ms, script }: { plat: Plat; ms: number; script: ProbeLine[] }) {
  const [stamp] = useState(() => ({ login: lastLogin(), clock: clockNow() }));
  const typed = PROBE_CMD[plat].slice(0, Math.max(0, Math.floor((ms - 150) / 24)));
  const shown = script.filter((l) => l.at <= ms);
  const finished = ms >= 2050;
  const anim = ms >= PROBE_MS - 140 ? "mr-out" : "mr-win";
  const prompt = PROMPT[plat];
  const fg = TERM_FG[plat];
  const caret = <Caret kind={plat === "win" ? "bar" : "block"} color={fg} />;

  // командная строка + вывод. Общая часть для всех трёх окон
  const session = (
    <>
      <p>
        {prompt}
        {typed}
        {ms < 700 && caret}
      </p>
      {shown.map((l, i) => (
        <p key={i} className={l.warn ? "font-bold" : ""} style={l.warn ? { color: TERM_WARN[plat] } : undefined}>
          {l.text || "\u00a0"}
        </p>
      ))}
      {finished && (
        <>
          {plat === "win" && <p>&nbsp;</p>}
          <p>
            {prompt}
            {caret}
          </p>
        </>
      )}
    </>
  );

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center p-5" role="status" aria-live="polite">
      <div
        className={`relative translate-x-2 -translate-y-3 sm:translate-x-10 sm:-translate-y-6 ${
          plat === "android" ? "w-[min(86vw,360px)]" : "w-[min(92vw,640px)]"
        }`}
      >
        {/* ───────── Windows 11: cmd.exe ───────── */}
        {plat === "win" && (
          <div
            className={`${anim} overflow-hidden rounded-lg border border-[#3d3d3d] bg-[#0c0c0c] shadow-[0_24px_70px_rgba(0,0,0,.7),0_4px_14px_rgba(0,0,0,.5)]`}
          >
            <div className="flex h-8 items-stretch justify-between bg-[#202020]" style={{ fontFamily: UI_WIN }}>
              <span className="flex min-w-0 items-center gap-2 pl-2.5 text-[12px] text-white">
                <span aria-hidden className="flex h-[14px] w-[16px] shrink-0 items-center justify-center border border-[#8a8a8a] bg-black text-[7px] font-bold leading-none text-white">C:\_</span>
                <span className="truncate">{WIN_ADMIN ? "Administrator: " : ""}C:\Windows\System32\cmd.exe</span>
              </span>
              <span aria-hidden className="flex shrink-0">
                <span className="flex w-[46px] items-center justify-center">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#fff" strokeWidth="1"><path d="M0 5.5H10" /></svg>
                </span>
                <span className="flex w-[46px] items-center justify-center">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#fff" strokeWidth="1"><rect x="0.5" y="0.5" width="9" height="9" rx="1" /></svg>
                </span>
                <span className="flex w-[46px] items-center justify-center">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#fff" strokeWidth="1"><path d="M0 0L10 10M10 0L0 10" /></svg>
                </span>
              </span>
            </div>
            <div className="flex h-[300px]">
              <div
                className="min-w-0 flex-1 overflow-hidden whitespace-pre-wrap break-all px-1.5 pt-0.5 text-[12px] leading-[1.32] sm:text-[14px]"
                style={{ fontFamily: FONT_WIN, color: fg }}
              >
                <p>Microsoft Windows [Version 10.0.22631.4460]</p>
                <p>(c) Microsoft Corporation. All rights reserved.</p>
                <p>&nbsp;</p>
                {session}
              </div>
              <div aria-hidden className="relative w-[17px] shrink-0 bg-[#171717]">
                <span className="absolute left-1/2 top-1.5 h-[18px] w-[6px] -translate-x-1/2 rounded-full bg-[#9d9d9d]" />
              </div>
            </div>
          </div>
        )}

        {/* ───────── macOS: Terminal.app ───────── */}
        {plat === "mac" && (
          <div
            className={`${anim} overflow-hidden rounded-[10px] border border-white/15 bg-[#1e1e1e] shadow-[0_24px_70px_rgba(0,0,0,.75),0_4px_14px_rgba(0,0,0,.5)]`}
          >
            <div className="relative flex h-7 items-center bg-[#2d2d2d] px-3" style={{ fontFamily: UI_MAC }}>
              <span aria-hidden className="flex gap-2">
                <span className="h-3 w-3 rounded-full border border-black/20 bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full border border-black/20 bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full border border-black/20 bg-[#28c840]" />
              </span>
              <span className="pointer-events-none absolute inset-x-0 text-center text-[13px] text-[#c8c8c8]">tobias — -zsh — 80×24</span>
            </div>
            <div
              className="h-[300px] overflow-hidden whitespace-pre-wrap break-all px-2 py-1.5 text-[12px] leading-[1.3] sm:text-[13px]"
              style={{ fontFamily: FONT_MAC, color: fg, tabSize: 8 }}
            >
              <p>Last login: {stamp.login} on ttys000</p>
              {session}
            </div>
          </div>
        )}

        {/* ───────── Android: Termux ───────── */}
        {plat === "android" && (
          <div
            className={`${anim} overflow-hidden rounded-[28px] border-[3px] border-[#262626] bg-black shadow-[0_24px_70px_rgba(0,0,0,.8)]`}
            style={{ fontFamily: FONT_AND }}
          >
            <div className="flex h-6 items-center justify-between px-4 text-[11px] text-white" style={{ fontFamily: UI_WIN }}>
              <span>{stamp.clock}</span>
              <span>5G ▂▄▆ 87%</span>
            </div>
            <div
              className="flex h-[330px] flex-col justify-end overflow-hidden whitespace-pre-wrap break-all px-2 pb-1 text-[11.5px] leading-[1.35]"
              style={{ color: fg }}
            >
              {TERMUX_BANNER.map((t, i) => (
                <p key={i}>{t || "\u00a0"}</p>
              ))}
              {session}
            </div>
            <div aria-hidden className="grid grid-cols-7 gap-px bg-black px-px text-center text-[10px] text-white">
              {["ESC", "/", "—", "HOME", "↑", "END", "PGUP", "TAB", "CTRL", "ALT", "←", "↓", "→", "PGDN"].map((k) => (
                <span key={k} className="flex h-8 items-center justify-center bg-[#1b1b1b]">{k}</span>
              ))}
            </div>
            <div aria-hidden className="flex h-4 items-center justify-center">
              <span className="h-1 w-24 rounded-full bg-white/70" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ───────────────────────── small pieces ───────────────────────── */
function Head({ n, title, sub, paper = false }: { n: string; title: string; sub?: ReactNode; paper?: boolean }) {
  return (
    <header className="mb-7 max-w-2xl pt-4">
      <h2 className={`font-fraunces text-[2rem] leading-[1.2] md:text-5xl md:leading-[1.15] ${paper ? "text-[#2E1B2E]" : "text-[#EFE4CC]"}`}>
        <span className={`italic ${paper ? "text-[#3F6232]" : "text-[#9FB07A]"}`}>{n}</span>
        <span className={`mx-2 ${paper ? "text-[#6E5870]" : "text-[#A592A8]"}`}>·</span>
        {title}
      </h2>
      {sub && (
        <p className={`mt-3 font-fraunces text-base italic leading-relaxed md:text-lg ${paper ? "text-[#6E5870]" : "text-[#A592A8]"}`}>{sub}</p>
      )}
    </header>
  );
}
function Flame({ lit }: { lit: boolean }) {
  return (
    <svg viewBox="0 0 24 34" className={`h-7 w-5 ${lit ? "mr-flame" : ""}`} aria-hidden>
      <path d="M12 2C15 8 20 13 20 21A8 8 0 0 1 4 21C4 15 9 11 12 2Z" fill={lit ? C.gold : "none"} stroke={C.gold} strokeWidth="1.2" style={{ transition: "fill .5s" }} />
      <path d="M12 15C14 18 16 20 16 23A4 4 0 0 1 8 23C8 20 10 19 12 15Z" fill={lit ? "#FFF3D0" : "none"} stroke={C.gold} strokeWidth="0.8" />
    </svg>
  );
}
function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 400" className={className} fill="none" stroke="#A592A8" strokeWidth="1.4" aria-hidden="true">
      <path d="M100 395 C90 300 110 220 100 120 C96 80 100 40 100 8" />
      <path d="M100 330 C60 320 40 290 36 258 C70 264 94 290 100 330Z" />
      <path d="M100 290 C140 280 160 252 164 220 C130 226 106 252 100 290Z" />
      <path d="M100 230 C64 220 46 194 42 164 C74 170 96 194 100 230Z" />
      <path d="M100 176 C134 168 152 144 156 116 C126 122 104 144 100 176Z" />
      <path d="M100 120 C78 112 66 94 64 72 C84 78 98 94 100 120Z" />
      <circle cx="100" cy="22" r="14" />
      <circle cx="100" cy="22" r="6" />
    </svg>
  );
}
/* ───────────────────────── register: wax seal ───────────────────────── */
const RINGS = [
  { n: 7, r: 98, w: 46, off: 0 },
  { n: 7, r: 84, w: 42, off: 25.7 },
  { n: 6, r: 68, w: 38, off: 10 },
  { n: 6, r: 54, w: 32, off: 40 },
  { n: 5, r: 40, w: 26, off: 20 },
  { n: 5, r: 26, w: 20, off: 56 },
];
function WaxSeal() {
  const dark = "#4A1522";
  const hi = "#D58C9C";
  return (
    <svg viewBox="0 0 200 200" className="block w-full drop-shadow-[0_8px_10px_rgba(40,10,20,.35)]" role="img" aria-label="Wax seal impressed with a camellia">
      <defs>
        <radialGradient id="wax" cx="38%" cy="32%" r="80%">
          <stop offset="0" stopColor="#A9505F" />
          <stop offset="1" stopColor="#60202E" />
        </radialGradient>
        <path id="seal-ring" d="M100 100m-69 0a69 69 0 1 1 138 0a69 69 0 1 1 -138 0" />
      </defs>
      <path d={wavy(100, 100, 88, 2.4)} fill="url(#wax)" />
      <path d={wavy(100, 100, 88, 2.4)} fill="none" stroke={hi} strokeOpacity={0.35} strokeWidth={1} />
      <circle cx={100} cy={100} r={80} fill="none" stroke={dark} strokeOpacity={0.55} strokeWidth={1.2} />
      <circle cx={100} cy={100} r={59} fill="none" stroke={dark} strokeOpacity={0.55} strokeWidth={1} />
      <text fontFamily={MONO} fontSize={7.4} fill={dark} fillOpacity={0.9}>
        <textPath href="#seal-ring" textLength={425} lengthAdjust="spacing">
          FIRST RECORDED FLOWER · NO. 001 · LIVING REGISTER ·
        </textPath>
      </text>
      <g transform="translate(100 100) scale(.5)" strokeLinejoin="round">
        {RINGS.map((ring, ri) =>
          Array.from({ length: ring.n }, (_, i) => (
            <g key={`${ri}-${i}`} transform={`rotate(${f(ring.off + (i * 360) / ring.n)})`}>
              <path d={petalPath(ring.r, ring.w)} fill="url(#wax)" stroke={dark} strokeWidth={1} vectorEffect="non-scaling-stroke" />
              <path d={veins(ring.r, ring.w)} fill="none" stroke={hi} strokeOpacity={0.55} strokeWidth={0.7} vectorEffect="non-scaling-stroke" />
            </g>
          ))
        )}
        {Array.from({ length: 16 }, (_, i) => {
          const [x, y] = pt(0, 0, 14 + (i % 2) * 5, i * 22.5);
          return <circle key={i} cx={f(x)} cy={f(y)} r={2.6} fill={hi} fillOpacity={0.8} />;
        })}
      </g>
    </svg>
  );
}
/* ───────────────────────── doctrine plate (ink on paper) ───────────────────────── */
function Leaf({ x, y, a, len, wid }: { x: number; y: number; a: number; len: number; wid: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} fill="none" strokeLinejoin="round">
      <path d={leafPath(len, wid)} fill={C.paperLt} />
      <path d={`M0 0L0 ${f(-len * 0.92)}`} strokeOpacity={0.8} />
      {[0.25, 0.42, 0.6, 0.76].map((t) => (
        <path
          key={t}
          strokeOpacity={0.5}
          strokeWidth={0.6}
          d={`M0 ${f(-len * t)}L${f(wid * 0.45)} ${f(-len * (t + 0.1))}M0 ${f(-len * t)}L${f(-wid * 0.45)} ${f(-len * (t + 0.1))}`}
        />
      ))}
    </g>
  );
}
function Bud({ x, y, a }: { x: number; y: number; a: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} fill={C.paperLt} strokeLinejoin="round">
      <path d="M0 0C-7 -5 -8 -14 0 -24C8 -14 7 -5 0 0Z" />
      <path d="M0 -3C-3 -8 -3 -14 0 -20M0 -3C3 -8 3 -14 0 -20" fill="none" strokeOpacity={0.6} strokeWidth={0.7} />
      <path d="M0 0C-6 2 -9 6 -10 10C-4 8 -1 5 0 0ZM0 0C6 2 9 6 10 10C4 8 1 5 0 0Z" />
    </g>
  );
}
const FLOWER_RINGS = [
  { n: 8, r: 74, w: 30, off: 0 },
  { n: 7, r: 58, w: 27, off: 20 },
  { n: 6, r: 44, w: 24, off: 8 },
  { n: 5, r: 31, w: 20, off: 34 },
  { n: 4, r: 19, w: 15, off: 12 },
];
function Flower({ cx, cy }: { cx: number; cy: number }) {
  const ring0 = FLOWER_RINGS[0];
  return (
    <g strokeLinejoin="round">
      {/* underside of the cup gives the flower depth */}
      <g transform={`translate(${cx} ${cy + 9}) scale(1 .56)`}>
        {Array.from({ length: ring0.n }, (_, i) => (
          <path key={i} d={petalPath(ring0.r, ring0.w)} transform={`rotate(${f((i * 360) / ring0.n)})`} fill={C.paperLt} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
      <g transform={`translate(${cx} ${cy}) scale(1 .56)`}>
        {FLOWER_RINGS.map((ring, ri) =>
          Array.from({ length: ring.n }, (_, i) => (
            <g key={`${ri}-${i}`} transform={`rotate(${f(ring.off + (i * 360) / ring.n)})`}>
              <path d={petalPath(ring.r, ring.w)} fill={C.paperLt} vectorEffect="non-scaling-stroke" />
              <path d={veins(ring.r, ring.w)} fill="none" strokeOpacity={0.5} strokeWidth={0.6} vectorEffect="non-scaling-stroke" />
            </g>
          ))
        )}
        <circle r={4} fill={C.paperLt} vectorEffect="non-scaling-stroke" />
        <path d="M-3 0A3 3 0 0 1 3 0M-1.6 0A1.6 1.6 0 0 1 1.6 0" fill="none" vectorEffect="non-scaling-stroke" strokeWidth={0.6} />
      </g>
      {/* calyx */}
      <Leaf x={cx} y={cy + 62} a={140} len={16} wid={8} />
      <Leaf x={cx} y={cy + 62} a={220} len={16} wid={8} />
    </g>
  );
}
const ROOTS = [
  "M238 380C236 415 242 450 239 494",
  "M237 398C218 404 200 416 186 438",
  "M186 438C178 452 176 466 170 480",
  "M199 421C190 424 181 424 172 421",
  "M239 428C222 438 212 452 206 470",
  "M206 470C203 480 200 488 196 497",
  "M239 400C258 406 276 418 290 438",
  "M290 438C298 452 300 466 308 482",
  "M274 417C284 418 294 416 304 410",
  "M240 452C256 460 266 474 272 490",
  "M170 480C166 484 164 488 160 490M170 480C172 486 171 490 170 494",
  "M308 482C312 486 314 490 318 492M308 482C306 487 307 491 306 495",
];
function DoctrinePlate({ active, onPick }: { active: PartKey; onPick: (k: PartKey) => void }) {
  const col = (k: PartKey) => (active === k ? C.deep : C.ink);
  const sw = (k: PartKey) => (active === k ? 1.15 : 0.85);
  const lab = { fontFamily: MONO, fontSize: 9.5, letterSpacing: "0.08em" } as const;
  const hit = { style: { pointerEvents: "all" as const }, fill: "transparent" };
  const MARKS: { k: PartKey; x: number; y: number; side: "l" | "r"; n: string; fig: string }[] = [
    { k: "roots", x: 239, y: 512, side: "l", n: "1", fig: "FIG. 1 — RADICES" },
    { k: "stem", x: 239, y: 296, side: "r", n: "2", fig: "FIG. 2 — CAULIS" },
    { k: "branches", x: 279, y: 249.5, side: "r", n: "3", fig: "FIG. 3 — RAMI" },
  ];
  const ELL: Record<PartKey, [number, number, number, number]> = {
    roots: [239, 440, 112, 82],
    stem: [240, 310, 40, 78],
    branches: [236, 178, 132, 124],
  };
  return (
    <svg viewBox="0 0 480 560" className="block w-full" role="img" aria-label="Engraved plate of the Mother Stem">
      <rect x={4} y={4} width={472} height={552} fill={C.paperLt} stroke={C.ink} strokeOpacity={0.6} />
      <rect x={16} y={16} width={448} height={528} fill="none" stroke={C.ink} strokeOpacity={0.35} />
      <g stroke={C.ink} strokeOpacity={0.09} strokeWidth={0.6}>
        {Array.from({ length: 11 }, (_, i) => (
          <line key={`v${i}`} x1={40 + i * 40} y1={16} x2={40 + i * 40} y2={544} />
        ))}
        {Array.from({ length: 13 }, (_, i) => (
          <line key={`h${i}`} x1={16} y1={40 + i * 40} x2={464} y2={40 + i * 40} />
        ))}
      </g>
      <g fill={C.ink} fillOpacity={0.45} fontFamily={MONO} fontSize={8} textAnchor="middle">
        {"ABCDEFGHIJ".split("").map((ch, i) => (
          <text key={ch} x={60 + i * 40} y={33}>{ch}</text>
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <text key={i} x={28} y={67 + i * 40}>{i + 1}</text>
        ))}
        <text x={240} y={537} letterSpacing="0.2em">MATER STIRPS · PLATE II</text>
      </g>
      {/* soil line */}
      <g stroke={C.ink} strokeOpacity={0.6} fill="none">
        <path d="M40 380H440" strokeDasharray="5 4" />
        {Array.from({ length: 28 }, (_, i) => {
          const x = 46 + i * 14;
          if (x > 215 && x < 265) return null;
          return <path key={i} d={`M${x} 381l-4 6`} strokeOpacity={0.45} strokeWidth={0.7} />;
        })}
      </g>
      <text x={432} y={372} textAnchor="end" {...lab} fill={C.inkSoft}>SOIL LINE</text>
      <ellipse
        cx={ELL[active][0]}
        cy={ELL[active][1]}
        rx={ELL[active][2]}
        ry={ELL[active][3]}
        fill="none"
        stroke={C.deep}
        strokeOpacity={0.6}
        strokeDasharray="3 5"
        style={{ transition: "all .5s ease" }}
      />
      <g>
        <ellipse cx={236} cy={178} rx={132} ry={124} {...hit} onClick={() => onPick("branches")} onMouseEnter={() => onPick("branches")} />
        <ellipse cx={240} cy={310} rx={40} ry={78} {...hit} onClick={() => onPick("stem")} onMouseEnter={() => onPick("stem")} />
        <ellipse cx={239} cy={440} rx={112} ry={82} {...hit} onClick={() => onPick("roots")} onMouseEnter={() => onPick("roots")} />
      </g>
      {/* roots */}
      <g stroke={col("roots")} fill="none" strokeLinecap="round" style={{ transition: "stroke .4s" }}>
        {ROOTS.map((d, i) => (
          <path key={i} d={d} strokeWidth={i === 0 ? sw("roots") + 0.25 : sw("roots") - 0.15} />
        ))}
      </g>
      {/* stem: two hairlines, slender */}
      <g stroke={col("stem")} strokeWidth={sw("stem")} fill="none" strokeLinecap="round" style={{ transition: "stroke .4s" }}>
        <path d="M236.8 380C234.8 340 241 300 237 262C235 236 238 190 239.5 170" />
        <path d="M241.8 380C239.8 340 246.2 300 241.6 262C239.6 236 242 190 242.8 170" />
        <path d="M236 343Q241 346 246.5 341M236.5 303Q241.5 306 247 301M236.2 265Q240.5 268 244 264" strokeOpacity={0.7} strokeWidth={0.6} />
        <Leaf x={237} y={356} a={-62} len={54} wid={24} />
        <Leaf x={243} y={334} a={72} len={56} wid={24} />
      </g>
      {/* branches, buds, flower */}
      <g stroke={col("branches")} strokeWidth={sw("branches")} fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke .4s" }}>
        <path d="M237.5 326C220 312 188 296 150 270" />
        <path d="M242 266C262 262 294 244 322 212" />
        <path d="M238.5 228C226 218 208 206 190 198" />
        <Bud x={150} y={270} a={-58} />
        <Bud x={322} y={212} a={40} />
        <Leaf x={190} y={198} a={-68} len={36} wid={16} />
        <Leaf x={186} y={292} a={-14} len={38} wid={17} />
        <Leaf x={300} y={236} a={-20} len={36} wid={16} />
        <Leaf x={240.5} y={206} a={50} len={46} wid={20} />
        <Flower cx={240} cy={118} />
      </g>
      {/* markers + leaders */}
      {MARKS.map((m) => {
        const on = active === m.k;
        const pick = () => onPick(m.k);
        const lc = on ? C.deep : C.ink;
        return (
          <g
            key={m.k}
            role="button"
            tabIndex={0}
            aria-label={m.fig}
            aria-pressed={on}
            className="cursor-pointer outline-none"
            onClick={pick}
            onMouseEnter={pick}
            onFocus={pick}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                pick();
              }
            }}
          >
            {m.side === "r" ? (
              <>
                <line x1={m.x + 11} y1={m.y} x2={432} y2={m.y} stroke={lc} strokeOpacity={on ? 0.95 : 0.55} strokeWidth={0.8} />
                <text x={432} y={m.y - 6} textAnchor="end" {...lab} fill={lc}>{m.fig}</text>
              </>
            ) : (
              <>
                <line x1={48} y1={m.y} x2={m.x - 11} y2={m.y} stroke={lc} strokeOpacity={on ? 0.95 : 0.55} strokeWidth={0.8} />
                <text x={48} y={m.y - 6} textAnchor="start" {...lab} fill={lc}>{m.fig}</text>
              </>
            )}
            <circle cx={m.x} cy={m.y} r={18} fill="transparent" />
            <circle cx={m.x} cy={m.y} r={11} fill={on ? C.deep : C.paperLt} stroke={lc} strokeWidth={1} style={{ transition: "fill .3s" }} />
            <text x={m.x} y={m.y + 3.5} textAnchor="middle" fontFamily={MONO} fontSize={10} fontWeight={600} fill={on ? C.paperLt : C.ink}>{m.n}</text>
          </g>
        );
      })}
    </svg>
  );
}
/* ───────────────────────── dial ───────────────────────── */
const EASE = "transform .9s cubic-bezier(.4,.1,.2,1)";
function Dial({ d, rot, pick }: { d: number; rot: number; pick: (i: number) => void }) {
  const c = 230;
  const p = PHASES[d];
  return (
    <svg viewBox="0 0 460 460" className="block w-full" role="group" aria-label="Day dial">
      <circle cx={c} cy={c} r={226} fill={C.card} stroke={C.lilac} strokeOpacity={0.4} />
      {/* outer scale */}
      <g stroke={C.lilac} strokeOpacity={0.55}>
        {Array.from({ length: 72 }, (_, i) => {
          const [x1, y1] = pt(c, c, 222, i * 5);
          const [x2, y2] = pt(c, c, i % 6 === 0 ? 212 : 217, i * 5);
          return <line key={i} x1={f(x1)} y1={f(y1)} x2={f(x2)} y2={f(y2)} />;
        })}
      </g>
      {/* sun lane */}
      <circle cx={c} cy={c} r={196} fill="none" stroke="#10081A" strokeWidth={32} />
      <circle cx={c} cy={c} r={180} fill="none" stroke={C.lilac} strokeOpacity={0.45} />
      <circle cx={c} cy={c} r={212} fill="none" stroke={C.lilac} strokeOpacity={0.45} />
      <circle cx={c} cy={c} r={196} fill="none" stroke={C.gold} strokeOpacity={0.35} strokeDasharray="1 7" strokeLinecap="round" strokeWidth={1.6} />
      <g style={{ transformOrigin: `${c}px ${c}px`, transform: `rotate(${rot}deg)`, transition: EASE }}>
        <path d={sector(c, c, 181, 211, -126, -54)} fill={C.gold} fillOpacity={0.14} />
      </g>
      {/* sectors */}
      {PHASES.map((ph, i) => {
        const on = i === d;
        const [tx, ty] = pt(c, c, 138, mid(i));
        return (
          <g key={ph.k}>
            <path
              d={sector(c, c, 96, 172, mid(i) - 35, mid(i) + 35)}
              className={`cursor-pointer transition-colors duration-500 ${on ? "fill-[#9FB07A]" : "fill-[#2E1834] hover:fill-[#3C2145]"}`}
              stroke={C.lilac}
              strokeOpacity={0.4}
              onClick={() => pick(i)}
            />
            <g pointerEvents="none" textAnchor="middle">
              <text x={f(tx)} y={f(ty - 8)} fontFamily={MONO} fontSize={9} letterSpacing="0.2em" fill={on ? C.room : C.lilac}>{ROMAN[i]}</text>
              <text x={f(tx)} y={f(ty + 12)} className="font-fraunces" fontSize={17} fontStyle="italic" fill={on ? C.room : C.cream}>{ph.k}</text>
            </g>
          </g>
        );
      })}
      {/* hub */}
      <circle cx={c} cy={c} r={88} fill="none" stroke={C.lilac} strokeOpacity={0.4} />
      <circle cx={c} cy={c} r={81} fill="none" stroke={C.lilac} strokeOpacity={0.3} strokeDasharray="2 5" />
      <circle cx={c} cy={c} r={72} fill={C.room} stroke={C.lilac} strokeOpacity={0.5} />
      <g textAnchor="middle" pointerEvents="none">
        <text x={c} y={c - 20} fontFamily={MONO} fontSize={9} letterSpacing="0.2em" fill={C.lilac}>{String(d + 1).padStart(2, "0")} / 05</text>
        <text x={c} y={c + 12} className="font-fraunces" fontSize={36} fill={C.cream}>{p.t}</text>
        <text x={c} y={c + 36} className="font-fraunces" fontSize={15} fontStyle="italic" fill={C.gold}>{p.k}</text>
      </g>
      {/* sun / moon travels along the lane */}
      <g style={{ transformOrigin: `${c}px ${c}px`, transform: `rotate(${rot}deg)`, transition: EASE }} pointerEvents="none">
        <g transform={`translate(${c} ${c - 196})`}>
          <g style={{ transformBox: "fill-box", transformOrigin: "center", transform: `rotate(${-rot}deg)`, transition: EASE }}>
            <g style={{ opacity: d === 4 ? 0 : 1, transition: "opacity .5s" }}>
              <circle r={25} fill={C.room} />
              {Array.from({ length: 12 }, (_, i) => {
                const [x1, y1] = pt(0, 0, 15, i * 30);
                const [x2, y2] = pt(0, 0, i % 2 ? 20 : 23, i * 30);
                return <line key={i} x1={f(x1)} y1={f(y1)} x2={f(x2)} y2={f(y2)} stroke={C.gold} strokeWidth={2} strokeLinecap="round" />;
              })}
              <circle r={12.5} fill={d === 3 ? "#E39A6A" : C.gold} stroke={C.cream} strokeWidth={1.6} />
            </g>
            <g style={{ opacity: d === 4 ? 1 : 0, transition: "opacity .5s" }}>
              <circle r={22} fill={C.room} />
              <circle r={13} fill={C.cream} />
              <circle cx={6.5} cy={-4} r={11.5} fill={C.room} />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
/* ───────────────────────── scenes ───────────────────────── */
function Sky({ id, d }: { id: string; d: number }) {
  const [a, b] = SKY[d];
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style={{ stopColor: a, transition: "stop-color .8s" }} />
        <stop offset="1" style={{ stopColor: b, transition: "stop-color .8s" }} />
      </linearGradient>
    </defs>
  );
}
const STARS: [number, number, number][] = [[30, 14, 1], [70, 30, 0.8], [120, 12, 1], [180, 26, 0.8], [240, 10, 1], [290, 30, 0.8], [340, 16, 1], [378, 34, 0.8], [210, 40, 0.7]];
const SUN_POS: [number, number][] = [[70, 98], [118, 68], [200, 30], [300, 70], [330, 34]];
function Heavens({ d }: { d: number }) {
  const [x, y] = SUN_POS[d];
  const so = d === 4 ? 0.85 : d === 0 || d === 3 ? 0.3 : 0;
  return (
    <>
      {STARS.map(([sx, sy, r], i) => (
        <circle key={i} cx={sx} cy={sy} r={r} fill={C.cream} opacity={so} style={{ transition: "opacity .8s" }} />
      ))}
      {d === 4 ? (
        <g>
          <circle cx={x} cy={y} r={11} fill={C.cream} />
          <circle cx={x + 5} cy={y - 3} r={9.5} fill={SKY[4][0]} />
        </g>
      ) : (
        <g>
          <circle cx={x} cy={y} r={19} fill={C.gold} opacity={0.2} />
          <circle cx={x} cy={y} r={10} fill={d === 3 ? "#E39A6A" : C.gold} />
        </g>
      )}
    </>
  );
}
function FarmScene({ d }: { d: number }) {
  const warm = d === 4 || d === 3 || d === 0;
  const win = warm ? C.gold : "#2F1B38";
  return (
    <svg viewBox="0 0 400 132" className="block h-auto w-full" aria-hidden>
      <Sky id="sky-farm" d={d} />
      <rect width="400" height="132" fill="url(#sky-farm)" />
      <Heavens d={d} />
      <path d="M0 96C50 78 110 84 170 90S300 76 400 92V132H0Z" fill="#2B1634" />
      <path d="M0 108C70 96 140 104 220 106S340 98 400 106V132H0Z" fill="#1B0E22" />
      {[[94, 86, 16], [52, 98, 11], [368, 88, 15]].map(([x, y, r], i) => (
        <g key={i}>
          <rect x={x - 2} y={y} width={4} height={118 - y} fill="#120817" />
          <circle cx={x} cy={y} r={r} fill="#1A0D20" />
        </g>
      ))}
      <rect x={148} y={76} width={100} height={40} fill="#241230" stroke={C.lilac} strokeOpacity={0.4} />
      <polygon points="140,78 198,48 256,78" fill="#3A2342" stroke={C.lilac} strokeOpacity={0.4} />
      <rect x={222} y={52} width={8} height={16} fill="#2E1A38" />
      <path d="M226 50C222 42 232 38 227 30" fill="none" stroke={C.cream} strokeOpacity={0.25} />
      <circle cx={198} cy={64} r={5} fill={win} style={{ transition: "fill .6s" }} />
      <rect x={160} y={88} width={12} height={15} fill={win} style={{ transition: "fill .6s" }} />
      <rect x={224} y={88} width={12} height={15} fill={win} style={{ transition: "fill .6s" }} />
      <rect x={192} y={94} width={12} height={22} rx={6} fill={warm ? "#8A5A3A" : "#2F1B38"} />
      <path d="M262 116V92Q262 74 297 70Q332 74 332 92V116Z" fill={warm ? "rgba(226,181,99,.22)" : "rgba(239,228,204,.07)"} stroke={C.cream} strokeOpacity={0.45} style={{ transition: "fill .6s" }} />
      <path d="M280 116V76M297 116V70M314 116V76M262 94H332" stroke={C.cream} strokeOpacity={0.3} fill="none" />
      {[[274, 106, 7], [292, 108, 6], [310, 105, 8], [324, 109, 5]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#3B4B2A" />
      ))}
      <rect y={118} width={400} height={14} fill="#0E0612" />
      {Array.from({ length: 20 }, (_, i) => (
        <rect key={i} x={10 + i * 20} y={112} width={2} height={8} fill="#0E0612" />
      ))}
    </svg>
  );
}
const hash = (a: number, b: number) => (Math.imul(a + 7, 73856093) ^ Math.imul(b + 13, 19349663)) >>> 0;
const TH = [0.3, 0.12, 0.06, 0.45, 0.35];
const BACK: [number, number, number][] = [[0, 52, 40], [42, 36, 34], [80, 62, 30], [270, 44, 36], [308, 28, 32], [342, 56, 34], [374, 40, 26]];
function LoftScene({ d }: { d: number }) {
  const warm = d === 4 || d === 3 || d === 0;
  const win = warm ? C.gold : "#35204A";
  return (
    <svg viewBox="0 0 400 132" className="block h-auto w-full" aria-hidden>
      <Sky id="sky-loft" d={d} />
      <rect width="400" height="132" fill="url(#sky-loft)" />
      <Heavens d={d} />
      {BACK.map(([bx, by, bw], bi) => {
        const rows = Math.floor((120 - by - 8) / 12);
        const cols = Math.floor((bw - 6) / 9);
        return (
          <g key={bi}>
            <rect x={bx} y={by} width={bw} height={120 - by} fill="#241230" />
            {Array.from({ length: rows }, (_, r) =>
              Array.from({ length: cols }, (_, cc) => {
                const on = (hash(bi * 31 + cc, r) % 100) / 100 < TH[d];
                return <rect key={`${r}-${cc}`} x={bx + 5 + cc * 9} y={by + 6 + r * 12} width={4} height={6} fill={on ? C.gold : "#35204A"} opacity={on ? 0.9 : 0.6} />;
              })
            )}
          </g>
        );
      })}
      {/* the lofts */}
      <rect x={138} y={16} width={124} height={104} fill="#2E1738" stroke={C.lilac} strokeOpacity={0.5} />
      <rect x={134} y={12} width={132} height={6} fill="#3A2342" stroke={C.lilac} strokeOpacity={0.4} />
      {[44, 78].map((wy, fi) =>
        Array.from({ length: 4 }, (_, i) => (
          <rect key={`${fi}-${i}`} x={148 + i * 27} y={wy} width={20} height={24} rx={2} fill={win} opacity={warm ? 0.92 : 1} style={{ transition: "fill .6s" }} />
        ))
      )}
      {/* rails, tapestries, herbs */}
      <path d="M136 72H264M136 104H264" stroke={C.lilac} strokeOpacity={0.7} fill="none" />
      {[156, 200, 244].map((x, i) => (
        <path key={x} d={`M${x - 4.5} 17h9v26l-4.5 -5 -4.5 5Z`} fill={i % 2 === 0 ? "#7A4F86" : "#6E8A3A"} />
      ))}
      {[178, 222].map((x) => (
        <g key={x}>
          <line x1={x} y1={18} x2={x} y2={23} stroke={C.lilac} />
          <ellipse cx={x} cy={27} rx={2.5} ry={4} fill="#6E8A3A" />
        </g>
      ))}
      {/* street */}
      <rect y={120} width={400} height={12} fill="#0E0612" />
      {[120, 280].map((x) => (
        <g key={x}>
          <line x1={x} y1={104} x2={x} y2={120} stroke="#0E0612" strokeWidth={2} />
          <circle cx={x} cy={103} r={3} fill={warm ? C.gold : "#35204A"} />
        </g>
      ))}
    </svg>
  );
}
/* ───────────────────────── green door ───────────────────────── */
function GreenDoorArt({ setOpen }: { setOpen: (v: boolean) => void }) {
  return (
    <svg viewBox="0 0 220 380" className="h-auto w-full" role="img" aria-label="The green door, with handwritten paper notes pinned to it">
      <defs>
        <linearGradient id="doorTimber" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2A4535" />
          <stop offset="100%" stopColor="#172A20" />
        </linearGradient>
        <radialGradient id="lampWarmth" cx="50%" cy="85%" r="70%">
          <stop offset="0%" stopColor="#EFE4CC" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#EFE4CC" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g
        role="button"
        tabIndex={0}
        aria-label="Open the green door"
        className="cursor-pointer group"
        onClick={() => setOpen(true)}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(true); } }}
      >
      <path d="M8 376 V116 A102 102 0 0 1 212 116 V376 Z" fill="#1A0E1B" stroke="#A592A8" strokeWidth="1.2" />
      <path d="M22 376 V120 A88 88 0 0 1 198 120 V376 Z" fill="url(#doorTimber)" stroke="#9FB07A" strokeOpacity="0.4" strokeWidth="1" />
      {[58, 94, 130, 166].map((x) => (
        <line key={x} x1={x} y1="60" x2={x} y2="376" stroke="#122018" strokeOpacity="0.7" strokeWidth="1" />
      ))}
      <rect x="42" y="146" width="58" height="84" fill="none" stroke="#9FB07A" strokeOpacity="0.3" strokeWidth="0.8" />
      <rect x="120" y="146" width="58" height="84" fill="none" stroke="#9FB07A" strokeOpacity="0.3" strokeWidth="0.8" />
      <rect x="42" y="256" width="58" height="98" fill="none" stroke="#9FB07A" strokeOpacity="0.3" strokeWidth="0.8" />
      <rect x="120" y="256" width="58" height="98" fill="none" stroke="#9FB07A" strokeOpacity="0.3" strokeWidth="0.8" />
      <circle cx="170" cy="245" r="8" fill="none" stroke="#F3EBDA" strokeOpacity="0.7" strokeWidth="1.5" className="transition-[stroke,filter] duration-300 group-hover:[stroke:#E2B563] group-hover:[filter:drop-shadow(0_0_5px_rgba(226,181,99,.85))]" />
      <circle cx="170" cy="237" r="2.2" fill="#F3EBDA" opacity="0.8" />
      {/* Paper leaves pinned */}
      {[
        [58, 106, -3],
        [120, 134, 2.5],
        [74, 192, 1.5],
        [134, 208, -3.5],
        [66, 250, -1.8],
      ].map(([x, y, r], idx) => (
        <g key={idx} transform={`rotate(${r} ${x} ${y})`}>
          <rect x={x} y={y} width="46" height="17" fill="#F3EBDA" rx="1" />
          <line x1={x + 6} y1={y + 6} x2={x + 38} y2={y + 6} stroke="#341B3B" strokeOpacity="0.6" strokeWidth="0.8" />
          <line x1={x + 6} y1={y + 11} x2={x + 28} y2={y + 11} stroke="#341B3B" strokeOpacity="0.45" strokeWidth="0.8" />
          <circle cx={x + 3} cy={y + 3} r="1.5" fill="#A592A8" />
        </g>
      ))}
      <rect x="22" y="290" width="176" height="86" fill="url(#lampWarmth)" />
      </g>
    </svg>
  );
}
function WebmasterPlate() {
  return (
    <div className="mt-6 border border-[#E2B563]/40 bg-[#241329] px-5 py-4">
      <p className="mono-label text-[#E2B563]">A note from the webmaster</p>
      <p className="mt-2 font-fraunces text-[15px] leading-relaxed text-[#F3EBDA]/85">
        The prayer wall is real: paper leaves pinned by hand to the green door at the homestead and transcribed into this archive each Sunday evening.
      </p>
    </div>
  );
}
/* ───────────────────────── page ───────────────────────── */
export function MotherRoot() {
  const [lit, setLit] = useState(false);
  const [open, setOpen] = useState(false);
  const [part, setPart] = useState<PartKey>("roots");
  const [d, setD] = useState(() => {
    const h = new Date().getHours();
    return h >= 4 && h < 8 ? 0 : h >= 8 && h < 12 ? 1 : h >= 12 && h < 17 ? 2 : h >= 17 && h < 21 ? 3 : 4;
  });
  const [rot, setRot] = useState(() => (d - 2) * 72);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const [probe, setProbe] = useState(false);
  const [ms, setMs] = useState(0);
  const [script, setScript] = useState<ProbeLine[]>([]);
  const [plat, setPlat] = useState<Plat>("win");
  const [toast, setToast] = useState<string | null>(null);

  // закрыли модалку (Esc, крестик) — гасим терминал
  useEffect(() => {
    if (!open) setProbe(false);
  }, [open]);

  // сценарий терминала: одно число ms управляет всем
  useEffect(() => {
    if (!probe) return;
    setScript(buildProbe(plat));
    setMs(0);
    const t0 = Date.now();
    const iv = window.setInterval(() => {
      const e = Date.now() - t0;
      setMs(e);
      if (e >= PROBE_MS) {
        window.clearInterval(iv);
        setProbe(false);
        setOpen(false);
      }
    }, 40);
    return () => window.clearInterval(iv);
  }, [probe, plat]);

  // автозакрытие уведомления
  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), TOAST_MS);
    return () => window.clearTimeout(id);
  }, [toast]);

  // клик по «I am coming»
  const onCome = () => {
    const first = readLogged();
    if (first) {
      setOpen(false);
      setToast(first);
      return;
    }
    writeLogged(new Date().toLocaleTimeString("en-GB", { hour12: false }));
    setPlat(detectPlat()); // выбираем окно до показа, чтобы не мигнуло чужое
    setProbe(true);
  };
  const pick = (i: number) => {
    const delta = ((((i - d + 2) % 5) + 5) % 5) - 2;
    setD(i);
    setRot((r) => r + delta * 72);
  };
  const go = (s: number) => pick((d + s + 5) % 5);
  const cur = PARTS.find((p) => p.k === part)!;
  const ph = PHASES[d];
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#1A0E1B] font-fraunces text-[#F3EBDA] antialiased">
      <style>{`
        @keyframes mr-flick{0%,100%{transform:scale(1,1) rotate(-1deg)}50%{transform:scale(.94,1.07) rotate(1.5deg)}}
        .mr-flame{transform-origin:50% 90%;animation:mr-flick 2.4s ease-in-out infinite}
        @keyframes mr-winin{0%{opacity:0;transform:scale(.96)}100%{opacity:1;transform:scale(1)}}
        @keyframes mr-winout{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.97)}}
        @keyframes mr-caret{0%,49%{opacity:1}50%,100%{opacity:0}}
        .mr-win{animation:mr-winin .16s cubic-bezier(.1,.9,.2,1) both}
        .mr-out{animation:mr-winout .14s ease-in forwards}
        .mr-caret{animation:mr-caret 1s steps(1) infinite}
        @media (prefers-reduced-motion:reduce){.mr-win,.mr-out,.mr-caret{animation:none}}
        @media (prefers-reduced-motion:reduce){.mr-flame{animation:none}}
      `}</style>
      {/* ── header ── */}
      <header className="absolute inset-x-0 top-0 z-30">
        <div className={`${WRAP} flex h-16 items-center justify-between gap-4`}>
          <a href="#top" onClick={(e) => { e.preventDefault(); document.getElementById("top")?.scrollIntoView({ behavior: "smooth" }); }} className="flex items-center gap-2.5 text-lg text-[#EFE4CC]">
            <span aria-hidden className="text-[#E2B563]">❧</span>
            <span className="whitespace-nowrap">Church of the Mother Stem</span>
          </a>
        </div>
      </header>
      {/* ── hero ── */}
      <section id="top" className="relative flex min-h-[72vh] items-end overflow-hidden">
        <img src={img} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(26,14,27,.55)_0%,rgba(26,14,27,.05)_40%,rgba(26,14,27,.8)_85%,#1A0E1B_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A0E1B]/80 via-[#1A0E1B]/30 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(12,5,14,.55)_100%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[.1] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
        <div className={`${WRAP} relative pb-28 pt-28`}>
          <p className="mono-label text-[#EFE4CC]/85" style={{ textShadow: "0 1px 12px rgba(12,5,14,.9), 0 1px 2px rgba(12,5,14,.7)" }}>you are a branch of the one Stem, and this house has been waiting for you</p>
          <h1 className="mt-5 font-fraunces text-5xl leading-[1.05] text-[#F3EBDA] md:text-7xl lg:text-[5.5rem]" style={{ textShadow: "0 2px 26px rgba(12,5,14,.85), 0 1px 4px rgba(12,5,14,.65)" }}>
            The flower is a calling.
            <br />
            <em className="text-[#EFE4CC]">Come home to the Stem.</em>
          </h1>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="relative">
              <span
                aria-hidden
                className="pointer-events-none absolute -inset-10 rounded-full transition-opacity duration-700"
                style={{ opacity: lit ? 1 : 0, background: "radial-gradient(closest-side, rgba(226,181,99,.28), transparent 72%)" }}
              />
              <button
                type="button"
                aria-pressed={lit}
                onClick={() => setLit((v) => !v)}
                className="relative flex items-center gap-3 rounded-full border bg-[#1A0E1B]/60 py-2.5 pl-4 pr-6 backdrop-blur transition-[border-color,box-shadow] duration-500"
                style={{
                  borderColor: lit ? C.gold : "rgba(239,228,204,.45)",
                  boxShadow: lit ? "0 0 30px rgba(226,181,99,.35)" : "none",
                }}
              >
                <Flame lit={lit} />
                <span className="font-fraunces text-lg text-[#F3EBDA]">Light a candle</span>
              </button>
            </div>
            <p className="mono-label min-w-[11ch] tabular-nums text-[#EFE4CC]/90">{41 + (lit ? 1 : 0)} lit tonight</p>
          </div>
        </div>
      </section>
      {/* ── I · register: an index card on the table ── */}
      <section id="house" className="relative z-10 -mt-16 scroll-mt-16 pb-10">
        <div className={WRAP}>
          <article className="relative mx-auto max-w-5xl -rotate-[0.5deg] bg-[#F3EAD4] text-[#2E1B2E] shadow-[0_26px_60px_rgba(0,0,0,.55)]">
            <div aria-hidden className="absolute inset-x-0 top-9 h-px bg-[#8C3B4A]/45" />
            <div className="m-3 border border-[#3A2238]/35">
              <div className="m-1.5 grid items-center gap-8 border border-[#3A2238]/20 px-6 pb-10 pt-12 md:px-10 lg:grid-cols-[250px_1fr] lg:gap-12">
                <figure className="mx-auto w-full max-w-[230px]">
                  <WaxSeal />
                  <figcaption className="mono-label mt-3 text-center text-[#6E5870]">Plate 0 · First recorded flower</figcaption>
                </figure>
                <div>
                  <p className="mono-label text-[#3F6232]">No. 001 · The founding memory of Mother Agnes</p>
                  <h2 className="mt-3 font-fraunces text-5xl leading-[1.1] text-[#2E1B2E] md:text-6xl">The Mother stem</h2>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-[#2E1B2E]/90">
                    Before the Rift, in the last ward of a hospice, an elderly patient named Aurelia opened the quiet light of a camellia in her final days. She declined the heavy sedatives to keep her mind clear, and she departed within an even glow.
                  </p>
                  <p className="mt-2 font-fraunces text-base italic text-[#6E5870]">Aurelia 'Late Flower' · camellia · care: patience, mostly</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {["Pre-Rift record", "Projection: camellia"].map((t) => (
                      <span key={t} className="mono-label border border-[#3A2238]/45 px-3 py-1.5 text-[#3A2238]">{t}</span>
                    ))}
                    <span className="mono-label border border-[#3F6232]/60 bg-[#3F6232]/10 px-3 py-1.5 text-[#3F6232]">Unsedated</span>
                  </div>
                  <p className="mt-6 max-w-sm -rotate-1 font-caveat text-[26px] leading-8 text-[#5B2A47]">
                    I was her nurse that winter. Every door of this house opens onto that room. — A.
                  </p>
                </div>
              </div>
            </div>
            <span aria-hidden className="absolute bottom-3 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#1A0E1B] shadow-[inset_0_1px_2px_rgba(0,0,0,.6)]" />
          </article>
        </div>
      </section>
      {/* ── II · doctrine: a printed plate on parchment ── */}
      <section
        id="doctrine"
        className="relative scroll-mt-16 overflow-hidden bg-[#E9DDC2] py-10 text-[#2E1B2E] shadow-[inset_0_14px_22px_-14px_rgba(0,0,0,.5),inset_0_-14px_22px_-14px_rgba(0,0,0,.5)] md:py-14"
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[.2] mix-blend-multiply" style={{ backgroundImage: GRAIN }} />
        <div className={`${WRAP} relative`}>
          <Head paper n="II" title="What we believe" sub="The Mother Stem, drawn as the elders remember her. Touch a part of the plate to hear its teaching." />
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,460px)_1fr] lg:gap-12">
            <figure className="mx-auto w-full max-w-[460px] shadow-[0_10px_24px_rgba(58,34,56,.25)] lg:mx-0">
              <DoctrinePlate active={part} onPick={setPart} />
            </figure>
            <div className="flex flex-col gap-3 self-stretch">
              <div className="flex flex-wrap gap-1.5">
                {PARTS.map((p) => {
                  const on = p.k === part;
                  return (
                    <button
                      key={p.k}
                      type="button"
                      onClick={() => setPart(p.k)}
                      onMouseEnter={() => setPart(p.k)}
                      onFocus={() => setPart(p.k)}
                      aria-pressed={on}
                      className={`rounded-full border px-2.5 py-1.5 transition-all duration-300 ${
                        on
                          ? "border-[#3F6232] bg-[#3F6232] text-[#F3EAD4]"
                          : "border-[#3A2238]/30 text-[#6E5870] hover:border-[#3A2238]/60 hover:text-[#2E1B2E]"
                      }`}
                    >
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em]">{p.fig} · {p.title}</span>
                    </button>
                  );
                })}
              </div>
              <div className="rounded-sm border border-[#3A2238]/25 bg-[#F3EAD4]/70 p-5 md:p-6">
                <h3 className="font-fraunces text-3xl leading-tight text-[#2E1B2E]">{cur.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#2E1B2E]/85">{cur.text}</p>
                <div className="mt-5 border-t border-[#3A2238]/25 pt-4">
                  <p className="mono-label text-[#3F6232]">* {cur.fnTitle}</p>
                  <p className="mt-2 font-fraunces text-[15px] italic leading-relaxed text-[#3A2238]">{cur.fn}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ── III · a day in the house ── */}
      <section id="shelter" className="scroll-mt-16 bg-[#231227] py-10">
        <div className={WRAP}>
          <Head
            n="III"
            title="A day in the house"
            sub="The Homestead, an old farm beyond the city, and the two City Sanctuaries downtown share one life. No watch is worn in the house: a single bell carries everyone from dawn to night."
          />
          <div
            className="grid items-center gap-8 lg:grid-cols-[minmax(0,440px)_1fr] lg:gap-12"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") go(-1);
              if (e.key === "ArrowRight") go(1);
            }}
          >
            <div className="mx-auto w-full max-w-[440px] outline-none">
              <Dial d={d} rot={rot} pick={pick} />
            </div>
            <div className="relative overflow-hidden rounded-sm border border-[#A592A8]/30">
              {SKY.map(([a, b], i) => (
                <div
                  key={i}
                  aria-hidden
                  className="absolute inset-0 transition-opacity duration-700"
                  style={{ opacity: i === d ? 1 : 0, background: `linear-gradient(165deg, ${a}, ${b})` }}
                />
              ))}
              <div className="absolute inset-0 bg-[#1A0E1B]/60" aria-hidden />
              <div className="relative p-7 md:p-9">
                <div className="grid">
                  {PHASES.map((p, i) => (
                    <div
                      key={p.k}
                      style={{ gridArea: "1 / 1" }}
                      aria-hidden={i !== d}
                      className={`transition-opacity duration-500 ${i === d ? "opacity-100" : "pointer-events-none opacity-0"}`}
                    >
                      <p className="mono-label text-[#EFE4CC]/80">
                        Bell {String(i + 1).padStart(2, "0")} / 05 · {p.t}
                      </p>
                      <h3 className="mt-3 font-fraunces text-3xl leading-tight text-[#F3EBDA] md:text-4xl">
                        <span className="italic text-[#E2B563]">{p.k}</span> — {p.title}
                      </h3>
                      <p className="mt-4 max-w-lg text-base leading-relaxed text-[#F3EBDA]/90 md:text-lg">{p.text}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <button type="button" onClick={() => go(-1)} aria-label="Previous bell" className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EFE4CC]/50 text-xl text-[#EFE4CC] transition-colors hover:bg-[#EFE4CC] hover:text-[#1A0E1B]">←</button>
                  <button type="button" onClick={() => go(1)} aria-label="Next bell" className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EFE4CC]/50 text-xl text-[#EFE4CC] transition-colors hover:bg-[#EFE4CC] hover:text-[#1A0E1B]">→</button>
                  <span className="mono-label ml-2 text-[#EFE4CC]/60">{ph.k}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              { t: "The Homestead", p: "A timber farmhouse with wide, dim-lit halls and an overgrown conservatory, where a ring of old orchard trees keeps the evenings long and gold.", s: <FarmScene d={d} /> },
              { t: "The City Sanctuaries", p: "Two upper-floor halls downtown, hung with tapestries, dried herbs and beeswax candles, their windows glowing over the street at dusk.", s: <LoftScene d={d} /> },
            ].map((c) => (
              <article key={c.t} className="overflow-hidden rounded-sm border border-[#A592A8]/30 bg-[#1A0E1B]">
                {c.s}
                <div className="p-6">
                  <h3 className="font-fraunces text-2xl text-[#EFE4CC]">{c.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#F3EBDA]/85">{c.p}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      {/* ── IV · the file & the diary ── */}
      <section id="letters" className="scroll-mt-16 py-10">
        <div className={WRAP}>
          <div className="flex items-end gap-6 overflow-visible border-b border-[#F3EBDA]/15 pb-5 pt-1">
            <span className="pt-3 font-fraunces text-6xl font-light italic leading-[1.25] text-[#A592A8]/80 md:text-8xl">IV</span>
            <div>
              <div className="mono-label text-[10px] tracking-[0.3em] text-[#9FB07A]">A paper from the authorities · a page from the house</div>
              <h2 className="mt-2 text-4xl font-light leading-[1.12] text-[#F3EBDA] md:text-6xl">
                The file <span className="italic text-[#9FB07A]">&amp; the diary</span>
              </h2>
            </div>
          </div>
          <div className="relative mt-8 grid gap-0 lg:grid-cols-12">
            <div className="pointer-events-none absolute right-4 top-0 hidden rotate-3 items-start gap-3 lg:flex" aria-hidden="true">
              <span className="font-caveat text-3xl leading-tight text-[#A592A8]">how the outsiders<br />read us</span>
              <svg viewBox="0 0 70 70" className="mt-6 h-14 w-14" fill="none" stroke="#A592A8" strokeWidth="1.4" strokeLinecap="round">
                <path d="M58 6 C62 34 40 52 10 60" />
                <path d="M20 50 L9 60 L24 64" />
              </svg>
            </div>
            <figure className="relative z-0 self-start bg-[#CFCBC4] p-7 pb-8 text-[#1F1722] shadow-[0_30px_60px_-30px_rgba(0,0,0,.8)] lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:mt-10 lg:pr-36">
              <div className="mono-label flex justify-between gap-4 border-b-[3px] border-double border-[#1F1722]/60 pb-3 text-[10px] tracking-[0.2em]">
                <div>Interagency Commission on Floriate Affairs<br />Form 14-C · Field assessment, non-registered residential groups</div>
                <div className="shrink-0 whitespace-nowrap text-right">Report No. 7731-F</div>
              </div>
              <dl className="mt-4 text-sm">
                {[
                  ["Subject", "Church of the Mother Stem (self-styled)"],
                  ["Site visit", "One farmstead; two city premises"],
                  ["Registered", "No"],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[110px_1fr] border-b border-[#1F1722]/25 py-2">
                    <dt className="mono-label text-[10px] tracking-[0.2em] text-[#1F1722]/60">{k}</dt>
                    <dd className="mono-label text-[11px] tracking-[0.08em]">{v}</dd>
                  </div>
                ))}
                <div className="grid grid-cols-[110px_1fr] items-center border-b border-[#1F1722]/25 py-2">
                  <dt className="mono-label text-[10px] tracking-[0.2em] text-[#1F1722]/60">Signed</dt>
                  <dd><span className="inline-block h-3 w-40 bg-[#1F1722]" /></dd>
                </div>
              </dl>
              <div className="mono-label mt-7 text-[10px] tracking-[0.3em] text-[#1F1722]/65">Finding</div>
              <blockquote className="relative mt-3">
                <span className="absolute -left-1 -top-6 select-none font-fraunces text-7xl leading-none text-[#1F1722]/15" aria-hidden="true">“</span>
                <p className="relative text-xl leading-snug md:text-2xl">
                  “An unregistered spiritualist commune encouraging vulnerable floriates to discontinue prescribed blockers.”
                </p>
              </blockquote>
              <ul className="mt-6 space-y-1 font-mono text-[12px] text-[#1F1722]/80">
                <li>☐ Licensed clinician on premises — none</li>
                <li>☐ Register of residents open to inspectors — declined</li>
                <li>☒ Medication storage — brass casket at entrance (unverified)</li>
                <li>☒ This copy — framed in the entrance hall as a sign of persecution</li>
              </ul>
            </figure>
            <figure
              className="relative z-10 -mt-6 self-start rotate-[1.2deg] bg-[#F4F0E8] p-8 pt-10 pb-6 text-[#2A1A2D] shadow-[0_30px_60px_-24px_rgba(0,0,0,.85)] lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:mt-52"
              style={{ backgroundImage: "linear-gradient(to bottom, transparent 33px, rgba(84,58,85,.18) 34px)", backgroundSize: "100% 34px" }}
            >
              <span className="absolute -top-3 left-10 h-6 w-24 -rotate-3 bg-[#A592A8]/75" />
              <span className="absolute -top-3 right-10 h-6 w-20 rotate-2 bg-[#9FB07A]/60" />
              <div className="font-caveat text-xl text-[#543A55]">after the evening circle —</div>
              <blockquote className="mt-4 font-caveat text-[28px] leading-[1.22] md:text-[32px]">
                “Mother Agnes held both my hands while twenty of us breathed in one rhythm. I have not called my sister in a month and I do not miss it. I slept four hours and woke lighter than ever. For the first time since I flowered, the border between me and the others was gone, and I understood that I never want to return to my old life.”
              </blockquote>
              <svg viewBox="0 0 60 80" className="absolute bottom-3 right-5 h-16 w-12 rotate-12 opacity-70" fill="none" stroke="#4B6A12" strokeWidth="1.4" aria-hidden="true">
                <path d="M30 76 C26 52 34 30 30 6" />
                <path d="M30 56 C14 52 8 40 8 28 C22 30 30 42 30 56Z" fill="#9FB07A" fillOpacity=".4" />
                <path d="M30 40 C46 36 52 24 52 12 C38 14 30 26 30 40Z" fill="#9FB07A" fillOpacity=".4" />
              </svg>
            </figure>
          </div>
        </div>
      </section>
      {/* ── V · Agnes ── */}
      <section id="agnes" className="relative scroll-mt-16 overflow-hidden bg-[#2A1530] py-10">
        <div className={`${WRAP} relative`}>
          <div className="flex items-end gap-6 overflow-visible border-b border-[#F3EBDA]/15 pb-5 pt-1">
            <span className="pt-3 font-fraunces text-6xl font-light italic leading-[1.25] text-[#A592A8]/80 md:text-8xl">V</span>
            <div>
              <div className="mono-label text-[10px] tracking-[0.3em] text-[#9FB07A]">The living register · folio II</div>
              <h2 className="mt-2 text-4xl font-light leading-[1.12] text-[#F3EBDA] md:text-6xl">
                The elder <span className="italic text-[#9FB07A]">of the house</span>
              </h2>
            </div>
          </div>
          <div className="mt-8 grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="relative isolate mx-auto w-full max-w-[380px] pb-10">
              <Sprig className="absolute -left-20 -top-12 -z-10 h-[125%] w-auto opacity-[0.2]" />
              <div className="relative">
                <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[190px] bg-[#3A2040]" />
                <div className="absolute inset-0 -translate-x-2.5 -translate-y-2.5 rounded-t-[190px] border border-[#A592A8]/60" />
                <div className="relative rounded-t-[190px] bg-[#EFE4CC] p-2">
                  <div className="relative overflow-hidden rounded-t-[182px] bg-[#241329]">
                    <Portrait p={PEOPLE.find((x) => x.slug === "agnes")!} tone="#A592A8" className="aspect-[3/4] w-full object-cover" />
                    <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 40%, transparent 45%, rgba(38,7,41,.55) 100%)" }} />
                    <div className="pointer-events-none absolute inset-0 opacity-[0.2] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
                  </div>
                </div>
              </div>
              <div className="mono-label mt-8 text-center text-[10px] tracking-[0.3em] text-[#F3EBDA]/55">Plate II · by the kitchen door, before the evening circle</div>
            </div>
            <div className="lg:border-l lg:border-[#F3EBDA]/15 lg:pl-14">
              <div className="font-caveat text-3xl leading-tight text-[#9FB07A]">Keeper of the Green Door</div>
              <h3 className="mt-1 text-5xl font-light leading-[1.02] text-[#F3EBDA] md:text-7xl">
                Mother <span className="italic text-[#9FB07A]">Agnes</span>
              </h3>
              <div className="mono-label mt-4 text-[11px] tracking-[0.3em] text-[#A592A8]">2nd Gen · Spiritual Founder · 46</div>
              <div className="mt-6 flex flex-nowrap items-center gap-4 text-lg leading-none text-[#9FB07A]"><span className="h-px flex-1 bg-[#F3EBDA]/20" />❧<span className="h-px w-10 bg-[#F3EBDA]/20" /></div>
              <div className="relative">
                <p className="mt-8 max-w-[54ch] text-[18px] leading-[1.75] text-[#F3EBDA]/90 first-letter:float-left first-letter:mr-3 first-letter:font-fraunces first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-[#9FB07A]">
                  A&nbsp;former hospice nurse who left the hospital walls for the sake of those, young and old, who became strangers in their own homes after the Rift. She keeps the Living Register, and leads the evening circle of resonance, gently weaving each newcomer into the rhythm of the house.
                </p>
              </div>
              <blockquote className="relative mt-14 max-w-[46ch]">
                <span className="absolute -left-2 -top-10 select-none font-fraunces text-8xl leading-none text-[#9FB07A]/70" aria-hidden="true">“</span>
                <p className="relative text-2xl font-light italic leading-[1.3] text-[#F3EBDA] md:text-3xl">
                  “You did not find the green door by accident. Leave your old name at the threshold and take your place in the circle.”
                </p>
              </blockquote>
            </div>
          </div>
        </div>
      </section>
      {/* ── VI · prayer wall ── */}
      <section id="kettle" className="scroll-mt-16 py-10">
        <div className={WRAP}>
          <p className="mono-label pt-2 text-[#E2B563]">VI · The Kettle</p>
          <div className="mt-6 grid items-start gap-10 lg:grid-cols-[300px_1fr] lg:gap-16">
            <figure className="mx-auto w-full max-w-[300px] lg:mx-0">
              <GreenDoorArt setOpen={setOpen} />
              <figcaption className="mono-label mt-3 text-center text-[#A592A8]">The green door at the homestead</figcaption>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="mono-label mt-5 rounded-full border border-[#E2B563]/60 px-6 py-2.5 text-[#E2B563] transition hover:bg-[#E2B563] hover:text-[#1A0E1B]"
              >
                Knock on the door
              </button>
            </figure>
            <div>
              <h2 className="font-fraunces text-4xl leading-[1.2] text-[#EFE4CC] md:text-5xl">The prayer wall</h2>
              <p className="mt-2 font-fraunces text-lg italic text-[#A592A8]">Voices of the house, in their own handwriting.</p>
              <div className="mt-6 flex flex-col gap-3.5 xl:gap-5">
                {SEED.map((e) => (
                  <div key={e.n} data-note="1" className="relative rounded-[3px] bg-gradient-to-br from-[#E9E1CE] to-[#DDD3BC] py-4 pl-10 pr-5 xl:py-5 shadow-[0_6px_14px_rgba(0,0,0,.35)] odd:-rotate-[0.7deg] even:rotate-[0.6deg] after:absolute after:inset-y-0 after:left-7 after:w-px after:bg-[#B04A4A]/35 after:content-['']">
                    <span aria-hidden className="absolute left-2.5 top-3 h-3 w-3 rounded-full bg-[#A592A8] shadow-[0_2px_3px_rgba(0,0,0,.35),inset_0_-1px_2px_rgba(90,70,95,.5),inset_0_1px_1px_rgba(240,235,245,.75)]" />
                    <p className="font-caveat text-[24px] leading-[1.2] text-[#2A1A2E] xl:text-[26px]">{e.n}</p>
                    <p className="mt-1 font-caveat text-[21px] leading-[1.3] text-[#3A2A34] xl:text-[23px]">{e.t}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <WebmasterPlate />
        </div>
      </section>
      {/* ── footer ── */}
      <footer className="border-t border-[#A592A8]/20 py-8">
        <div className={`${WRAP} flex flex-wrap items-center justify-between gap-3`}>
          <p className="text-[#EFE4CC]"><span className="mr-2 text-[#E2B563]">❧</span>Church of the Mother Stem</p>
          <p className="mono-label text-[#A592A8]">Green doors open at dawn · all who carry the flower are welcome</p>
        </div>
      </footer>
      {/* ── modal ── */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-5" role="dialog" aria-modal="true" aria-labelledby="mr-modal-title">
          <div className="absolute inset-0 bg-[#0C050E]/80" onClick={() => setOpen(false)} />
          <div className="relative w-full max-w-md rounded-sm border border-[#A592A8]/40 bg-[#241329] p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,.6)]">
            <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="absolute right-4 top-3 text-2xl text-[#A592A8] hover:text-[#EFE4CC]">×</button>
            <svg viewBox="0 0 40 52" className="mx-auto h-14 w-11" aria-hidden>
              <path d="M4 50V20C4 9 11 3 20 3S36 9 36 20V50Z" fill="#3E5A2C" stroke={C.cream} strokeOpacity={0.6} />
              <circle cx={29} cy={30} r={2} fill="#C8A862" />
            </svg>
            <h3 id="mr-modal-title" className="mt-4 font-fraunces text-3xl text-[#EFE4CC]">Find a green door</h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[#F3EBDA]/90">
              The doors of the homestead and of both city sanctuaries open at dawn for everyone who is tired of hiding their light. At the threshold you leave your old busyness and any flasks of synthetic blockers, which rest in the brass casket beside the entrance. Knock, or walk through the garden gate: the Stem has been expecting you.
            </p>
            <button
              type="button"
              disabled={probe}
              onClick={onCome}
              className="mono-label mt-7 rounded-full border border-[#E2B563]/60 px-6 py-2.5 text-[#E2B563] hover:bg-[#E2B563] hover:text-[#1A0E1B] disabled:pointer-events-none"
            >
              I am coming
            </button>
          </div>
          {probe && <ProbeWindow plat={plat} ms={ms} script={script} />}
        </div>
      )}
      {toast && (
        <div className="pointer-events-none fixed inset-x-0 top-4 z-[60] flex justify-center px-4" role="status" aria-live="polite">
          <div className="pointer-events-auto relative w-full max-w-sm rounded-md border border-[#E2B563]/40 bg-[#EFE4CC] px-5 py-4 shadow-[0_6px_20px_rgba(26,14,27,.25)]">
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Close"
              className="absolute right-3 top-2 text-[18px] leading-none text-[#1A0E1B]/45 hover:text-[#1A0E1B]"
            >
              ×
            </button>
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#8a5a14]" style={{ fontFamily: MONO }}>
              Already registered
            </p>
            <p className="mt-2 pr-4 text-[15px] leading-[1.5] text-[#1A0E1B]/80">
              Candidate already on file. First contact logged at {toast}. Your place has been kept.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
export default MotherRoot;
