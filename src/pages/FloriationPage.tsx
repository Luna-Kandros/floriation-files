import { useEffect, useState } from "react";
import { Floriation } from "../components/Floriation";
import { Reveal, SecHead } from "../components/Common";
import { Link } from "../router";
import Assessment from "../components/Assessment";
import { duckAmbient } from "../lib/ambient";

const SPEC: [string, string][] = [
  ["Appearance", "Softly luminescent, semi-transparent. No physical shell."],
  ["Behaviour", "Emerges from the skin or around the body, floats briefly, fades."],
  ["Sensation", "The flower itself brings only faint warmth or tingling on the skin; any stronger physical sensations depend entirely on the gift's mechanics and nervous strain."],
  ["Visibility", "Visible to ordinary people, not only to other gifted."],
  ["Tangibility", "Cannot be touched. Like light."],
  ["Duration", "Seconds to minutes."],
  ["Residue", "None. No pollen, no petals, nothing to sweep."],
];

const LAWS = [
  ["I", "Flower & repetition", "The flower reflects the carrier's core personality through the language of flowers. Flowers are not unique: they repeat between people like temperament or blood type."],
  ["II", "How a gift forms", "The flower gives only a thematic soil — a general direction. The actual mechanics of the gift grow from life, trauma, psyche, and habit. Two people with the same flower almost never develop the exact same gift, and nobody can read a gift from a flower."],
  ["III", "Distinct instruments", "Even when different flower species belong to the same domain — memory, emotion, or protection — each species accesses it through its own distinct mechanism, focus, and cost, rather than duplicating another flower's effect."],
];

const CLASSES: { n: string; pct: number; c: string; d: string }[] = [
  { n: "Emitters", pct: 30, c: "#ff8ad8", d: "They throw the state outward — a mood, an impulse, a sensory backdrop pressed onto the space and everyone standing in it." },
  { n: "Receptors", pct: 40, c: "#7de3ff", d: "They take the signal in. Hidden feelings, regrets, emotional traces left on objects — other people's anxiety and pain arrive uninvited." },
  { n: "Modulators", pct: 20, c: "#ffd23f", d: "They work at the edge of contact — intercepting, distorting or muffling the signal. Cognitive white noise, dulled pain, a wall against outside influence." },
  { n: "Isolates", pct: 10, c: "#c9a8ff", d: "Locked strictly inside their own nervous system. Nothing leaves the skin — the gift only moves the carrier's own inner state." },
];

const OUTCOMES: { pair: string; name: string; sub: string; c: string; d: string }[] = [
  { pair: "Emitter + Modulator", name: "Stabilization", sub: "compensatory resonance", c: "#7be3a1", d: "The modulator works as a filter — a prism. It passes the emitter's main signal and cuts the traumatic side effects away. The only safe and manageable kind: musical and therapeutic duets are built on it." },
  { pair: "Emitter + Emitter", name: "Failure", sub: "mutagenic resonance", c: "#ff5d73", d: "Two outgoing impulses collide at high amplitude and break each other. What forms is a distortion nobody ordered: fractured attention, memory slips, a warped sense of reality — in every witness standing inside the field." },
  { pair: "Receptor + Receptor", name: "Depth breach", sub: "recursive resonance", c: "#7de3ff", d: "Two reading circuits close into a loop and multiply sensitivity. It can break deep psychological blocks and buried memories — but without a safety line it dissolves the border between your feelings and theirs." },
  { pair: "Any class + Isolate", name: "Grounding", sub: "quenching", c: "#c9a8ff", d: "The isolate carrier acts as a lightning rod: it cuts the chain reaction and returns the space to neutral. Even a peak collision stalls out against a sealed nervous system." },
];

const TOLLS = [
  { k: "Emotion perception", e: 55, s: 80, d: "The room's feelings arrive uninvited. Crowds are loud in a way ears can't explain. Carriers hide in stairwells and bathrooms." },
  { k: "Memory observation", e: 70, s: 65, d: "Migraine, disorientation, the other person's afternoon stuck behind your eyes for days." },
  { k: "Persuasion", e: 60, s: 75, d: "A tremor, a hollow guilt, and the permanent question of whether anyone ever agreed on their own." },
  { k: "Sensory modulation", e: 85, s: 45, d: "Pain, city noise and other people's emotional background get turned down. The world arrives muffled, as if through glass." },
];

const MODES: [string, string, string][] = [
  ["field", "#7de3ff", "Acts at a distance within a room — typical for atmospheric Emitters and open Receptors."],
  ["contact", "#ffd23f", "Skin-to-skin only — sensory painkillers, phantom pain impulses. Accidental resonance in a crowd is nearly impossible; on an emotional peak, touch closes the circuit instantly."],
  ["reactive", "#ff8ad8", "Fires automatically in response to incoming emotional pressure or contact."],
];

const MEMORIES: [string, number][] = [
  ["the ex — a toxic breakup", 1],
  ["the dog that died last year", 0],
  ["someone's first dance", 0],
  ["a funeral in the rain", 1],
];

const APPROACHES: { t: string; d: string; c: string }[] = [
  { t: "Blockers", d: "Dampen limbic hyper-reactivity so the trigger never fires. Side effects: mild fatigue, headaches, and at higher doses, emotional blunting.", c: "#c4b5fd" },
  { t: "Therapy & faith", d: "CBT, trigger-control training, spiritual communities. Slower, with the gift intact — and a different kind of risk.", c: "#ff8ad8" },
  { t: "Nothing at all", d: "Many gifted people whose floriation is manageable choose neither. Whole regions and communities refuse blockers on principle.", c: "#7de3ff" },
];

const SURF = { background: "#14121d", border: "1px solid rgba(255,255,255,0.07)", borderTop: "1px solid rgba(255,255,255,0.12)" };

export default function FloriationPage() {
  const [v, setV] = useState(55);
  const [hl, setHl] = useState(-1);
  const [tl, setTl] = useState(0);
  const [lit, setLit] = useState<number[]>([]);
  const [res, setRes] = useState(30);
  const [assess, setAssess] = useState(false);
  useEffect(() => () => duckAmbient(1), []);
  const [chloe, setChloe] = useState(true);
  const [path, setPath] = useState(0);
  const strike = () => {
    const n = 8 + Math.floor(Math.random() * 9);
    const s = new Set<number>();
    while (s.size < n) s.add(Math.floor(Math.random() * 84));
    setLit([...s]);
  };
  const col = `hsl(${280 - v * 0.9} 90% ${70 - v * 0.1}%)`;
  const t = TOLLS[tl];
  const collide = res > 82;
  const roomLine = chloe
    ? "The same memories surface — but the room is held steady by Chloe's filtering mix. Nobody is re-traumatized by a love song; people cry safely, and the crying helps."
    : res > 55
      ? "Without Chloe stabilizing the room, Lyla's ballad opens every drawer at once. Half the room is back in their worst memory — and the clip will be online by morning."
      : "A quiet verse. A few people smile at nothing. Wait until the chorus.";
  if (assess) return <Assessment onClose={() => { setAssess(false); duckAmbient(1); setTimeout(() => document.getElementById("neurobiology")?.scrollIntoView(), 80); }} />;
  return (
    <div className="bg-[#08070c] px-4 md:px-6">
      <section className="relative mx-auto max-w-[1400px] pb-14 pt-14">
        <div className="mono-label text-[#b794ff]">the floriation</div>
        <h1 className="mt-4 font-fraunces text-[clamp(40px,6vw,104px)] font-light leading-[0.92] tracking-tight">Under acute emotion or cognitive strain, <em className="font-bold text-[#ff8ad8]">translucent flowers of light</em></h1>
          <p className="mt-3 font-fraunces text-[clamp(22px,3vw,40px)] font-light italic leading-tight text-white/65">appear on the skin.</p>
      </section>

      {/* anatomy */}
      <section className="relative mx-auto max-w-[1400px] py-10">
        <div className="relative grid items-center gap-8 overflow-hidden rounded-[2rem] p-6 md:grid-cols-[1fr_minmax(320px,460px)_1fr] md:p-12" style={{ ...SURF, background: "radial-gradient(circle at 50% 50%, #221340, #120d1e 72%)" }}>
          <div className="space-y-3">
            {SPEC.slice(0, 4).map(([k, d], i) => (
              <div key={k} onMouseEnter={() => setHl(i)} onMouseLeave={() => setHl(-1)} className={`rounded-xl border p-4 transition ${hl === i ? "border-[#ff8ad8] bg-[#ff8ad8]/10" : "border-white/[0.08] bg-white/[0.02]"}`}>
                <div className="mono-label text-[10px] text-[#ff8ad8]">0{i + 1} · {k}</div>
                <div className="mt-1 text-sm text-white/75">{d}</div>
              </div>
            ))}
          </div>
          <div className="relative grid place-items-center">
            <div className="pointer-events-none relative">
              <div className="absolute inset-0 rounded-full blur-3xl transition-opacity duration-500" style={{ background: col, opacity: v <= 20 ? 0 : v <= 70 ? 0.12 : 0.32 }} />
              <div className="transition-all duration-500" style={{ transform: `scale(${v <= 20 ? 0.75 : v <= 70 ? 1 : 1.2})`, opacity: v <= 20 ? 0.06 : v <= 70 ? 0.6 : 1 }}>
                <Floriation kind="lily" color={col} size={280} strength={0.9} float={v > 70} />
              </div>
            </div>
            <div className="relative z-20 mt-4 w-full max-w-xs text-center">
              <input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} className="w-full" style={{ color: col, position: "relative", zIndex: 20, cursor: "pointer" }} />
              <div className="mono-label text-[10px] text-white/50">intensity of emotion · {v <= 20 ? "calm" : v <= 70 ? "stirred" : "acute"}</div>
            </div>
          </div>
          <div className="space-y-3">
            {SPEC.slice(4).map(([k, d], i) => (
              <div key={k} onMouseEnter={() => setHl(i + 4)} onMouseLeave={() => setHl(-1)} className={`rounded-xl border p-4 transition ${hl === i + 4 ? "border-[#ff8ad8] bg-[#ff8ad8]/10" : "border-white/[0.08] bg-white/[0.02]"}`}>
                <div className="mono-label text-[10px] text-[#ff8ad8]">0{i + 5} · {k}</div>
                <div className="mt-1 text-sm text-white/75">{d}</div>
              </div>
            ))}
            <div className="rounded-xl border border-dashed border-white/20 p-4 text-sm text-white/50">Floriation is involuntary at first. With practice, some learn control.</div>
          </div>
        </div>
      </section>

      {/* 01 · three laws — 3 editorial columns, no boxes */}
      <section className="relative mx-auto max-w-[1400px] overflow-hidden py-16">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#b794ff]/15 blur-[110px]" />
        <SecHead eyebrow="01 · the three laws" title="What floriation" em="obeys." />
        <div className="mt-10 grid items-start md:grid-cols-3">
          {LAWS.map(([n, tt, d], i) => (
            <Reveal key={n} className={`${i ? "border-t border-white/10 pt-10 md:border-l md:border-t-0 md:pt-0 md:pl-10" : "md:pr-10"} ${i < 2 ? "pb-10 md:pb-0" : ""} ${i === 1 ? "md:px-10" : ""}`}>
              <div className="font-fraunces text-[96px] font-black italic leading-[0.8] stroke-text text-[#b794ff]">{n}</div>
              <h3 className="mt-5 font-fraunces text-2xl leading-snug">{tt}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 02 · neurobiology */}
      <section id="neurobiology" className="relative mx-auto max-w-[1400px] overflow-hidden py-16">
        <div className="pointer-events-none absolute left-1/3 top-0 h-72 w-96 rounded-full bg-[#ff8ad8]/10 blur-[120px]" />
        <SecHead eyebrow="02 · neurobiology of gifts" title="Four kinds of" em="signal.">A thousand flowers, one nervous system, four routes. The flower sets the content of a gift; the class sets the direction the impulse travels — out, in, across contact, or nowhere at all.</SecHead>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CLASSES.map((k) => (
            <Reveal key={k.n} className="rounded-2xl p-6" style={SURF}>
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-fraunces text-2xl font-bold" style={{ color: k.c }}>{k.n}</h3>
                <span className="mono-label rounded-full border px-2.5 py-1 text-[9px]" style={{ borderColor: k.c + "66", color: k.c }}>≈ {k.pct}%</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full" style={{ width: `${k.pct}%`, background: k.c }} /></div>
              <p className="mt-4 text-[15px] leading-relaxed text-white/75">{k.d}</p>
            </Reveal>
          ))}
        </div>

        {/* dense editorial band: short pair on top, tall pair below — no ragged holes */}
        <div className="relative mt-4 rounded-2xl p-8 pb-10 md:p-10 md:pb-7" style={SURF}>
          <div className="grid items-start gap-x-12 gap-y-8 md:grid-cols-2">
            <div>
              <div className="mono-label text-[10px] text-white/40">the generational boundary</div>
              <p className="mt-2.5 text-[15px] leading-relaxed text-white/75">
                The four classes — and neuro-resonance itself — belong to the <b className="text-white">third generation only</b>. Second-generation gifts are purely somatic: physical intuition, endurance, sharpened senses. They generate no mental fields, and nothing about them resonates.
              </p>
            </div>
            <div className="border-t border-white/[0.08] pt-8 md:border-l md:border-t-0 md:pl-12 md:pt-0">
              <div className="mono-label text-[10px] text-white/40">neural strain stays the same</div>
              <p className="mt-2.5 text-lg leading-relaxed text-white/75">Class decides direction, not strain. Whether a circuit projects outward, takes signals in, or stays sealed inside, it runs on the same human nervous system — and every carrier pays differently depending on how their specific gift taxes the brain.</p>
            </div>
          </div>
          <div className="mt-8 grid items-start gap-x-12 gap-y-8 border-t border-white/[0.08] pt-8 md:grid-cols-[1fr_1.15fr]">
            <div>
              <div className="mono-label text-[10px] text-white/40">the transmission axis · field, contact &amp; reactive</div>
              <p className="mt-2.5 text-[15px] leading-relaxed text-white/75">
                Every third-generation gift runs on psychosomatics and neurochemistry — never physical damage, never altered matter. By activation, they split into three modes:
              </p>
              <div className="mt-3 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {MODES.map(([k, c, d]) => (
                  <div key={k} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-3">
                    <div className="mono-label w-[84px] shrink-0 text-[9px]" style={{ color: c }}>{k}</div>
                    <p className="flex-1 text-[13px] leading-relaxed text-white/70">{d}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="mono-label text-[10px] text-white/40">typical presentations · pick one</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {TOLLS.map((x, i) => (
                  <button key={x.k} onClick={() => setTl(i)} className={`rounded-full border px-4 py-2 text-sm transition ${tl === i ? "border-[#ff8ad8] bg-[#ff8ad8] text-black" : "border-white/20 text-white/70 hover:border-white/50"}`}>{x.k}</button>
                ))}
              </div>
              <div key={tl} className="pop mt-5">
                {([["Neural load", t.e, "peak flare"], ["Sensory fatigue", t.s, "post-flare"]] as [string, number, string][]).map(([l, n, r]) => (
                  <div key={l} className="mb-4">
                    <div className="mono-label mb-1 flex justify-between text-[10px] text-white/50"><span>{l}</span><span>{r}</span></div>
                    <div className="h-3 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-[#ff8ad8] to-[#ffd23f] transition-all duration-700" style={{ width: `${n}%` }} /></div>
                  </div>
                ))}
                <p className="text-lg leading-relaxed text-white/75">{t.d}</p>
              </div>
            </div>
          </div>
          {/* Кнопка теста временно скрыта (по запросу вернуть — раскомментировать):
          <button onClick={() => { setAssess(true); duckAmbient(0); window.scrollTo(0, 0); }} className="absolute bottom-3 right-8 font-mono2 text-[11px] text-white/45 underline decoration-white/25 underline-offset-4 transition hover:opacity-70 md:bottom-5 md:right-10">
            Resonance &amp; Class Assessment
          </button>
          */}
        </div>
      </section>

      {/* 03 · detection */}
      <section className="relative mx-auto max-w-[1400px] overflow-hidden py-16">
        <div className="pointer-events-none absolute right-0 top-20 h-72 w-96 rounded-full bg-[#7de3ff]/10 blur-[120px]" />
        <div className="grid items-stretch gap-10 md:grid-cols-[1fr_1.1fr]">
          <div>
            <div className="mono-label text-[#b794ff]">03 · detection</div>
            <h2 className="mt-3 font-fraunces text-5xl font-light leading-tight">There is no way to <em className="font-bold text-[#7de3ff]">tell.</em></h2>
            <p className="mt-5 text-lg text-white/65">A calm or dormant carrier is indistinguishable from anyone else. No blood panel, standard brain scan, or physical exam finds latent potential before the first emotional trigger. Two gifted people cannot sense each other.</p>
            <button onClick={strike} className="mt-6 rounded-full bg-[#7de3ff] px-6 py-3 text-sm font-semibold text-black transition hover:scale-105">Stress the room</button>
            <p key={lit.length} className={`mono-label mt-3 text-[10px] ${lit.length ? "pop text-[#7de3ff]" : "text-white/40"}`}>{lit.length} of 84 flared</p>
            <p className="mono-label mt-1 text-[10px] text-white/40">crowd sample · you cannot guess who</p>
          </div>
          <div className="rounded-2xl p-5" style={SURF}>
            <div className="grid h-full grid-cols-[repeat(14,minmax(0,1fr))] content-evenly gap-x-2 gap-y-3">
              {Array.from({ length: 84 }).map((_, i) => (
                <div key={i} className="relative aspect-square">
                  <div className="absolute inset-0 rounded-full bg-white/15" />
                  {lit.includes(i) ? <Floriation kind={(["lily", "rose", "iris", "poppy", "daisy", "orchid"] as const)[i % 6]} color={(["#ff8ad8", "#7de3ff", "#ffd23f", "#c9a8ff"] as const)[i % 4]} size={34} className="pop pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" /> : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 · resonance */}
      <section className="relative mx-auto max-w-[1400px] overflow-hidden pb-0 pt-16">
        <div className="pointer-events-none absolute left-10 top-40 h-80 w-80 rounded-full bg-[#c9a8f0]/10 blur-[120px]" />
        <SecHead eyebrow="04 · the resonance phenomenon" title="When two gifts" em="share a stage.">Resonance is neuro-emotional interference — two signals laid over each other. It creates no matter; it rewrites the rules of perception, memory and biochemistry for everyone inside the overlap. The outcome depends on which classes meet. The city's clearest living example plays unannounced shows every weekend.</SecHead>
        <div className="mt-8 grid items-stretch gap-4 md:grid-cols-[1.3fr_1fr]">
          <div className="flex h-full flex-col justify-between rounded-2xl p-7" style={SURF}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="mono-label text-[10px] text-[#c9a8f0]">the stage, Saturday night · Lyla sings</div>
              <button onClick={() => setChloe(!chloe)} className={`mono-label rounded-full border px-4 py-2 text-[10px] transition ${chloe ? "border-[#b49ae8] bg-[#b49ae8] text-black" : "border-white/25 text-white/70 hover:border-white/60"}`}>
                {chloe ? "◉ Chloe is behind the decks" : "○ the booth is empty"}
              </button>
            </div>
            {/* the two circles — compact, name labels staggered outside */}
            <div className="relative mt-6 h-[clamp(150px,24vw,180px)]">
              {([["#c9a8f0", -1, "Lyla"], ["#b49ae8", 1, "Chloe"]] as [string, number, string][]).map(([c, dir, n]) => (
                <div key={n} className="absolute top-1/2 aspect-square h-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 mix-blend-screen transition-all duration-500" style={{ left: `${50 + dir * (1 - res / 100) * 18 + dir * 2.5}%`, borderColor: c, background: `radial-gradient(${c}55, transparent 70%)`, opacity: n === "Chloe" && !chloe ? 0.15 : 1 }}>
                  <div className={`mono-label absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] ${n === "Lyla" ? "-top-5" : "-bottom-5"}`} style={{ color: c }}>{n}</div>
                </div>
              ))}
              {/* the resonance flower: it only exists where the two circles overlap */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-700" style={{ opacity: Math.max(0, Math.min(1, (res - 35) / 55)) }}>
                <div className="absolute left-1/2 top-1/2 h-[clamp(110px,20vw,160px)] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl" style={{ background: "#ffd9f2", opacity: 0.45 }} />
                <Floriation kind="cherryblossom" color="#ffe9f6" size={Math.round(72 + res * 0.7)} strength={collide ? 1 : 0.7} />
                {collide ? <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white blur-[2px]" /> : null}
              </div>
            </div>
            <div>
              <input type="range" min={0} max={100} value={res} onChange={(e) => setRes(+e.target.value)} className="mt-4 w-full text-[#c9a8f0]" />
              <div className="mono-label mt-2 flex justify-between text-[10px] text-white/45"><span>apart</span><span>shared emotion &amp; proximity →</span><span>collision</span></div>
            </div>
            <div className="mt-5 grid grid-cols-[repeat(2,minmax(0,1fr))] gap-2">
              {MEMORIES.map(([m, hard], i) => {
                const raw = hard === 1;
                const safe = chloe;
                return (
                  <div key={i} className="min-h-[68px] rounded-xl border px-3.5 py-2.5 text-[12px] leading-snug transition-colors duration-500" style={{
                    borderColor: safe ? "#7be3a155" : raw ? "#ff5d7355" : "#ffffff22",
                    background: safe ? "#7be3a112" : raw ? "#ff5d7312" : "#ffffff08",
                    opacity: 0.35 + (res / 100) * 0.65,
                  }}>
                    <b>{m}</b>
                    <div className="mono-label mt-1 text-[8px]" style={{ color: safe ? "#7be3a1" : raw ? "#ff5d73" : "#ffffff66" }}>
                      {safe ? "surfaced · held · catharsis" : raw ? "raw flashback · uncontrolled tears" : "warm nostalgia"}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* right: case file + live room summary at the bottom */}
          <div className="flex h-full flex-col rounded-2xl p-7" style={SURF}>
            <div className="mono-label text-[10px] text-[#c9a8f0]">case file · the duet</div>
            <div className="mt-4 space-y-4">
              <p className="text-white/70">
                <b>Lyla Morgan</b> (Lilac — first love, nostalgia) cannot control what her singing brings back: every listener is pulled into vivid, sensory memory tied to the song. Alone on a stage, she is a hazard — and she knows it.
              </p>
              <p className="text-white/70">
                <b>Chloe Bennett</b> (Lavender — calm clarity) stabilizes the emotional field of the room through her mix, absorbing spikes and keeping the crowd grounded. Two volatile gifts, in permanent resonance — each one's weakness covered by the other's nature.</p>
              <p className="mono-label text-[9px] leading-relaxed text-white/45">class · lyla = emitter · chloe = modulator → compensatory resonance — the one safe kind</p>
              <p className="text-sm text-white/50">Neuro-researchers call the pair a textbook counterbalance. Chloe calls it “just how we sound together”. Clear Mind scouts call it evidence; the club calls it Saturday.</p>
              <div key={chloe + String(res > 55)} className="pop min-h-[116px] rounded-r-xl border-l-2 py-3 pl-4 pr-3" style={{ borderColor: chloe ? "#7be3a1" : res > 55 ? "#ff5d73" : "#c9a8f0", background: "rgba(255,255,255,0.03)", marginTop: 20 }}>
                <div className="mono-label text-[9px]" style={{ color: chloe ? "#7be3a1" : res > 55 ? "#ff5d73" : "#c9a8f0" }}>live · the room right now</div>
                <p className="mt-2 text-[15px] leading-relaxed text-white/80">{roomLine}</p>
              </div>
              <Link to="/people" className="mono-label inline-block text-[10px] text-[#b794ff]">see the people involved →</Link>
            </div>
          </div>
        </div>

        {/* the mechanics: what decides the outcome */}
        <div className="mt-14">
          <div className="mono-label text-[10px] text-[#c9a8f0]">the mechanics · which classes meet</div>
          <p className="mt-4 max-w-3xl text-xl leading-relaxed text-white/75">
            Two carriers, physical closeness, one shared emotional peak — an acute conflict, fear, intimacy, a synchronous creative drive — and the two signals begin to interfere. Everything inside the overlap plays by rewritten rules. What happens next is determined by the two classes involved:
          </p>
          <div className="mt-8 grid auto-rows-fr gap-5 md:grid-cols-2">
            {OUTCOMES.map((o) => (
              <Reveal key={o.name} className="rounded-2xl p-6" style={{ ...SURF, borderColor: o.c + "33", borderTopColor: o.c + "66", background: `linear-gradient(180deg, ${o.c}0d, #14121d 55%)` }}>
                <div className="mono-label text-[10px]" style={{ color: o.c }}>{o.pair}</div>
                <div className="mt-2 flex flex-wrap items-baseline gap-x-3">
                  <h3 className="font-fraunces text-3xl font-bold" style={{ color: o.c }}>→ {o.name}</h3>
                  <span className="mono-label text-[9px] text-white/45">{o.sub}</span>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-white/75">{o.d}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* status · 2010s */}
        <div className="mt-10 grid items-start gap-5 rounded-2xl p-8 md:grid-cols-[auto_1fr_1fr]" style={SURF}>
          <div className="mono-label text-[10px] text-white/40">status<br />2010s</div>
          <p className="text-[15px] leading-relaxed text-white/75">Resonance is <b className="text-white">recognized as real</b> and barely studied. The pharmaceutical lobby — <b>Asklepios</b> — and conservative politicians point at every uncontrolled failure and argue for <b className="text-[#ff5d73]">mandatory blockers</b>.</p>
          <p className="text-[15px] leading-relaxed text-white/75">Independent centers — <b>Open Root</b> above all — answer differently: <b className="text-[#7be3a1]">cognitive stabilization</b>, taught to carriers as a skill. The case above is their loudest argument — and their best-kept recruiting poster.</p>
        </div>
      </section>

      {/* 05 · blockers */}
      <section className="mx-auto max-w-[1400px] pb-16 pt-14">
        <div className="rounded-[2rem] p-8 md:p-12" style={{ background: "#13111c", border: "1px solid rgba(255, 255, 255, 0.09)" }}>
          <div className="mono-label text-[10px] text-[#b794ff]">05 · blockers</div>
          <h2 className="mt-3 max-w-3xl font-fraunces text-5xl font-light leading-tight">One formula <em className="font-bold text-[#c4b5fd]">actually works.</em></h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-white/65">Valerian Moss's first-generation blockers, produced by Asklepios, are prescription-only and strictly voluntary in 2012. Herbal sedatives help with panic and post-floriation migraines — they do not block floriation.</p>
          <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-3">
            {APPROACHES.map((a, i) => (
              <button key={a.t} onClick={() => setPath(i)} className={`border-l-2 pl-5 text-left transition ${path === i ? "" : "border-white/10"} ${path === i ? "opacity-100" : "opacity-75 hover:opacity-100"}`} style={path === i ? { borderLeftColor: a.c } : undefined}>
                <div className="font-fraunces text-2xl" style={{ color: a.c }}>{a.t}</div>
                <p className="mt-2 text-[13px] leading-relaxed text-white/65">{a.d}</p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
