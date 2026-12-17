import { ReactNode, useCallback, useEffect, useRef, useState } from "react";

/* ───────────────────────── data ───────────────────────── */

const VOWS = [
  "I will not feed the flower with feeling.",
  "I will not enter a room that glows.",
  "I will not name my fear as a gift.",
  "I will not let another mind lean on mine.",
  "I will keep silence where the garden calls.",
  "I will turn my face from the flower.",
  "I will keep the mind a locked room, and the key in my own hand.",
];
const VOWS_LEFT = 4;

const SIGNS = [
  "A colleague who is suddenly very easy to agree with",
  "A warmth in the room that no one can account for",
  "A paper you signed and cannot explain",
  "A friend who ‘just knows’ what you were going to say",
  "A sleep too deep after an afternoon of company",
  "A calm you did not choose",
  "A trust that arrived in minutes, and left when they did",
];

/* U = Unmarked · B = Burdened · H = the Hall · A = all members */
type Aud = "U" | "B" | "H" | "A";
type Pamphlet = {
  num: string;
  title: string;
  kicker?: string;
  aud: Aud;
  foot: string;
  lines?: string[];
  defs?: [string, string][];
};

const AUD_LABEL: Record<Aud, string> = { U: "Unmarked", B: "Burdened", H: "The Hall", A: "All members" };
const ROLE_AUD: Aud[] = ["U", "B"];
const CHECKLIST_NUM = "07";

const PAMPHLETS: Pamphlet[] = [
  {
    num: "01",
    title: "The Three-Pace Rule",
    aud: "U",
    foot: "count the paces; the count is yours",
    lines: [
      "Warmth travels at arm’s length, and a little further. Keep three paces between yourself and any person whose mood arrived before their words.",
      "No held eye contact. No shared cup. No hand on the arm.",
      "If the room is too small for the rule, the room has already decided for you: take the door you came in by.",
    ],
  },
  {
    num: "02",
    title: "Words of the Order",
    kicker: "a pocket glossary",
    aud: "A",
    foot: "use these words; the street’s words are softer than the thing",
    defs: [
      ["Flor", "What the street calls floriation. A flower grown in a mind and fed with feeling."],
      ["The Heat", "The pressure a flare puts out. Others feel it before the carrier does."],
      ["Hothouse pull", "The draw of a warm room: the wish to stay, to agree, to sit closer."],
      ["Borrowed warmth", "A mood that arrived from another person. It leaves when they leave."],
      ["The Unmarked", "Those who carry no flower."],
      ["The Burdened", "Carriers who have taken the vow of containment."],
    ],
    lines: ["You will hear the street say “gifted”. The hall has no use for the word."],
  },
  {
    num: "03",
    title: "The Paper Rule",
    aud: "U",
    foot: "the pen stays in the pocket until morning",
    lines: [
      "Paper outlives the mood it was signed in. Banks, registries, notaries and courtrooms are rooms where warmth is cheap and a signature lasts for years.",
      "Before any signature, ask the three questions of the gate: did the feeling arrive before the reason, does it fade when the person leaves, would I decide differently tomorrow, alone.",
      "One yes is enough. Put the pen down, take the copy, go. One night is the whole price.",
    ],
  },
  {
    num: "04",
    title: "Borrowed Warmth in Closed Rooms",
    aud: "U",
    foot: "return it to the room; it was never yours",
    lines: [
      "A closed room keeps what is put into it. If the warmth has no source you can point to, treat it as borrowed: it will ask for something before the hour is out.",
      "Open a window. Change your seat. Turn your face to the coldest wall.",
      "Sign nothing while the room is warm. Come back in the morning, alone.",
    ],
  },
  {
    num: "05",
    title: "The First Minute of the Flare",
    aud: "B",
    foot: "know your minute; it is shorter than you think",
    lines: [
      "Every flare announces itself: heat under the ribs, tingling in the fingertips, a pulse in the throat, a sudden tide of tenderness or dread.",
      "Learn the order in which yours arrives. The first minute is the only minute in which the hand can still reach the lock.",
      "After the first minute the Heat belongs to the room.",
    ],
  },
  {
    num: "06",
    title: "The Private Ledger",
    aud: "B",
    foot: "the ledger is read by one person",
    lines: [
      "Keep one book, by hand, never in a telephone. Record each trigger: a face, a song, a quarrel, an hour of the day.",
      "Write the trigger, the place, the minute it began, and the count it took to close. Read the book on Sunday, aloud, alone.",
      "A named trigger loses half its weight. An unnamed one picks the hour for you.",
    ],
  },
  {
    num: "07",
    title: "Seven Signs Someone Is Leaning on Your Mind",
    aud: "U",
    foot: "leave the room first, think second",
  },
  {
    num: "08",
    title: "The Count of Six",
    aud: "B",
    foot: "the breath drill is kept under The Practice",
    lines: [
      "Six in, six out. Hands still on the knees, eyes on one point; a mark on the wall will do.",
      "Repeat until the Heat has passed, never fewer than six rounds. Give the last breath its full count.",
      "Practised daily, the count is already running when the flare begins.",
    ],
  },
  {
    num: "09",
    title: "Sleep Without Dreams",
    aud: "B",
    foot: "even sleep is the first report of a held lock",
    lines: [
      "Around the fifth week of unmedicated discipline many members sleep evenly and wake with nothing carried over.",
      "Family will see the quiet and ask what was done to you. Answer once, briefly, and return to your evening.",
      "If the dreams come back with heat in them, the lock has loosened: return to the first minute and the ledger.",
    ],
  },
  {
    num: "10",
    title: "Words for the Family",
    aud: "A",
    foot: "three sentences; then change the subject",
    lines: [
      "People who love you will ask. Give them three sentences: I am well. I keep a discipline. I will tell you when there is something to tell.",
      "Leave the hall outside the kitchen. Leave the roll outside the conversation.",
      "Their worry is real and it is theirs to carry. Your sleep is yours.",
    ],
  },
  {
    num: "11",
    title: "Protocol of the Evening Hall",
    aud: "H",
    foot: "the hall opens at 20:00 and releases you the same evening",
    lines: [
      "Arrive by appointment, after your work. Leave your day on the rail with your coat.",
      "No telephones on the floor. No speaking after the count, until the door is shut behind you.",
      "Leave in silence, by the side door. Walk part of the way home alone: the cold air settles what the hall has opened.",
    ],
  },
  {
    num: "12",
    title: "The Sponsor’s Duty",
    aud: "H",
    foot: "you vouch with your own place on the roll",
    lines: [
      "A sponsor answers for one petitioner at a time. One question a week, answered in writing when the answer is long.",
      "The sponsor walks the first thirty days beside the newcomer, holds the weekly check-in, and signs the probation sheet on day thirty.",
      "If the newcomer flares inside the assembly, the sponsor’s name leaves the roll for one quarter.",
    ],
  },
  {
    num: "13",
    title: "On Suspension",
    aud: "H",
    foot: "the rule guards the room; the room guards every member in it",
    lines: [
      "Any unguarded flare inside the assembly results in immediate suspension. The rule has no second reading.",
      "The suspended member leaves by the side door, with their coat, and says nothing. Their sponsor is told the same night.",
      "After thirty days the member may petition again: in writing, one page, in their own hand.",
    ],
  },
  {
    num: "14",
    title: "Pocket Memo for Newcomers",
    kicker: "On uninvited gentleness",
    aud: "A",
    foot: "keep it in your coat; pass it only to someone you would sponsor",
    lines: [
      "“Do not let a stranger be gentle with your mind.”",
      "Kindness that arrives without an address is the oldest opening there is. Accept the coat; refuse the warmth.",
      "In your first thirty days, speak of the flower outside the hall to no one. Bring one question a week to your sponsor.",
    ],
  },
];

type Step = [string, string];
type Discipline = {
  num: string;
  title: string;
  who: string;
  state: string;
  protects: string;
  lead: string;
  rules: string[];
  steps: Step[];
  reads: string[];
  foot: string;
};

const DISCIPLINES: Discipline[] = [
  {
    num: "I",
    title: "Cognitive Defense",
    who: "the Unmarked · ordinary mind",
    state: "I am Unmarked",
    protects: "Protection from borrowed warmth and induced trust.",
    lead:
      "You carry no flower, and you owe no one your feelings. This discipline trains you to notice a mood that was handed to you, and to refuse it before it becomes a decision.",
    rules: [
      "Moods that arrive before words belong to someone else.",
      "Three paces at all times. No shared cups. No held eye contact.",
      "No signatures, payments, promises or verdicts on a warm afternoon.",
      "If the room glows, you are already late: take the door.",
    ],
    steps: [
      ["Name it", "Warmth with no source. Trust that arrives within minutes. A pull to agree. Say it inwardly, plainly: this is borrowed."],
      ["Break contact", "Keep the rule of distance: three paces, no held eye contact, no shared cup or touch. Leave on a pretext. A cold draft is clearer than a kind word."],
      ["Sign nothing", "No signatures, payments, promises or verdicts under a borrowed feeling. Wait one night. Decide only in a room that is yours."],
    ],
    reads: ["01", "03", "04", "07"],
    foot: "The test: if the feeling leaves when the person leaves, it was never yours.",
  },
  {
    num: "II",
    title: "Containment Without Chemistry",
    who: "the Burdened · carriers of the flower",
    state: "I carry the flower",
    protects: "Restraint of flares without pills or chemistry.",
    lead:
      "You carry the flower, and you are tired of it. This discipline teaches you to hear the flare before it breaks, and to keep the Heat under lock in ordinary life: at home, at work, on the street.",
    rules: [
      "The flare always announces itself. Learn the first minute of yours.",
      "Six in, six out. Hands still, attention on one point.",
      "Name every trigger in the private ledger, before it names you.",
      "Daily practice outranks any clinic. The lock is turned by hand, every day.",
    ],
    steps: [
      ["Read the precursor", "Heat under the ribs. Tingling in the fingertips. A pulse in the throat. A sudden tide of tenderness or dread. Learn your body’s first minute: every flare has one."],
      ["Intercept the trigger", "Keep a private ledger of what opens you: a face, a song, a quarrel. Name the trigger, step back, slow the breath to a count of six."],
      ["Turn the lock", "Hands still, attention on one point, a fixed count, then silence until the heat has passed. Practised daily, the hand turns the lock on its own."],
    ],
    reads: ["05", "06", "08", "09"],
    foot: "No monthly prescription. No entry in your medical file. Only the lock, and the hand that turns it.",
  },
];

const ASSEMBLY = [
  ["ADMISSION", "By written petition or sponsor only · no walk-ins", "Closed Roll"],
  ["DRILLS", "Evening sessions in trigger containment & cognitive resistance", "Tue & Thu · 20:00"],
  ["PROBATION", "Thirty days of unmedicated restraint in daily life (weekly check-ins)", "30 Days"],
  ["THE RULE", "Any unguarded flare inside the assembly results in immediate suspension", "Zero Tolerance"],
] as [string, string, string][];

type RecordEntry = { no: string; date: string; by: string; disc: string; text: string; note?: string };
const RECORDS: RecordEntry[] = [
  {
    no: "01",
    date: "Entered Thu 16 Aug 2012",
    by: "Unattributed",
    disc: "I",
    text:
      "Tue 14 Aug, 10:40, bank counter: warmth in the room with no visible source. Agreement arrived before any words did. Tue 14 Aug, 15:10, courthouse registry: the same. Left both rooms before signing. The papers remain unsigned. The feeling left within one block, on the cold steps.",
  },
  {
    no: "02",
    date: "Entered Thu 6 Sep 2012",
    by: "Sister M.",
    disc: "II",
    text:
      "Fifth week of even, dreamless sleep. No heat at night, no tide in the morning. My sister has begun asking whether something was done to me. I did not answer. The drill was held nightly at the count of six.",
    note: "Speaker’s note: let her ask. Say nothing.",
  },
  {
    no: "03",
    date: "Entered Tue 18 Sep 2012",
    by: "Brother T.",
    disc: "II",
    text:
      "The monthly prescription was refused at the counter today. Four months unmedicated, drills held nightly. Two flares in the period, both caught in the first minute. The lock holds. The hand that turns it is my own.",
    note: "Roll entry made. Sponsor informed.",
  },
];

const TABS = ["The Vows", "The Practice", "The Assembly", "The Wall", "Pamphlets"];

const EYEBROW = "text-[9px] uppercase tracking-[0.42em] text-[#E85D3F]";
const H2 = "mt-3 font-oswald font-bold text-[clamp(38px,6vw,64px)] uppercase leading-none";

/* ───────────────────────── small helpers ───────────────────────── */

function Head({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div>
      <div className={EYEBROW}>{eyebrow}</div>
      <h2 className={H2}>{title}</h2>
      {children && <p className="mt-4 max-w-xl text-[12px] leading-[1.95] text-white/55">{children}</p>}
    </div>
  );
}

function Modal({ open, onClose, labelId, children }: { open: boolean; onClose: () => void; labelId: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.querySelector<HTMLElement>("input, textarea")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !ref.current) return;
      const f = ref.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input, textarea, [href], [tabindex]:not([tabindex="-1"])'
      );
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus();
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelId}
        className="av-fade relative max-h-[92vh] w-full max-w-lg overflow-y-auto bg-[#E8E3DA] p-8 text-[#17110C] shadow-[8px_8px_0_#E85D3F] md:p-10"
      >
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 grid h-8 w-8 place-items-center text-[16px] text-[#17110C]/60 hover:text-[#E85D3F]">
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}

/* ───────────────────────── petition (modal) ───────────────────────── */

function PetitionForm({ onClose, initialPath }: { onClose: () => void; initialPath: string }) {
  const [name, setName] = useState("");
  const [sponsor, setSponsor] = useState("");
  const [path, setPath] = useState(initialPath);
  const [text, setText] = useState("");
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);
  const nameOk = name.trim().length >= 2;
  const textOk = text.trim().length >= 20;
  const line = "w-full border-b bg-transparent py-2.5 font-mono2 text-[13px] text-[#17110C] outline-none placeholder:text-[#17110C]/35 focus:border-[#E85D3F]";

  if (sent) {
    return (
      <div>
        <div id="petition-title" className="font-oswald text-[28px] font-bold uppercase leading-none">Petition received</div>
        <p className="mt-5 text-[13px] leading-[1.9] text-[#17110C]/75">
          The roll is closed; petitions are read in order. If a place opens, you will be written to. Do not call. Do not come unannounced.
        </p>
        <button type="button" onClick={onClose} className="mt-7 w-full bg-[#17110C] py-3.5 font-oswald text-[15px] font-bold uppercase tracking-[0.25em] text-[#E8E3DA] transition hover:bg-[#E85D3F]">
          Close
        </button>
      </div>
    );
  }
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setTried(true);
        if (nameOk && textOk) setSent(true);
      }}
    >
      <div className={EYEBROW}>closed roll · by petition or sponsor</div>
      <h3 id="petition-title" className="mt-2 font-oswald text-[34px] font-bold uppercase leading-none">Petition for entry</h3>
      <p className="mt-3 text-[12px] leading-[1.85] text-[#17110C]/60">Give it in writing. You keep your work, your home and your name.</p>
      <label className="mt-7 block text-[10px] uppercase tracking-[0.3em] text-[#17110C]/55">Name or initials</label>
      <input value={name} onChange={(e) => setName(e.target.value)} aria-invalid={tried && !nameOk} className={`${line} ${tried && !nameOk ? "border-[#E85D3F]" : "border-[#17110C]/35"}`} />
      <label className="mt-5 block text-[10px] uppercase tracking-[0.3em] text-[#17110C]/55">Sponsor (if you have one)</label>
      <input value={sponsor} onChange={(e) => setSponsor(e.target.value)} className={`${line} border-[#17110C]/35`} />
      <div className="mt-5 text-[10px] uppercase tracking-[0.3em] text-[#17110C]/55">Discipline</div>
      <div className="mt-2 flex flex-wrap gap-2">
        {[
          ["I", "I · Unmarked"],
          ["II", "II · Burdened"],
          ["I + II", "Both"],
        ].map(([v, l]) => (
          <button
            key={v}
            type="button"
            aria-pressed={path === v}
            onClick={() => setPath(v)}
            className={`border px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] transition ${path === v ? "border-[#E85D3F] bg-[#E85D3F] text-[#E8E3DA]" : "border-[#17110C]/30 hover:border-[#17110C]"}`}
          >
            {l}
          </button>
        ))}
      </div>
      <label className="mt-5 block text-[10px] uppercase tracking-[0.3em] text-[#17110C]/55">Why you are petitioning</label>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        aria-invalid={tried && !textOk}
        placeholder="In your own words. What did you lose, or what are you afraid to lose?"
        className={`mt-1 w-full resize-none border bg-transparent p-3 font-mono2 text-[13px] text-[#17110C] outline-none placeholder:text-[#17110C]/35 focus:border-[#E85D3F] ${tried && !textOk ? "border-[#E85D3F]" : "border-[#17110C]/35"}`}
      />
      {tried && (!nameOk || !textOk) && (
        <p role="alert" className="mt-3 text-[12px] text-[#E85D3F]">A name (or initials) and a statement of at least 20 characters are required.</p>
      )}
      <button type="submit" className="mt-6 w-full bg-[#17110C] py-3.5 font-oswald text-[15px] font-bold uppercase tracking-[0.25em] text-[#E8E3DA] transition hover:bg-[#E85D3F]">
        Submit petition
      </button>
    </form>
  );
}

/* ───────────────────────── incident log ───────────────────────── */

function ReportForm() {
  const [sent, setSent] = useState(false);
  const [tried, setTried] = useState(false);
  const [addr, setAddr] = useState("");
  const [what, setWhat] = useState("");
  const addrOk = addr.trim().length >= 5;
  const whatOk = what.trim().length >= 5;
  const addrBad = tried && !addrOk;
  const whatBad = tried && !whatOk;
  const field = "w-full border bg-transparent px-4 py-3.5 font-mono2 text-[13px] text-[#E8E3DA] outline-none placeholder:text-white/30 focus:border-[#E85D3F]";
  const reset = () => {
    setSent(false);
    setTried(false);
    setAddr("");
    setWhat("");
  };
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setTried(true);
        if (addrOk && whatOk) setSent(true);
      }}
      className="mt-6"
    >
      <input
        value={addr}
        onChange={(e) => setAddr(e.target.value)}
        readOnly={sent}
        aria-invalid={addrBad}
        placeholder="Location — address, office, courtroom"
        className={`${field} ${addrBad ? "border-[#E85D3F]" : "border-white/25"}`}
      />
      <textarea
        value={what}
        onChange={(e) => setWhat(e.target.value)}
        readOnly={sent}
        aria-invalid={whatBad}
        rows={4}
        placeholder="Details — date, setting, what you felt, what you agreed to or signed"
        className={`${field} mt-3 resize-none ${whatBad ? "border-[#E85D3F]" : "border-white/25"}`}
      />
      {(addrBad || whatBad) && (
        <p role="alert" className="mt-3 text-[12px] text-[#E85D3F]">Both location and details are required.</p>
      )}
      <button
        type="submit"
        disabled={sent}
        className="mt-3 w-full bg-[#E8E3DA] py-3.5 font-oswald text-[15px] font-bold uppercase tracking-[0.25em] text-[#17110C] transition hover:bg-white disabled:cursor-default disabled:opacity-60 disabled:hover:bg-[#E8E3DA]"
      >
        {sent ? "entry filed" : "File to the Wall"}
      </button>
      {sent && (
        <p className="mt-4 text-[12px] leading-[1.8] text-[#9C978E]">
          Filed. The Wall keeps the record; nothing is attributed.{" "}
          <button type="button" onClick={reset} className="text-[#E85D3F] underline underline-offset-4">Log another</button>
        </p>
      )}
    </form>
  );
}

/* ───────────────────────── practice widgets ───────────────────────── */

function StepViewer({ steps }: { steps: Step[] }) {
  const [i, setI] = useState(0);
  const [label, text] = steps[i];
  const btn = "border border-white/25 px-4 py-2.5 text-[11px] uppercase tracking-[0.22em] transition hover:border-[#E85D3F] disabled:cursor-default disabled:opacity-25 disabled:hover:border-white/25";
  return (
    <div className="mt-8">
      <div className="flex gap-1.5">
        {steps.map(([l], k) => (
          <button key={l} type="button" aria-label={`Step ${k + 1}: ${l}`} onClick={() => setI(k)} className={`h-1 flex-1 transition ${k <= i ? "bg-[#E85D3F]" : "bg-white/15 hover:bg-white/30"}`} />
        ))}
      </div>
      <div key={i} className="av-fade mt-6 min-h-[190px]">
        <div className="text-[11px] tracking-[0.3em] text-white/35">
          <span translate="no">{String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}</span>
        </div>
        <h4 className="mt-2 font-oswald text-[clamp(26px,3.2vw,36px)] font-bold uppercase leading-none">{label}</h4>
        <p className="mt-4 text-[13px] leading-[1.95] text-white/70">{text}</p>
      </div>
      <div className="mt-4 flex gap-3">
        <button type="button" className={btn} disabled={i === 0} onClick={() => setI(i - 1)}>← Back</button>
        <button type="button" className={btn} disabled={i === steps.length - 1} onClick={() => setI(i + 1)}>Next →</button>
      </div>
    </div>
  );
}

const GATE = [
  "The feeling arrived before any reason did.",
  "It fades when the person leaves the room.",
  "I would decide differently tomorrow, alone.",
];

function SignGate() {
  const [on, setOn] = useState<number[]>([]);
  return (
    <div className="border border-white/15 bg-[#121012] p-6">
      <div className={EYEBROW}>before you sign</div>
      <h4 className="mt-2 font-oswald text-[22px] font-bold uppercase leading-none">Three questions</h4>
      <p className="mt-2 text-[11.5px] text-white/45">Mark what is true.</p>
      <div className="mt-4">
        {GATE.map((q, i) => {
          const t = on.includes(i);
          return (
            <button
              key={q}
              type="button"
              aria-pressed={t}
              onClick={() => setOn(t ? on.filter((x) => x !== i) : [...on, i])}
              className="flex w-full items-start gap-3 border-b border-white/10 py-3 text-left"
            >
              <span className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center border ${t ? "border-[#E85D3F]" : "border-white/30"}`}>
                {t && <span className="text-[10px] leading-none text-[#E85D3F]">✕</span>}
              </span>
              <span className={`text-[12.5px] leading-[1.7] ${t ? "text-white/90" : "text-white/60"}`}>{q}</span>
            </button>
          );
        })}
      </div>
      <p className={`mt-4 border-l-2 pl-3 text-[12.5px] leading-[1.8] ${on.length ? "border-[#E85D3F] text-[#E8E3DA]" : "border-white/20 text-white/55"}`}>
        {on.length
          ? "Do not sign today. Leave the room first. Wait one night."
          : "Nothing flagged. Still: decide in a room that is yours."}
      </p>
    </div>
  );
}

function BreathPacer() {
  const [run, setRun] = useState(false);
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setT((x) => (x + 1) % 12), 1000);
    return () => clearInterval(id);
  }, [run]);
  const inhale = run && t < 6;
  return (
    <div className="border border-white/15 bg-[#121012] p-6">
      <div className={EYEBROW}>the count of six</div>
      <h4 className="mt-2 font-oswald text-[22px] font-bold uppercase leading-none">Breath drill</h4>
      <div className="relative mx-auto mt-6 grid h-44 w-44 place-items-center rounded-full border border-white/15">
        <div
          className="absolute inset-0 rounded-full border border-[#E85D3F] bg-[#E85D3F]/15 motion-reduce:!transition-none"
          style={{ transform: `scale(${inhale ? 1 : 0.5})`, transition: run ? "transform 6s ease-in-out" : "transform .6s ease-out" }}
        />
        <div className="relative text-center">
          <div translate="no" className="font-oswald text-[34px] font-bold leading-none">{run ? (t % 6) + 1 : "∅"}</div>
          <div className="mt-1 text-[10px] uppercase tracking-[0.3em] text-white/50">{run ? (inhale ? "in" : "out") : "ready"}</div>
        </div>
      </div>
      <p className="mt-5 text-[12px] leading-[1.8] text-white/55">Six in, six out. Hands still, attention on one point. Stop when the heat has passed.</p>
      <button
        type="button"
        onClick={() => {
          setT(0);
          setRun(!run);
        }}
        className="mt-4 w-full border border-white/25 py-3 text-[11px] uppercase tracking-[0.25em] transition hover:border-[#E85D3F]"
      >
        {run ? "Stop" : "Begin"}
      </button>
    </div>
  );
}

/* ───────────────────────── tab panels ───────────────────────── */

function VowsPanel({ onPetition }: { onPetition: () => void }) {
  const [taken, setTaken] = useState<number[]>([]);
  const n = taken.length;
  const toggle = (i: number) => setTaken((t) => (t.includes(i) ? t.filter((x) => x !== i) : [...t, i]));

  const renderVow = (vow: string, i: number) => {
    const on = taken.includes(i);
    return (
      <button key={vow} type="button" aria-pressed={on} onClick={() => toggle(i)} className="flex w-full items-start gap-4 border-b border-[#17110C]/[0.12] py-3.5 text-left">
        <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center border ${on ? "border-[#17110C]/40 bg-[#17110C]/10" : "border-[#17110C]/25"}`}>
          {on && <span className="text-[11px] leading-none text-[#E85D3F]">✕</span>}
        </span>
        <span className="w-5 shrink-0 text-[13px] font-bold text-[#E85D3F]">{i + 1}.</span>
        <span className={`text-[14.5px] leading-relaxed ${on ? "text-[#17110C]/35 line-through decoration-[#E85D3F]/70" : "text-[#17110C]"}`}>{vow}</span>
      </button>
    );
  };

  return (
    <div className="space-y-14">
      <div className="bg-[#E8E3DA] p-8 text-[#17110C] shadow-[8px_8px_0_rgba(0,0,0,0.45)] md:p-12">
        <h2 className="font-oswald font-bold text-[clamp(40px,6vw,68px)] uppercase leading-none">The seven vows</h2>
        <p className="mt-4 text-[12px] text-[#17110C]/55">Mark each vow you have bound yourself to. Read aloud before silence.</p>
        <div className="mt-5 flex gap-1" aria-hidden>
          {VOWS.map((v, i) => (
            <div key={v} className={`h-1 flex-1 transition ${taken.includes(i) ? "bg-[#E85D3F]" : "bg-[#17110C]/15"}`} />
          ))}
        </div>
        <div className="mt-6 grid gap-x-12 lg:grid-cols-2">
          <div>{VOWS.slice(0, VOWS_LEFT).map((v, i) => renderVow(v, i))}</div>
          <div className="flex flex-col">
            <div>{VOWS.slice(VOWS_LEFT).map((v, i) => renderVow(v, i + VOWS_LEFT))}</div>
            <div className="mt-6 border border-[#17110C]/[0.12] bg-[#17110C]/[0.04] px-6 py-5 text-center lg:mt-auto">
              <div className="font-oswald font-bold text-[clamp(34px,5vw,52px)] leading-none">
                <span translate="no">{n}</span><span className="text-[0.55em]"> / 7</span>
              </div>
              <div className="mt-1.5 text-[10px] uppercase tracking-[0.32em] text-[#17110C]/60">vows taken</div>
              <p className="mt-3 text-[12px] leading-[1.8] text-[#17110C]/75">
                {n === 0 ? "Take only the vows you will keep tonight." : n === 7 ? "The wall is finished." : "A half-kept rule is no rule."}
              </p>
              {n === 7 && (
                <button type="button" onClick={onPetition} className="mt-4 bg-[#17110C] px-5 py-2.5 font-oswald text-[13px] font-bold uppercase tracking-[0.25em] text-[#E8E3DA] transition hover:bg-[#E85D3F]">
                  Petition for entry →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

function PracticePanel({ role, setRole }: { role: number; setRole: (r: number) => void }) {
  const disc = DISCIPLINES[role];
  return (
    <div>
      <Head eyebrow="the practice · protocol" title="Two disciplines">
        One rule, two practices. Each member trains the one that fits their life; many train both.
      </Head>

      {/* state of the visitor */}
      <div className="mt-9 text-[10px] uppercase tracking-[0.42em] text-white/45">State your case</div>
      <div className="mt-3 grid gap-5 md:grid-cols-2" role="group" aria-label="State of the visitor">
        {DISCIPLINES.map((x, i) => {
          const on = role === i;
          return (
            <button
              key={x.num}
              type="button"
              aria-pressed={on}
              onClick={() => setRole(i)}
              className={`relative flex items-start gap-5 border-2 p-6 text-left transition md:p-7 ${
                on
                  ? "border-[#E8E3DA] bg-[#E8E3DA] text-[#17110C] shadow-[6px_6px_0_#E85D3F]"
                  : "border-white/20 bg-[#121012] hover:border-white/50"
              }`}
            >
              <span className="font-oswald text-[72px] font-bold leading-[0.85] text-[#E85D3F]">{x.num}</span>
              <span className="min-w-0">
                <span className={`block text-[10px] uppercase tracking-[0.32em] ${on ? "text-[#17110C]/55" : "text-white/45"}`}>{x.who}</span>
                <span className="mt-2 block font-oswald text-[clamp(26px,3.4vw,38px)] font-bold uppercase leading-[1.02]">{x.state}</span>
                <span className={`mt-2 block text-[12px] leading-[1.6] ${on ? "text-[#17110C]/70" : "text-white/55"}`}>{x.protects}</span>
                <span className={`mt-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] ${on ? "text-[#E85D3F]" : "text-white/30"}`}>
                  <span aria-hidden className={`grid h-3.5 w-3.5 place-items-center border ${on ? "border-[#E85D3F]" : "border-white/30"}`}>
                    {on && <span className="h-1.5 w-1.5 bg-[#E85D3F]" />}
                  </span>
                  {on ? "state declared" : "declare this state"}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <article key={disc.num} className="av-fade mt-6 grid gap-10 border border-white/15 bg-[#17141A] p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-10">
        <div>
          <div className="font-oswald text-[clamp(22px,2.6vw,28px)] font-bold uppercase leading-none text-[#E8E3DA]">
            Discipline {disc.num} · {disc.title}
          </div>
          <p className="mt-5 text-[13.5px] leading-[1.95] text-white/75">{disc.lead}</p>
          <div className="mt-7">
            <div className={EYEBROW}>rules of the room</div>
            <ul className="mt-3">
              {disc.rules.map((r) => (
                <li key={r} className="flex gap-3 border-b border-white/10 py-2.5 text-[12.5px] leading-[1.75] text-white/80">
                  <span aria-hidden className="text-[#E85D3F]">■</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8">
            <div className={EYEBROW}>step protocol</div>
            <StepViewer steps={disc.steps} />
          </div>
        </div>
        <aside>{role === 0 ? <SignGate /> : <BreathPacer />}</aside>

        <p className="border-l-2 border-[#E85D3F] pl-4 font-cormorant text-[19px] italic leading-relaxed text-[#E8E3DA] lg:col-span-2">{disc.foot}</p>
      </article>
    </div>
  );
}

function AssemblyPanel({ onPetition }: { onPetition: () => void }) {
  return (
    <div>
      <Head eyebrow="protocol of entry" title="The Assembly">
        You keep your work, your home and your name. You come in the evening, by appointment, and you leave in the evening.
      </Head>
      <div className="mt-9 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] items-start">
        <div>
          {ASSEMBLY.map(([k, rule, tag], i) => (
            <div key={k} className="grid gap-2 border-b border-white/10 py-5 first:border-t sm:grid-cols-[130px_1fr_auto] sm:items-center sm:gap-6">
              <div className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#E85D3F]">{k}</div>
              <div className="text-[13.5px] leading-relaxed text-white/85">{rule}</div>
              <div className={`w-fit border px-3 py-1 text-[11px] uppercase tracking-[0.2em] ${i === ASSEMBLY.length - 1 ? "border-[#E85D3F] text-[#E85D3F]" : "border-white/15 text-white/70"}`}>{tag}</div>
            </div>
          ))}
          <button type="button" onClick={onPetition} className="mt-7 bg-[#E8E3DA] px-7 py-3.5 font-oswald text-[15px] font-bold uppercase tracking-[0.25em] text-[#17110C] transition hover:bg-white">
            Write a petition
          </button>
        </div>
        <Speaker />
      </div>
    </div>
  );
}

function WallPanel() {
  return (
    <div className="grid gap-14 md:grid-cols-[1.1fr_0.9fr]">
      <div>
        <Head eyebrow="the wall · anonymous archive" title="Log an Incident">
          Covert influence on the mind — at home, at work, in a courtroom — is easy to deny and easy to forget. Record where it happened and what occurred. Entries go directly to the Wall as a plain, factual record.
        </Head>
        <ReportForm />
      </div>
      <div className="md:pt-3">
        <div className="text-[10px] uppercase tracking-[0.32em] text-white/40">what the Wall accepts</div>
        <dl className="mt-4">
          {[
            ["Where", "A street, an office, a courtroom, a kitchen."],
            ["What", "Date, setting, what you felt, what you agreed to or signed."],
            ["Rule", "Record only verifiable facts: time, place, and what transpired. No names to shame, no guesses, no verdicts."],
          ].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[64px_1fr] gap-4 border-b border-white/10 py-4 first:border-t">
              <dt className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#E85D3F]">{k}</dt>
              <dd className="text-[12.5px] leading-[1.85] text-white/70">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 border-2 border-dashed border-white/25 px-7 py-8">
          <p className="text-[13px] leading-[1.95] text-white/60">The Wall is a closed ledger. No comments, no replies — only the record.</p>
        </div>
      </div>
      <FieldLogs />
    </div>
  );
}

/* ───────────────────────── pamphlet archive ───────────────────────── */

type Filter = "all" | Aud;
const FILTERS: [Filter, string][] = [
  ["all", "All"],
  ["U", "Unmarked"],
  ["B", "Burdened"],
  ["H", "The Hall"],
];
const matchFilter = (p: Pamphlet, f: Filter) => f === "all" || p.aud === f || (p.aud === "A" && f !== "H");

function ArchivePanel({ pam, setPam, role }: { pam: number; setPam: (i: number) => void; role: number }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [coat, setCoat] = useState<string[]>([]);
  const [marked, setMarked] = useState<number[]>([]);
  const readerRef = useRef<HTMLDivElement>(null);
  const N = PAMPHLETS.length;
  const p = PAMPHLETS[pam];
  const inCoat = coat.includes(p.num);

  const select = (i: number) => {
    setPam(i);
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches) {
      readerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  const step = (d: number) => setPam((pam + d + N) % N);
  const toggleCoat = () => setCoat((c) => (c.includes(p.num) ? c.filter((x) => x !== p.num) : [...c, p.num]));
  const mark = (i: number) => setMarked((t) => (t.includes(i) ? t.filter((x) => x !== i) : [...t, i]));
  const btn = "border border-white/25 px-4 py-2.5 text-[11px] uppercase tracking-[0.22em] transition hover:border-[#E85D3F]";

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Head eyebrow="pamphlets · pocket series" title="The Archive">
          The full series of pocket memos issued by the Order. Fourteen numbers, kept in the coat, read twice.
        </Head>
        <div className="min-w-[240px]">
          <div className="text-[10px] uppercase tracking-[0.32em] text-white/45">
            In your coat: <span translate="no" className="font-bold text-[#E8E3DA]">{coat.length} / {N}</span>
          </div>
          <div className="mt-2 flex gap-1" aria-hidden>
            {PAMPHLETS.map((x) => (
              <div key={x.num} className={`h-1 flex-1 transition ${coat.includes(x.num) ? "bg-[#E85D3F]" : "bg-white/15"}`} />
            ))}
          </div>
          <p className="mt-2 text-[11.5px] text-white/45">
            {coat.length === 0 ? "The coat is empty." : coat.length === N ? "The full series. Nothing more is issued." : "Carry what you will read twice."}
          </p>
        </div>
      </div>

      {/* filter */}
      <div className="mt-9 flex flex-wrap gap-2" role="group" aria-label="Filter pamphlets">
        {FILTERS.map(([f, label]) => {
          const c = PAMPHLETS.filter((x) => matchFilter(x, f)).length;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`border px-4 py-2 text-[11px] uppercase tracking-[0.24em] transition ${filter === f ? "border-[#E85D3F] bg-[#1b1410] text-[#E8E3DA]" : "border-white/15 text-white/55 hover:border-white/40"}`}
            >
              {label} <span translate="no" className="ml-1 text-[#E85D3F]">{c}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        {/* index */}
        <ol className="av-scroll order-2 max-h-[460px] overflow-y-auto border-t border-white/10 pr-2 lg:order-1">
          {PAMPHLETS.map((x, i) => ({ x, i }))
            .filter(({ x }) => matchFilter(x, filter))
            .map(({ x, i }) => {
              const mine = x.aud === ROLE_AUD[role];
              return (
                <li key={x.num} className="border-b border-white/10">
                  <button
                    type="button"
                    aria-pressed={pam === i}
                    onClick={() => select(i)}
                    className={`flex w-full items-center gap-4 px-3 py-3.5 text-left transition ${pam === i ? "bg-[#1b1410] shadow-[inset_3px_0_0_#E85D3F]" : "hover:bg-white/[0.03]"}`}
                  >
                    <span className="w-9 shrink-0 font-oswald text-[22px] font-bold leading-none text-[#E85D3F]">{x.num}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12.5px] leading-[1.5] text-white/85">{x.title}</span>
                      <span className="mt-1 block text-[9px] uppercase tracking-[0.28em] text-white/40">
                        {AUD_LABEL[x.aud]}
                        {mine && <span className="text-[#E85D3F]"> · for you</span>}
                      </span>
                    </span>
                    {coat.includes(x.num) && <span aria-label="in your coat" className="text-[10px] text-[#E85D3F]">■</span>}
                  </button>
                </li>
              );
            })}
        </ol>

        {/* reader */}
        <div ref={readerRef} className="order-1 scroll-mt-20 lg:order-2 lg:sticky lg:top-20 lg:self-start">
          <article key={pam} className="av-fade rotate-[-0.4deg] bg-[#E8E3DA] p-8 text-[#17110C] shadow-[6px_6px_0_rgba(0,0,0,0.4)] md:p-10">
            <div className="flex flex-wrap items-baseline gap-4 border-b border-[#17110C]/25 pb-4">
              <div className="font-oswald font-bold text-2xl uppercase tracking-wide">Pamphlet <span className="align-top text-[14px]">№{p.num}</span></div>
              <div className="text-[10px] uppercase tracking-[0.32em] text-[#17110C]/55">{p.kicker ?? "a pocket memo · keep it in your coat"}</div>
            </div>
            <h4 className="mt-6 font-oswald font-bold text-[clamp(22px,3.2vw,36px)] uppercase leading-tight">{p.title}</h4>
            <div className="mt-2 text-[10px] uppercase tracking-[0.3em] text-[#E85D3F]">for · {AUD_LABEL[p.aud]}</div>

            {p.num === CHECKLIST_NUM ? (
              <>
                <ol className="mt-6 grid gap-x-12 sm:grid-cols-2">
                  {SIGNS.map((t, i) => {
                    const on = marked.includes(i);
                    return (
                      <li key={t} className="border-b border-[#17110C]/10">
                        <button type="button" aria-pressed={on} onClick={() => mark(i)} className="flex w-full gap-3 py-2.5 text-left text-[12.5px] leading-[1.75]">
                          <span className="font-bold text-[#E85D3F]">{i + 1}.</span>
                          <span className={`flex-1 ${on ? "text-[#17110C]/40 line-through decoration-[#E85D3F]/70" : ""}`}>{t}</span>
                          <span className={`mt-1 grid h-4 w-4 shrink-0 place-items-center border ${on ? "border-[#E85D3F]" : "border-[#17110C]/25"}`}>
                            {on && <span className="text-[10px] leading-none text-[#E85D3F]">✕</span>}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
                <p className={`mt-7 pt-4 text-[11px] ${marked.length >= 3 ? "border-t border-[#E85D3F] text-[#E85D3F]" : "border-t border-[#17110C]/20 text-[#17110C]/60"}`}>
                  {marked.length >= 3 ? (
                    <>
                      <span translate="no">{marked.length}</span> of 7 are true. Leave the room first, think second.
                    </>
                  ) : (
                    "Three or more are true: leave the room first, think second."
                  )}
                </p>
              </>
            ) : (
              <>
                {p.defs && (
                  <dl className="mt-5">
                    {p.defs.map(([k, v]) => (
                      <div key={k} className="grid gap-1 border-b border-[#17110C]/10 py-2.5 sm:grid-cols-[130px_1fr] sm:gap-4">
                        <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E85D3F]">{k}</dt>
                        <dd className="text-[12.5px] leading-[1.8] text-[#17110C]/80">{v}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {(p.lines ?? []).map((ln) => (
                  <p key={ln} className="mt-4 max-w-[62ch] text-[13px] leading-[1.9] text-[#17110C]/80">{ln}</p>
                ))}
              </>
            )}
            {p.num !== CHECKLIST_NUM && (
              <p className="mt-7 border-t border-[#17110C]/20 pt-4 text-[11px] uppercase tracking-[0.28em] text-[#17110C]/60">{p.foot}</p>
            )}
            {p.num === CHECKLIST_NUM && (
              <p className="mt-3 text-[11px] uppercase tracking-[0.28em] text-[#17110C]/60">{p.foot}</p>
            )}
          </article>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              aria-pressed={inCoat}
              onClick={toggleCoat}
              className={`px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] transition ${inCoat ? "border border-[#E85D3F] text-[#E85D3F]" : "bg-[#E8E3DA] font-bold text-[#17110C] hover:bg-white"}`}
            >
              {inCoat ? "In my coat ✕" : "Put in my coat"}
            </button>
            <button type="button" className={btn} onClick={() => step(-1)} aria-label="Previous pamphlet">←</button>
            <button type="button" className={btn} onClick={() => step(1)} aria-label="Next pamphlet">→</button>
            <span translate="no" className="ml-auto text-[11px] tracking-[0.3em] text-white/35">
              {String(pam + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── the speaker ───────────────────────── */

function Speaker() {
  return (
    <div className="flex w-full flex-col border border-white/15 bg-[#1b1410] p-8">
      <div className="flex min-w-0 flex-col">
        <div className="text-[11px] font-bold uppercase tracking-[0.32em] text-[#E85D3F]">The Speaker</div>
        <h2 className="mt-2 font-oswald font-bold text-[clamp(26px,3.6vw,38px)] uppercase leading-none text-[#E8E3DA]">Father Ezra</h2>
        <div className="mt-2 text-[11.5px] text-white/70">Founder of the Order · Est. 2009</div>
        <p className="mt-4 max-w-[52ch] text-[13px] leading-[1.85] text-white/75">
          He founded the Order in 2009, when the flower was still a rumour. In 2012 the wave reached the open streets, hothouse pull filled the offices and waiting rooms, and the clinics began selling silence in a bottle. He teaches containment without rest and without exception, and permits no photographs of himself.
        </p>
        <p className="mt-auto border-l-2 border-[#E85D3F] pl-4 pt-5 text-[14px] italic leading-relaxed text-[#E8E3DA]">
          “The flower smiles because it is fed. Do not feed it. Do not smile back.”
        </p>
      </div>
    </div>
  );
}

/* ───────────────────────── field logs ───────────────────────── */

function FieldLogs() {
  const [i, setI] = useState(0);
  const touch = useRef<number | null>(null);
  const n = RECORDS.length;
  const go = (d: number) => setI((x) => (x + d + n) % n);
  const r = RECORDS[i];
  const arrow = "grid h-10 w-10 place-items-center border border-white/25 text-[15px] transition hover:border-[#E85D3F]";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Field Logs"
      className="md:col-span-2 mt-12 border-t border-white/10 pt-12"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onTouchStart={(e) => {
        touch.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <div className="w-full">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className={EYEBROW}>session records · extracts from the assembly journal</div>
            <h2 className="mt-3 font-oswald font-bold text-[clamp(28px,4vw,44px)] uppercase leading-none">Field Logs</h2>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Previous record" onClick={() => go(-1)} className={arrow}>←</button>
            <div className="flex gap-1.5">
              {RECORDS.map((x, k) => (
                <button key={x.no} type="button" aria-label={`Record ${k + 1}`} onClick={() => setI(k)} className={`h-1.5 w-6 transition ${k === i ? "bg-[#E85D3F]" : "bg-white/20 hover:bg-white/40"}`} />
              ))}
            </div>
            <button type="button" aria-label="Next record" onClick={() => go(1)} className={arrow}>→</button>
          </div>
        </div>

        <figure key={i} aria-live="polite" className="av-fade mt-8 grid gap-6 border border-white/15 bg-[#17141A] p-8 md:grid-cols-[120px_1fr] md:p-12">
          <div className="font-oswald text-[72px] font-bold leading-none text-[#E85D3F]">
            <span translate="no">{r.no}</span>
          </div>
          <div>
            <p className="max-w-[68ch] text-[13px] leading-[1.95] text-white/80">{r.text}</p>
            {r.note && (
              <p className="mt-3 border-l-2 border-[#E85D3F] pl-3 text-[11.5px] uppercase tracking-[0.18em] text-white/50">{r.note}</p>
            )}
            <figcaption className="mt-5 text-[10px] uppercase tracking-[0.32em] text-white/45">
              {r.date} · Entered by · {r.by} · Discipline {r.disc} · record <span translate="no">{r.no}</span> / <span translate="no">{String(n).padStart(2, "0")}</span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}

/* ───────────────────────── page ───────────────────────── */

export default function AshenVow() {
  const [tab, setTab] = useState(0);
  const [role, setRole] = useState(0);
  const [pam, setPam] = useState(0);
  const [petition, setPetition] = useState(false);
  const openPetition = useCallback(() => setPetition(true), []);
  const closePetition = useCallback(() => setPetition(false), []);

  const onTabKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (tab + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
    setTab(next);
    document.getElementById(`av-tab-${next}`)?.focus();
  };

  return (
    <div className="relative overflow-x-clip bg-[#121012] font-mono2 text-[#E8E3DA]">
      <style>{`
        @keyframes av-fade { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .av-fade { animation: av-fade .45s ease both; }
        @media (prefers-reduced-motion: reduce) { .av-fade { animation: none !important; } }
        .av-scroll{scrollbar-width:thin;scrollbar-color:#E85D3F #121012}
        .av-scroll::-webkit-scrollbar{width:5px}
        .av-scroll::-webkit-scrollbar-track{background:#121012}
        .av-scroll::-webkit-scrollbar-thumb{background:#3A353A}
        .av-scroll::-webkit-scrollbar-thumb:hover{background:#E85D3F}
      `}</style>

      {/* ——— header ——— */}
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-white/10 px-6 py-4">
        <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.42em]">
          <span className="text-[#E85D3F]">∅</span> Order of the Ashen Vow
        </div>
        <div className="ml-auto text-[9px] uppercase tracking-[0.32em] text-[#E85D3F]">
          cognitive sovereignty · strict discipline · est. 2009
        </div>
      </header>

      {/* ——— hero ——— */}
      <section className="relative mx-auto max-w-6xl px-6 pb-14 pt-14">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 select-none font-oswald text-[clamp(320px,52vw,680px)] leading-none text-white/[0.025]">∅</div>
        <div className="relative grid items-center gap-14 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <div className="text-[10px] uppercase tracking-[0.42em] text-white/40">est. 2009 · a closed school of mental self-defense and strict self-discipline</div>
            <h1 className="mt-6 font-cormorant text-[clamp(46px,8vw,104px)] font-bold uppercase leading-[0.95] tracking-[0.02em]">
              The mind is<br />a locked <span className="text-[#E85D3F]">room.</span>
            </h1>
            <p className="mt-7 font-cormorant text-2xl italic text-white/85 md:text-3xl">Keep the key in your own hand.</p>
            <p className="mt-7 max-w-xl text-[13px] leading-[2.05] text-white/75">
              In 2012 the flower reached the open street. Warmth, trust, dread passed from mind to mind without a word, and without anyone asking leave. The street calls it floriation and whispers about hothouse pull. Ordinary life still runs outside these walls. Ours is a closed evening hall where people come after work, learn to hold their own mind, and walk back out steady.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button type="button" onClick={openPetition} className="bg-[#E8E3DA] px-7 py-3.5 font-oswald text-[15px] font-bold uppercase tracking-[0.25em] text-[#17110C] transition hover:bg-white">
                Petition for entry
              </button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[320px] lg:ml-auto">
            <div className="rotate-[-2.5deg] bg-[#E8E3DA] p-7 text-[#17110C] shadow-[7px_7px_0_#E85D3F]">
              <div className="font-oswald font-bold text-2xl uppercase tracking-wide">Pamphlet <span className="align-top text-[15px]">№14</span></div>
              <div className="mt-1 text-[10px] uppercase tracking-[0.32em] text-[#17110C]/55">On uninvited gentleness</div>
              <p className="mt-3 text-[12px] leading-[1.85]">
                “Do not let a stranger be gentle with your mind.” Issued at assembly. Take one; pass it only to someone you would sponsor.
              </p>
            </div>
            <div className="absolute -bottom-5 -left-4 rotate-[-8deg] border-2 border-[#E85D3F] bg-[#121012] px-3 py-1 font-oswald text-[13px] font-bold uppercase tracking-[0.3em] text-[#E85D3F]">
              Closed roll
            </div>
          </div>
        </div>
        <dl className="relative mt-16 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-3">
          {[
            ["The hall", "Closed · by appointment"],
            ["Sessions", "Tue & Thu · 20:00"],
            ["Your medical file", "Untouched"],
          ].map(([k, v]) => (
            <div key={k} className="bg-[#121012] px-6 py-5">
              <dt className="text-[9px] uppercase tracking-[0.32em] text-white/40">{k}</dt>
              <dd className="mt-2 font-oswald text-[20px] font-bold uppercase tracking-wide">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ——— handbook (tabs) ——— */}
      <nav id="handbook" className="sticky top-0 z-30 border-b border-white/10 bg-[#121012]/90 backdrop-blur">
        <div role="tablist" aria-label="Handbook" onKeyDown={onTabKey} className="mx-auto flex max-w-6xl overflow-x-auto px-6">
          {TABS.map((t, i) => (
            <button
              key={t}
              id={`av-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={tab === i}
              aria-controls={`av-panel-${i}`}
              tabIndex={tab === i ? 0 : -1}
              onClick={() => setTab(i)}
              className={`shrink-0 border-b-2 px-5 py-4 text-[11px] uppercase tracking-[0.3em] transition ${
                tab === i ? "border-[#E85D3F] text-[#E8E3DA]" : "border-transparent text-white/40 hover:text-white/70"
              }`}
            >
              <span className="mr-2 text-[#E85D3F]">0{i + 1}</span>
              {t}
            </button>
          ))}
        </div>
      </nav>

      <div className="px-6">
        {[
          <VowsPanel key="v" onPetition={openPetition} />,
          <PracticePanel key="p" role={role} setRole={setRole} />,
          <AssemblyPanel key="a" onPetition={openPetition} />,
          <WallPanel key="w" />,
          <ArchivePanel key="r" pam={pam} setPam={setPam} role={role} />,
        ].map((panel, i) => (
          <div key={TABS[i]} role="tabpanel" id={`av-panel-${i}`} aria-labelledby={`av-tab-${i}`} hidden={tab !== i}>
            <div className="av-fade mx-auto max-w-6xl py-14">{panel}</div>
          </div>
        ))}
      </div>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-[10px] uppercase tracking-[0.42em] text-white/30">
        ∅ · 2012 · CLOSED ROLL · KEEP YOUR OWN MIND
      </footer>

      {/* ——— petition modal ——— */}
      <Modal open={petition} onClose={closePetition} labelId="petition-title">
        <PetitionForm onClose={closePetition} initialPath={role === 0 ? "I" : "II"} />
      </Modal>
    </div>
  );
}
