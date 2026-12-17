import { Reveal } from "../components/Common";
import { Floriation } from "../components/Floriation";
import type { ReactNode } from "react";

function Head3({ n, title, em, sub }: { n: string; title: string; em?: string; sub?: string }) {
  return (
    <div className="mb-10 max-w-3xl">
      <div className="mono-label mb-3 flex items-center gap-3 text-[#7fe5c8]"><span className="h-px w-8 bg-[#7fe5c8]/60" />{n}</div>
      <h2 className="font-fraunces text-4xl font-light leading-[1.02] tracking-tight md:text-6xl">{title} {em ? <em className="font-semibold italic text-[#7fe5c8]">{em}</em> : null}</h2>
      {sub ? <p className="mt-5 text-base leading-relaxed text-white/65 md:text-lg">{sub}</p> : null}
    </div>
  );
}


function Shell({ children }: { children: ReactNode }) {
  return <div className="relative overflow-hidden">{children}</div>;
}

const SYSTEM = [
  { t: "The 72-Hour Rule", s: "voluntary legalization", d: "Register through the state services or a FAMB neuro-prophylaxis center and receive the status of a law-abiding carrier: a bracelet, a prescription, liability insurance. Evasion means fines, civil disability — and, in the fine print, a closed ward.", c: "#7fe5c8" },
  { t: "Stress provocateurs", s: "bio-accounting centers", d: "VR suites, acoustics and soft inducers — routine checks for anyone on the risk lists. The test is always polite. The result is always a file.", c: "#ffb3d9" },
  { t: "Pollen & vapor analyzers", s: "doorway sensors", d: "Sensors at the entrances of anything important, sniffing the air for the chemistry of an active or passive discharge. Perfume is a grey area. Literally.", c: "#8fd3ff" },
  { t: "Impulse neuro-bracelets", s: "on the wrist, by law", d: "Trackers of reactions and blocker metabolites in sweat and bloodwork. If the numbers slip, your curator is notified before you are.", c: "#ffd23f" },
  { t: "Acoustic / EM emitters", s: "crowd control", d: "Directed pulse jammers that knock limbic synchronization out of step — an expensive, heavy blow for any carrier caught in the beam.", c: "#c9a8ff" },
  { t: "Resonance detectors", s: "cameras + models", d: "Systems that flag synchronous emotional anomalies in a crowd. Two people feeling the same thing loudly enough is now probable cause.", c: "#7be3a1" },
];

const SATIRE = [
  { t: "Smile and take your pill", d: "The state services app greets you by name, pastel and kind, with a little sprout mascot. Miss a dose — it sends you care messages. Miss two — it sends someone to care in person.", tag: "“your well-being is our protocol”" },
  { t: "Neuro-acceptance™", d: "Corporate banners celebrating neurodiversity hang right above the interview checklist that requires a double dose on the spot. The board, meanwhile, quietly runs on gifted talent.", tag: "HR approved" },
  { t: "Safari to the fence line", d: "Weekend trips to the enclave borders for jaded city wallets who want to see real, unregistered blooming. Cameras mandatory. Empathy not included.", tag: "no refunds" },
  { t: "The fine print", d: "Reduced fertility is filed as a user-agreement item — neatly listed between side effects and the section on driving restrictions. The spontaneous line is being outwaited, not fought.", tag: "§ 14.3" },
];

const FACTIONS = [
  {
    name: "Living Mirror",
    ru: "Живое зеркало",
    side: "pacifists · information wing",
    c: "#8fd3ff",
    method: "The Paper House principle: fight without violence or blood. They go live with open faces, tear off their neuro-bracelets on camera, and hit the system's hypocrisy with documents, chemical formulas and living example — so the normals see clearly that the executioner is the system, not the gifted.",
    line: "“A mirror does not argue. It just shows the face.”",
    href: "#/living-mirror",
  },
  {
    name: "Blackthorn",
    ru: "Терновник",
    side: "radicals · eco-terror wing",
    c: "#ff5d73",
    method: "Force and revenge. They despise Living Mirror's tactics as “a pity tango in front of the executioners' cameras.” They blow up Asklepios Bio workshops, burn FAMB bio-accounting centers, hunt inspectors — and stage violent “awakenings” in city crowds, ripping the blocker out of registered citizens so the chaos speaks for itself.",
    line: "“We do not knock. We let the door learn to fear.”",
    href: "#/blackthorn",
  },
  {
    name: "Divide & Rule",
    ru: "Разделяй и властвуй",
    side: "the view from inside",
    c: "#ffd23f",
    method: "While the idealists fight over methods, the top of FAMB and Asklepios Bio lives off the feud. Every Blackthorn attack zeroes out the peaceful message and justifies new budgets, new surveillance, new sweeps. Each terror act is a line item in somebody's next quarter.",
    line: "main figure: the coordinator of FAMB's analysis & counter-propaganda department — name not published.",
  },
];


const INTAKE = [
  { t: "The courier-mechanic", d: "Runs grey routes on the Clean Formula. Hybrid gift. Believes in working brakes more than in ideology." },
  { t: "The forest girl", d: "Grew up past the enclave's fence line. Pragmatic enough to survive both the woods and the city that wants to photograph them." },
  { t: "The intern", d: "A doctor during residency, when the standard blockers quietly stopped working on her. Now she is a medical secret with a stethoscope." },
  { t: "The heir", d: "A closed family's son, exhausted by tests, tutors and the quiet expectation that he will be useful to someone powerful." },
  { t: "Toby", d: "A monitoring-systems technician. The sensors near his own block started lying — and he is the one who knows exactly what that means." },
];



/** The Protocol — how the system holds the flower. */
export function Protocol25() {
  return (
    <Shell>
      <section className="px-4 pb-6 pt-14 md:px-6">
        <div className="mx-auto max-w-[1400px]">
          <Head3 n="era III · 2025 · the protocol" title="Control," em="with a smile." sub="The reader who remembers 2012 does not need the flower explained — they need to see what the laws became. A registry line. A bracelet. A daily blocker. And a user agreement with a fertility clause filed under § 14.3." />
        </div>
      </section>

      {/* the system */}
      <section className="border-y border-white/8 bg-[#0c131b] px-4 py-20 md:px-6">
        <div className="mx-auto max-w-[1400px]">
          <Head3 n="01 · the friendly system" title="Control," em="with a smile." sub="Technologies of care and bureaucracy, 2025 edition. Every item is voluntary in the same way gravity is optional." />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SYSTEM.map((x, i) => (
              <Reveal key={x.t} delay={i * 70} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6">
                <div className="mono-label text-[10px]" style={{ color: x.c }}>{x.s}</div>
                <h3 className="mt-2 font-fraunces text-2xl">{x.t}</h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-white/65">{x.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="px-4 md:px-6">
        <div className="mx-auto max-w-[1400px]">
          <div className="rounded-[22px] border border-white/10 bg-white/[0.03] px-7 py-5 font-mono2 text-[11px] leading-[2] text-white/50">
            the fine print of the era · reduced fertility is filed as a user-agreement item — neatly listed between side effects and the section on driving restrictions · the spontaneous line is being outwaited, not fought
          </div>
        </div>
      </div>
    </Shell>
  );
}

/** Gen IV — Endo-Floriation. */
export function GenIV25() {
  return (
    <Shell>
      <section className="px-4 pb-6 pt-14 md:px-6">
        <div className="mx-auto max-w-[1400px]">
          <Head3 n="era III · 2025 · the fourth" title="Gen IV." em="Endo-Floriation." sub="Born after the Seeding closed, grown inward, and immune to everything the third generation was promised. The 2012 archive called it theoretical. The 2025 registry calls it by name." />
        </div>
      </section>

      {/* how the flowers work — with Oliver as one case */}
      <section className="border-y border-white/8 bg-[#0c131b] px-4 py-20 md:px-6">
        <div className="mx-auto max-w-[1400px]">
          <Head3 n="the mechanics · file 04" title="Two kinds of" em="floriation." sub="The 2012 archive kept the mechanics under the counter. In 2025 the vocabulary is public — and the fourth generation is a census, not a miracle: every case gets a card, not a tab." />
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-[28px] border border-[#8fd3ff]/35 bg-[#8fd3ff]/[0.05] p-8">
              <div className="mono-label text-[10px] text-[#8fd3ff]">generations 1–3</div>
              <h3 className="mt-2 font-fraunces text-3xl">Neuro-Floriation</h3>
              <p className="mt-4 leading-relaxed text-white/75">The light-flowers on the skin are read as the discharge of a neuro-emotional impulse — what the nervous system could not hold. The body stays anatomically ordinary; the difference lives in the wiring. This is the floriation the blockers were built for.</p>
            </div>
            <div className="rounded-[28px] border border-[#ffd23f]/40 bg-[#ffd23f]/[0.05] p-8">
              <div className="mono-label text-[10px] text-[#ffd23f]">generation 4 · the name medicine finally gave it</div>
              <h3 className="mt-2 font-fraunces text-3xl">Endo-Floriation</h3>
              <p className="mt-4 leading-relaxed text-white/75">Born only from two carriers — a third with a third, a second with a third — and only after the spontaneous Seeding closed in 2000: the mutation completes and turns inward, the flower settling as an innate neuro-endocrine node. The gift grows with it — out of the life the child lives.</p>
              <p className="mt-3 leading-relaxed text-white/75">Where third-generation gifts touch only perception and psyche, the fourth crosses into the room itself — micro-scale, but physical: air currents, acoustics, the biochemistry of tissue. It runs light and in the background, like breathing; no petal flare is required to spend it. Overload is the price — drain it too hard and the body itself empties. Not an impulse to discharge. A physics to use. The old blockers have nothing to grip.</p>
            </div>
          </div>

          <div className="relative mt-5 overflow-hidden rounded-[28px] border border-[#7fe5c8]/35 bg-[radial-gradient(circle_at_88%_12%,#7fe5c822,transparent_55%),#0d1620] p-8 md:p-10">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <svg viewBox="0 0 1200 300" className="absolute inset-0 h-full w-full" aria-hidden>
                {[0, 1, 2].map((i) => (
                  <path key={i} d={`M-40 ${60 + i * 90} C 300 ${20 + i * 95}, 780 ${110 + i * 70}, 1240 ${50 + i * 92}`} fill="none" stroke="#7fe5c8" strokeOpacity="0.14" strokeWidth="1.5" strokeDasharray="5 10">
                    <animate attributeName="stroke-dashoffset" from="120" to="0" dur={`${8 + i * 2}s`} repeatCount="indefinite" />
                  </path>
                ))}
              </svg>
              {["psst — the door is locked", "…did you hear that?", "don't turn around"].map((w, i) => (
                <span key={w} className="pointer-events-none absolute whitespace-nowrap rounded-full border border-[#7fe5c8]/25 bg-[#7fe5c8]/[0.06] px-3 py-1 font-mono2 text-[10px] text-[#7fe5c8]/60" style={{ top: `${18 + i * 26}%`, left: "-240px", animation: `fly ${20 + i * 5}s linear ${i * -6}s infinite` }}>{w}</span>
              ))}
            </div>
            <div className="relative">
              <div className="mono-label text-[10px] text-[#7fe5c8]">case 01 · white anemone · “wind-carried”</div>
              <h3 className="mt-2 font-fraunces text-3xl md:text-4xl">Oliver — and the physics of a mother's advice</h3>
              <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
                <div>
                  <p className="text-lg leading-relaxed text-white/80">
                    He catches conversations carried on drafts and through locked doors, and sends his own whisper back along the same currents — words riding air to a distance no microphone can follow. The draft is his wire; the locked door is not a wall.
                  </p>
                  <p className="mt-4 leading-relaxed text-white/70">
                    Before any flower appeared — while he was still just a child with nothing to hide — his practical mother drilled him anyway: <b className="text-white">listen to what people say. Be attentive. Be careful. Never show what you have.</b> The flower grows from the person and the life lived around them, so his grew in exactly the shape she taught it: to hear the words the air can carry, and to carry words through the air himself. Her lesson stopped being advice and became physics.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {["airborne reception", "draft-borne transmission", "walls: advisory", "old blockers: ineffective"].map((x) => (
                      <span key={x} className="mono-label rounded-full border border-[#7fe5c8]/25 px-2.5 py-1 text-[9px] text-[#7fe5c8]/85">{x}</span>
                    ))}
                  </div>
                </div>
                <div className="relative min-h-[220px]">
                  <Floriation kind="windflower" color="#7fe5c8" size={190} float className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-70" />
                </div>
              </div>
              <p className="mt-7 border-t border-white/10 pt-5 text-sm italic leading-relaxed text-white/55">
                One case among many. Where the 2012 archive kept a sealed page with no name, age or sex, 2025 keeps a growing casework — and the rule holds for every card in it: one flower per person, and a gift that is grown, not given.
              </p>
            </div>
          </div>
        </div>
      </section>


    </Shell>
  );
}

/** Factions — fault lines of 2025. */
export function Factions25() {
  return (
    <Shell>
      <section className="px-4 pb-6 pt-14 md:px-6">
        <div className="mx-auto max-w-[1400px]">
          <Head3 n="era III · 2025 · fault lines" title="Who fights" em="whom." sub="Two wings of one anger, the view from inside, and the quiet third map beyond the fence. Choose a file — or watch the feud feed the budget." />
        </div>
      </section>

      {/* factions */}
      <section className="border-y border-white/8 bg-[#0c131b] px-4 py-20 md:px-6">
        <div className="mx-auto max-w-[1400px]">
          <Head3 n="03 · fault lines" title="Who fights" em="whom." sub="Two wings of one anger and the quiet third party that profits from both. Every faction believes it is the only adult in the room." />
          <div className="grid gap-5 lg:grid-cols-3">
            {FACTIONS.map((f, i) => (
              <Reveal key={f.name} delay={i * 90} className="flex flex-col rounded-[28px] border p-8" style={{ borderColor: f.c + "44", background: `linear-gradient(165deg, ${f.c}12, #0c131b 65%)` }}>
                <div className="mono-label text-[10px]" style={{ color: f.c }}>{f.side}</div>
                <h3 className="mt-2 font-fraunces text-3xl">{f.name}</h3>
                <div className="mt-1 text-sm text-white/40">{f.ru}</div>
                <p className="mt-5 leading-relaxed text-white/75">{f.method}</p>
                <p className="mt-5 border-t border-white/10 pt-4 text-sm italic text-white/55">{f.line}</p>
                {f.href ? <a href={f.href} className="mono-label mt-5 inline-block text-[10px] transition hover:opacity-80" style={{ color: f.c }}>the full file →</a> : null}
              </Reveal>
            ))}
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <Reveal className="rounded-[28px] border border-[#7be3a1]/35 bg-[#7be3a1]/[0.05] p-8">
              <div className="mono-label text-[10px] text-[#7be3a1]">the quiet third map · off the grid</div>
              <h3 className="mt-2 font-fraunces text-2xl">Forest enclaves &amp; closed families</h3>
              <p className="mt-3 leading-relaxed text-white/70">Defectors, refuseniks and old bloodlines past the fence line — where floriation is neither registered nor treated, just lived. Their know-how travels as the <b className="text-white">Clean Formula</b>: grey routes, working brakes, and a generation of hybrid children the old pills cannot touch.</p>
            </Reveal>
            <Reveal className="rounded-[28px] border border-[#ffd23f]/35 bg-[#ffd23f]/[0.05] p-8">
              <div className="mono-label text-[10px] text-[#ffd23f]">the view from above</div>
              <h3 className="mt-2 font-fraunces text-2xl">Shadow elite</h3>
              <p className="mt-3 leading-relaxed text-white/70">Wealthy persuasion and memory carriers with off-record care and on-record safety speeches. While the wings fight, the top of FAMB and Asklepios Bio lives off the feud — every attack is a line item in somebody's next quarter.</p>
            </Reveal>
          </div>
        </div>
      </section>


    </Shell>
  );
}

/** Files — the people of 2025. */
export function Files25() {
  return (
    <Shell>
      <section className="px-4 pb-6 pt-14 md:px-6">
        <div className="mx-auto max-w-[1400px]">
          <Head3 n="era III · 2025 · the registry" title="Grown up &" em="freshly registered." sub="No cinematic pathos — just people who work, hide, comply and quietly break the machine. The 2012 faces have ages now; the fourth generation has file numbers." />
        </div>
      </section>

      {/* cast */}
      <section className="px-4 py-20 md:px-6">
        <div className="mx-auto max-w-[1400px]">
          <Head3 n="the intake · files" title="Grown up &" em="freshly registered." sub="No cinematic pathos — just people who work, hide, comply and quietly break the machine. The 2012 faces are here too, thirteen years older: their files come later." />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {INTAKE.map((x, i) => (
              <Reveal key={x.t} delay={i * 60} className="rounded-[22px] border border-white/10 bg-white/[0.03] p-6">
                <div className="mono-label text-[9px] text-white/40">intake file · 18–25</div>
                <h4 className="mt-2 font-fraunces text-xl">{x.t}</h4>
                <p className="mt-2 text-[13.5px] leading-relaxed text-white/60">{x.d}</p>
              </Reveal>
            ))}
            <div className="rounded-[22px] border border-dashed border-white/15 p-6">
              <div className="mono-label text-[9px] text-white/40">dossier room</div>
              <h4 className="mt-2 font-fraunces text-xl text-white/70">More faces are on the way</h4>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/50">The registry of 2025 is still being read. Names arrive when they are ready.</p>
            </div>
          </div>
        </div>
      </section>


    </Shell>
  );
}
