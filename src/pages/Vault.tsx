import { useRef, useState, type ReactNode } from "react";
import { Floriation } from "../components/Floriation";
import { Link } from "../router";

const SECRETS = [
  { k: "Manufactured panic", t: "Certain corporate and political donors covertly fund anti-floriation media pundits to depress gifted social status — and quietly recruit useful mental-gift carriers into private security and politics. Victor Vance's empire is the model case.", c: "#ff5d73" },
  { k: "The shadow elites", t: "Wealthy persuasion and memory carriers buy off-record care and steer the regulatory debate from behind the curtain, publicly backing 'safety' laws they will never be subject to.", c: "#ffc857" },
  { k: "The Ashen Vow's founder", t: "Founded and led by a charismatic, hidden persuasion-type floriate who uses his own gift in sermons to induce fear and loyalty in ordinary followers while concealing what he is.", c: "#c4c9d4" },
  { k: "The medication trap", t: "Third-generation blockers fail completely on Endo-Floriation carriers. Experimental blockers aimed at the new structures maim living tissue the way severing a nerve maims a limb. Classified clinical notes mention rare, unconfirmed cases — kept quiet to avoid panic.", c: "#ff8ad8" },
  { k: "The experiment theory", t: "Darkest of the four origin theories — and the wrong one. Popularized in underground pamphlets and tabloid specials as a classified lab accident — unsupported by clinical genetics, though widely circulated whenever panic rises.", c: "#7be3a1" },
  { k: "Floriography is not universal", t: "Madame Vernière's question, still open: does the flower express a universal property of the person, or the culture that reads it? The archive suspects the answer is 'yes'.", c: "#b794ff" },
];

function holdable(setOpen: (v: boolean) => void, setHold: (v: boolean) => void, t: React.MutableRefObject<number | undefined>) {
  return {
    onPointerDown: () => { setHold(true); t.current = window.setTimeout(() => { setOpen(true); setHold(false); }, 1100); },
    onPointerUp: () => { setHold(false); window.clearTimeout(t.current); },
    onPointerLeave: () => { setHold(false); window.clearTimeout(t.current); },
    onKeyDown: (e: React.KeyboardEvent) => { if (e.key === "Enter") setOpen(true); },
  };
}

function Seal({ s }: { s: (typeof SECRETS)[number] }) {
  const [open, setOpen] = useState(false);
  const [hold, setHold] = useState(false);
  const t = useRef<number | undefined>(undefined);
  return (
    <div className="relative min-h-[230px] overflow-hidden rounded-3xl border p-7" style={{ borderColor: s.c + "55", background: `linear-gradient(150deg, ${s.c}14, #0e0919 70%)` }}>
      <div className="mono-label text-[10px]" style={{ color: s.c }}>staff eyes only</div>
      <h3 className="mt-2 font-fraunces text-2xl">{s.k}</h3>
      <p className={`mt-3 leading-relaxed text-white/75 transition duration-700 ${open ? "" : "select-none blur-md"}`}>{s.t}</p>
      {!open ? (
        <button {...holdable(setOpen, setHold, t)} className="absolute inset-0 grid place-items-center bg-[#0b0716]/60 backdrop-blur-[3px]" aria-label="Hold to reveal">
          <div className="text-center">
            <svg viewBox="0 0 100 100" className="mx-auto h-20 w-20 -rotate-90">
              <circle cx="50" cy="50" r="45" fill="none" stroke="#ffffff22" strokeWidth="3" />
              <circle cx="50" cy="50" r="45" fill="none" stroke={s.c} strokeWidth="3" strokeDasharray="283" strokeDashoffset={hold ? 0 : 283} style={{ transition: hold ? "stroke-dashoffset 1.1s linear" : "none" }} />
            </svg>
            <div className="mono-label mt-2 text-[10px] text-white/60">hold to unseal</div>
          </div>
        </button>
      ) : null}
    </div>
  );
}

function TheoryCard({ tag, name, color, children }: { tag: string; name: string; color: string; children: ReactNode }) {
  return (
    <div className="rounded-3xl border p-8" style={{ borderColor: color + "55", background: `linear-gradient(160deg, ${color}12, #0e0919 65%)` }}>
      <div className="mono-label text-[10px]" style={{ color }}>{tag}</div>
      <h3 className="mt-2 font-fraunces text-3xl">{name}</h3>
      <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-white/75">{children}</div>
    </div>
  );
}

/** Big gen-4 spoiler: everything about Endo-Floriation lives behind one hold. */
function Gen4Spoiler() {
  const [open, setOpen] = useState(false);
  const [hold, setHold] = useState(false);
  const t = useRef<number | undefined>(undefined);
  return (
    <div className="relative mt-10 overflow-hidden rounded-[2rem] border border-[#ffd23f]/40">
      {!open ? (
        <button {...holdable(setOpen, setHold, t)} className="grid min-h-[320px] w-full place-items-center bg-[radial-gradient(circle_at_50%_40%,#2c2410,#0e0919_70%)] p-10 text-center" aria-label="Hold to unseal the gen-4 file">
          <div>
            <div className="mono-label text-[11px] text-[#ffd23f]">unindexed file · generation 4 · post-2012 clinical note</div>
            <h3 className="mt-4 font-fraunces text-4xl text-[#ffd23f]">Endo-Floriation</h3>
            <p className="mx-auto mt-4 max-w-xl text-white/70">Clinical subtype, anatomical findings, and receptor-blocker failure cases not yet recognized in standard 2012 registries. Hold to unseal.</p>
            <div className="mx-auto mt-8 w-24">
              <svg viewBox="0 0 100 100" className="mx-auto h-20 w-20 -rotate-90">
                <circle cx="50" cy="50" r="45" fill="none" stroke="#ffffff22" strokeWidth="3" />
                <circle cx="50" cy="50" r="45" fill="none" stroke="#ffd23f" strokeWidth="3" strokeDasharray="283" strokeDashoffset={hold ? 0 : 283} style={{ transition: hold ? "stroke-dashoffset 1.1s linear" : "none" }} />
              </svg>
              <div className="mono-label mt-2 text-[10px] text-white/60">hold to unseal</div>
            </div>
          </div>
        </button>
      ) : (
        <div className="pop bg-[#0e0919] p-8 md:p-10">
          <div className="mono-label text-[10px] text-[#ffd23f]">unsealed · gen-4 file · do not print · do not post</div>
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <TheoryCard tag="theory V · the 2025 clinical name: Endo-Floriation" name="The organ theory" color="#ffd23f">
              <p>When two gifted parents conceive, the mutation completes and crosses from nervous activity into <b>anatomy and tissue, from the womb</b>. The flower goes <b>inside</b>: the child's body grows specialized micro-structures matched to its own flower and gift — a congenital organ-node, like extra vocal cords and auditory ossicles built for one purpose.</p>
              <p>Where generations 1–3 (Neuro-Floriation) discharge outward as light, Endo-Floriation leaves the "only in the head" plane entirely: materialization, direct resonance, real effect on the world — while the three laws still hold, and every carrier still has exactly one flower.</p>
            </TheoryCard>
            <div className="overflow-hidden rounded-3xl border border-[#7fe5ff]/30 bg-[radial-gradient(circle_at_50%_45%,#123049,#0a1220_70%)]">
              <div className="grid h-full items-center gap-4 p-7 md:grid-cols-2">
                <div>
                  <div className="mono-label text-[10px] text-[#7fe5ff]">fig. B · case illustration — name, age and sex withheld</div>
                  <h4 className="mt-2 font-fraunces text-2xl">White Anemone — <em className="text-[#7fe5ff]">"Wind-Carried"</em></h4>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-white/75">The cleanest example of how far gen-4 drifts from "in the head": this gift works on the <b>air in the building</b> — catching conversations carried on drafts and through locked doors, and sending its own whisper along the same currents. The carrier uses it the way a person uses hearing. Ordinary scans show the difference; gen-3 suppressants do nothing.</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {["resonating sinus micro-structures", "draft-borne transmission", "blockers: ineffective"].map((x) => (
                      <span key={x} className="mono-label rounded-full border border-[#7fe5ff]/30 px-2.5 py-1 text-[8.5px] text-[#7fe5ff]/90">{x}</span>
                    ))}
                  </div>
                </div>
                <div className="relative min-h-[220px]">
                  <svg viewBox="0 0 300 220" className="absolute inset-0 h-full w-full" aria-hidden>
                    {[0, 1, 2, 3].map((i) => (
                      <path key={i} d={`M${-10 + i * 24} ${40 + i * 38} C 90 ${16 + i * 40}, 200 ${86 + i * 20}, 310 ${50 + i * 30}`} fill="none" stroke="#7fe5ff" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="4 7">
                        <animate attributeName="stroke-dashoffset" from="80" to="0" dur={`${5 + i}s`} repeatCount="indefinite" />
                      </path>
                    ))}
                  </svg>
                  <Floriation kind="windflower" color="#7fe5ff" size={180} float className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-70" />
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6 rounded-3xl border border-[#ff8ad8]/35 bg-[#ff8ad8]/[0.06] p-7">
            <div className="mono-label text-[10px] text-[#ff8ad8]">clinical note · why the old pills stop working</div>
            <p className="mt-3 max-w-3xl leading-relaxed text-white/80">
              A gen-3 suppressant quiets a neural impulse. It cannot switch off an organ. And when experimental formulas try to block or excise the mutated structure outright, they maim living tissue and unpower the whole organism — the way cutting a singer's cords to cure a song kills the singer. This is why clinicians who scan a gen-4 child react the way they do: for the first time in history, medicine is reading anatomy that has no name.
            </p>
          </div>
          <button onClick={() => setOpen(false)} className="mono-label mt-6 rounded-full border border-white/20 px-5 py-2 text-[10px] text-white/60 transition hover:border-white/50">seal it again</button>
        </div>
      )}
    </div>
  );
}

export default function Vault() {
  return (
    <div className="relative overflow-hidden px-4 pb-10 md:px-6">
      <Floriation kind="windflower" color="#7fe5ff" size={380} float className="absolute -right-16 top-24 opacity-25" />
      <section className="relative mx-auto max-w-[1400px] pt-14">
        <div className="mono-label flex items-center gap-3 text-[#7fe5ff]"><span className="h-px w-10 bg-[#7fe5ff]/60" /> you found the staff room</div>
        <h1 className="mt-4 font-fraunces text-[clamp(56px,11vw,170px)] font-black leading-[0.85] tracking-tighter text-[#7fe5ff]">MASTER <span className="stroke-text">METHODOLOGY</span></h1>
        <div className="mt-8 max-w-3xl rounded-2xl border border-[#7fe5ff]/40 bg-[#7fe5ff]/[0.07] p-6 text-white/80">
          <b className="text-white">The page the curtain hides.</b> Nothing below is written in the public archive: not the clinic's charts, not the commission's dockets. This is how floriation actually works beneath the era's polite theories — genetics, generations, and what the blockers can and cannot touch. No single clinic, commission, or order holds the entire file. Each section below was pieced together from sealed case logs, off-record consultations, and unindexed clinical notes.
        </div>

        {/* what the2012 world is allowed to know */}
        <div className="mt-12">
          <TheoryCard tag="theory G · generations 1–3 · 2012 clinical register: Neuro-Floriation (NF)" name="The neural-conduction theory" color="#7de3ff">
            <p>Anatomically, the first three generations are ordinary human stock: standard MRI, standard autopsy, standard organs. The difference lives one layer down — specialized neural wiring and zones of metabolic activity visible only on expensive functional scans. The light-flowers are read as a <b>discharge of a neuro-emotional impulse</b>: the room sees what the nervous system could not hold.</p>
            <p>That is why a dormant carrier cannot be found by ordinary medicine, and why a targeted suppressant can <i>sedate the circuit</i> without harming the brain.</p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px]">
              <div className="rounded-xl border border-white/12 p-3"><b className="block text-white">Gen 1</b>light-only / latent</div>
              <div className="rounded-xl border border-white/12 p-3"><b className="block text-white">Gen 2</b>the body listens better</div>
              <div className="rounded-xl border border-white/12 p-3"><b className="block text-white">Gen 3</b>perception &amp; emotion</div>
            </div>
          </TheoryCard>
        </div>

        <Gen4Spoiler />

        <div className="mt-12">
          <div className="mono-label mb-6 flex items-center gap-3 text-[#ff8ad8]"><span className="h-px w-10 bg-[#ff8ad8]/60" /> sealed parts of one secret</div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SECRETS.map((s) => <Seal key={s.k} s={s} />)}
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 py-10 text-center">
          <p className="font-fraunces text-2xl italic text-white/60">The archive never links here. Walk back out the way you came — through the curtain.</p>
          <Link to="/s/tigerseye" className="mono-label mt-4 inline-block text-[11px] text-[#e0a82e]">← back to the shop</Link>
        </div>
      </section>
    </div>
  );
}
