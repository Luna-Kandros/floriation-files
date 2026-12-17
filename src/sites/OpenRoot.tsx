import { useEffect, useState, type ReactNode } from "react";
const img = "media/openroot.jpg";
import { Comments } from "../components/Comments";
import { Portrait } from "../components/Portrait";
import { peopleOf } from "../data/people";

const ROOMS = [
  { id: "group", n: "The Group Room", f: "Ground floor", span: "col-span-2", d: "Acoustic-insulated room with a circle of armchairs. Evening peer groups, trigger-mapping workshops, and guided cognitive-behavioral practice." },
  { id: "lib", n: "Library", f: "Ground floor", span: "", d: "Bookshelves, reading lamps, and clinical reference texts on floriography, neuropsychology, and emotional regulation." },
  { id: "tea", n: "Tea Lounge", f: "Ground floor", span: "", d: "Kettle, herbal teas, and a long wooden table. A casual space to settle in before an evening session or unwind afterward." },
  { id: "consult", n: "Consultation Rooms", f: "Upstairs", span: "col-span-2", d: "Private offices upstairs for one-on-one intake sessions, individual therapy, and personalized trigger plans." },
  { id: "rest", n: "Rest Room", f: "Upstairs", span: "", d: "Armchair, soft lighting, water, and a window overlooking the garden — a quiet space to decompress after an intense session." },
  { id: "garden", n: "Back Garden", f: "Outside", span: "", d: "Potted plants, wooden benches, and high brick walls — sheltered from street noise for outdoor breathing exercises and breaks." },
];

const WEEKS = [
  ["1", "Notice", "What does it feel like before it happens?"],
  ["2", "Name", "Give the feeling a plain word of your own."],
  ["3", "Slow", "Breathing, counting, the long exhale."],
  ["4", "Ground", "Hands, feet, floor. Come back to the room."],
  ["5", "Practice", "Meet a mild trigger with the circle beside you."],
  ["6", "Share", "Teach someone one thing you learned."],
];

type LineCard = { c: "a" | "b" | "folder"; t: string; d: string };
const LINES: { k: string; h: string; cards: LineCard[] }[] = [
  {
    k: "01 // psychology of the first trigger",
    h: "“Traumatic entry” and “responsive entry”",
    cards: [
      { c: "a", t: "Traumatic Entry", d: "For most people the first floriation arrives with personal shock, fear, or pain, and the gift forms around it like a protective shell. Under stress it needs an anchor." },
      { c: "b", t: "Responsive Entry", d: "Rarely, a first floriation emerges not from a personal shock, but in direct response to someone else’s acute distress — acting as a calming buffer or bridge for another person. A gift that begins this way tends to develop around steadying the room rather than building a defensive shell." },
    ],
  },
  {
    k: "02 // compatibility and living side by side",
    h: "“The glowing lake” and “the quiet shore”",
    cards: [
      { c: "a", t: "The Glowing Lake", d: "Carrier + carrier. Deep emotional conductance: partners feel each other’s inner world without words. The question I study is how two gifted people stay close without overheating or draining each other, and the answer so far is a balance of regulation." },
      { c: "b", t: "The Quiet Shore", d: "Carrier + an ordinary person. A grounding connection with no merge, no glow, and steady ground to rest on. The example I know best is my parents’ marriage: my father once lived through a bright, burning resonance with another gifted person, chose a calmer life, and built a good, steady one." },
    ],
  },
  {
    k: "03 // field materials",
    h: "“Field materials”: the myths of soulmates",
    cards: [
      { c: "folder", t: "The Folklore Folder", d: "“The red thread of fate. Shared breath. Twin flowers. Flowers that glow in the dark for one person only.” Myths I have gathered, culture after culture." },
      { c: "a", t: "The Anthropological Claim", d: "A folk memory of isolated pre-1950 floriations and intense emotional bonding, centuries before the word “Floriation” existed." },
    ],
  },
  {
    k: "04 // self-regulation practice",
    h: "The behavioral path at Open Root",
    cards: [
      { c: "a", t: "Habits that steady a gift", d: "Medication helps many people, and I am glad to work alongside their doctors. My research looks at what behavior and psychology add: naming a trigger, lowering background anxiety, and learning to manage a flare before it grows." },
      { c: "b", t: "Choosing the right circle", d: "Support groups work best when the people in them suit one another. I match circles by temperament and pace, and we practise recognizing early physical cues together." },
    ],
  },
];

const JOURNAL = [
  { d: "March 3", t: "Flowers as temperament markers", b: "A flower reflects a person's core temperament — the traditional language of flowers gives us a useful starting map, even if an incomplete one. My working notes suggest a flower points to a temperament pattern that repeats across different people the way blood types or personality traits do." },
  { d: "March 17", t: "Same flower, different gift", b: "Three Laurels in the Tuesday circle: one steadies a crowded room, one reads tension in posture, one struggles with insomnia before deadlines. The flower sets only the thematic soil; the actual gift grows from the person's life, psyche, and habits, so you can never guess an ability just by naming the flower." },
  { d: "April 2", t: "How two gifts interact in one room", b: "Compatibility has less to do with matching petals in a handbook and more to do with how two nervous systems regulate each other in the same space. Take the DJ and the singer: one stabilizes the room's emotional current, the other opens raw memory. Together, they keep a crowded room steady." },
  { d: "April 21", t: "Notes on resonance", b: "Under shared emotion and proximity, two gifts can amplify or balance each other. Rather than telling carriers to avoid each other altogether, our evening practice focuses on recognizing early physical cues and learning how to stay grounded side by side." },
];

const SPECIALISTS = ["Elodie Lavigne", "Reginald Lavigne"];
const TIMES = ["Morning · 09:00–12:00", "Afternoon · 12:00–17:00", "Evening · 17:00–20:00"];

const inputCls = "w-full rounded-2xl border-2 border-[#1C1917]/20 bg-[#FBF7F4] px-4 py-3 outline-none transition focus:border-[#C2593F]";
const pillCls = (on: boolean) =>
  `rounded-full px-5 py-2.5 text-sm font-extrabold transition ${on ? "border-2 border-[#C2593F] bg-[#C2593F] text-[#FBF7F4]" : "border-2 border-[#1C1917]/25 hover:border-[#C2593F]"}`;

function BoxBreathing() {
  const [run, setRun] = useState(false);
  const [ph, setPh] = useState(0);
  const [cyc, setCyc] = useState(0);
  useEffect(() => {
    if (!run) return;
    setPh(0);
    const t = setInterval(() => {
      setPh((p) => {
        const n = (p + 1) % 4;
        if (n === 0) setCyc((c) => c + 1);
        return n;
      });
    }, 4000);
    return () => clearInterval(t);
  }, [run]);
  const big = ph < 2;
  const LABELS = ["Breathe in", "Hold", "Breathe out", "Hold"];
  const petal = "#ffb047";
  const fill1 = run ? 0.06 : 0.025;
  const fill2 = run ? 0.28 : 0.12;
  const fill3 = run ? 0.5 : 0.26;
  const strokeO = run ? 0.6 : 0.35;
  return (
    <div className="rounded-[2.5rem] bg-[#1A1718] p-8">
      <div className="text-center font-caveat text-3xl text-[#f0a23e]">practice: box breathing</div>
      <div className="mt-5 flex flex-col items-center gap-7 md:flex-row md:items-center">
        <div className="relative flex h-[220px] w-[220px] shrink-0 items-center justify-center">
          <div style={{ transform: `scale(${run ? (big ? 1.1 : 0.72) : 0.85})`, transition: "transform 4s ease-in-out" }}>
            <svg viewBox="-100 -100 200 200" width="200" height="200" aria-hidden style={{ mixBlendMode: "screen", opacity: run ? 0.92 : 0.45, filter: `drop-shadow(0 0 ${run ? 20 : 9}px rgba(255,180,95,${run ? 0.6 : 0.2}))`, animation: "spin-slow 90s linear infinite", transition: "opacity 1.2s ease, filter 1.2s ease" }}>
              <defs>
                <radialGradient id="breath-flower" cx="0" cy="0" r="95" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor={petal} stopOpacity={fill1} />
                  <stop offset="0.55" stopColor={petal} stopOpacity={fill2} />
                  <stop offset="1" stopColor={petal} stopOpacity={fill3} />
                </radialGradient>
              </defs>
              {Array.from({ length: 14 }).map((_, i) => (
                <path key={`o${i}`} d="M0 0 C 14 -14, 16.1 -59.5, 0 -70 C -16.1 -59.5, -14 -14, 0 0Z" transform={`rotate(${(i * 360) / 14})`} fill="url(#breath-flower)" stroke={petal} strokeOpacity={strokeO} strokeWidth="0.5" />
              ))}
              {Array.from({ length: 14 }).map((_, i) => (
                <path key={`i${i}`} d="M0 0 C 10.22 -10.22, 11.753 -43.435, 0 -51.1 C -11.753 -43.435, -10.22 -10.22, 0 0Z" transform={`rotate(${(i * 360) / 14 + 360 / 28})`} fill="url(#breath-flower)" stroke={petal} strokeOpacity={strokeO} strokeWidth="0.5" />
              ))}
              <circle r="4" fill="#fff" opacity="0.7" />
            </svg>
          </div>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            {run ? (
              <>
                <div className="font-caveat text-[32px] italic leading-none text-[#fbe7cb]">{LABELS[ph]}</div>
                <div className="mt-2 font-mono2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#fbe7cb]/75">four seconds</div>
              </>
            ) : (
              <div className="font-caveat text-4xl leading-none text-[#fbe7cb]/85">ready?</div>
            )}
          </div>
        </div>
        <div className="flex-1">
          <button onClick={() => setRun(!run)} className="rounded-full bg-[#f0a23e] px-8 py-2.5 font-bold text-[#2a1a10] transition hover:brightness-110">
            {run ? "Stop" : "Begin"}
          </button>
          <div className="mt-3 font-mono2 text-[13px] font-semibold text-[#fbe7cb]/75">{cyc} full cycles. Four seconds each side.</div>
        </div>
      </div>
    </div>
  );
}

function Modal({ onClose, children }: { onClose: () => void; children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-[#1C1917]/50 px-4 py-[9vh]" onClick={onClose}>
      <div className="w-full max-w-[540px] min-h-[460px] rounded-[2rem] border-2 border-[#D8C7BC] bg-[#FBF8F5] p-8 text-[#1C1917] shadow-2xl" style={{ animation: "pop .35s ease both" }} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} aria-label="close" className="float-right -mr-1 -mt-1 rounded px-1 text-xl leading-none text-[#1C1917]/40 transition hover:text-[#1C1917]/80">×</button>
        {children}
      </div>
    </div>
  );
}

type ModalKind = "circle" | "intake" | "quiz" | "visit";
type View = "center" | "research";

export default function OpenRoot() {
  const [view, setView] = useState<View>("center");
  const [r, setR] = useState("group");
  const [modal, setModal] = useState<null | ModalKind>(null);
  const [sent, setSent] = useState<string | null>(null);
  const [fName, setFName] = useState("");
  const [fContact, setFContact] = useState("");
  const [fDay, setFDay] = useState("Tuesday · 19:00");
  const [fSpecialist, setFSpecialist] = useState(SPECIALISTS[0]);
  const [fTime, setFTime] = useState(TIMES[0]);
  const [quizA, setQuizA] = useState<[string | null, string | null]>([null, null]);
  const [errs, setErrs] = useState<{ name?: string; contact?: string }>({});

  const isSpam = (v: string) => /^(.)\1*$/.test(v.trim());
  const isName = (v: string) => (v.trim().match(/[A-Za-zА-Яа-яЁё]/g) || []).length >= 2 && !isSpam(v);
  const isContact = (v: string) => {
    const s = v.trim();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) return true;
    if (!/^[+\-() \d]+$/.test(s)) return false;
    const d = s.match(/\d/g)?.length ?? 0;
    return d >= 7 && d <= 15;
  };

  const validateBasics = () => {
    const e: { name?: string; contact?: string } = {};
    if (!isName(fName)) e.name = "Please enter a name with at least two letters";
    if (!isContact(fContact)) e.contact = "Please enter a valid phone number or email";
    setErrs(e);
    return Object.keys(e).length === 0;
  };

  const submitCircle = () => {
    if (!validateBasics()) return;
    setSent(`Registration logged for the ${fDay.split(" · ")[0]} 7 PM circle, ${fName.trim()}. Please check in at the front desk 10 minutes before the session.`);
  };

  const submitIntake = () => {
    if (!validateBasics()) return;
    setSent(`Thank you, ${fName.trim()}. Your request for a first session with ${fSpecialist} (${fTime.split(" · ")[0].toLowerCase()}) is logged. The front desk will confirm an exact time by phone or email within one working day.`);
  };

  const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  const showView = (v: View, anchor?: string) => {
    setView(v);
    setTimeout(() => {
      if (anchor) scrollToId(anchor);
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }, 30);
  };

  const openModal = (m: ModalKind) => {
    setModal(m);
    setSent(null);
    setErrs({});
    setFName(""); setFContact(""); setFDay("Tuesday · 19:00");
    setFSpecialist(SPECIALISTS[0]); setFTime(TIMES[0]);
    setQuizA([null, null]);
  };

  const room = ROOMS.find((x) => x.id === r)!;
  const ppl = peopleOf("openroot");
  const colors = ["#C2593F", "#D08259", "#8FA97E", "#A67B5B", "#B97F8C"];

  return (
    <div className="bg-grain font-nunito text-[#1C1917]">
      <div className="bg-[#C2593F] px-4 py-2 text-center text-sm font-bold text-[#FBF7F4]">Open daily 09:00–21:00 · Evening circles on Tuesday and Thursday at 7 PM · Tea is always on</div>
      <header className="flex flex-wrap items-center gap-6 px-6 py-5">
        <button type="button" onClick={() => showView("center")} className="flex items-center gap-3 font-fraunces text-2xl font-semibold"><span className="text-3xl text-[#C2593F]">❦</span> Open Root</button>
        <div className="ml-auto flex items-center gap-2">
          <button type="button" onClick={() => showView("center")} className={`rounded-full border-2 px-5 py-2 text-sm font-extrabold transition ${view === "center" ? "border-[#C2593F] bg-[#C2593F] text-[#FBF7F4]" : "border-[#1C1917]/30 hover:border-[#C2593F] hover:text-[#C2593F]"}`}>Center</button>
          <button type="button" onClick={() => showView("research")} className={`rounded-full border-2 px-5 py-2 text-sm font-extrabold transition ${view === "research" ? "border-[#C2593F] bg-[#C2593F] text-[#FBF7F4]" : "border-[#1C1917]/30 hover:border-[#C2593F] hover:text-[#C2593F]"}`}>Research</button>
        </div>
      </header>

      {view === "center" ? (
        <>
          <section className="mx-auto grid max-w-[1300px] items-center gap-10 px-6 pt-12 pb-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="font-caveat text-3xl text-[#C2593F]">center for behavioral practice & peer groups</p>
              <h1 className="mt-2 font-fraunces text-[clamp(44px,6.4vw,96px)] font-semibold leading-[1] tracking-tight">A calm place to understand <span className="italic text-[#C2593F]">what flowers in you.</span></h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#1C1917]/75">We help carriers understand their triggers, build steady emotional habits, and live comfortably with floriation — through cognitive-behavioral practice, one-on-one sessions, and evening peer groups.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => openModal("circle")} className="rounded-full bg-[#C2593F] px-7 py-3.5 font-extrabold text-[#FBF7F4] transition hover:brightness-110">Join a circle</button>
                <button onClick={() => openModal("intake")} className="rounded-full border-2 border-[#1C1917]/40 px-7 py-3.5 font-extrabold transition hover:border-[#C2593F] hover:text-[#C2593F]">Book a 1-on-1 intake</button>
              </div>
            </div>
            <div className="relative">
              <img src={img} alt="" className="h-[540px] w-full rounded-[6px] object-cover shadow-2xl" />
              <div className="absolute -left-6 bottom-12 rotate-[-5deg] bg-[#F2E2DA] p-4 font-caveat text-2xl text-[#1C1917] shadow-xl">Evening circle, 7 PM ♡<br />bring your worksheets.</div>
              <div className="absolute -right-3 top-6 grid h-24 w-24 rotate-12 place-items-center rounded-full bg-[#C2593F] text-center font-caveat text-xl leading-tight text-white shadow-xl">est.<br />2009</div>
            </div>
          </section>

          <section id="programs" className="px-6 pt-4 pb-14">
            <div className="mx-auto max-w-[1300px]">
              <h2 className="font-fraunces text-4xl font-semibold">Six weeks of <span className="italic text-[#C2593F]">building steady habits</span></h2>
              <p className="mt-2 max-w-2xl text-[#1C1917]/60">Our core program: one skill a week, practised in the Group Room and at home.</p>
              <div className="relative mt-12 grid gap-4 md:grid-cols-6">
                <svg className="absolute inset-x-0 top-6 hidden h-8 w-full md:block" viewBox="0 0 600 30" preserveAspectRatio="none"><path d="M0 15 Q 50 0 100 15 T 200 15 T 300 15 T 400 15 T 500 15 T 600 15" fill="none" stroke="#C2593F" strokeWidth="2" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" /></svg>
                {WEEKS.map(([n, t, d], i) => <div key={n} className="relative"><div className="relative z-10 mb-3 grid h-12 w-12 place-items-center rounded-full text-xl text-[#FBF7F4]" style={{ background: colors[i % 5] }}>{["·", "❧", "❦", "✿", "❀", "✾"][i]}</div><div className="font-caveat text-2xl text-[#C2593F]">week {n}</div><div className="font-fraunces text-xl font-semibold">{t}</div><p className="mt-1 text-sm text-[#1C1917]/60">{d}</p></div>)}
              </div>
            </div>
          </section>

          <section id="house" className="mx-auto max-w-[1300px] px-6 pt-4 pb-10">
            <h2 className="font-fraunces text-4xl font-semibold">Walk through <span className="italic text-[#C2593F]">the house</span></h2>
            <p className="mt-2 text-[#1C1917]/60">A brick townhouse with six rooms, each set up for a different part of the work.</p>
            <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
              <div className="grid grid-cols-4 gap-3 rounded-[2rem] border-2 border-[#D8C7BC] bg-[#FBF8F5] p-4" style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(34,30,29,.035) 0 2px, transparent 2px 46px)" }}>
                {ROOMS.map((x, i) => (
                  <button key={x.id} onClick={() => setR(x.id)} className={`${x.span} min-h-[96px] rounded-2xl p-4 text-left transition ${r === x.id ? "scale-[1.03] text-[#FBF7F4] shadow-xl" : "bg-[#C9BDB4] text-[#1C1917]/80 hover:bg-[#D6CCC4]"}`} style={r === x.id ? { background: colors[i % 5] } : undefined}>
                    <div className="text-[10px] font-extrabold uppercase tracking-widest opacity-60">{x.f}</div>
                    <div className="mt-1 font-fraunces text-lg font-semibold leading-tight">{x.n}</div>
                  </button>
                ))}
              </div>
              <div key={room.id} className="softin min-h-[300px] rounded-[2rem] bg-[#F2E2DA] p-8 text-[#1C1917]"><div className="font-caveat text-2xl text-[#C2593F]">{room.f}</div><h3 className="font-fraunces text-3xl font-semibold">{room.n}</h3><p className="mt-3 text-lg leading-relaxed">{room.d}</p></div>
            </div>
          </section>

          {/* practice — box breathing */}
          <section className="px-6 pb-10">
            <div className="mx-auto grid max-w-[1300px] items-center gap-10 md:grid-cols-[1.05fr_0.95fr]">
              <div>
                <h2 className="font-fraunces text-4xl font-semibold">Practice, <span className="italic text-[#C2593F]">right here.</span></h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#1C1917]/75">
                  The pacing exercise from week three of the program, left open on the site for anyone who needs a quick reset. Follow the expanding petals at four seconds per side — inhale, hold, exhale, hold.
                </p>
              </div>
              <BoxBreathing />
            </div>
          </section>

          {/* research teaser */}
          <section className="px-6 pt-2 pb-10">
            <div className="mx-auto grid max-w-[1300px] items-center gap-8 rounded-[2rem] bg-[#F2E2DA] p-8 md:grid-cols-[1.2fr_1fr]">
              <div>
                <div className="font-caveat text-2xl text-[#C2593F]">from Elodie’s desk</div>
                <h2 className="mt-1 font-fraunces text-3xl font-semibold">Why the center works the way it does</h2>
                <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-[#1C1917]/80">Our programs grow out of my research into how a first floriation begins, how carriers live beside one another and beside ordinary people, and which steady habits help. The field journal and my thesis notes have their own page.</p>
                <button onClick={() => showView("research")} className="mt-5 rounded-full bg-[#C2593F] px-6 py-2.5 font-extrabold text-[#FBF7F4] transition hover:brightness-110">Read my research →</button>
              </div>
              <ul className="space-y-2.5 text-[15px] text-[#1C1917]/80">
                {["The psychology of the first trigger", "Compatibility: the glowing lake and the quiet shore", "Field materials: folklore of soulmates", "Self-regulation practice at Open Root"].map((x, i) => (
                  <li key={x} className="flex items-start gap-3"><span className="font-fraunces text-lg font-black text-[#C2593F]">{i + 1}</span><span>{x}</span></li>
                ))}
              </ul>
            </div>
          </section>

          <section id="practitioners" className="mx-auto max-w-[1300px] px-6 pt-10 pb-10">
            <h2 className="font-fraunces text-4xl font-semibold">The people <span className="italic text-[#C2593F]">you’ll meet here</span></h2>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
              {ppl.map((p) => (
                <div key={p.slug} className="rounded-[2rem] border border-[#D8C7BC] bg-[#FBF8F5] p-3">
                  <div className="aspect-[3/4] overflow-hidden rounded-[1.5rem]"><Portrait p={p} tone="#C2593F" className="h-full w-full" /></div>
                  <div className="p-3"><div className="font-fraunces text-lg font-semibold">{p.name}</div><div className="text-sm text-[#1C1917]/60">{p.role}</div></div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-[1.5rem] border-2 border-dashed border-[#1C1917]/25 px-6 py-5">
              <div className="font-caveat text-3xl text-[#C2593F]">we always need hands</div>
              <p className="max-w-3xl flex-1 text-sm text-[#1C1917]/70">Evening circle facilitators, intake volunteers, library organizers, and someone who can fix a radiator by intuition. No gift required. Patience is welcome.</p>
            </div>
          </section>

          <div id="community" className="bg-[#F2E2DA] px-6 pt-4 pb-10">
            <div className="mx-auto max-w-[1300px]">
              <Comments id="openroot" validate frame title="The community board" sub="Notes from the house. Be kind. First names only." likeIcon="♡" slot={<div className="flex flex-wrap items-baseline gap-x-4 gap-y-1"><span className="font-caveat text-2xl text-[#C2593F]">the board lives inside the house</span><span className="text-sm text-[#1C1917]/70">Paper notes, real pins, a pencil from the tea lounge. Newcomers are welcome to drop in before a 7 PM circle — tea is always on in the lounge.</span></div>} itemStyle={(i) => ({ background: ["#F3B294", "#D08259", "#8FA97E", "#EFD9A0", "#B97F8C"][i % 5] })} seed={[
                { n: "Jo", t: "Week 3 was the first time I didn't floriate in the shower. I cried anyway. Tea in the lounge helped.", d: "Tue", l: 12 },
                { n: "Theo", t: "Thanks for yesterday's intake session. I still don't know what to say to my mom, but Reginald helped me map out how to start the conversation.", d: "Mon", l: 31 },
                { n: "A neighbour", t: "I live across the street and love seeing the lanterns lit in your garden on circle evenings. Thank you for being such good neighbours.", d: "Mon", l: 54 },
                { n: "Priya", t: "Does anyone want to sit together at Thursday's circle? I'm a Marigold, and I'd love a grounding buddy.", d: "Sun", l: 6 },
              ]} cls={{ wrap: "", head: "font-fraunces text-4xl font-semibold", sub: "mt-2 text-[#1C1917]/60", frame: "mt-6 rounded-[1.75rem] border-2 border-dashed border-[#1C1917]/25 p-6", form: "mb-5 grid gap-3 max-w-xl", input: "w-full rounded-2xl border-2 border-[#1C1917]/20 bg-[#FBF7F4] px-4 py-3 outline-none focus:border-[#C2593F]", btn: "w-fit rounded-full bg-[#C2593F] px-6 py-2.5 font-extrabold text-[#FBF7F4]", list: "grid gap-5 md:grid-cols-2 lg:grid-cols-4", item: "flex flex-col justify-between p-5 pb-4 text-[#1C1917] shadow-xl", name: "font-caveat text-2xl font-bold", text: "mt-1 font-caveat text-xl leading-snug", meta: "mt-auto pt-3 flex justify-between text-xs opacity-60", like: "font-bold" }} />
            </div>
          </div>
        </>
      ) : (
        <>
          {/* RESEARCH TAB */}
          <section className="mx-auto max-w-[1300px] px-6 pt-10 pb-6">
            <button type="button" onClick={() => showView("center")} className="text-sm font-semibold text-[#1C1917]/55 transition hover:text-[#C2593F]">← Back to the center</button>
            <p className="mt-6 font-caveat text-3xl text-[#C2593F]">research · Elodie Lavigne</p>
            <h1 className="mt-2 max-w-4xl font-fraunces text-[clamp(36px,5vw,64px)] font-semibold leading-[1.05] tracking-tight">How floriation begins, and how carriers <span className="italic text-[#C2593F]">live beside one another.</span></h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#1C1917]/75">I am a psychologist, and my questions are about people: what sets off a first floriation, what makes two carriers comfortable together, and which habits help a gift feel manageable. Below are my working field notes and the conclusions I have reached so far.</p>
          </section>

          <section className="px-6 pt-4 pb-10">
            <div className="mx-auto max-w-[1300px]">
              <h2 className="font-fraunces text-4xl font-semibold">The field journal of <span className="italic text-[#C2593F]">Elodie Lavigne</span></h2>
              <p className="mt-2 max-w-2xl text-[#1C1917]/60">Working field notes from ongoing sessions: how floriation relates to temperament, why two people with the same flower develop different gifts, and how two carriers interact in the same space.</p>
              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                {JOURNAL.map((j) => (
                  <article key={j.d} className="rotate-[-0.6deg] rounded-[1.6rem] border border-[#D8C7BC] bg-[#FBF8F5] p-6 text-[#1C1917] shadow-xl">
                    <div className="font-caveat text-2xl text-[#C2593F]">{j.d}</div>
                    <h3 className="mt-1 font-fraunces text-xl font-semibold leading-snug">{j.t}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#1C1917]/85">{j.b}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* my thesis — four lines of research */}
          <section className="bg-[#1A1718] px-6 pt-10 pb-6 text-[#EFECE9]">
            <div className="mx-auto max-w-[1300px]">
              <div className="max-w-3xl">
                <div className="font-caveat text-2xl text-[#A99BD4]">from the folder marked “attachment”</div>
                <h2 className="mt-1 font-fraunces text-[clamp(30px,5vw,48px)] font-semibold leading-tight">
                  Inside my thesis: <span className="italic text-[#E07A5F]">four lines of research</span>
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-[#EFECE9]/80">
                  Alongside our clinical observations, I follow how gifted people build closeness: how the first flower appears, how carriers live beside each other, what folklore remembers, and which habits steady a gift.
                </p>
              </div>
              <div className="mt-12 grid gap-12 md:grid-cols-2">
                {LINES.map((ln) => (
                  <div key={ln.k}>
                    <div className="mono-label text-[9px] text-[#E07A5F]">{ln.k}</div>
                    <h3 className="mt-2 font-fraunces text-2xl font-semibold">{ln.h}</h3>
                    <div className="mt-5 space-y-4">
                      {ln.cards.map((c) =>
                        c.c === "folder" ? (
                          <div key={c.t} className="rotate-[-0.5deg] rounded-2xl border border-dashed border-[#A99BD4]/45 bg-[#242022] p-5">
                            <b className="font-fraunces text-[#A99BD4]">{c.t}</b>
                            <p className="mt-1.5 text-[13.5px] italic leading-relaxed text-[#EFECE9]/85">{c.d}</p>
                          </div>
                        ) : (
                          <div key={c.t} className="rounded-2xl border border-white/[0.09] bg-[#242022] p-5">
                            <b className={c.c === "a" ? "text-[#E07A5F]" : "text-[#A99BD4]"}>{c.t}</b>
                            <p className="mt-1.5 text-[15px] leading-relaxed text-[#EFECE9]/85">{c.d}</p>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 rounded-[6px] border border-[#D8C7BC] bg-[#FBF8F5] p-8 text-[#1C1917] shadow-xl">
                <div className="font-caveat text-2xl text-[#C2593F]">the conclusions I sign my name to · 2012</div>
                <div className="mt-3 border-t border-[#1C1917]/15" />
                <ol className="mt-5 space-y-4">
                  {[
                    ["Compatibility is a question of regulation.", "It depends less on how two flowers pair in a floriography handbook and more on whether one partner can safely hold the other's emotional discharge. Two carriers who are both running on empty tend toward mutual exhaustion unless they agree on clear habits for contact; a carrier paired with an ordinary partner often finds a natural calm."],
                    ["Emotional literacy matters as much as biology.", "Even a mild gift becomes unmanageable when a carrier has spent years terrified of their own feelings. My clinical notes show that naming the trigger, lowering baseline anxiety, and having a safe circle cut involuntary flares in half within six weeks."],
                    ["The researcher's paradox — my own blind spot.", "In my papers I note that grounding unions with ordinary people are statistically healthier and longer-lived. Still, I keep looking for scientific proof of the glowing lake legend. My own flower is the iris, the messenger and the bridge, and I am usually the one standing beside a pair while two people find their footing. Somewhere in drawing this map, I suspect I am looking for my own place on it."],
                  ].map(([t, d], i) => (
                    <li key={t} className="flex gap-4">
                      <span className="font-fraunces text-2xl font-black text-[#C2593F]">{i + 1}</span>
                      <div><b className="font-fraunces text-lg">{t}</b><p className="mt-1 text-[14px] leading-relaxed text-[#1C1917]/85">{d}</p></div>
                    </li>
                  ))}
                </ol>
                <div className="mt-6 flex items-end justify-between gap-8">
                  <p className="max-w-2xl text-[13px] leading-relaxed text-[#1C1917]/70">
                    Compiled from sessions and evening circles at Open Root, 2009–2012.
                  </p>
                  <div className="shrink-0 text-right">
                    <div className="ml-auto mb-1 h-px w-28 bg-[#1C1917]/25" />
                    <div className="font-caveat text-3xl italic leading-none text-[#1C1917]/85">E. Lavigne</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-x-8 gap-y-2 md:grid-cols-[210px_1fr]">
                <div className="font-caveat text-2xl leading-tight text-[#A99BD4]">a note on methods</div>
                <div className="border-l-2 border-[#A99BD4]/50 pl-6 text-[15px] leading-relaxed text-[#EFECE9]/75">
                  Mainstream neurobiologists sometimes tease that my pairing notes border on “petal astrology,” since temperament and emotional compatibility cannot be measured by a blood panel. Their work maps the physiology of the nervous system; mine looks at the human side — how two people share a room and a life. Even so, matching evening circles by temperament consistently gives our newcomers the steadiest adaptation rates in the center.
                  <div className="mt-1 text-right text-[13px] italic leading-tight text-[#EFECE9]/45">
                    <button type="button" onClick={() => openModal("quiz")} className="transition hover:opacity-70">see also: Petals &amp; Curls, our lighter side ↗</button>
                  </div>
                </div>
              </div>
            </div>
          </section>

        </>
      )}

      {modal && (
        <Modal onClose={() => setModal(null)}>
          {modal === "circle" && (sent ? (
            <div>
              <div className="font-caveat text-2xl text-[#C2593F]">you're on the list</div>
              <p className="mt-3 text-[15px] leading-relaxed">{sent}</p>
              <button onClick={() => setModal(null)} className="mt-6 rounded-full bg-[#C2593F] px-6 py-2.5 font-extrabold text-[#FBF7F4]">Close</button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); submitCircle(); }}>
              <div className="font-caveat text-2xl text-[#C2593F]">join a circle</div>
              <h3 className="mt-1 font-fraunces text-2xl font-semibold">Group intake · two evenings a week</h3>
              <div className="mt-5 space-y-3">
                <input value={fName} onChange={(e) => { setFName(e.target.value); setErrs((x) => ({ ...x, name: undefined })); }} placeholder="Name" className={inputCls} style={errs.name ? { borderColor: "#C2593F" } : undefined} />
                {errs.name && <p className="text-xs" style={{ color: "#C2593F" }}>{errs.name}</p>}
                <input value={fContact} onChange={(e) => { setFContact(e.target.value); setErrs((x) => ({ ...x, contact: undefined })); }} placeholder="Phone or email" className={inputCls} style={errs.contact ? { borderColor: "#C2593F" } : undefined} />
                {errs.contact && <p className="text-xs" style={{ color: "#C2593F" }}>{errs.contact}</p>}
                <div>
                  <div className="mb-2 text-sm font-semibold text-[#1C1917]/70">Pick a day</div>
                  <div className="flex flex-wrap gap-2">{["Tuesday · 19:00", "Thursday · 19:00"].map((d) => <button type="button" key={d} onClick={() => setFDay(d)} className={pillCls(fDay === d)}>{d}</button>)}</div>
                </div>
              </div>
              <button type="submit" className="mt-6 rounded-full bg-[#C2593F] px-7 py-3 font-extrabold text-[#FBF7F4] transition hover:brightness-110">Sign me up</button>
            </form>
          ))}

          {modal === "intake" && (sent ? (
            <div>
              <div className="font-caveat text-2xl text-[#C2593F]">request received</div>
              <p className="mt-3 text-[15px] leading-relaxed">{sent}</p>
              <button onClick={() => setModal(null)} className="mt-6 rounded-full bg-[#C2593F] px-6 py-2.5 font-extrabold text-[#FBF7F4]">Close</button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); submitIntake(); }}>
              <div className="font-caveat text-2xl text-[#C2593F]">first consultation</div>
              <h3 className="mt-1 font-fraunces text-2xl font-semibold">Book a 1-on-1 intake</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#1C1917]/65">A private first conversation in one of our upstairs consultation rooms, to map your triggers and plan next steps together.</p>
              <div className="mt-5 space-y-3">
                <input value={fName} onChange={(e) => { setFName(e.target.value); setErrs((x) => ({ ...x, name: undefined })); }} placeholder="Name" className={inputCls} style={errs.name ? { borderColor: "#C2593F" } : undefined} />
                {errs.name && <p className="text-xs" style={{ color: "#C2593F" }}>{errs.name}</p>}
                <input value={fContact} onChange={(e) => { setFContact(e.target.value); setErrs((x) => ({ ...x, contact: undefined })); }} placeholder="Phone or email" className={inputCls} style={errs.contact ? { borderColor: "#C2593F" } : undefined} />
                {errs.contact && <p className="text-xs" style={{ color: "#C2593F" }}>{errs.contact}</p>}
                <div>
                  <div className="mb-2 text-sm font-semibold text-[#1C1917]/70">Choose a specialist</div>
                  <div className="flex flex-wrap gap-2">{SPECIALISTS.map((s) => <button type="button" key={s} onClick={() => setFSpecialist(s)} className={pillCls(fSpecialist === s)}>{s}</button>)}</div>
                </div>
                <div>
                  <div className="mb-2 text-sm font-semibold text-[#1C1917]/70">Preferred time of day</div>
                  <div className="flex flex-wrap gap-2">{TIMES.map((t) => <button type="button" key={t} onClick={() => setFTime(t)} className={pillCls(fTime === t)}>{t}</button>)}</div>
                </div>
              </div>
              <button type="submit" className="mt-6 rounded-full bg-[#C2593F] px-7 py-3 font-extrabold text-[#FBF7F4] transition hover:brightness-110">Request a session</button>
            </form>
          ))}

          {modal === "quiz" && (() => {
            const [a1, a2] = quizA;
            const done = a1 !== null && a2 !== null;
            const score = (a1 === "L" ? 1 : 0) + (a2 === "L" ? 1 : 0);
            const verdict = score === 2
              ? ["VERDICT · LAUREL", "Your boss is a LAUREL — polished, ambitious, photosynthesises praise. Thrives on synergy and corner-office light. Handle with applause and a documented paper trail."]
              : score === 0
              ? ["VERDICT · THISTLE", "Your boss is a THISTLE — prickly, protective, allergic to buzzwords. Flourishes in chaos and answers \u201cnoted.\u201d to everything. Keeps open-plan offices in line with quiet determination."]
              : ["VERDICT · LAUREL\u2013THISTLE HYBRID", "Your boss is a rare LAUREL\u2013THISTLE HYBRID \u2014 ambitious and prickly at once. HR already has a file. Water occasionally; do not over-fertilise."];
            return (
              <div>
                <div className="font-caveat text-2xl text-[#C2593F]">petals &amp; curls quiz</div>
                <h3 className="mt-1 font-fraunces text-2xl font-semibold leading-snug">Office Horoscope: Is Your Boss a Laurel or a Thistle?</h3>
                {!done ? (
                  <div className="mt-5 space-y-5">
                    <div>
                      <div className="font-semibold">1 · Your boss’s feedback style is…</div>
                      <div className="mt-2 flex flex-wrap gap-2">{[["Praise sandwich, no bread", "L"], ["Reads your report aloud in meetings", "T"]].map(([t, v]) => <button type="button" key={t} onClick={() => setQuizA([v, quizA[1]])} className={`rounded-full px-4 py-2 text-sm font-bold transition ${a1 === v ? "border-2 border-[#C2593F] bg-[#C2593F] text-[#FBF7F4]" : "border-2 border-[#1C1917]/25 hover:border-[#C2593F]"}`}>{t}</button>)}</div>
                    </div>
                    <div>
                      <div className="font-semibold">2 · Monday, 9:00. Your boss…</div>
                      <div className="mt-2 flex flex-wrap gap-2">{[["Sends a calendar invite called \u201cquick synergy\u201d", "L"], ["Replies-all to say \u201cnoted.\u201d", "T"]].map(([t, v]) => <button type="button" key={t} onClick={() => setQuizA([quizA[0], v])} className={`rounded-full px-4 py-2 text-sm font-bold transition ${a2 === v ? "border-2 border-[#C2593F] bg-[#C2593F] text-[#FBF7F4]" : "border-2 border-[#1C1917]/25 hover:border-[#C2593F]"}`}>{t}</button>)}</div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-5">
                    <div className="inline-block rounded-full bg-[#C2593F] px-4 py-1.5 font-mono2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FBF7F4]">{verdict[0]}</div>
                    <p className="mt-3 text-[15px] leading-relaxed">{verdict[1]}</p>
                    <p className="mt-3 text-xs italic text-[#1C1917]/50">*Just for fun. The real work happens in the circle.</p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button onClick={() => setQuizA([null, null])} className="rounded-full border-2 border-[#1C1917]/40 px-6 py-2.5 font-extrabold">Retake</button>
                      <button onClick={() => { setModal(null); window.location.hash = "#/s/petals"; }} className="rounded-full bg-[#C2593F] px-6 py-2.5 font-extrabold text-[#FBF7F4]">Take it at the magazine →</button>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}

          {modal === "visit" && (
            <div>
              <div className="font-caveat text-2xl text-[#C2593F]">drop in</div>
              <h3 className="mt-1 font-fraunces text-2xl font-semibold">Visiting without an appointment</h3>
              <p className="mt-4 text-[15px] leading-relaxed">Drop-in hours · 09:00–21:00 daily. Stop by the front desk, have a cup of tea in the lounge, and meet the team. One-on-one sessions are booked in advance.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => openModal("intake")} className="rounded-full bg-[#C2593F] px-6 py-2.5 font-extrabold text-[#FBF7F4] transition hover:brightness-110">Book a 1-on-1 intake</button>
                <button onClick={() => setModal(null)} className="rounded-full border-2 border-[#1C1917]/40 px-6 py-2.5 font-extrabold">Close</button>
              </div>
            </div>
          )}
        </Modal>
      )}

      <footer className="px-6 py-8 text-center text-sm text-[#1C1917]/45">Open Root Center · independent behavioral clinic & peer support practice · strict confidentiality</footer>
    </div>
  );
}
