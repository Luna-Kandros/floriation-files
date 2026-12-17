import { useEffect, useState } from "react";
const img = "media/asklepios.jpg";
import { Comments } from "../components/Comments";
import { Portrait } from "../components/Portrait";
import { LiteAd } from "../components/Ads";
import { PEOPLE, personById } from "../data/people";
import { Floriation } from "../components/Floriation";

const DOSES = [
  { k: "Low", s: 38, f: 8, h: 6, b: 4, t: "Occasional flares soften. Most patients report no change to daily life." },
  { k: "Standard", s: 72, f: 24, h: 14, b: 12, t: "Involuntary floriation is prevented in most situations. Mild fatigue is common in the first weeks." },
  { k: "High", s: 94, f: 34, h: 26, b: 48, t: "Reliable suppression and active muting of gifts. Emotional blunting reported; dose review recommended." },
];

const STAGES = ["Discovery", "Preclinical", "Phase I", "Phase II", "Voluntary prescriptions", "Phase III"];

/** Dose–response: weekly floriation events (indexed to baseline = 100). */
function DoseResponse() {
  const [show, setShow] = useState({ placebo: true, std: true, high: false });
  const wk = (w: number) => 70 + (w / 12) * 520;
  const y = (v: number) => 250 - (v / 100) * 220;
  const SERIES = [
    { k: "placebo" as const, name: "Placebo", color: "#9fb3b2", w: 3, d: [100, 98, 99, 97, 98, 97, 98] },
    { k: "std" as const, name: "AX-3 · standard dose", color: "#3fd2c2", w: 3.5, d: [100, 80, 52, 38, 25, 19, 15] },
    { k: "high" as const, name: "AX-3 · high dose", color: "#ff7a4d", w: 3.5, d: [100, 71, 40, 26, 17, 11, 8] },
  ];
  const path = (d: number[]) => d.map((v, i) => `${i ? "L" : "M"}${wk(i * 2)} ${y(v)}`).join(" ");
  return (
    <section id="trial-data" className="mx-auto max-w-[1300px] px-6 pb-8 pt-20">
      <div className="text-xs font-bold uppercase tracking-[0.3em] text-[#0fa8a0]">Trial data · read it yourself</div>
      <div className="mt-6 grid gap-6 rounded-[2rem] border border-[#0b3b3a]/12 bg-white/70 p-6 md:p-9 lg:grid-cols-[1.7fr_1fr]">
        {/* chart */}
        <div>
          <h3 className="text-2xl font-semibold leading-snug text-[#0b2f33] md:text-3xl">Dose–response: weekly floriation events <span className="font-light">(indexed to baseline = 100)</span></h3>
          <svg viewBox="0 0 620 290" className="mt-4 w-full">
            {[0, 25, 50, 75, 100].map((g) => (
              <g key={g}>
                <line x1="70" y1={y(g)} x2="590" y2={y(g)} stroke="#0b3b3a" strokeOpacity="0.12" strokeWidth="1" />
                <text x="56" y={y(g) + 4} textAnchor="end" fontSize="11" fill="#0b2f33" opacity="0.5">{g}</text>
              </g>
            ))}
            {[0, 2, 4, 6, 8, 10, 12].map((w) => (
              <text key={w} x={wk(w)} y="272" textAnchor="middle" fontSize="11" fill="#0b2f33" opacity="0.5">wk {w}</text>
            ))}
            {SERIES.map((s) => show[s.k] ? (
              <g key={s.k}>
                <path d={path(s.d)} fill="none" stroke={s.color} strokeWidth={s.w} strokeLinecap="round" />
                {s.d.map((v, i) => <circle key={i} cx={wk(i * 2)} cy={y(v)} r="5" fill="#fff" stroke={s.color} strokeWidth="3" />)}
              </g>
            ) : null)}
          </svg>
          <p className="mt-2 text-[11px] text-[#0b2f33]/50">Illustrative of trial design; individual results vary. Chart not to be used as prescribing guidance.</p>
        </div>
        {/* legend */}
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#0b2f33]/55">Show on chart</div>
          <div className="mt-3 space-y-2.5">
            {SERIES.map((s) => (
              <label key={s.k} className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[#0b3b3a]/12 bg-white/80 px-4 py-3 transition hover:border-[#0b3b3a]/30">
                <input type="checkbox" checked={show[s.k]} onChange={() => setShow({ ...show, [s.k]: !show[s.k] })} className="h-4 w-4 accent-[#0fa8a0]" />
                <svg width="34" height="10"><line x1="0" y1="5" x2="34" y2="5" stroke={s.color} strokeWidth="3.5" strokeLinecap="round" /></svg>
                <span className="text-sm font-medium text-[#0b2f33]">{s.name}</span>
              </label>
            ))}
          </div>
          <div className="mt-4 rounded-2xl border border-[#e8b04a]/40 bg-[#fdf3dc] p-4 text-[13px] leading-relaxed text-[#5c4514]">
            <b>Higher dose note.</b> Emotional blunting was reported in a proportion of participants on the high dose arm. The high-dose arm is shown for completeness; standard dosing is the prescribing baseline.
          </div>
          {/* mechanism schematic */}
          <div className="mt-4 rounded-2xl border border-white/15 bg-[#072826] p-4 text-white">
            <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#ffd27a]">Fig. 1 · the circuit</div>
            <svg viewBox="0 0 300 110" className="mt-2 w-full">
              <rect x="8" y="34" width="74" height="42" rx="10" fill="none" stroke="#5eead4" strokeWidth="1.5" />
              <text x="45" y="59" textAnchor="middle" fontSize="10" fill="#eafffb">trigger</text>
              <path d="M86 55 L118 55" stroke="#5eead4" strokeWidth="1.5" />
              <rect x="122" y="34" width="74" height="42" rx="10" fill="#5eead422" stroke="#5eead4" strokeWidth="1.5" />
              <text x="159" y="52" textAnchor="middle" fontSize="10" fill="#eafffb">AX-3</text>
              <text x="159" y="65" textAnchor="middle" fontSize="8" fill="#eafffb99">dampener</text>
              <path d="M200 55 L232 55" stroke="#5eead4" strokeWidth="1.5" />
              <rect x="236" y="34" width="56" height="42" rx="10" fill="none" stroke="#5eead4" strokeWidth="1.5" strokeDasharray="3 3" />
              <text x="264" y="59" textAnchor="middle" fontSize="10" fill="#eafffb">calm</text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Asklepios() {
  const [d, setD] = useState(1);
  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(t);
  }, [toast]);
  const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const dose = DOSES[d];
  const moss = PEOPLE.find((p) => p.slug === "valerian")!;
  return (
    <div className="bg-gradient-to-b from-[#ebf4f3] to-[#e8f2f1] font-sora text-[#0b2f33]">
      {toast && (() => {
        const [head, ...rest] = toast.split(" · ");
        const denied = head === "ACCESS DENIED";
        return (
          <div className="fixed left-1/2 top-[130px] z-[100] w-[min(86vw,380px)] -translate-x-1/2">
            <div className="relative overflow-hidden rounded-[4px] border border-[#D8D5CE] bg-[#e3f5f1] shadow-[0_10px_26px_rgba(11,47,51,0.14)]" style={{ animation: "toast-in .3s ease both" }}>
              <button onClick={() => setToast(null)} aria-label="close" className="absolute right-2 top-1.5 rounded px-1 text-[13px] leading-none text-[#0b2f33]/40 transition hover:bg-[#0b2f33]/8 hover:text-[#0b2f33]/80">×</button>
              <div className="px-4 py-3">
                <div className="font-mono2 text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: denied ? "#9E3B33" : "#1B4D44" }}>{head}</div>
                <div className="mt-1.5 text-[12.5px] leading-relaxed text-[#0b2f33]/75">{rest.join(" · ")}</div>
              </div>
            </div>
          </div>
        );
      })()}
      <header className="flex flex-wrap items-center gap-6 border-b border-[#0b3b3a]/10 bg-white/60 px-6 py-4 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#0b3b3a] text-xl text-[#3fd2c2]">⚗</div>
          <div><div className="text-sm font-extrabold tracking-[0.2em]">ASKLEPIOS</div><div className="text-[10px] uppercase tracking-[0.2em] text-[#0b3b3a]/60">Neurobotany Research Consortium · Basel · Geneva</div></div>
        </div>
        <nav className="ml-auto hidden gap-6 text-sm text-[#0b3b3a]/70 md:flex">{([["Research", "trial-data"], ["Therapeutics", "mechanism"], ["Press", "press-room"], ["Patients", "patient-voices"]] as [string, string][]).map(([x, id]) => <span key={x} onClick={() => scrollToId(id)} className="cursor-pointer hover:text-[#0b3b3a]">{x}</span>)}<span onClick={() => setToast("NO OPEN POSITIONS · Basel & Geneva research fellowships for Q2 2012 are currently closed.")} className="cursor-pointer hover:text-[#0b3b3a]">Careers</span></nav>
        <button onClick={() => setToast("ACCESS DENIED · Unrecognized Clinician / Patient ID. Active MF-3 prescription number required.")} className="rounded-full bg-[#0b3b3a] px-5 py-2 text-sm font-semibold text-white">Patient portal</button>
      </header>

      <section className="mx-auto grid max-w-[1300px] items-center gap-12 px-6 py-16 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#3fd2c2]/25 px-4 py-1.5 text-xs font-semibold"><i className="h-2 w-2 rounded-full bg-[#0fa8a0]" style={{ animation: "pulse-dot 2s infinite" }} /> Voluntary prescriptions now open</div>
          <h1 className="text-[clamp(48px,7vw,104px)] font-light leading-[0.95] tracking-tight">Calm,<br />by <span className="font-extrabold text-[#0fa8a0]">design.</span></h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#0b2f33]/75">Neuro-Floriation is a treatable neuro-biological condition. For people whose gifts disrupt daily life, we developed the first formulation that gives them a calmer day — by choice.</p>
          <div className="mono-label mt-5 text-[10px] text-[#0b2f33]/60">clinical register · neuro-floriation (NF) · generation 3 · external light-phenomenon as neuro-emotional discharge</div>
          <div className="mt-8 flex flex-wrap gap-3"><button onClick={() => setToast("CLINICAL INTAKE · Consultations require a referral from a licensed physician or BNBC-accredited center.")} className="rounded-full bg-[#0fa8a0] px-7 py-3.5 font-semibold text-white shadow-lg shadow-[#0fa8a0]/30">Talk to a clinician</button><button onClick={() => scrollToId("trial-data")} className="rounded-full border border-[#0b3b3a]/30 px-7 py-3.5 font-semibold">Read the research</button></div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-xs font-semibold uppercase tracking-widest text-[#0b3b3a]/55"><span>✓ Strictly voluntary</span><span>✓ Prescription only</span><span>✓ IRB-monitored</span></div>
        </div>
        <div className="relative">
          <img src={img} alt="Asklepios campus" className="h-[520px] w-full rounded-[2.5rem] object-cover shadow-2xl" />
          <div className="absolute -left-6 bottom-10 w-64 rounded-2xl border border-white/60 bg-white/70 p-4 shadow-xl backdrop-blur-xl"><div className="text-[10px] font-bold uppercase tracking-widest text-[#0fa8a0]">Now prescribing</div><div className="mt-1 text-lg font-bold">Moss Formula 3 (MF-3)</div><div className="text-xs text-[#0b2f33]/60">for third-generation carriers</div></div>
          <div className="absolute -right-3 top-10 rounded-2xl border border-white/60 bg-white/70 p-4 shadow-xl backdrop-blur-xl"><div className="font-mono2 text-[10px] uppercase tracking-widest text-[#0b2f33]/50">neurochemical mapping</div><div className="mt-1 flex items-end gap-1">{[30, 55, 40, 70, 48, 85, 60].map((h, i) => <i key={i} className="w-2 rounded-t bg-[#0fa8a0]" style={{ height: h * 0.5 }} />)}</div></div>
        </div>
      </section>

      <section id="mechanism" className="bg-[#0b3b3a] px-6 py-20 text-white">
        <div className="mx-auto max-w-[1300px]">
          <div className="text-xs font-bold uppercase tracking-[0.3em] text-[#ffd27a]">Mechanism of action</div>
          <h2 className="mt-3 max-w-2xl text-4xl font-light leading-tight md:text-5xl">A <b className="font-extrabold">quiet</b> circuit, left otherwise untouched.</h2>
          <div className="mt-12 grid items-center gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
            {[["01", "Trigger", "Intense emotion drives limbic hyper-reactivity."], ["02", "MF-3", "Dampens the neurochemical trigger without sedating the brain."], ["03", "Calm", "No involuntary floriation. A gift quiet enough to live beside."]].map(([n, t, x], i) => (
              <div key={n} className="contents"><div className="rounded-3xl border border-white/20 bg-white/[0.08] p-7"><div className="font-mono2 text-xs text-[#ffd27a]">{n}</div><div className="mt-2 text-2xl font-bold">{t}</div><p className="mt-2 text-sm text-white/85">{x}</p></div>{i < 2 ? <div className="mx-auto h-8 w-px bg-white/30 md:h-px md:w-12" /> : null}</div>
            ))}
          </div>
          <div className="mt-14 grid gap-8 rounded-[2rem] bg-white/[0.09] p-8 md:grid-cols-[1fr_1.3fr]">
            <div>
              <div className="text-sm font-semibold">Dose explorer <span className="text-white/55">(illustrative)</span></div>
              <div className="mt-4 flex gap-2">{DOSES.map((x, i) => <button key={x.k} onClick={() => setD(i)} className={`rounded-full px-5 py-2 text-sm font-semibold ${d === i ? "bg-[#3fd2c2] text-[#0b3b3a]" : "border border-white/25 text-white/70"}`}>{x.k}</button>)}</div>
              <p className="mt-5 text-white/85">{dose.t}</p>
              <p className="mt-4 text-[11px] text-white/55">Individual results may vary. Not a substitute for supervised care. Many patients choose therapy, community or no treatment at all.</p>
            </div>
            <div className="space-y-4">{([["Floriation suppression", dose.s], ["Fatigue", dose.f], ["Headache", dose.h], ["Emotional blunting", dose.b]] as [string, number][]).map(([l, v]) => {
  /* value bands: calm teal ≤20 · amber 21–35 · coral >35 — the risk bar flares on high dose */
  const c = l === "Floriation suppression" ? "#3fd2c2" : v <= 20 ? "#3fd2c2" : v <= 35 ? "#ffd27a" : "#ff7a4d";
  return <div key={l}><div className="mb-1 flex justify-between text-xs text-white/75"><span>{l}</span><span className="font-mono2">{v}%</span></div><div className="h-2.5 rounded-full bg-white/10"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${v}%`, background: c }} /></div></div>;
})}</div>
          </div>
        </div>
      </section>

      {/* dose–response chart */}
      <DoseResponse />

      <section className="mx-auto max-w-[1300px] px-6 pb-20 pt-8">
        <div className="text-xs font-bold uppercase tracking-[0.3em] text-[#0fa8a0]">Pipeline</div>
        <div className="mt-8 flex gap-0 overflow-x-auto">{STAGES.map((s, i) => <div key={s} className={`relative flex min-w-[170px] flex-1 items-center justify-center px-8 py-7 text-center text-sm font-semibold ${i < 4 ? "bg-[#0fa8a0] text-white" : i === 4 ? "bg-[#0b3b3a] text-[#3fd2c2]" : "bg-white/60 text-[#0b2f33]/50"}`} style={{ clipPath: "polygon(0 0, calc(100% - 18px) 0, 100% 50%, calc(100% - 18px) 100%, 0 100%, 18px 50%)", marginLeft: i ? -8 : 0 }}>{i === 4 ? <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#3fd2c2]" style={{ animation: "pulse-dot 1.6s infinite" }} /> : null}{s}</div>)}</div>
      </section>

      {/* press room + leadership — mock layout */}
      <section id="press-room" className="mx-auto grid max-w-[1300px] gap-12 px-6 pb-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.3em] text-[#0fa8a0]">Press room</div>
          {[
            ["Mar 2012", "Press release", "First formulation: Moss Formula 3 enters voluntary prescription", "Developed by biochemist Valerian Moss, MF-3 gently dampens limbic hyper-reactivity in third-generation carriers. Strictly voluntary; prescription only."],
            ["Mar 2012", "Statement", "On voluntary use and claims of “forced medicalization”", "Asklepios opposes any registry or mandatory treatment. Participation in every trial is informed, voluntary and IRB-monitored."],
            ["Feb 2012", "Event", "Geneva press room opens", "Lakeside open day for journalists. Please note that the laboratories are not part of the tour."],
          ].map(([d, tag, t, x]) => (
            <article key={t} className="mt-6 border-t border-[#0b3b3a]/15 pt-6">
              <div className="flex gap-3 text-[11px] font-bold uppercase tracking-widest text-[#0fa8a0]"><span>{d}</span><span className="text-[#0b3b3a]/40">{tag}</span></div>
              <h3 className="mt-2 font-fraunces text-2xl font-semibold leading-snug">{t}</h3>
              <p className="mt-2 text-[#0b2f33]/65">{x}</p>
            </article>
          ))}
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.3em] text-[#0fa8a0]">Leadership</div>
          <div className="mt-6 grid grid-cols-[0.9fr_1.1fr] items-center gap-4">
            <div>
              <div className="relative aspect-[2/3] overflow-hidden rounded-t-full bg-[#120c22]">
                <Portrait p={moss} tone="#3fd2c2" className="h-full w-full rounded-t-full" />
              </div>
              <div className="mt-3 font-bold">Valerian “Val” Moss</div>
              <div className="text-xs text-[#0b2f33]/55">Biochemist · Lead formulator</div>
            </div>
            <div className="rounded-2xl border border-[#0b2f33]/15 bg-white/65 p-4">
              <div className="font-mono2 text-[9px] font-bold uppercase tracking-[0.22em] text-[#0b2f33]/55">BASEL LAB · DIVISION 03</div>
              <dl className="mt-2.5 space-y-1.5">
                {[
                  ["Lead Investigator", "V. Moss, MSc"],
                  ["Clinical Oversight", "Dr. G. Reynolds"],
                  ["Receptor Mapping", "Dr. N. Frey"],
                  ["Active Compound", "MF-3"],
                  ["Status", "Voluntary Rx"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-3 whitespace-nowrap border-b border-dotted border-[#0b2f33]/15 pb-1 text-[12px] last:border-0 last:pb-0">
                    <dt className="shrink-0 text-[#0b2f33]/55">{k}</dt>
                    <dd className="text-right font-semibold text-[#0b2f33]">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <blockquote className="mt-6 border-l-4 border-[#0fa8a0] pl-4 font-source text-lg font-light italic">“The goal was never to erase the trait — only to give carriers a way to turn the volume down when they need to.”</blockquote>
        </div>
      </section>

      <div id="patient-voices" className="relative overflow-hidden bg-white/50 px-6 pb-16 pt-10">
        <Floriation kind="daisy" color="#0fa8a0" size={220} className="absolute -right-10 top-4 opacity-25" />
        <div className="mx-auto max-w-[1300px]">
          <Comments readOnly slot={<div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr]"><div className="flex items-center gap-5 rounded-3xl border border-[#0b3b3a]/15 bg-white/80 p-5"><Portrait p={personById("gabriel")!} tone="#3fd2c2" className="w-24 shrink-0 rounded-2xl" /><div className="flex-1"><div className="text-[15px] font-bold leading-snug text-[#0b2f33]">Dr. Gabriel Reynolds</div><div className="mt-1 font-mono2 text-[9px] uppercase leading-relaxed tracking-[0.18em] text-[#0fa8a0]">Director of Clinical Programs · Geneva</div><span className="mt-2 block text-[13.5px] leading-relaxed text-[#0b2f33]/70"><b>Letters are reviewed monthly by Dr. Naomi Frey&rsquo;s team.</b> For clinical questions or side effects, contact your prescribing physician directly; use this space to share personal experiences with treatment.</span></div></div><LiteAd /></div>} id="asklepios" title="Patient voices" sub="Shared with permission. Individual results may vary." namePh="First name & initial" textPh="Tell us about your experience…" btn="Share my story" likeIcon="◦ helpful" today="today" seed={[
            { n: "Marta K., teacher", t: "I stopped hiding in the supply closet. A bad meeting is just a bad meeting now. I miss nothing — except the headaches in week one.", d: "3 days ago", l: 41 },
            { n: "Daniel R.", t: "Standard dose. Fatigue faded by week three. My partner says I'm 'quieter'. I think that's the point? Still deciding.", d: "last week", l: 19 },
            { n: "Anonymous", t: "Started on a low dose before my hospital rotation because my supervisor strongly recommended it. It keeps flares down during long shifts, though I'm still getting used to the afternoon fatigue.", d: "last week", l: 27 },
          ]} cls={{ wrap: "", head: "text-3xl font-light", sub: "mt-2 text-sm text-[#0b2f33]/55", form: "mt-6", input: "w-full rounded-2xl border border-[#0b3b3a]/15 bg-white/80 px-4 py-3 text-sm outline-none focus:border-[#0fa8a0]", btn: "w-fit rounded-full bg-[#0b3b3a] px-6 py-2.5 text-sm font-semibold text-white", list: "mt-8 grid gap-4 md:grid-cols-3", item: "rounded-3xl border border-white bg-white/80 p-6 shadow-sm", name: "text-sm font-bold text-[#0fa8a0]", text: "mt-2 text-[15px] leading-relaxed text-[#0b2f33]/80", meta: "mt-4 flex items-center justify-between text-xs text-[#0b2f33]/45", like: "rounded-full border border-[#0b3b3a]/15 px-3 py-1 hover:bg-[#3fd2c2]/25" }} />
        </div>
      </div>
      <footer className="bg-[#0b3b3a] px-6 py-8 text-center text-xs text-white/50">© 2012 Asklepios Institute · Basel · Geneva · Research conducted under informed consent and IRB review (monitored by BNBC).</footer>
    </div>
  );
}
