import { Fragment, useState, type ReactNode } from "react";
import { SITES } from "../data/sites";
import { Link } from "../router";
import { Reveal, SecHead } from "../components/Common";

/** The hero's silver-lavender lily — six sharp petals in two tiers, almost transparent. */
function HeroLily({ size = 310, className = "" }: { size?: number; className?: string }) {
  const P = (l: number, w: number) => `M0 0 C ${-w} ${-l * 0.35} ${-w * 0.7} ${-l * 0.8} 0 ${-l} C ${w * 0.7} ${-l * 0.8} ${w} ${-l * 0.35} 0 0Z`;
  const outer = P(48, 12);
  const inner = P(48, 12);
  return (
    <svg viewBox="-60 -60 120 120" width={size} height={size} className={className} style={{ mixBlendMode: "screen" }} aria-hidden>
      <defs>
        <radialGradient id="heroLilyG" cx="0" cy="0" r="50" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#c4b5fd" stopOpacity="0.03" />
          <stop offset="1" stopColor="#c4b5fd" stopOpacity="0.14" />
        </radialGradient>
      </defs>
      <g>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={`o${i}`} d={outer} transform={`rotate(${i * 60})`} fill="url(#heroLilyG)" stroke="#c4b5fd" strokeOpacity={0.55} strokeWidth={0.7} />
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={`i${i}`} d={inner} transform={`rotate(${i * 60 + 30}) scale(0.62)`} fill="url(#heroLilyG)" stroke="#c4b5fd" strokeOpacity={0.55} strokeWidth={0.7} />
        ))}
      </g>
      <circle r="10" fill="#c4b5fd" opacity="0.12" />
      <circle r="3" fill="#ede9fe" opacity="0.9" />
      <circle r="1.2" fill="#fff" />
    </svg>
  );
}

const ACTS = [
  { era: "ERA I", y: "pre-2010", c: "#8a97ff", t: "The price of loneliness and acceptance", m: "The scariest monster does not live inside your gift — it lives in the silence, and in trying to hide your pain from the very people able to understand it.", st: "hidden" },
  { era: "ERA II", y: "2010–2015", c: "#7de3ff", t: "The road of good intentions", m: "When society, out of fear, trades living human complexity for a convenient pill and a bureaucratic certificate, it builds a prison with its own hands — even when it genuinely wanted to save everyone.", st: "you are here" },
  { era: "ERA III", y: "2025", c: "#ff8ad8", t: "The impossibility of sterile order", m: "Life cannot be locked forever in the fine print of a user agreement. Sooner or later nature grows through the concrete — and then everyone must choose: a cog of the system, or a living person.", st: "sealed" },
];

const EVENTS = [
  { x: 8, y: "1880s", t: "Ward notes & herbariums", d: "Hospital physicians, night nurses, and amateur botanists first sketch translucent flower patterns on patients' skin. The link to grief, anger, or sudden fright is already obvious at the bedside — what nineteenth-century medicine lacks are the tools to see how the brain and nervous system produce the light.", c: "#c04a63" },
  { x: 30, y: "1910s–1950s", t: "Closed shutters", d: "Through decades of global upheaval, rationing, and heavy censorship, clinics have far more urgent crises to treat. Carrying an unexplainable mark in public becomes a liability; families keep sleeves rolled down and lock old bedside notes away.", c: "#8a97ff" },
  { x: 62, y: "2005", t: "Specialized university departments", d: "Universities and dedicated boarding academies establish open academic departments for gifted students, combining standard degrees with neurological monitoring and counseling.", c: "#b794ff" },
  { x: 85, y: "2010", t: "The Rift", d: "As the first large cohort of third-generation carriers enters adulthood, mental and emotional gifts spill into crowded trains, offices, and courtrooms. High-profile incidents hit evening news broadcasts, turning a niche medical subject into dinner-table fear.", c: "#7de3ff" },
  { x: 94, y: "2012", t: "Blockers, BNBC, integration", d: "The first voluntary blockers enter trials and prescriptions. The BNBC drafts rules in pencil. Gifted people are in universities, hospitals, studios and offices. Society is adjusting badly.", c: "#7de3ff" },
];

const POS: [number, number][] = [[0, 36], [36, 56], [56, 70], [70, 100]];

const GENS = [
  { n: "1", label: "before ~1950", from: 2, to: 36, text: "Isolated documented cases. Translucent flowers manifest under acute emotion, with no secondary physiological or cognitive effects.", has: [1, 0, 0], c: "#8a97ff" },
  { n: "2", label: "~1950–1980", from: 36, to: 56, text: "Flowers paired with subtle somatic traits — heightened reflexes, pain tolerance, and physical endurance during stress flares.", has: [1, 1, 0], c: "#7de3ff" },
  { n: "3", label: "~1980–2000", from: 56, to: 70, text: "Flowers accompanied by emotional and cognitive effects — empathy, memory interference, suggestion, and mood induction. Most active carriers in the 2010s belong to this cohort.", has: [1, 0, 1], c: "#ff8ad8" },
  { n: "4", label: "2000 → ∞", from: 70, to: 100, text: "Observed primarily in children born to two carrier parents; early clinical notes suggest overlapping or compound manifestations rather than a single inherited trait.", has: [1, 1, 1], c: "#ffd23f", dashed: true },
];

const CIRCLES = [
  { k: "I", t: "The medicated mainstream", d: "Gifted professionals and students taking blockers to keep careers, mortgages and peace with ordinary partners.", s: ["asklepios", "city"] },
  { k: "II", t: "The quiet underground", d: "Undisclosed floriates with herbalists, CBT groups and discreet networks, avoiding medical records altogether.", s: ["openroot", "tigerseye"] },
  { k: "III", t: "The well-connected", d: "Wealthy, politically placed carriers — persuasion and memory types, rumour has it — who buy off-record care and publicly back 'safety' laws.", s: ["asklepios", "bnbc"] },
  { k: "IV", t: "Skeptics & watchdogs", d: "Neighbourhood watches, conservative parent committees and anxious co-workers, quick to report suspected unmedicated floriation.", s: ["clearmind", "schools"] },
];

const THEORIES = [
  { k: "Lineage", c: "#7de3ff", t: "The Dormant-Lineage Theory", sub: "recessive heredity · urbanization effect", d: "A rare recessive trait recorded in isolated nineteenth-century hospital notes from Paris to Bengal, brought into mass visibility only when modern urban mobility mixed formerly separate family lines.", who: "Population geneticists · BNBC archivists", flaw: "Accounts for the sudden statistical rise in cities, yet cannot explain why human biology produces a distinct botanical form on the skin." },
  { k: "Evolution", c: "#7be3a1", t: "The Somatic-Empathy Leap", sub: "adaptive shift · collective signaling", d: "An evolutionary adaptation emerging in response to dense modern societies—giving human nervous systems an immediate visual and emotional language to warn, steady, or shield one another.", who: "Evolutionary biologists · Open Root researchers", flaw: "Explains calming and protective gifts, yet struggles with volatile manifestations that overwhelm both the carrier and everyone nearby." },
  { k: "Planetary", c: "#e8c86a", t: "The Deep-Earth Root Matrix", sub: "subterranean resonance · living seed", d: "An archaic botanical-energetic core resting deep within the planet acts like a living root network, awakening resonant human nervous systems whenever they attune to the earth beneath them.", who: "Church of the Mother Stem · Esoteric herbalists", flaw: "Captures the uncanny consistency of botanical species across continents, while leaving zero measurable trace on clinical instruments." },
  { k: "Dispensation", c: "#c9a8ff", t: "The Seeded Cycle", sub: "external sower · finite epoch", d: "An external intelligence or cosmic Sower seeded this capacity into humanity during a closed window and stepped back, leaving gifted generations to decide whether they thrive or burn out.", who: "Speculative cosmologists · Underground samizdat boards", flaw: "Matches the abrupt historical waves of the Rift, yet rests entirely on philosophical inference rather than verifiable evidence." },
  { k: "Folklore", c: "#ff5d73", t: "The Attachment & “Hanahaki” Myth", sub: "bonding signal · pre-modern legends", d: "Rooted in centuries of stories about unrequited love and glowing petals, this popular view holds that floriation originated as a bonding signal meant to make deep attachment visible to another person.", who: "Pop Floriography columnists · Folk-attachment writers", flaw: "Fits first-love manifestations and romantic resonance, but cannot explain manifestations triggered in total isolation." },
];

const SECTORS: [string, string][] = [
  ["Hospitality & Luxury Retail", "Hired off-record to lift guest mood and smooth high-ticket sales."],
  ["PR, Sales & Entertainment", "“Natural charisma” clause; emotional resonance treated as an unbilled asset."],
  ["Hospitals & Crisis Care", "Isolators and Modulators valued on wards; unmedicated Emitters kept out."],
  ["Banking & Corporate Law", "Informal MF-3 requirement on duty + Clause 14(c) NDA on informed consent."],
  ["Universities & Schools", "No ban — the mandatory eight-step de-escalation protocol instead."],
  ["Police, Courts & Government", "Rejected under “cultural fit” or “overqualified” to avoid Hyacinth League suits."],
];
const LBL: [number, number, "start" | "middle" | "end"][] = [[184, 75, "end"], [236, 49, "start"], [92, 119, "middle"], [353, 110, "middle"], [295, 129, "start"]];
const LATS = ["48°N", "51°N", "42°N", "35°N", "22°N"];

const REGIONS = [
  { p: [197, 71], n: "France & Britain", d: "Clinical reports, home diaries, pedagogical journals, spiritualist press. The language of flowers meets the language of medicine — and argues with it.", c: "#e8c86a" },
  { p: [227, 55], n: "The German lands", d: "Laboratory research of perception: optics benches, spectra, attempts to photograph the glow. The most instrumented archive, the least human one.", c: "#7de3ff" },
  { p: [92, 97], n: "The United States", d: "Hospitals, newspapers, and the minutes of psychical research societies. More witnesses than records; more records than conclusions.", c: "#ff5d73" },
  { p: [353, 88], n: "Meiji Japan", d: "When the news reached Japan, the phenomenon already had a name there: hanahaki — the ache of unrequited love, a sickness of the heart that flowers where love goes unanswered. “Flowers of love”, the healers called it. The folk reading came first; the medical registration came later — and looking back, those lovesick hearts were the first documented carriers. Folklore is simply a case before there is a word for the case.", c: "#b794ff" },
  { p: [286, 122], n: "India", d: "Parallel local and colonial descriptions of the same events — and the colonial notes are not automatically the accurate ones.", c: "#7be3a1" },
];

const FILES: { tag: string; t: string; c: string; d: ReactNode; d2?: ReactNode }[] = [
  {
    tag: "the collector · ca. 1880–19??",
    t: "Madame Vernière's question",
    c: "#e8c86a",
    d: "Starting in the 1880s, French botanical illustrator Madame Vernière matched family letters and pressed sketches against Charlotte de Latour’s 1819 dictionary — discovering that the same flower carried contradictory meanings across the Channel.",
    d2: <>Her question outlives her: <b>does the flower express a universal property of the person — or the culture that reads it?</b> Victorian floriography is not even consistent with itself, so any single flawless dictionary would need a fantasy of its own.</>,
  },
  { tag: "laboratory optics · ca. 1890–1914", t: "The German lands", c: "#7de3ff", d: REGIONS[1].d, d2: "Physicists in Leipzig and Berlin attempted to capture the petals on glass photographic plates and measure emission wavelengths, concluding that the light produced no heat and left no chemical trace on silver halide." },
  { tag: "psychical research · ca. 1885–1935", t: "The United States", c: "#ff5d73", d: REGIONS[2].d, d2: "Boston and New York societies for psychical research cross-examined dozens of witnesses between 1885 and 1910, filing luminous manifestations alongside séance transcripts — preserving careful witness statements while dismissing the phenomenon as nervous hysteria." },
  { tag: "hanahaki · meiji era", t: "Meiji Japan", c: "#b794ff", d: REGIONS[3].d },
  { tag: "colonial chronicles · ca. 1850–1910", t: "India", c: "#7be3a1", d: REGIONS[4].d, d2: "British medical officers catalogued episodes as tropical nerve fever, whereas local temple and family chronicles treated recurring flowers as hereditary temperaments tied to lineage and season." },
];

const FIELDS = [
  ["Optics", "Is the glow objective? Can it be photographed, dispersed, measured by spectrum?"],
  ["Physiology", "Pulse, breath, arousal. What the body does while the flower is visible."],
  ["Psychology & psychiatry", "Emotional conditions of manifestation — without automatically calling it illness."],
  ["Botany", "Classifying the images, while insisting these are not real plants. (They are not. They are also not nothing.)"],
  ["Sociology & anthropology", "Families, stigma, and cultural readings of the same flower in different languages."],
];

const MOOD = [
  { t: "Flora-chauvinism & pop psychology", c: "#ff7bd0", d: "Glossy magazines turn tragedy into office horoscopes: 'Why you should never date a Thistle', '5 signs your boss is secretly a Laurel', and the quiz 'Which flower are you really (even if you don't floriate)?' Ordinary people fake symptoms — petal transfer tattoos on the collarbone, floral oils at parties — to seem special for an evening.", tag: "petalsandcurls.com" },
  { t: "'Safe' marketing & paranoia", c: "#ffd400", d: "Supermarket shelves fill with POLLEN-FREE™ shampoo and pheromone-neutralizing powder at three times the price (water, baking soda, reassurance). Elite restaurants hang 'Zone of Emotional Sobriety' signs — while their kitchens hire a gifted cook off the books 'for digestion and mood'.", tag: "pureair & neutral" },
  { t: "The television circus", c: "#d3202e", d: "Prime-time preachers demand the nation be 'cleansed of the floral contagion' with foam on their lips — and in the ad break, the same channel runs a pharma spot: a happy family runs through a meadow while a velvet voice says: 'Because your love should be real — not chemical.'", tag: "www.floriationwatch.tv" },
  { t: "Sects & seed sellers", c: "#86e07a", d: "Beside the grim cults, grifter start-ups sell 'seeds of the Mother Stem' to wealthy housewives at five thousand a jar. Limited. Hand-jarred. No returns. Please do not ask what is in the jar.", tag: "classifieds" },
];

export default function Setting() {
  const [ev, setEv] = useState(4);
  const [th, setTh] = useState(0);
  const [reg, setReg] = useState(0);
  const e = EVENTS[ev];
  return (
    <div className="px-4 md:px-6">
      <section className="relative mx-auto max-w-[1400px] overflow-hidden pb-16 pt-14">
        <HeroLily size={310} className="absolute -right-8 top-0" />
        <div className="mono-label text-[#b794ff]">the setting</div>
        <h1 className="mt-4 font-fraunces text-[clamp(80px,19vw,280px)] font-black leading-[0.8] tracking-tighter">
          <span className="stroke-text text-[#b794ff]">20</span>12
        </h1>
        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1.3fr]">
          <p className="font-fraunces text-3xl font-light italic leading-tight text-white/90">A generation on, the numbers have tipped.</p>
          <p className="text-lg leading-relaxed text-white/65">
            With the third generation coming of age, carriers are no longer a rare sight. They sit in classrooms, drive commuter trains, and run local businesses. Society is split between tabloid panic, clinics and blockers, new congregations, and rights lawyers. Laws and suppressants are only now being drafted in pencil, leaving schools, towns, and households to improvise their own rules.
          </p>
        </div>
      </section>

      {/* three acts */}
      <section className="mx-auto max-w-[1400px] py-14">
        <SecHead eyebrow="01 · the three acts" title="What this era is" em="about." >
          Three acts, one statement.
        </SecHead>
        <div className="grid gap-4 md:grid-cols-3">
          {ACTS.map((a, i) => (
            <div
              key={a.era}
              className={`relative overflow-hidden rounded-3xl border p-7 ${i === 1 ? "md:-my-2" : ""}`}
              style={{
                borderColor: a.st === "you are here" ? a.c + "77" : a.c + "33",
                background: `linear-gradient(160deg, ${a.c}33, #0d0a18 70%)`,
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="mono-label text-[10px]" style={{ color: a.c }}>{a.era}</div>
                <div
                  className={`mono-label rounded-full border px-2.5 py-1.5 text-[8px] ${a.st === "sealed" ? "border-dashed border-white/25 text-white/40" : ""}`}
                  style={a.st === "sealed" ? undefined : { borderColor: a.c + "66", color: a.c }}
                >
                  {a.st}
                </div>
              </div>
              <div className="mt-6">
                <div className="font-fraunces text-5xl font-black italic leading-none" style={{ color: a.c }}>{a.y}</div>
                <h3 className="mt-4 font-fraunces text-2xl leading-snug">{a.t}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{a.m}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* timeline */}
      <section className="mx-auto max-w-[1400px] py-16">
        <SecHead eyebrow="02 · eras & events" title="A hundred and thirty years of" em="quiet light." >From nineteenth-century ward notes to twenty-four-hour cable news.</SecHead>
        <div className="noscroll overflow-x-auto pb-4">
          <div className="relative h-[200px] min-w-[960px]">
            <div className="absolute inset-x-0 top-[96px] h-[3px] rounded bg-white/15" />
            {[
              [0, 82, "ERA I · pre-2010 · quiet", "#8a97ff"],
              [82, 100, "ERA II · the rift", "#7de3ff"],
            ].map(([a, b, l, c], i) => (
              <div key={i} className="absolute top-[116px] h-8 overflow-hidden whitespace-nowrap rounded-md border px-2 py-1.5 font-mono2 text-[9px] uppercase tracking-widest" style={{ left: `${a}%`, width: `${(b as number) - (a as number)}%`, borderColor: (c as string) + "55", color: c as string, background: (c as string) + "12" }}>{l}</div>
            ))}
            {EVENTS.map((x, i) => (
              <button key={i} onClick={() => setEv(i)} className="absolute top-0 -translate-x-1/2 text-center" style={{ left: `${x.x}%` }}>
                <div className={`font-fraunces text-xl transition ${i === ev ? "text-white" : "text-white/45"}`}>{x.y}</div>
                <div className="mx-auto mt-2 h-[52px] w-px" style={{ background: i === ev ? x.c : "#ffffff30" }} />
                <div className="mx-auto h-4 w-4 rounded-full border-2 transition" style={{ borderColor: x.c, background: i === ev ? x.c : "#0b0716", boxShadow: i === ev ? `0 0 0 6px ${x.c}33, 0 0 24px ${x.c}` : "none" }} />
              </button>
            ))}
          </div>
        </div>
        <div key={ev} className="pop mt-6 grid gap-6 rounded-3xl border p-8 md:grid-cols-[220px_1fr]" style={{ borderColor: e.c + "55", background: `linear-gradient(120deg, ${e.c}1c, transparent 60%)` }}>
          <div className="font-fraunces text-7xl font-black italic leading-none" style={{ color: e.c }}>{e.y}</div>
          <div>
            <h3 className="font-fraunces text-3xl">{e.t}</h3>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/70">{e.d}</p>
          </div>
        </div>
      </section>

      {/* documents map */}
      <section className="mx-auto max-w-[1400px] py-16">
        <SecHead eyebrow="03 · the quiet centuries" title="A map of surviving" em="documents." >
          Long before modern clinics shared a common vocabulary, physicians, botanists, and families across different continents were already documenting the same translucent skin flares — each culture giving the phenomenon its own name, medical frame, and local folklore.
        </SecHead>
        <div className="grid items-stretch gap-5 lg:grid-cols-[1.45fr_1fr]">
          <div>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0e0919] p-4">
              <svg viewBox="0 0 420 210" className="w-full">
                {/* continent outlines */}
                <g fill="none" stroke="#ffffff" strokeOpacity="0.13" strokeWidth="1.1">
                  <path d="M30 55 C50 38 85 32 112 40 C132 46 138 62 128 78 C120 90 132 96 126 110 C120 122 100 128 88 118 C72 105 52 100 38 86 C28 76 24 64 30 55 Z" />
                  <path d="M112 138 C124 130 140 136 144 150 C148 166 138 186 124 194 C112 200 102 190 104 176 C106 160 102 146 112 138 Z" />
                  <path d="M182 44 C196 36 216 38 228 48 C238 56 236 70 228 76 C232 84 242 88 246 102 C252 122 244 150 228 166 C214 180 198 174 194 158 C190 140 184 124 186 106 C188 92 180 84 176 72 C173 62 175 50 182 44 Z" />
                  <path d="M238 34 C270 22 320 22 358 32 C382 39 396 52 390 66 C384 80 364 84 350 92 C338 99 330 110 318 116 C304 122 296 136 286 132 C276 128 278 112 268 104 C256 94 240 88 236 74 C233 62 230 44 238 34 Z" />
                  <path d="M352 82 C356 78 362 80 364 86 C366 92 362 96 358 94 C354 92 350 88 352 82 Z" />
                  <path d="M352 152 C368 146 388 152 392 164 C396 176 382 184 368 182 C354 180 344 162 352 152 Z" />
                </g>
                {/* coordinate grid */}
                {[58, 126, 195, 263, 331].map((x) => (
                  <line key={x} x1={x} y1="14" x2={x} y2="186" stroke="#ffffff14" strokeWidth="0.5" />
                ))}
                {[48, 77, 106, 136, 164].map((y) => (
                  <line key={y} x1="18" y1={y} x2="402" y2={y} stroke="#ffffff14" strokeWidth="0.5" />
                ))}
                {[["120°W", 58], ["60°W", 126], ["0°", 195], ["60°E", 263], ["120°E", 331]].map(([t, x]) => (
                  <text key={String(t)} x={Number(x)} y="200" textAnchor="middle" fill="#ffffff55" fontSize="6.5" fontFamily="monospace">{t}</text>
                ))}
                {[["60°N", 48], ["45°N", 77], ["30°N", 106], ["15°N", 136], ["0°", 164]].map(([t, y]) => (
                  <text key={String(t)} x="22" y={Number(y) - 3} fill="#ffffff44" fontSize="6.5" fontFamily="monospace">{t}</text>
                ))}
                {/* faint concentric rings around Europe */}
                {[22, 44, 70, 100].map((r) => (
                  <circle key={r} cx="197" cy="71" r={r} fill="none" stroke="#ffffff12" strokeDasharray="1 4" />
                ))}
                {/* correspondence arcs — Paris to every other drawer */}
                {([[227, 55, "#7de3ff"], [92, 97, "#ff5d73"], [286, 122, "#7be3a1"], [353, 88, "#b794ff"]] as [number, number, string][]).map(([x, y, c]) => {
                  const mx = (197 + x) / 2;
                  const my = (71 + y) / 2;
                  const cx = mx - (y - 71) * 0.18;
                  const cy = my + (x - 197) * 0.18;
                  return <path key={x} d={`M197 71 Q ${cx} ${cy} ${x} ${y}`} fill="none" stroke={c} strokeOpacity="0.5" strokeDasharray="3 4" strokeWidth="1" />;
                })}
                {/* pins */}
                {REGIONS.map((r, i) => {
                  const on = reg === i;
                  const [lx, ly, anc] = LBL[i];
                  return (
                    <g key={r.n} onClick={() => setReg(i)} style={{ cursor: "pointer" }}>
                      {on ? (
                        <circle cx={r.p[0]} cy={r.p[1]} r="11" fill="none" stroke={r.c} strokeOpacity="0.5">
                          <animate attributeName="r" from="7" to="16" dur="2.2s" repeatCount="indefinite" />
                          <animate attributeName="stroke-opacity" from="0.6" to="0" dur="2.2s" repeatCount="indefinite" />
                        </circle>
                      ) : null}
                      <circle cx={r.p[0]} cy={r.p[1]} r={on ? 9 : 8} fill="none" stroke={r.c} strokeOpacity={on ? 0.6 : 0.3} strokeDasharray="2 3" />
                      <circle cx={r.p[0]} cy={r.p[1]} r={on ? 5.5 : 4} fill={r.c} opacity={on ? 1 : 0.75} />
                      <text x={lx} y={ly} textAnchor={anc} fontSize="7" fontFamily="monospace" letterSpacing="0.4" fill={on ? "#fff" : "#ffffff85"}>
                        {r.n} · {LATS[i]}
                      </text>
                    </g>
                  );
                })}
                <text x="210" y="181" textAnchor="middle" fill="#ffffff55" fontSize="8" fontFamily="monospace" letterSpacing="2.5">EVERY PIN IS A DRAWER OF PAPER, NOT A POPULATION</text>
              </svg>
            </div>
            {/* compact tabs under the map */}
            <div className="mt-3 flex flex-wrap gap-2">
              {REGIONS.map((r, i) => (
                <button
                  key={r.n}
                  onClick={() => setReg(i)}
                  className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 font-mono2 text-[9px] uppercase tracking-widest transition ${reg === i ? "" : "opacity-65"}`}
                  style={{ borderColor: r.c + (reg === i ? "88" : "33"), color: r.c, background: reg === i ? r.c + "18" : "transparent" }}
                >
                  <i className="h-1.5 w-1.5 rounded-full" style={{ background: r.c }} />
                  {r.n}
                </button>
              ))}
            </div>
          </div>

          {/* the case file — changes with the pin */}
          <div
            key={reg}
            className="pop flex flex-col rounded-3xl border p-7"
            style={{ borderColor: FILES[reg].c + "55", background: `radial-gradient(130% 100% at 20% 0%, ${FILES[reg].c}14, #0e0919 75%)` }}
          >
            <div className="mono-label text-[10px]" style={{ color: FILES[reg].c }}>{FILES[reg].tag}</div>
            <h3 className="mt-2 font-fraunces text-2xl">{FILES[reg].t}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-white/75">{FILES[reg].d}</p>
            {FILES[reg].d2 ? <p className="mt-3 text-[15px] leading-relaxed text-white/75">{FILES[reg].d2}</p> : null}
            <div className="mt-auto pt-5 font-mono2 text-[9px] uppercase tracking-[0.25em] text-white/35">drawer {reg + 1} of 5 · {REGIONS[reg].n.toLowerCase()}</div>
          </div>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <div className="rounded-3xl border border-white/10 p-7">
              <div className="mono-label text-[10px] text-[#b794ff]">the women's network</div>
              <p className="mt-3 text-[15px] leading-relaxed text-white/75">
                Across decades, mothers, midwives, teachers, nurses, and illustrators kept careful records of first floriation — noting age, triggers, recurrence, and petal shape. Long before any clinical intake existed, household ledgers were the first archive.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 p-7">
              <div className="mono-label text-[10px] text-[#b794ff]">the unrecorded majority</div>
              <p className="mt-3 text-[15px] leading-relaxed text-white/75">
                Paper survives in capitals, universities, and wealthy estates. For every pressed sketch in a Parisian drawer, dozens of rural and colonial cases existed only in oral memory, parish margins, or family silence.
              </p>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 p-7">
            <div className="mono-label text-[10px] text-[#7de3ff]">how the research split</div>
            <div className="mt-4 divide-y divide-white/[0.06]">
              {FIELDS.map(([f, d]) => (
                <p key={f} className="py-3 text-[13px] leading-relaxed first:pt-0">
                  <b className="text-white">{f}</b> <span className="text-white/60">{d}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* generations */}
      <section className="mx-auto max-w-[1400px] py-16">
        <SecHead eyebrow="04 · generations" title="Four cycles," em="counted by birth year." />
        <div className="rounded-3xl border border-white/10 bg-[#0e0919] p-6 md:p-10">
          {/* upper area: staircase + year line | words column */}
          <div className="noscroll overflow-x-auto">
            <div className="relative min-w-[640px] pt-6">
              {/* the seeding ends — above lane I, right over the through line */}
              <div className="mono-label absolute -translate-x-1/2 whitespace-nowrap text-[8px] text-[#ffd23f]/90" style={{ left: "calc((100% - 272px) * 0.7)", top: "0" }}>the seeding ends</div>
              {/* through dashed line at 2000 — from the year axis up to the top of lane I */}
              <div className="pointer-events-none absolute" style={{ left: "calc((100% - 272px) * 0.7)", top: "24px", bottom: "64px", borderLeft: "1px dashed rgba(251, 191, 36, 0.35)" }} />
              <div className="grid items-center gap-x-8 gap-y-3" style={{ gridTemplateColumns: "1fr 240px" }}>
                {GENS.map((g, i) => (
                  <Fragment key={g.n}>
                    {/* the smoky capsule trail + the glass step on top */}
                    <div className="flex h-14 items-center rounded-[12px]" style={{ background: "rgba(255, 255, 255, 0.045)", border: "1px solid rgba(255, 255, 255, 0.07)" }}>
                      <div
                        className="relative flex h-full items-center rounded-[11px] px-4"
                        style={{
                          marginLeft: POS[i][0] + "%",
                          width: (POS[i][1] - POS[i][0]) + "%",
                          background: `linear-gradient(160deg, ${g.c}2b, ${g.c}0d 70%)`,
                          border: `1px solid ${g.c}59`,
                          borderRight: i === 3 ? "none" : undefined,
                          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.07)",
                          maskImage: i === 3 ? "linear-gradient(to right, black 50%, transparent 100%)" : undefined,
                          WebkitMaskImage: i === 3 ? "linear-gradient(to right, black 50%, transparent 100%)" : undefined,
                        }}
                      >
                        <span className="font-fraunces text-3xl font-black italic leading-none" style={{ color: g.c }}>{["I", "II", "III", "IV", "V"][i]}</span>
                      </div>
                    </div>
                    {/* the words — same horizontal line as the step */}
                    <div className="flex h-14 items-center gap-4">
                      {["FLOWER", "BODY", "MIND"].map((k, j) => {
                        const on = g.has[j] === 1;
                        return (
                          <span key={k} className="flex items-center gap-1.5 whitespace-nowrap font-mono2 text-[10px] uppercase tracking-[0.22em]" style={{ color: on ? g.c : "rgba(255,255,255,0.22)" }}>
                            <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: on ? g.c : "transparent", boxShadow: on ? `0 0 8px ${g.c}` : "none" }} />
                            {k}
                          </span>
                        );
                      })}
                    </div>
                  </Fragment>
                ))}

                {/* the year line — strictly under the staircase */}
                <div className="relative mt-5 h-24">
                  <div className="absolute inset-x-0 top-8 h-px bg-white/20" />
                  <div className="absolute right-0 top-[26px] text-[11px] leading-none text-white/40">→</div>
                  {([[0, "1900"], [36, "1950"], [56, "1980"], [70, "2000"], [78, "2012"]] as [number, string][]).map(([x, y]) => (
                    <div key={y} className={`absolute text-center ${x === 0 ? "" : "-translate-x-1/2"}`} style={{ left: x + "%", top: "22px" }}>
                      <div className={`h-3 w-px bg-white/30 ${x === 0 ? "" : "mx-auto"}`} />
                      <div className="mono-label mt-1.5 whitespace-nowrap text-[10px] text-white/55">{y}</div>
                    </div>
                  ))}
                  {/* we are here — below the scale, under 2012 */}
                  <div className="absolute -translate-x-1/2 whitespace-nowrap rounded-full border border-[#7be3a1]/50 px-2.5 py-1" style={{ left: "78%", top: "58px" }}>
                    <div className="mono-label text-[8px] text-[#7be3a1]">we are here</div>
                  </div>
                </div>
                <div />
              </div>
            </div>
          </div>

          {/* four text columns */}
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {GENS.map((g, i) => (
              <div key={g.n} className="border-l-2 pl-4" style={{ borderColor: g.c + "66" }}>
                <div className="flex items-baseline gap-2">
                  <span className="font-fraunces text-2xl font-black italic leading-none" style={{ color: g.c }}>{["I", "II", "III", "IV", "V"][i]}</span>
                  <span className="mono-label text-[9px] text-white/45">{g.label}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{g.text}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 max-w-3xl border-t border-white/10 pt-5 text-sm text-white/45">Unverified physiological notes and restricted clinical files are indexed separately in the private archive.</p>
        </div>
      </section>

      {/* circles */}
      <section className="mx-auto max-w-[1400px] py-16">
        <SecHead eyebrow="05 · the street" title="Four kinds of" em="neighbour." />
        <div className="grid gap-4 md:grid-cols-12">
          {CIRCLES.map((c, i) => (
            <Reveal key={c.k} delay={i * 80} className={`relative overflow-hidden rounded-3xl border border-white/10 p-8 ${i === 0 ? "md:col-span-7" : i === 1 ? "md:col-span-5" : i === 2 ? "md:col-span-5" : "md:col-span-7"}`} style={{ background: `linear-gradient(${135 + i * 40}deg, rgba(183,148,255,.1), transparent 65%)` }}>
              <div className="absolute -right-3 -top-8 font-fraunces text-[150px] font-black italic leading-none text-white/[0.05]">{c.k}</div>
              <h3 className="relative font-fraunces text-3xl">{c.t}</h3>
              <p className="relative mt-3 max-w-lg text-white/65">{c.d}</p>
              <div className="relative mt-5 flex gap-2">
                {c.s.map((id) => {
                  const s = SITES.find((x) => x.id === id)!;
                  return <Link key={id} to={`/s/${id}`} className="mono-label rounded-full border px-3 py-1 text-[10px] no-underline" style={{ borderColor: s.color + "66", color: s.color }}>{s.glyph} {s.name}</Link>;
                })}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* schools */}
      <section className="mx-auto max-w-[1400px] py-16">
        <SecHead eyebrow="06 · school & campus" title="No segregation," em="a protocol." >Mainstream schools accept gifted teens. Floriation can happen at any age, under any stress, so teachers and counselors learn the steps. The district portal keeps the full methodical guide.</SecHead>
        <div className="relative grid gap-4 md:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-[38px] hidden h-px bg-gradient-to-r from-transparent via-[#7de3ff] to-transparent md:block" />
          {[
            ["1", "De-escalate the room", "Lower voices, clear the angle, give the student distance."],
            ["2", "Move to a quiet office", "A counselor's room, door open, one adult."],
            ["3", "No filming", "Peer phones go away. A clip is a second injury."],
            ["4", "Notify parents", "Without forcing medical intervention."],
          ].map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 100} className="relative rounded-2xl border border-white/10 bg-[#0e0919] p-6">
              <div className="relative z-10 mb-4 grid h-10 w-10 place-items-center rounded-full border border-[#7de3ff] bg-[#0b0716] font-fraunces text-xl font-bold text-[#7de3ff] shadow-[0_0_18px_#7de3ff55]">{n}</div>
              <h4 className="font-fraunces text-xl">{t}</h4>
              <p className="mt-2 text-sm text-white/55">{d}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm text-white/50">Schools run Floriation Studies modules, neuro-ethics seminars and support offices alongside ordinary classes. Before the 2010s, specialized boarding academies and university neurobotany departments handled most manifested students; today, ordinary public high schools have adopted the same protocols so teens can learn self-regulation without leaving home.</p>
      </section>

      {/* law */}
      <section className="mx-auto max-w-[1400px] py-16">
        <SecHead eyebrow="07 · work & law" title="No law, so" em="every contract is one." />
        <p className="max-w-3xl text-sm leading-relaxed text-white/55">
            The third generation (born 1980–2000) is too large a share of young professionals for economies to ban it — so with no federal statute on the books, private employers write their own rules into contracts.
          </p>
          <div
            className="mt-5 rounded-2xl border border-white/10 p-6"
            style={{ background: "linear-gradient(90deg, rgba(79,240,220,0.16), rgba(255,210,74,0.14) 50%, rgba(255,92,138,0.18))" }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="mono-label text-[10px] text-[#4ff0dc]">← off-record hiring</div>
              <div className="mono-label text-[10px] text-[#f0b429]">blockers &amp; protocols</div>
              <div className="mono-label text-[10px] text-[#ff5c8a]">screened out →</div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
              {SECTORS.map(([name, real]) => (
                <div key={name} className="rounded-xl border border-white/12 bg-white/[0.05] p-3.5 backdrop-blur-sm">
                  <div className="text-[12px] font-semibold leading-snug text-white/90">{name}</div>
                  <div className="mt-2 text-[11px] leading-relaxed text-white/60">{real}</div>
                </div>
              ))}
            </div>
          </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-[#f4efe6] p-6 font-mono text-[#1a1817]">
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">excerpt · standard NDA, clause 14(c)</div>
            <p className="mt-4 text-[13.5px] leading-relaxed">“The Employee represents that no undisclosed neuro-active condition, including but not limited to the condition commonly known as Floriation, will be used to influence the informed consent of any counterparty to this Agreement.”</p>
            <p className="mt-4 border-t border-[#1a1817]/15 pt-3 text-[11px] leading-relaxed opacity-60">Lawyers now add this line to NDAs, prenups, and business agreements, because persuasion and memory gifts complicate “informed consent.”</p>
          </div>
          <div className="rounded-2xl border border-white/10 p-6">
            <h3 className="font-fraunces text-2xl">“Unfair competition”</h3>
            <p className="mt-3 leading-relaxed text-white/60">Advocates say gifts merely amplify natural charisma. Rivals and coworkers say they are playing a game with loaded dice. Nobody has yet drawn the line, which is why the Hyacinth League is so busy.</p>
          </div>
        </div>
        
      </section>

      {/* the mood of the era */}
      <section className="mx-auto max-w-[1400px] pb-8 pt-16">
        <SecHead eyebrow="08 · the mood of the era" title="Panic is a" em="market." >Social commentary of the Rift years (2010–2015): what the middle of society did with the news.</SecHead>
        <div className="grid gap-4 md:grid-cols-2">
          {MOOD.map((m, i) => (
            <Reveal key={m.t} delay={i * 80} className="relative overflow-hidden rounded-3xl border p-8" style={{ borderColor: m.c + "3a", background: `radial-gradient(120% 90% at 100% 0%, ${m.c}16, transparent 55%), #0e0919` }}>
              <div className="mono-label text-[10px]" style={{ color: m.c }}>{m.tag}</div>
              <h3 className="mt-2 font-fraunces text-2xl leading-snug">{m.t}</h3>
              <p className="mt-3 leading-relaxed text-white/70">{m.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* theories */}
      <section className="mx-auto max-w-[1400px] pb-16 pt-8">
        <SecHead eyebrow="09 · origin" title="Nobody knows" em="why." >Five theories compete. The archive takes no side.</SecHead>
        {/* five theory tabs */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {THEORIES.map((t, i) => {
            const on = th === i;
            return (
              <button key={t.k} onClick={() => setTh(i)} aria-pressed={on} className="flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-300" style={{ borderColor: on ? t.c : "rgba(255,255,255,0.12)", background: on ? `linear-gradient(120deg, ${t.c}22, rgba(255,255,255,0.03) 75%)` : "rgba(255,255,255,0.03)", boxShadow: on ? `0 10px 28px ${t.c}22` : "none" }}>
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: t.c, boxShadow: on ? `0 0 12px ${t.c}` : "none" }} />
                <span className="font-mono2 text-[11px] uppercase tracking-[0.18em] transition-colors" style={{ color: on ? t.c : "rgba(255,255,255,0.6)" }}>{["I", "II", "III", "IV", "V"][i]} · {t.k}</span>
              </button>
            );
          })}
        </div>
        {/* active theory — one wide archive panel */}
        {THEORIES.map((t, i) => (th === i ? (
          <div key={t.k} className="mt-4 rounded-3xl border bg-[#0e0919] p-8 md:p-10" style={{ borderColor: t.c + "33" }}>
            <div className="grid gap-8 md:grid-cols-[1.3fr_1fr]">
              <div>
                <h3 className="font-fraunces text-[clamp(28px,3.4vw,42px)] font-bold capitalize leading-tight" style={{ color: t.c }}>{t.t}</h3>
                <div className="mt-2 font-mono2 text-[10px] uppercase tracking-[0.28em] text-white/50">{t.sub}</div>
                <p className="mt-5 max-w-[62ch] text-[16px] leading-relaxed text-white/80">{t.d}</p>
              </div>
              <div className="flex flex-col gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <div className="mono-label text-[9px]" style={{ color: t.c }}>who pushes it</div>
                  <div className="mt-2 text-[15px] font-semibold leading-relaxed text-white/85">{t.who}</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <div className="mono-label text-[9px]" style={{ color: t.c }}>the flaw</div>
                  <div className="mt-2 text-[14px] leading-relaxed text-white/75">{t.flaw}</div>
                </div>
              </div>
            </div>
          </div>
        ) : null))}
      </section>

    </div>
  );
}
