import { useEffect, useRef, useState } from "react";
import { Portrait } from "../components/Portrait";
import { personById } from "../data/people";

/* ───────────────────────── data ───────────────────────── */

const PROTOCOL = [
  { n: "01", t: "Breathe. Use their name.", d: "Address the student calmly by name at your normal speaking volume. Acute panic spreads faster than any gift; your steadiness anchors the room." },
  { n: "02", t: "Make a metre of quiet.", d: "Ask nearby students to step back two paces. Do not clear the room or trigger a hallway stampede — give the student breathing space without isolating them." },
  { n: "03", t: "Do not touch the light.", d: "Floriation is non-physical luminescence, not solid matter. Never attempt to brush, cover, or extinguish the petals; physical intrusion spikes the student's stress." },
  { n: "04", t: "Keep normal room light; open a window.", d: "Leave the classroom lights on so the luminescence does not stand out in a darkened room, and crack a window for fresh air while keeping the class focused on their work." },
  { n: "05", t: "Send for the counselor.", d: "Page the counseling office at ext. 114. Counseling staff are trained in neuro-emotional de-escalation; more adults in the doorway only widen the audience." },
  { n: "06", t: "Phones away. Say it once.", d: "Instruct the class once, firmly, to keep all phones and cameras in their bags. Protecting a peer's medical privacy is a mandatory conduct rule." },
  { n: "07", t: "Paperwork goes quietly.", d: "Submit the brief observation slip directly to Counseling. First floriations go into the health-support log, with the same privacy as any other health note." },
  { n: "08", t: "Parents hear it from us.", d: "Leave family notification to the counseling team. Once the student is escorted to Room 114 (counseling suite), return the class smoothly to the lesson." },
];

type Item = { h?: string; b: string };
type Section = {
  title: string;
  kind: "numbered" | "check" | "bullets" | "say" | "dont" | "codes";
  items: Item[];
  wide?: boolean;
};
type Guide = {
  n: string;
  t: string;
  d: string;
  tag: string;
  sheet: { form: string; keep: string; audience: string; lead: string; sections: Section[]; note: string };
};

const GUIDES: Guide[] = [
  {
    n: "№ 1",
    t: "First Floriation in Class",
    d: "Laminated single-sheet reference for homeroom binders: the eight-step sequence of Protocol 4-A in its short form.",
    tag: "protocol",
    sheet: {
      form: "FS-01",
      keep: "Homeroom binder",
      audience: "All classroom staff",
      lead: "Protocol 4-A, abridged. Eight steps, in order, under two minutes.",
      sections: [
        {
          title: "Protocol 4-A · first floriation in class",
          kind: "numbered",
          wide: true,
          items: [
            { h: "Breathe. Use their name.", b: "Calm voice, normal volume. Your steadiness anchors the room." },
            { h: "Two paces back.", b: "Ask neighbours to step away. Do not clear the room." },
            { h: "Don't touch the light.", b: "Never brush, cover or “put out” the petals." },
            { h: "Keep normal lighting; open a window.", b: "Lights stay on so the glow does not become a spotlight; open a window for air." },
            { h: "Send for the counselor.", b: "Page Counseling directly at ext. 114 for trained de-escalation." },
            { h: "Phones away, said once.", b: "Firmly, once. Peer privacy is a conduct rule." },
            { h: "Quiet paperwork.", b: "Observation slip to Counseling. Logged with Counseling strictly as a health support event." },
            { h: "Parents hear it from us.", b: "Counseling calls home. Class returns to the lesson." },
          ],
        },
      ],
      note: "If the student feels steady they rejoin class the same afternoon — never as an escorted walk. Silent call: code 4-A.",
    },
  },
  {
    n: "№ 2",
    t: "Aftercare: migraine, drowsiness, shame",
    d: "Post-episode recovery checklist for the nurse's office and counseling suite. Addresses sensory fatigue and peer stigma.",
    tag: "welfare",
    sheet: {
      form: "FS-02",
      keep: "Nurse's office",
      audience: "Nurse · counseling suite",
      lead: "Recovery checklist. Tick as you go — the order matters, the quiet matters most.",
      sections: [
        {
          title: "First twenty minutes",
          kind: "check",
          wide: true,
          items: [
            { h: "Water.", b: "A glass at room temperature. Let them sip at their own pace." },
            { h: "Dim.", b: "Lights low, blind down, screens off — fewer things to look at." },
            { h: "Sit or recline.", b: "A chair with a back or the cot. A blanket if they ask." },
            { h: "Twenty minutes of quiet.", b: "Set a timer and step back. No questions, no forms, no “what happened?”. Silence is the treatment." },
            { h: "One question, after.", b: "When the timer ends ask only: “Do you want to stay a while, or head back?”" },
          ],
        },
        {
          title: "Afterwards",
          kind: "bullets",
          items: [
            { b: "Headache and drowsiness are common. Offer a snack; let them sit out the next period if they wish." },
            { b: "Never remark on the episode in front of other students." },
            { b: "The student walks back on their own — no escort down the hallway." },
            { b: "A counseling follow-up is offered, never required." },
          ],
        },
        {
          title: "Do not",
          kind: "dont",
          items: [
            { b: "Ask the student to describe or explain what happened." },
            { b: "Ask about, offer, or require any medication." },
            { b: "Share visit details with insurers or outside parties." },
          ],
        },
      ],
      note: "The counseling suite stays open. No appointment, no note from home.",
    },
  },
  {
    n: "№ 3",
    t: "Contagious emotion drills",
    d: "Desk-grouping and ventilation guidelines for shared labs and classrooms when an emotional signal ripples across nearby seats.",
    tag: "drill",
    sheet: {
      form: "FS-03",
      keep: "Lab door · homeroom binder",
      audience: "Lab and classroom teachers",
      lead: "Seating spacing and fresh air across shared lab benches.",
      sections: [
        {
          title: "Seating",
          kind: "bullets",
          items: [
            { b: "Rotate lab partners by draw each term. Seats are never assigned by carrier status." },
            { b: "Keep at least a metre of aisle between stations. Leave the door-side bench free for anyone who needs air." },
            { b: "A student who asks to move is moved quietly, without public announcement or comment." },
            { b: "Public boycotts, jokes or freezing out a classmate are conduct violations. Stop them on the spot." },
          ],
        },
        {
          title: "Ventilation",
          kind: "numbered",
          items: [
            { b: "Open windows and door five minutes before the bell." },
            { b: "Fume hoods and extraction on for every practical; check the flow tag." },
            { b: "If a signal ripples across seats: pause, ask everyone to step back two paces, open every window." },
            { b: "Take a two-minute stand-up break while the air clears, then resume the lesson. Never seal the room or march students out in a line." },
            { b: "Faulty vent? Call dispatch, ext. 214." },
          ],
        },
      ],
      note: "Run the drill twice a term. Frightened children usually arrive curious.",
    },
  },
  {
    n: "№ 4",
    t: "Talking to parents",
    d: "Structured call framework for counselors speaking with families after a first episode — plain words, no diagnoses.",
    tag: "script",
    sheet: {
      form: "FS-04",
      keep: "Counseling suite",
      audience: "Dr. C. Hoffmann · counselors",
      lead: "Four sentences for the call. Describe what was seen and what was done — nothing else.",
      sections: [
        {
          title: "Say",
          kind: "say",
          wide: true,
          items: [
            { h: "Open", b: "“This is [name] from counseling. [Student] is okay, and I wanted you to hear it from us first.”" },
            { h: "What happened", b: "“Today in class [Student] had a first floriation. It passed within a few minutes.”" },
            { h: "What we did", b: "“The room stayed calm, the window was opened, and [Student] rested in Room 114 (counseling suite) with water.”" },
            { h: "Close", b: "“[Student] is welcome in class tomorrow. You can reach me directly at ext. 114.”" },
          ],
        },
        {
          title: "Offer",
          kind: "bullets",
          items: [
            { b: "An optional counseling check-in. The family decides." },
            { b: "Outside partners — Open Root Center, Hyacinth League, Asklepios — or none at all." },
            { b: "Medication questions belong to a family clinician. We do not ask, recommend or require anything." },
          ],
        },
        {
          title: "Never say",
          kind: "dont",
          items: [
            { b: "Any diagnosis, label or prognosis — no “condition”, no “it will get worse”." },
            { b: "Names or details of other students." },
            { b: "Guesses about causes, or comparisons with siblings and other cases." },
            { b: "Anything you would not say with the student sitting beside you." },
          ],
        },
      ],
      note: "Counseling intake is kept strictly within the student health file.",
    },
  },
  {
    n: "№ 5",
    t: "Media & third-party inquiries",
    d: "District communications policy. All questions from local reporters, insurers, or outside organizations go strictly to the superintendent's office.",
    tag: "press",
    sheet: {
      form: "FS-05",
      keep: "Front desk · staff room",
      audience: "Every adult on campus",
      lead: "You do not talk to the press or to insurers. You redirect — kindly, and every time.",
      sections: [
        {
          title: "The only sentence",
          kind: "say",
          wide: true,
          items: [
            { h: "Say", b: "“I'm not the right person to answer that. The Office of the Superintendent handles all outside questions — I'll pass along your name and number.”" },
          ],
        },
        {
          title: "Applies to",
          kind: "bullets",
          items: [
            { b: "Reporters — print, radio, TV, online, student press." },
            { b: "Insurance agents and adjusters." },
            { b: "Researchers, advocacy groups, “just curious” callers." },
            { b: "At the door, by phone, by email, in the car park, on social media." },
          ],
        },
        {
          title: "Never",
          kind: "dont",
          items: [
            { b: "Confirm or deny that any student is, or is not, a carrier." },
            { b: "Hand over student rosters, attendance, or seating charts." },
            { b: "Speak “off the record” — even to someone you know." },
          ],
        },
        {
          title: "Then",
          kind: "numbered",
          wide: true,
          items: [
            { b: "Write down the name, organisation and time of the contact." },
            { b: "Send it to the Office of the Superintendent through dispatch, ext. 214, the same day." },
            { b: "Requests for student lists are declined in writing by the district. That is not your job." },
            { b: "A student approached outside the gates is not obliged to speak to anyone. Walk with them to the office." },
          ],
        },
      ],
      note: "Copies of the district's written refusals are available at the front office.",
    },
  },
  {
    n: "№ 6",
    t: "Substitutes & support staff",
    d: "Two-page briefing enclosed in the 7:50 a.m. substitute packet, with classroom intercom codes and direct counseling extensions.",
    tag: "quick",
    sheet: {
      form: "FS-06",
      keep: "7:50 a.m. substitute folder",
      audience: "Substitutes · support staff",
      lead: "You arrived this morning. Here is everything you need before the first bell.",
      sections: [
        {
          title: "7:50 a.m. — in order",
          kind: "numbered",
          wide: true,
          items: [
            { h: "Pick up the folder", b: "at the front desk." },
            { h: "Read the class sheet.", b: "It lists names only. No student's status is written anywhere in this packet — please don't ask for it." },
            { h: "Find the laminated 4-A card", b: "at the front of the homeroom binder." },
            { h: "If a student floriates:", b: "run Protocol 4-A, then use the codes below." },
          ],
        },
        {
          title: "Intercom codes",
          kind: "codes",
          wide: true,
          items: [
            { h: "ext. 214", b: "Dispatch — the district desk. Anything non-medical: facilities, a missing student, outside callers." },
            { h: "ext. 114", b: "Counseling office, Dr. Hoffmann. First call for any floriation." },
            { h: "code 4-A", b: "Silent call — no siren, no PA. Lift the handset, say “4-A, room [number]”, and stay with the class." },
          ],
        },
      ],
      note: "Sirens and PA announcements are for building evacuation only; always use silent code 4-A.",
    },
  },
];

const FACULTY: [string, string][] = [
  ["sophie", "Twelve modules built like first aid and civic history — rigorous, calm, and stripped of alarmism."],
  ["edward", "Focuses on pre-modern archival records and the quiet centuries, grounding historical study in primary medical and civic sources."],
  ["adrian", "Holds weekly office hours for first-year students seeking unhurried academic advising and course guidance."],
  ["severina", "Zero tolerance for sloppy lab logs, missed safety checks, or late excuses."],
  ["dante", "Military posture. Values endurance, breath control, and meeting the syllabus standard."],
  ["marco", "Focused on varsity metrics, split times, and strict team discipline on and off the track."],
  ["jonathan", "The conduct docket is thick, but his office is where incidents are resolved quietly."],
];

const CAMPUS_NOTES: [string, string, string][] = [
  ["Chemistry labs", "Dr. Severina Frost", "Extraction and cross-ventilation on every practical. Her logs track airflow and exhaust rates across every lab bench."],
  ["Track & gym", "Coach Marco", "Written training protocols: pacing, breath resets, a stop-the-session call any athlete may make. Any athlete whose flare blurs vision or breathing steps off the court immediately — handled on the bench just like asthma or heat exhaustion."],
  ["Conduct board", "Dean Jonathan", "Routine disputes and accidental flares are handled through confidential campus mediation — while harassment, physical threats, or assaults go straight to campus safety and local police."],
];

const FAQ = [
  ["Will my child be recorded on a registry?", "No. There is no registry. The 2012 student privacy resolution forbids school-held lists of carrier status. Insurance companies have asked. The answer has not changed."],
  ["Should my child take suppressants to attend class?", "That is a family decision with a clinician — never a condition of enrollment. Medication status is not shared with teachers."],
  ["What if another child is frightened?", "Classroom drills from Guide №3 run twice a term so students know what a flare looks like and how to step back calmly — familiarity replaces panic quickly."],
  ["Can I opt my child out of Floriation Studies?", "The module is part of the core health and civic sequence, like first aid. Written opt-out requests are reviewed individually by the district office with the family."],
  ["What if a student asks not to sit near a carrier out of fear or personal belief?", "The school moves the student's seat quietly, on request — without public announcement. What it will not tolerate is a public boycott, name-calling or freezing out a classmate. That is bullying under the conduct code, and it is stopped at once, whoever is doing it."],
  ["Can a student use the quiet room during sensory overload or when stopping suppressants?", "Yes. Walk in — no appointment, no note from home, no need to explain. Overload and the rough first weeks after stopping suppressants are both good reasons, and nobody is asked to restart anything in order to stay."],
];

const MODULES: [string, string][] = [
  ["I", "What a floriation is (and isn't)"],
  ["II", "The three laws, in plain words"],
  ["III", "First aid for first floriations"],
  ["IV", "Contagious emotion & rooms"],
  ["V", "Law, privacy & your rights"],
  ["VI", "History: the quiet centuries"],
];

const sheetText = (g: Guide) =>
  [
    `STAFF GUIDE ${g.n} — ${g.t}`,
    `Form ${g.sheet.form} · ${g.sheet.keep}`,
    "",
    g.sheet.lead,
    "",
    ...g.sheet.sections.flatMap((s) => [
      s.title.toUpperCase(),
      ...s.items.map((it, i) => {
        const mark = s.kind === "numbered" ? `${i + 1}.` : s.kind === "check" ? "[ ]" : s.kind === "dont" ? "×" : "•";
        return `${mark} ${it.h ? it.h + " " : ""}${it.b}`;
      }),
      "",
    ]),
    g.sheet.note,
  ].join("\n");

/* ───────────────────────── helpers ───────────────────────── */

type PersonT = NonNullable<ReturnType<typeof personById>>;

function Photo({ p, tone, className = "" }: { p: PersonT; tone: string; className?: string }) {
  return (
    <div className={`aspect-[3/4] overflow-hidden ${className}`}>
      <Portrait p={p} tone={tone} className="aspect-[3/4] h-full w-full object-cover object-top" />
    </div>
  );
}

/* ───────────────────────── page ───────────────────────── */

export default function Schools() {
  const sophie = personById("sophie")!;
  const martha = personById("martha")!;
  const clara = personById("clara")!;
  const facRef = useRef<HTMLDivElement>(null);

  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const openGuide = (i: number, el: HTMLElement) => {
    lastFocus.current = el;
    setOpenIdx(i);
  };
  const closeGuide = () => {
    setOpenIdx(null);
    setChecks({});
    lastFocus.current?.focus();
  };
  const step = (d: number) =>
    setOpenIdx((i) => (i === null ? i : (i + d + GUIDES.length) % GUIDES.length));

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeGuide();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    overlayRef.current?.scrollTo({ top: 0 });
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openIdx]);

  const copySheet = async (g: Guide) => {
    try {
      await navigator.clipboard.writeText(sheetText(g));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — ignore */
    }
  };

  const active = openIdx !== null ? GUIDES[openIdx] : null;

  const renderSection = (g: Guide, s: Section, si: number) => (
    <section key={s.title} className={s.wide ? "md:col-span-2" : ""}>
      <div className="flex items-center gap-3">
        <h4 className="font-mono2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#c2542e]">{s.title}</h4>
        <span className="h-px flex-1 border-t border-dashed border-[#22332c]/25" />
      </div>

      {s.kind === "numbered" && (
        <ol className={`mt-3.5 gap-x-8 gap-y-3 ${s.wide ? "grid md:grid-cols-2" : "space-y-3"}`}>
          {s.items.map((it, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-[#1d4a43] font-mono2 text-[10px] font-bold text-[#1d4a43]">
                {i + 1}
              </span>
              <p className="text-[14px] leading-snug text-[#22332c]/85">
                {it.h && <b className="font-merri text-[15px] text-[#22332c]">{it.h} </b>}
                {it.b}
              </p>
            </li>
          ))}
        </ol>
      )}

      {s.kind === "check" && (
        <ul className="mt-3.5 space-y-2.5">
          {s.items.map((it, i) => {
            const key = `${g.n}-${si}-${i}`;
            const on = !!checks[key];
            return (
              <li key={key}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={on}
                  onClick={() => setChecks((c) => ({ ...c, [key]: !c[key] }))}
                  className="flex w-full items-start gap-3 rounded-lg px-1 py-0.5 text-left transition hover:bg-[#1d4a43]/[0.05]"
                >
                  <span
                    className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-[6px] border-2 text-[13px] font-bold transition ${
                      on ? "border-[#1d4a43] bg-[#1d4a43] text-[#f2ead8]" : "border-[#22332c]/40 bg-white"
                    }`}
                  >
                    {on ? "✓" : ""}
                  </span>
                  <span className={`text-[14px] leading-snug text-[#22332c]/85 transition ${on ? "opacity-50" : ""}`}>
                    {it.h && <b className="font-merri text-[15px] text-[#22332c]">{it.h} </b>}
                    {it.b}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {s.kind === "bullets" && (
        <ul className="mt-3.5 space-y-2.5">
          {s.items.map((it, i) => (
            <li key={i} className="flex gap-3 text-[14px] leading-snug text-[#22332c]/85">
              <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-[#c2542e]" />
              <span>{it.b}</span>
            </li>
          ))}
        </ul>
      )}

      {s.kind === "dont" && (
        <ul className="mt-3.5 space-y-2.5">
          {s.items.map((it, i) => (
            <li key={i} className="flex gap-3 text-[14px] leading-snug text-[#22332c]/85">
              <span aria-hidden className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#c2542e] text-[12px] font-bold leading-none text-[#fbf7ec]">×</span>
              <span>{it.b}</span>
            </li>
          ))}
        </ul>
      )}

      {s.kind === "say" && (
        <ul className="mt-3.5 grid gap-2.5 md:grid-cols-2">
          {s.items.map((it, i) => (
            <li
              key={i}
              className={`rounded-xl bg-[#1d4a43]/[0.07] px-4 py-3 ${s.items.length === 1 ? "md:col-span-2" : ""}`}
            >
              {it.h && <div className="font-mono2 text-[9px] uppercase tracking-[0.25em] text-[#1d4a43]/70">{it.h}</div>}
              <p className="mt-1 font-fraunces text-[15.5px] italic leading-snug text-[#22332c]">{it.b}</p>
            </li>
          ))}
        </ul>
      )}

      {s.kind === "codes" && (
        <ul className="mt-3.5 divide-y divide-dashed divide-[#22332c]/20 rounded-xl border border-[#22332c]/20 bg-white/60">
          {s.items.map((it, i) => (
            <li key={i} className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-4 py-3">
              <span className="w-24 shrink-0 rounded-md bg-[#22332c] px-2.5 py-1.5 text-center font-mono2 text-[12px] font-bold text-[#ffd9a0]">
                {it.h}
              </span>
              <span className="min-w-[200px] flex-1 text-[14px] leading-snug text-[#22332c]/85">{it.b}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );

  return (
    <div className="min-h-screen bg-[#f2ead8] text-[#22332c]">
      <style>{`
        .fac-scroll::-webkit-scrollbar { height: 8px; }
        .fac-scroll::-webkit-scrollbar-track { background: rgba(34,51,44,0.12); border-radius: 8px; }
        .fac-scroll::-webkit-scrollbar-thumb { background: #c2542e; border-radius: 8px; }
        @keyframes sheetIn { from { opacity: 0; transform: translateY(16px) rotate(-0.6deg); } to { opacity: 1; transform: none; } }
        .sheet-in { animation: sheetIn .28s ease-out; }
        @media (prefers-reduced-motion: reduce) { .sheet-in { animation: none; } }
      `}</style>

      {/* district header */}
      <header className="sticky top-0 z-40 bg-[#1d4a43] text-[#f2ead8] shadow-[0_2px_14px_rgba(0,0,0,0.18)]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-8 gap-y-3 px-6 py-4">
          <div>
            <div className="font-mono2 text-[9px] uppercase tracking-[0.3em] text-[#f2ead8]/70">Department of Education</div>
            <div className="font-merri text-xl font-bold">
              Floriation-in-Schools <span className="font-normal opacity-80">· Staff &amp; Family Portal</span>
            </div>
          </div>
        </div>
      </header>

      <div className="bg-[#c2542e] px-6 py-1.5 text-center font-mono2 text-[10px] uppercase tracking-[0.25em] text-[#f2ead8]">
        BULLETIN · SPRING 2012 · PROTOCOL 4-A IN EFFECT ACROSS ALL DISTRICTS · REPRINT FREELY
      </div>

      {/* hero — the teacher login */}
      <section className="mx-auto max-w-[1200px] px-6 pb-14 pt-12">
        <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <div className="inline-block rounded-full bg-[#1d4a43] px-4 py-1.5 font-mono2 text-[10px] uppercase tracking-[0.25em] text-[#f2ead8]">
              you are signed in · M. LIND · homeroom 2-B
            </div>
            <h1 className="mt-5 font-merri text-[clamp(38px,5.5vw,72px)] font-black leading-[0.98] text-[#1d4a43]">
              When a child floriated in your classroom:
            </h1>
            <p className="mt-4 font-nunito text-[26px] font-bold text-[#c2542e]">Step one — breathe.</p>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[#22332c]/85">
              This manual is the full classroom response standard. It was drafted jointly by homeroom teachers, district counselors, and students who experienced their first floriation on campus. Keep it bookmarked, or open the single-sheet summary for your homeroom binder.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => document.getElementById("guides")?.scrollIntoView({ behavior: "smooth" })}
                className="rounded-full border-2 border-[#1d4a43]/40 px-7 py-3.5 font-bold transition hover:border-[#1d4a43]"
              >
                Open the binder guides ↓
              </button>
            </div>
          </div>

          {/* desk card */}
          <aside className="rounded-2xl border-2 border-[#22332c]/12 bg-[#fbf7ec] p-6 shadow-[0_10px_30px_rgba(34,51,44,0.08)]">
            <div className="font-mono2 text-[10px] uppercase tracking-[0.25em] text-[#22332c]/55">today's reminders</div>
            <ul className="mt-4 space-y-2">
              {[
                ["08:15", "Fire drill scheduled Thursday at 10:00. Review the distinction between evacuation alarms and Protocol 4-A de-escalation."],
                ["10:40", "Counselor Hoffmann's confidential intake box is mounted outside Room 114."],
                ["12:00", "Privacy reminder: prescription or suppressant status is never discussed during parent-teacher conferences."],
                ["15:30", "Laminated Protocol 4-A reference cards are available in the main office. One per classroom; do not remove from campus."],
              ].map(([t, body]) => (
                <li key={t as string} className="flex items-center gap-3 rounded-xl border border-[#22332c]/10 bg-white/70 px-3.5 py-2.5 font-nunito text-[14px] leading-snug">
                  <span className="mono-label shrink-0 rounded-full bg-[#c2542e]/12 px-2 py-1 text-[9px] text-[#c2542e]">{t as string}</span>
                  <span>{body}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-[#22332c]/10 pt-4 font-mono2 text-[10px] leading-relaxed text-[#22332c]/55">
              Counseling intake is logged separately from disciplinary files. Carrier status is protected medical data. District desk: ext. 214.
            </div>
          </aside>
        </div>
      </section>

      {/* protocol */}
      <section id="protocol" className="scroll-mt-24 bg-[#1d4a43] px-6 py-16 text-[#f2ead8]">
        <div className="mx-auto max-w-[1200px]">
          <div className="font-mono2 text-[10px] uppercase tracking-[0.3em] text-[#ffd9a0]">protocol 4-A · first floriation in class</div>
          <h2 className="mt-3 font-merri text-[clamp(32px,4.5vw,56px)] font-black leading-tight">Eight steps. In order. Under two minutes.</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROTOCOL.map((s) => (
              <article key={s.n} className="rounded-2xl border border-[#f2ead8]/15 bg-[#f2ead8]/[0.06] p-6 transition hover:bg-[#f2ead8]/[0.1]">
                <div className="font-mono2 text-[26px] font-bold text-[#ffd9a0]">{s.n}</div>
                <h3 className="mt-2 font-merri text-[19px] font-bold leading-snug">{s.t}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#f2ead8]/80">{s.d}</p>
              </article>
            ))}
          </div>

          <figure className="mt-14 flex max-w-3xl items-start gap-4">
            <span aria-hidden className="select-none font-merri text-[120px] font-black leading-[0.75] text-[#ffd9a0]">“</span>
            <div className="pt-2">
              <blockquote className="font-fraunces text-[clamp(20px,2.3vw,27px)] leading-snug text-[#f2ead8]">
                In that first minute, a room needs an adult who remembers the sequence — and a student who knows they are still welcome in class tomorrow.
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3 font-mono2 text-[10px] uppercase tracking-[0.25em] text-[#ffd9a0]">
                <span className="grid h-8 w-8 place-items-center rounded-full border border-[#ffd9a0]/60 text-[10px] tracking-normal">CH</span>
                Dr. Clara Hoffmann · School Counseling
              </figcaption>
            </div>
          </figure>
        </div>
      </section>

      {/* guides */}
      <section id="guides" className="mx-auto max-w-[1200px] scroll-mt-24 px-6 py-16">
        <div className="font-mono2 text-[10px] uppercase tracking-[0.3em] text-[#c2542e]">the methodical guides</div>
        <h2 className="mt-3 font-merri text-[clamp(30px,4vw,48px)] font-black text-[#1d4a43]">Everything in the binder, one page each.</h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#22332c]/75">
          Open any sheet to see it exactly as it sits in the laminated binder. Use ← → to leaf through them.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((g, i) => (
            <button
              key={g.n}
              type="button"
              aria-haspopup="dialog"
              onClick={(e) => openGuide(i, e.currentTarget)}
              className="group relative flex h-full flex-col rounded-xl border-2 border-[#22332c]/12 bg-[#fbf7ec] py-6 pl-12 pr-6 text-left transition hover:-translate-y-1 hover:border-[#c2542e]/50 hover:shadow-[0_14px_28px_rgba(34,51,44,0.10)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c2542e]"
            >
              {/* binder punch holes */}
              {["top-6", "top-1/2 -translate-y-1/2", "bottom-6"].map((pos) => (
                <span
                  key={pos}
                  aria-hidden
                  className={`absolute left-3.5 h-3.5 w-3.5 rounded-full border border-[#22332c]/25 bg-[#f2ead8] shadow-[inset_0_1px_3px_rgba(34,51,44,0.25)] ${pos}`}
                />
              ))}
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono2 text-[11px] font-bold tracking-widest text-[#c2542e]">STAFF GUIDE {g.n}</span>
                <span className="rounded-full bg-[#1d4a43]/10 px-2.5 py-1 font-mono2 text-[8.5px] uppercase tracking-[0.2em] text-[#1d4a43]">{g.tag}</span>
              </div>
              <h3 className="mt-3 font-merri text-[20px] font-bold leading-snug text-[#22332c]">{g.t}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#22332c]/75">{g.d}</p>
              <div className="mt-auto flex items-center justify-between pt-5 font-mono2 text-[10px] uppercase tracking-[0.25em] text-[#22332c]/50 transition group-hover:text-[#c2542e]">
                <span>open the sheet</span>
                <span aria-hidden className="transition group-hover:translate-x-1">→</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* binder sheet modal */}
      {active && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#14221c]/80 backdrop-blur-sm"
          onClick={closeGuide}
          role="presentation"
        >
          <div className="flex min-h-full items-center justify-center p-3 sm:p-8">
            <div
              key={active.n}
              role="dialog"
              aria-modal="true"
              aria-labelledby="sheet-title"
              onClick={(e) => e.stopPropagation()}
              className="sheet-in relative w-full max-w-[820px] rounded-[26px] bg-white/55 p-2.5 shadow-[0_30px_80px_rgba(0,0,0,0.45)] ring-1 ring-white/60"
            >
              <div className="relative overflow-hidden rounded-[18px] bg-[#fbf7ec]">
                {/* laminate glare */}
                <div aria-hidden className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(115deg,rgba(255,255,255,0.38)_0%,rgba(255,255,255,0)_28%,rgba(255,255,255,0)_70%,rgba(255,255,255,0.18)_100%)]" />
                {/* punch holes */}
                {["top-[14%]", "top-1/2 -translate-y-1/2", "bottom-[14%]"].map((pos) => (
                  <span
                    key={pos}
                    aria-hidden
                    className={`absolute left-4 hidden h-5 w-5 rounded-full bg-[#14221c]/80 shadow-[inset_0_2px_5px_rgba(0,0,0,0.6)] md:block ${pos}`}
                  />
                ))}

                {/* form header band */}
                <div className="flex items-center justify-between gap-3 bg-[#1d4a43] px-6 py-3 text-[#f2ead8] md:pl-14">
                  <div className="font-mono2 text-[9.5px] uppercase tracking-[0.28em] text-[#f2ead8]/80">
                    Floriation-in-Schools · Staff Guide {active.n} · laminated binder sheet
                  </div>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={closeGuide}
                    aria-label="Close sheet"
                    className="relative z-20 shrink-0 rounded-full border border-[#f2ead8]/40 px-3 py-1 font-mono2 text-[10px] uppercase tracking-[0.2em] transition hover:bg-[#f2ead8] hover:text-[#1d4a43]"
                  >
                    Close ✕
                  </button>
                </div>

                <div className="px-6 pb-6 pt-6 md:pl-14 md:pr-8">
                  {/* form fields */}
                  <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-[#22332c]/25 bg-[#22332c]/25 sm:grid-cols-4">
                    {[
                      ["Form", active.sheet.form],
                      ["Kept in", active.sheet.keep],
                      ["For", active.sheet.audience],
                      ["Revised", "03 / 2012"],
                    ].map(([k, v]) => (
                      <div key={k} className="bg-[#fbf7ec] px-3 py-2">
                        <dt className="font-mono2 text-[8.5px] uppercase tracking-[0.25em] text-[#22332c]/50">{k}</dt>
                        <dd className="mt-0.5 text-[13px] font-semibold leading-tight text-[#22332c]">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 flex items-start justify-between gap-4">
                    <div>
                      <h3 id="sheet-title" className="font-merri text-[clamp(24px,3.2vw,34px)] font-black leading-tight text-[#1d4a43]">
                        {active.t}
                      </h3>
                      <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-[#22332c]/75">{active.sheet.lead}</p>
                    </div>
                    <span
                      aria-hidden
                      className="mt-1 hidden shrink-0 rotate-[6deg] rounded border-2 border-[#c2542e]/70 px-2.5 py-1 font-mono2 text-[9px] uppercase tracking-[0.25em] text-[#c2542e]/80 sm:block"
                    >
                      reprint<br />freely
                    </span>
                  </div>

                  <div className="mt-6 grid gap-x-10 gap-y-7 md:grid-cols-2">
                    {active.sheet.sections.map((s, si) => renderSection(active, s, si))}
                  </div>

                  <p className="mt-7 rounded-xl border border-dashed border-[#22332c]/30 bg-white/50 px-4 py-3 text-[13px] leading-relaxed text-[#22332c]/75">
                    <span className="mr-2 font-mono2 text-[9.5px] uppercase tracking-[0.25em] text-[#c2542e]">note</span>
                    {active.sheet.note}
                  </p>

                  {/* sheet footer */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#22332c]/15 pt-4">
                    <span className="font-mono2 text-[9.5px] uppercase tracking-[0.25em] text-[#22332c]/50">
                      sheet {(openIdx ?? 0) + 1} of {GUIDES.length} · for school district internal & family reference only
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => step(-1)}
                        className="rounded-full border-2 border-[#22332c]/20 px-4 py-1.5 text-[12px] font-bold transition hover:border-[#c2542e] hover:text-[#c2542e]"
                      >
                        ← Prev
                      </button>
                      <button
                        type="button"
                        onClick={() => step(1)}
                        className="rounded-full border-2 border-[#22332c]/20 px-4 py-1.5 text-[12px] font-bold transition hover:border-[#c2542e] hover:text-[#c2542e]"
                      >
                        Next →
                      </button>
                      <button
                        type="button"
                        onClick={() => copySheet(active)}
                        className="rounded-full bg-[#1d4a43] px-4 py-1.5 text-[12px] font-bold text-[#f2ead8] transition hover:brightness-110"
                      >
                        {copied ? "Copied ✓" : "Copy text"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* curriculum + counseling */}
      <section className="bg-[#e7dcc2] px-6 py-16">
        <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-2">
          <div id="curriculum" className="scroll-mt-24">
            <div className="font-mono2 text-[10px] uppercase tracking-[0.3em] text-[#c2542e]">accredited 2012 · floriation studies</div>
            <h2 className="mt-3 font-merri text-[34px] font-black leading-tight text-[#1d4a43]">Twelve modules alongside health and civic history.</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-[#22332c]/85">
              Designed in partnership with <b>Dr. Sophie Laurent</b>, Chair of Floriation Studies — twelve foundational modules taught alongside health and civic history. Gifted and non-gifted students attend together; the final unit covers interpersonal boundaries and consent.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 text-[13px] sm:grid-cols-2">
              {MODULES.map(([r, m]) => (
                <div key={r} className="flex items-center gap-3 rounded-xl border border-[#22332c]/12 bg-[#fbf7ec] px-4 py-3 font-semibold">
                  <span className="w-6 shrink-0 font-mono2 text-[11px] font-bold text-[#c2542e]">{r}</span>
                  <span>{m}</span>
                </div>
              ))}
            </div>
          </div>

          <div id="counseling" className="scroll-mt-24">
            <div className="font-mono2 text-[10px] uppercase tracking-[0.3em] text-[#c2542e]">the counselor corner</div>
            <h2 className="mt-3 font-merri text-[34px] font-black leading-tight text-[#1d4a43]">The referral flow, and who catches it.</h2>
            <div className="relative mt-6 space-y-3 before:absolute before:bottom-8 before:left-[35px] before:top-8 before:border-l-2 before:border-dashed before:border-[#22332c]/30">
              {[
                ["Teacher", "files the quiet note", "#c2542e"],
                ["Counselor (Dr. Hoffmann)", "calls home, opens the care file", "#1d4a43"],
                ["Floriation Studies coach", "weekly control practice, opt-in", "#7a5a2e"],
                ["Outside partners", "Open Root Center · Hyacinth League · Asklepios — the family chooses", "#22332c"],
              ].map(([a, b, c], i) => (
                <div key={a} className="relative flex items-center gap-4 rounded-2xl border-2 border-[#22332c]/10 bg-[#fbf7ec] p-4">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full font-mono2 text-[13px] font-bold text-[#fbf7ec]" style={{ background: c as string }}>
                    {i + 1}
                  </div>
                  <div>
                    <b className="text-[15px]">{a}</b>
                    <div className="text-[13px] text-[#22332c]/70">{b}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* school circuit — its own band */}
      <section className="bg-[#f2ead8] px-6 py-14">
        <div className="mx-auto max-w-[1200px]">
          <div className="font-mono2 text-[10px] uppercase tracking-[0.3em] text-[#c2542e]">high school · pilot campus contacts</div>
          <h2 className="mt-3 font-merri text-[clamp(26px,3.4vw,38px)] font-black leading-tight text-[#1d4a43]">Protocol 4-A campus coordinators.</h2>
          <div className="mt-8 grid items-stretch gap-5 md:grid-cols-2">
            {[
              { p: martha, q: "When the adults keep their voice level, the panic passes before anyone reaches for a phone.", tag: "Homeroom 2-B" },
              { p: clara, q: "They're sixteen and overwhelmed. They need a quiet chair, a glass of water, and a light hand with the paperwork.", tag: "Room 114 · ext. 114" },
            ].map(({ p, q, tag }) => (
              <article key={p.slug} className="grid grid-cols-[112px_1fr] items-stretch gap-5 rounded-[22px] border-2 border-[#22332c]/12 bg-[#fbf7ec] p-4 sm:grid-cols-[148px_1fr]">
                <Photo p={p} tone="#ffd9a0" className="w-full self-start rounded-2xl" />
                <div className="flex flex-col py-1">
                  <div className="font-fraunces text-[19px] font-black leading-tight text-[#22332c]">{p.name}</div>
                  <div className="mono-label mt-1.5 text-[9.5px] text-[#c2542e]">{p.role}</div>
                  <p className="mt-3 font-nunito text-[13.5px] italic leading-relaxed text-[#22332c]/70">“{q}”</p>
                  <div className="mt-auto pt-4">
                    <span className="inline-block rounded-full bg-[#1d4a43]/10 px-3 py-1 font-mono2 text-[9px] uppercase tracking-[0.2em] text-[#1d4a43]">{tag}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* university faculty — its own band, horizontal album */}
      <section className="bg-[#e7dcc2] px-6 py-14">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono2 text-[10px] uppercase tracking-[0.3em] text-[#c2542e]">university faculty · floriation &amp; campus board</div>
              <h2 className="mt-3 font-merri text-[clamp(26px,3.4vw,38px)] font-black leading-tight text-[#1d4a43]">The people who teach the quiet centuries.</h2>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => facRef.current?.scrollBy({ left: -272, behavior: "smooth" })} aria-label="scroll faculty left" className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#22332c]/20 font-bold text-[#22332c] transition hover:border-[#c2542e] hover:text-[#c2542e]">←</button>
              <button type="button" onClick={() => facRef.current?.scrollBy({ left: 272, behavior: "smooth" })} aria-label="scroll faculty right" className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#22332c]/20 font-bold text-[#22332c] transition hover:border-[#c2542e] hover:text-[#c2542e]">→</button>
            </div>
          </div>

          <p className="mt-5 max-w-3xl text-[16px] leading-relaxed text-[#22332c]/85">
            At the university the audience is adult: students who make their own medical decisions, many of them carriers. The department and the campus are built around that — students make their own medical decisions and are never required to disclose status to attend classes.
          </p>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {CAMPUS_NOTES.map(([area, who, text]) => (
              <div key={area} className="rounded-2xl border border-[#22332c]/12 bg-[#f2ead8]/70 px-5 py-4">
                <div className="font-mono2 text-[9.5px] uppercase tracking-[0.25em] text-[#c2542e]">{area}</div>
                <div className="mt-1 font-merri text-[15px] font-bold text-[#1d4a43]">{who}</div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#22332c]/75">{text}</p>
              </div>
            ))}
          </div>

          <div ref={facRef} className="fac-scroll mt-8 flex gap-4 overflow-x-auto pb-3" style={{ scrollbarWidth: "thin", scrollbarColor: "#c2542e rgba(34,51,44,0.12)" }}>
            {FACULTY.map(([slug, line]) => {
              const p = personById(slug)!;
              return (
                <article key={slug} className="flex w-64 shrink-0 flex-col rounded-2xl border-2 border-[#22332c]/12 bg-[#fbf7ec] p-3">
                  <Photo p={p} tone="#1d4a43" className="w-full rounded-xl" />
                  <div className="flex flex-1 flex-col px-1 pb-1 pt-3">
                    <div className="font-fraunces text-[15px] font-black leading-tight text-[#22332c]">{p.name}</div>
                    <div className="mono-label mt-1 text-[9px] text-[#c2542e]">{p.role}</div>
                    <p className="mt-auto pt-2.5 text-[12.5px] leading-relaxed text-[#22332c]/70">{line}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-[#f2ead8] px-6 py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="font-mono2 text-[10px] uppercase tracking-[0.3em] text-[#c2542e]">parents' desk</div>
          <h2 className="mt-3 font-merri text-[clamp(30px,4vw,48px)] font-black text-[#1d4a43]">The six questions we hear every week.</h2>
          <div className="mt-8 grid items-start gap-4 md:grid-cols-2">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group rounded-2xl border-2 border-[#22332c]/12 bg-[#fbf7ec] p-5 transition open:border-[#1d4a43]/35 open:shadow-[0_8px_22px_rgba(34,51,44,0.07)]">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-merri text-[18px] font-bold leading-snug text-[#22332c] marker:hidden [&::-webkit-details-marker]:hidden">
                  <span>{q}</span>
                  <span aria-hidden className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-[#c2542e]/50 font-nunito text-[18px] leading-none text-[#c2542e] transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-[#22332c]/80">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* on the record */}
      <section id="press" className="scroll-mt-24 bg-[#e7dcc2] px-6 py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="font-mono2 text-[10px] uppercase tracking-[0.3em] text-[#c2542e]">on the record</div>
          <h2 className="mt-3 font-merri text-[clamp(30px,4vw,48px)] font-black text-[#1d4a43]">Not everyone agrees with 4-A.</h2>

          <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-8">
            <figure className="relative flex flex-col rounded-sm bg-[#fbf7ec] px-7 pb-6 pt-9 shadow-[0_14px_30px_rgba(34,51,44,0.14)] md:-rotate-[0.8deg]">
              <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 bg-[#ffd9a0]/80 shadow-sm" />
              <span className="inline-block self-start rounded-full bg-[#c2542e]/12 px-3 py-1 font-mono2 text-[9px] uppercase tracking-[0.25em] text-[#c2542e]">for · clear rules</span>
              <span aria-hidden className="mt-3 select-none font-merri text-[64px] font-black leading-[0.6] text-[#c2542e]/70">“</span>
              <blockquote className="mt-2 font-merri text-[19px] leading-snug text-[#22332c]">
                Predictable campus rules and bag checks protect everyone. Students and parents deserve to know what risks are in the room.
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3 pt-6">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#c2542e] font-mono2 text-[11px] font-bold text-[#fbf7ec]">JS</span>
                <span className="font-mono2 text-[10px] uppercase leading-relaxed tracking-widest text-[#22332c]/60">
                  Julian Sterling<br />Student Council · Clear Mind Youth Chapter
                </span>
              </figcaption>
            </figure>

            <figure className="relative flex flex-col rounded-sm bg-[#fbf7ec] px-7 pb-6 pt-9 shadow-[0_14px_30px_rgba(34,51,44,0.14)] md:rotate-[0.8deg]">
              <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2 bg-[#1d4a43]/35 shadow-sm" />
              <span className="inline-block self-start rounded-full bg-[#1d4a43]/12 px-3 py-1 font-mono2 text-[9px] uppercase tracking-[0.25em] text-[#1d4a43]">against · pressure to medicate</span>
              <span aria-hidden className="mt-3 select-none font-merri text-[64px] font-black leading-[0.6] text-[#1d4a43]/70">“</span>
              <blockquote className="mt-2 font-merri text-[19px] leading-snug text-[#22332c]">
                Pressuring a sixteen-year-old onto blockers so adults feel more comfortable serves adult convenience, never student safety.
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3 pt-6">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#1d4a43] font-mono2 text-[11px] font-bold text-[#fbf7ec]">SL</span>
                <span className="font-mono2 text-[10px] uppercase leading-relaxed tracking-widest text-[#22332c]/60">
                  {sophie.name}<br />Floriation Studies
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-2xl border-2 border-dashed border-[#22332c]/25 px-6 py-5">
            <div className="max-w-3xl">
              <div className="font-mono2 text-[9.5px] uppercase tracking-[0.25em] text-[#22332c]/50">district response</div>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#22332c]/80">
                The district's position: the 2012 privacy resolution stands. Carrier status is medical information. Insurance audits requesting student lists are declined in writing — copies are available at the front office.
              </p>
            </div>
            <span aria-hidden className="-rotate-6 rounded border-2 border-[#c2542e] px-3 py-1.5 font-mono2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#c2542e]">
              resolution stands
            </span>
          </div>
        </div>
      </section>

      <footer className="bg-[#22332c] px-6 py-7 text-center font-mono2 text-[10px] uppercase tracking-[0.25em] text-[#f2ead8]/60">
        Department of Education · Floriation-in-Schools · protocol 4-A · reprint freely · for school district internal & family reference only
      </footer>
    </div>
  );
}
