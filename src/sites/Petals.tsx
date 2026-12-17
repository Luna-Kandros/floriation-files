import { useEffect, useMemo, useState } from "react";
import { Floriation } from "../components/Floriation";
import { flowerById } from "../data/flowers";

type V = { E: number; A: number; C: number; N: number; O: number };

const TRAITS = ["E", "A", "C", "N", "O"] as const;
const TRAIT_LABEL: Record<(typeof TRAITS)[number], string> = { E: "Spark", A: "Warmth", C: "Order", N: "Weather", O: "Wonder" };

const TABS = [
  { id: "cover", label: "Cover & Articles", page: "p. 14" },
  { id: "pairings", label: "Pairings & Horoscopes", page: "p. 58" },
] as const;
type TabId = (typeof TABS)[number]["id"];

const QF = [
  { id: "sunflower", v: { E: 0.85, A: 0.85, C: 0.55, N: 0.25, O: 0.5 }, tag: "You bring the warm weather.", d: "You charge people with energy and see the good in a grey day. Open, friendly, generous with attention — you need the room to be bright. Under all that sunshine there is real resilience: you hold the line when it matters." },
  { id: "daisy", v: { E: 0.4, A: 0.9, C: 0.6, N: 0.65, O: 0.5 }, tag: "Honest, soft, loyal in every petal.", d: "People tell you the things they tell no one, because there are no masks on you. Devoted and caring — and more sensitive than you let on. The plainest flower is often the deepest feeler." },
  { id: "rose", v: { E: 0.7, A: 0.35, C: 0.7, N: 0.3, O: 0.6 }, tag: "Beauty, passion, defending what's yours.", d: "You don't bend. You have confidence and inner force; the thorns are simply how you guard what matters to you. Direct, dependable, unafraid of space. People are drawn to you, and learn to respect your boundaries." },
  { id: "lily", v: { E: 0.4, A: 0.65, C: 0.8, N: 0.3, O: 0.7 }, tag: "Harmony, grace, an inner quiet.", d: "A person of order and depth. You love beauty in its quiet forms: everything in its place, aesthetic and calm. Steady, never frantic. People who need peace find it near you." },
  { id: "orchid", v: { E: 0.25, A: 0.6, C: 0.6, N: 0.75, O: 0.85 }, tag: "Mystery, depth, sensitivity.", d: "A rare flower: finely tuned, deep, with a rich inner world. Music, words, other people's pain reach you — and you aren't ashamed of it. You need particular care and your own space; those who earn your trust receive remarkable loyalty." },
  { id: "periwinkle", v: { E: 0.3, A: 0.85, C: 0.7, N: 0.55, O: 0.45 }, tag: "Fidelity, modesty, constancy.", d: "Reliability itself. You don't shout, you don't chase the centre of attention, but anyone can lean on you. You keep relationships, remember what matters and keep your word." },
  { id: "poppy", v: { E: 0.65, A: 0.5, C: 0.3, N: 0.55, O: 0.9 }, tag: "Dreaming, bright, free.", d: "An improvised flower. Vivid, spontaneous and imaginative — plans stifle you and routine puts you out. You are drawn to the new, the strange, the beautiful, and you change course without fear. You light up others, and sometimes yourself — fast, bright, unforgettable." },
  { id: "cactus", v: { E: 0.3, A: 0.3, C: 0.8, N: 0.35, O: 0.45 }, tag: "Self-sufficiency, endurance, independence.", d: "You don't need constant feeding from outside. Independent and tough with clear boundaries, you cope alone and spend nothing on the pointless. Behind the prickle hides dependability, and the ability to survive where others give up." },
];

const QS: Record<string, [string, [string, number][]][]> = {
  E: [["You arrive at a party where you hardly know anyone. For the first ten minutes you…", [["Introduce yourself to people", 2], ["Stay near the people you know", 1], ["Find a quiet corner and watch", 0]]], ["The perfect Friday night is…", [["Loud bar, new faces", 2], ["Dinner with two or three close friends", 1], ["Home, a series, nobody calling", 0]]], ["You're asked to speak in front of thirty people.", [["Thrilled — I love a stage", 2], ["I'll manage if I must", 1], ["Absolute torture", 0]]]],
  A: [["A friend asks you to help them move on your day off.", [["Yes, instantly, even if inconvenient", 2], ["If it's really needed", 1], ["Sorry, busy", 0]]], ["A coworker gets the promotion you wanted.", [["Genuinely happy for them", 2], ["Mixed feelings, nothing visible", 1], ["Annoyed and resentful", 0]]], ["In an argument you mostly…", [["Look for common ground", 2], ["Hold my position, politely", 1], ["Need to win", 0]]]],
  C: [["Your desk is usually…", [["Everything in its place", 2], ["Creative chaos", 1], ["Pure chaos, and I'm fine", 0]]], ["A deadline is a week away. You…", [["Start immediately", 2], ["Spread it over a few days", 1], ["Do it the night before", 0]]], ["When plans fall apart, you…", [["Get really irritated", 2], ["Feel it a bit", 1], ["Rearrange easily", 0]]]],
  N: [["A loved one hasn't answered in a day. You…", [["Worry; the dark thoughts come", 2], ["Notice but don't spiral", 1], ["Everyone has things to do", 0]]], ["Before an important event you…", [["Barely sleep", 2], ["Feel a little nervous", 1], ["Hardly notice", 0]]], ["Your emotions are…", [["Vivid — I can flare up", 2], ["Moderate", 1], ["Level", 0]]]],
  O: [["In an unfamiliar city your route is…", [["Wherever my feet go", 2], ["A mix of known and new", 1], ["A plan I've already checked", 0]]], ["An unfamiliar dish on the menu. You…", [["Order it to find out", 2], ["Ask what's popular", 1], ["Take the familiar one", 0]]], ["A sudden chance to change careers.", [["Gladly try something new", 2], ["Think about it, scared", 1], ["Stay in my groove", 0]]]],
};
const QUESTIONS = [0, 1, 2].flatMap((i) => TRAITS.map((t) => ({ t, q: QS[t][i] })));

const HORO: [string, string, string][] = [["laurel", "Will run the meeting. Has read your file.", "Do not ask for credit."], ["rose", "Honest to a fault; says what the room is thinking.", "Do not date. (You will.)"], ["thistle", "Never forgives a slight. Never makes one.", "Keeps receipts from Q3 2010. Bring coffee, not excuses."], ["sunflower", "Hired for 'charm'. Knows exactly why.", "Don't take them for granted."], ["iris", "Delivers the news you didn't want, kindly.", "Listen the first time."], ["poppy", "Brilliant by Tuesday. Gone by Friday.", "Do not give them a spreadsheet."], ["daisy", "The only one the cat likes.", "Never underestimate."], ["cactus", "Eats lunch alone and out-performs you.", "Leave a note, not a visit."]];

/* ───────── Cover features content ───────── */
const SIGNS: [string, string][] = [
  ["They never ask who’s chairing.", "The chair simply drifts toward them. Furniture knows."],
  ["The invite arrives with an agenda — and a conclusion.", "Item 4, “Discussion”, is a courtesy."],
  ["Silence is a tool.", "They let it sit until you fill it. You will fill it."],
  ["They have read your file. All of it.", "Including the footnotes you added at 2 a.m."],
  ["They thank you in advance.", "Consider it advance scheduling."],
];

function Laurel() {
  return (
    <article className="text-[#2a0640]">
      <div className="bg-[#fff6e0] px-6 py-14 md:px-14 md:py-16">
        <div className="mx-auto grid max-w-6xl items-start gap-x-16 gap-y-12 lg:grid-cols-2">
          {/* left: the story */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.3em] text-[#b0319e]">Office botany · p. 14</p>
            <h2 style={display} className="mt-4 text-5xl font-black italic leading-[.95] md:text-6xl">Is Your Boss a Laurel?</h2>
            <p style={display} className="mt-5 inline-block bg-[#2a0640] px-4 py-2 text-xl font-bold italic leading-tight text-white md:text-2xl">5 Signs You Can’t Unsee</p>

            <p style={display} className="mt-9 max-w-xl text-xl italic leading-snug text-[#2a0640]/75 md:text-2xl">
              A workaholic is tired. A Laurel is prepared. Here is how to tell them apart before the Monday meeting.
            </p>
            <p className="mt-3 text-[11px] font-bold uppercase tracking-[.2em] text-[#2a0640]/45">By Marguerite Vane</p>

            <p className="mt-8 max-w-xl text-[17px] leading-relaxed first-letter:float-left first-letter:mr-2 first-letter:font-['Bodoni_Moda'] first-letter:text-6xl first-letter:font-black first-letter:italic first-letter:leading-[.8] first-letter:text-[#b0319e]">
              You know the type. The meeting starts at nine, but the decision was made at eight-forty, quietly, in a
              corridor nobody remembers walking through. Laurels simply arrive with the decision already made.
            </p>
          </div>

          {/* right: the specimen plate + the field key */}
          <div>
            <figure className="m-0 flex flex-col items-center bg-[#2a0640] px-6 py-9 text-center">
              <Medallion kind="laurel" size={150} />
              <figcaption style={display} className="mt-3 text-xs italic text-white/55">Fig. 1 — mid-meeting.</figcaption>
            </figure>

            <ol className="mt-10 space-y-7">
              {SIGNS.map(([title, note], i) => (
                <li key={title} className="flex items-start gap-4">
                  <span aria-hidden style={display} className="grid h-9 w-9 shrink-0 place-items-center bg-[#ffe94a] text-lg font-black italic leading-none text-[#2a0640]">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-extrabold leading-snug">{title}</h3>
                    <p className="mt-1 text-[15px] leading-snug text-[#2a0640]/70">{note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="bg-[#2a0640] px-6 py-12 text-center md:px-14">
        <blockquote style={display} className="mx-auto max-w-3xl text-2xl font-bold italic leading-tight text-white md:text-3xl">
          “A workaholic stays late. A Laurel makes the late irrelevant.”
        </blockquote>
        <p className="mt-4 text-[11px] font-extrabold uppercase tracking-[.3em] text-[#ffe94a]">Overheard in Accounts, 4th floor</p>
      </div>
    </article>
  );
}

const THISTLE_FLAGS: [string, number][] = [
  ["Remembers every slight — with dates", 5],
  ["Never makes one (suspicious in itself)", 3],
  ["Replies in four minutes or four days", 4],
  ["Meets your mother, forms an opinion, shares nothing", 4],
  ["Loyalty: total, slightly terrifying", 2],
  ["Never forgets your birthday. Never mentions it.", 1],
];
const THISTLE_KIT = ["Bring a notebook.", "Never say “it's fine”.", "Learn the date of the Incident."];

const IN_LIST = ["PETAL•ON transfers on the collarbone", "Asking “what's your flower?” before “what's your number?”", "Pairing charts at brunch", "Orchid-violet manicures", "A desk cactus: low maintenance, high attitude", "Glowing quietly and calling it “a mood”"];
const OUT_LIST = ["Panic-mode cable shows at 11 p.m.", "“Breaking: someone is feeling something”", "Sun-sign horoscopes (so 2011)", "Beige, as a coping strategy", "Whispering “is that a flower?” in elevators", "Pretending the meeting isn't moving you"];

const BARS = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 2, 1, 3];
const fl = (id: string) => flowerById(id)!;

/* ───────── Small pieces ───────── */
// `size` = diameter of the circle. The flower is drawn a bit larger (`fill`) and clipped, so it fills the medallion.
function Medallion({ kind, size = 150, fill = 1.15 }: { kind: string; size?: number; fill?: number }) {
  return (
    <div className="mx-auto flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#2a0640] ring-[3px] ring-[#ffe94a]/80" style={{ width: size, height: size }}>
      <Floriation kind={kind} color={fl(kind).color} size={Math.round(size * fill)} float strength={1.4} className="max-w-none shrink-0" />
    </div>
  );
}

function Barcode() {
  return (
    <div className="bg-white px-2 pb-1 pt-1.5 text-center text-[#1a0a24]">
      <div className="flex h-9 items-stretch justify-center">
        {BARS.map((w, i) => <div key={i} className={i % 2 === 0 ? "bg-[#1a0a24]" : "bg-transparent"} style={{ width: w * 1.5 }} />)}
      </div>
      <div className="mt-0.5 font-jost text-[9px] font-bold tracking-[0.25em]">$4.99</div>
    </div>
  );
}

const display = { fontFamily: "'Bodoni Moda', serif" };

function CoverLines() {
  return (
    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent px-5 pb-5 pt-28">
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col items-start gap-[3px]">
          {/* главная — крупная, белые полосы */}
          <span style={display} className="bg-white px-3 py-1 text-[28px] font-black italic uppercase leading-none text-[#14041c]">
            Is your boss
          </span>
          <span style={display} className="bg-white px-3 py-1 text-[28px] font-black italic uppercase leading-none text-[#14041c]">
            a Laurel?
          </span>

          {/* вторая — чёрные полосы, белый текст */}
          <span className="mt-3 bg-black px-2.5 py-1 text-[12px] font-extrabold uppercase leading-none tracking-[.12em] text-white">
            Why you shouldn’t
          </span>
          <span className="bg-black px-2.5 py-1 text-[12px] font-extrabold uppercase leading-none tracking-[.12em] text-white">
            date a Thistle
          </span>

          {/* третья — снова белая, короче */}
          <span className="mt-3 bg-white px-2.5 py-1 text-[12px] font-extrabold uppercase leading-none tracking-[.12em] text-[#14041c]">
            What’s in / what’s out
          </span>

          <span className="mt-3 text-[11px] font-bold uppercase tracking-[.14em] text-white/85">
            <span className="text-[#ffe94a]">+</span> Office horoscopes for the week
          </span>
        </div>

        <Barcode />
      </div>
    </div>
  );
}

const LETTERS = [
  { who: "Frazzled in Fresno", likes: 211,
    text: "My boyfriend is a Thistle and says that’s ‘not a personality’. Your Thistle article was eleven pages of reasons why he’s right. Help?" },
  { who: "A Daisy, allegedly", likes: 134,
    text: "I took the quiz four times. I got Daisy, Cactus, Orchid, and ‘Rose, with a hint of tax lawyer’. Please advise." },
  { who: "Anonymous (a real one)", likes: 342,
    text: "I actually floriate. Your pairings are cute. The pairings are wrong about me, but cute. Please stop calling it astrology — sort of." },
];

function Mailbag() {
  return (
    <section id="mailbag" className="bg-[#3b0a52] px-6 py-20 md:px-14">
      <p className="text-[11px] font-bold uppercase tracking-[.3em] text-[#ffe94a]">Readers write · p. 90</p>
      <h2 style={display} className="mt-2 text-6xl font-black italic text-white md:text-7xl">Mailbag</h2>
      <p className="mt-4 max-w-xl text-white/65">
        Dear Petals… Letters are edited for length and for dignity. This spring we print only what the post brought us.
      </p>

      <div className="mt-14 grid gap-14 md:grid-cols-3 md:gap-12">
        {LETTERS.map((l) => (
          <figure key={l.who} className="m-0">
            <span aria-hidden style={display} className="block h-8 text-7xl leading-[.8] text-[#ffe94a]">“</span>
            <blockquote style={display} className="mt-4 text-[20px] italic leading-snug text-[#fff6e0]">
              {l.text}
            </blockquote>
            <figcaption className="mt-5 text-[11px] font-extrabold uppercase tracking-[.2em] text-white">
              {l.who}
              <span className="ml-2 font-normal normal-case tracking-normal text-white/45">♥ {l.likes}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const AdMark = () => (
  <span className="absolute right-0 top-0 z-10 bg-white/90 px-1.5 py-[3px] text-[9px] font-bold leading-none text-black/55">
    Ad
  </span>
);

/* 728×90 — leaderboard */
function PetalOnBanner() {
  return (
    <div className="relative flex min-h-[250px] flex-col justify-between border border-white/25 bg-gradient-to-br from-[#ff8fd8] via-[#c76bff] to-[#6f55ff] p-6 text-white">
      <AdMark />
      <div>
        <p style={display} className="text-4xl font-black italic leading-none">PETAL•ON</p>
        <p className="mt-3 text-sm font-extrabold leading-snug">Temporary floriation transfers. 12 for $6.99.</p>
        <p className="mt-1 text-sm leading-snug text-white/90">Look like you feel too much — on weekends only.</p>
      </div>
      <div>
        <button type="button" className="bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#6a2bd9]">
          Get 12 →
        </button>
        <p className="mt-3 text-[9px] leading-snug text-white/70">
          Cosmetic temporary transfer · Not a medical device · Washes off easily with soap and warm water.
        </p>
      </div>
    </div>
  );
}

function RetreatBanner() {
  return (
    <div className="relative flex min-h-[250px] flex-col justify-between border border-white/25 bg-[#f2e0d3] p-6 text-[#3a1e2b] md:h-[250px]">
      <AdMark />
      <div>
        <p style={display} className="text-[32px] font-normal italic leading-[1.05]">
          Awaken your inner flower
        </p>
        <p className="mt-3 text-sm leading-snug">
          Five days. Country lodge. Journalling, breath, stillness. <b>$2,400, all-in.</b>
        </p>
      </div>
      <button type="button" className="self-start bg-[#4a2535] px-3.5 py-2 text-xs font-bold text-white">
        Limited floriation circle · 12 places
      </button>
    </div>
  );
}

/* ~300×250 — medium rectangle */
function OnlyFlors() {
  return (
    <div className="relative flex min-h-[250px] flex-col justify-between border border-white/25 bg-[#140a1c] p-6 md:h-[250px]">
      <AdMark />
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#ff7fd0]">
          18+ · after dark · discreet billing
        </p>
        <p
          style={{ fontFamily: "Anton, Impact, 'Arial Narrow', sans-serif" }}
          className="mt-1 text-[34px] leading-none tracking-tight text-[#ff9bdc]"
        >
          ONLYFLORS.COM
        </p>
        <p className="mt-3 text-sm leading-snug text-white/90">
          Private livestreams, custom requests, and discreet billing that never names the club.
        </p>
      </div>
      <p className="font-mono text-[9px] uppercase leading-snug tracking-[.12em] text-white/40">
        18+ adults only · Billed as PC Media Group · Cancel anytime.
      </p>
    </div>
  );
}

function Ads() {
  return (
    <section className="bg-[#2a0640] px-4 py-16">
      <div className="mx-auto grid max-w-6xl items-stretch gap-5 md:grid-cols-3">
        <PetalOnBanner />
        <RetreatBanner />
        <OnlyFlors />
      </div>
    </section>
  );
}

function Colophon() {
  return (
    <footer className="bg-[#2a0640] px-6 py-10 text-center">
      <p className="text-[10px] uppercase tracking-[.35em] text-white/35">
        Petals &amp; Curls · Printed on paper that has never floriated
      </p>
    </footer>
  );
}

function Flag({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 12 14" className="h-5 w-4" aria-hidden>
      <path d="M1.5 0v14" stroke={on ? "#ff4b5c" : "rgba(255,255,255,.2)"} strokeWidth="1.5" />
      <path d="M1.5 1h9.5l-2.8 3.4L11 7.8H1.5z" fill={on ? "#ff4b5c" : "rgba(255,255,255,.14)"} />
    </svg>
  );
}

function Kicker({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return <div className={`text-[11px] font-bold uppercase tracking-[0.3em] ${dark ? "text-[#b0309a]" : "text-[#ffe94a]"}`}>{children}</div>;
}

function Folio({ n, dark }: { n: string; dark?: boolean }) {
  return <span className={`font-bodoni text-6xl font-black italic leading-none ${dark ? "text-[#b0309a]/25" : "text-[#ffe94a]/30"}`}>{n}</span>;
}

function PairCard({ id, onChange }: { id: string; onChange: (v: string) => void }) {
  const f = QF.find((x) => x.id === id) ?? QF[0];
  return (
    <div className="flex h-full flex-col border border-white/15 bg-white/[0.08] p-6 text-center">
      <Floriation kind={f.id} color={fl(f.id).color} size={120} className="mx-auto" float />
      <select value={id} onChange={(e) => onChange(e.target.value)} className="mt-2 w-full rounded-full border border-white/30 bg-[#2a0640] px-4 py-2 text-center font-bodoni text-xl font-bold italic">
        {QF.map((x) => <option key={x.id} value={x.id}>{fl(x.id).name}</option>)}
      </select>
      <p className="mt-3 flex-1 font-bodoni text-sm italic text-white/65">{f.tag}</p>
    </div>
  );
}

/* ───────── Page ───────── */
export default function Petals() {
  const [tab, setTab] = useState<TabId>("cover");
  const [quizOpen, setQuizOpen] = useState(false);
  const [step, setStep] = useState(-1);
  const [sc, setSc] = useState<V>({ E: 0, A: 0, C: 0, N: 0, O: 0 });
  const [pa, setPa] = useState("rose");
  const [pb, setPb] = useState("thistle");

  const res = useMemo(() => {
    const norm = Object.fromEntries(TRAITS.map((t) => [t, sc[t] / 6])) as V;
    const rank = QF.map((f) => ({ f, d: Math.sqrt(TRAITS.reduce((s, t) => s + (norm[t] - f.v[t]) ** 2, 0)) })).sort((a, b) => a.d - b.d);
    return { a: rank[0].f, b: rank[1].f };
  }, [sc]);

  const answer = (t: string, v: number) => {
    setSc((p) => ({ ...p, [t]: p[t as keyof V] + v }));
    setStep((s) => s + 1);
  };
  const reset = () => { setSc({ E: 0, A: 0, C: 0, N: 0, O: 0 }); setStep(-1); };
  const done = step >= QUESTIONS.length;
  const youId = done ? res.a.id : null;

  const closeQuiz = () => setQuizOpen(false);
  const turn = (id: TabId) => { setTab(id); window.scrollTo({ top: 0 }); };

  // quiz mode: lock page scroll, Esc closes
  useEffect(() => {
    if (!quizOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setQuizOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [quizOpen]);

  const fA = QF.find((f) => f.id === pa) ?? QF[2], fB = QF.find((f) => f.id === pb) ?? QF[0];
  const dist = Math.sqrt(TRAITS.reduce((s, t) => s + (fA.v[t] - fB.v[t]) ** 2, 0));
  const score = Math.max(7, Math.round(100 - dist * 62 + (pa === pb ? 10 : 0)));
  const verdict = score >= 70 ? ["Harmonize", "An intuitive pair. Teamwork, understanding, shared silences. Suspiciously easy."] : score >= 42 ? ["Friction & fire", "Different weather systems. Interesting dinners, difficult Sundays."] : ["Volatile", "Opposites at the wrong frequency. Do not argue in the stairwell."];

  const flagAvg = THISTLE_FLAGS.reduce((s, [, n]) => s + n, 0) / THISTLE_FLAGS.length;
  const goMail = () => document.getElementById("mailbag")?.scrollIntoView({ behavior: "smooth" });

  const contents: { label: string; page: string; go?: () => void; here?: boolean }[] = [
    { label: "Cover features", page: "14", here: true },
    { label: "Flower Quiz — 15 questions", page: "34", go: () => setQuizOpen(true) },
    { label: "Pairings & Horoscopes", page: "58", go: () => turn("pairings") },
    { label: "Mailbag", page: "90", go: goMail },
  ];

  function CoverStoryText() {
    return (
      <div>
        <span className="inline-block bg-[#ffe94a] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[.3em] text-[#3b0a52]">
          Cover story
        </span>
        <h2 style={display} className="mt-4 text-5xl font-black italic leading-[.95] text-white md:text-7xl">
          Which flower are you —{" "}
          <span className="text-[#ff9bf0]">even if you don’t floriate?</span>
        </h2>
        <p className="mt-6 max-w-md text-lg text-white/75">
          One very serious answer. Take it at your desk. Take it during the meeting.
        </p>
        <button
          onClick={() => setQuizOpen(true)}
          className="mt-8 rounded-full bg-white px-8 py-4 text-sm font-extrabold uppercase tracking-[.2em] text-[#3b0a52] transition hover:bg-[#ffe94a]"
        >
          Take the quiz →
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#3b0a52] via-[#4a1066] to-[#2a0640] font-jost text-white">
      <style>{`@keyframes pcFade{from{opacity:0}to{opacity:1}}.pc-fade{animation:pcFade .4s ease both}@media (prefers-reduced-motion:reduce){.pc-fade{animation:none}}`}</style>

      {/* masthead */}
      <header className="px-6 pt-8">
        <div className="relative mx-auto max-w-[1200px] text-center">
          <div className="pointer-events-none absolute inset-x-0 top-1/2 h-48 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(231,123,255,.30),transparent_68%)]" />
          <div className="relative text-[10px] font-bold uppercase tracking-[0.45em] text-[#ffe94a]">
            ✦ The Flower Issue ✦
          </div>
          <h1 className="relative inline-block px-4 pb-2 font-bodoni text-[clamp(56px,12.5vw,190px)] font-black italic leading-[0.95] tracking-tight" style={{ background: "linear-gradient(180deg,#ffffff 15%,#ffd6f6 75%)", WebkitBackgroundClip: "text", color: "transparent", filter: "drop-shadow(0 6px 28px rgba(231,123,255,.35))" }}>
            Petals &amp; Curls
          </h1>
          <div className="relative pb-5 text-center text-[10px] uppercase tracking-[0.3em] text-white/60">The magazine that floriated first</div>
        </div>

        {/* section strip */}
        <nav aria-label="Sections of this issue" className="mx-auto max-w-[1200px]">
          <div role="tablist" className="grid grid-cols-2 divide-x divide-white/15">
            {TABS.map((t) => {
              const active = tab === t.id;
              return (
                <button key={t.id} role="tab" aria-selected={active} onClick={() => turn(t.id)} className={`px-2 py-3 text-center transition-colors sm:px-4 ${active ? "bg-[#ffe94a] text-[#3b0a52]" : "text-white/75 hover:bg-white/10 hover:text-white"}`}>
                  <div className="font-bodoni text-[15px] font-black italic leading-tight sm:text-2xl">{t.label}</div>
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      <main key={tab} className="pc-fade">
        {/* ═════════ 01 · COVER & ARTICLES (the whole front-of-book + back-of-book) ═════════ */}
        {tab === "cover" && (
          <>
            <section className="mx-auto grid max-w-[1200px] gap-12 px-6 py-12 lg:grid-cols-[380px_1fr]">
              {/* the cover */}
              <div className="relative mx-auto w-full max-w-[380px] overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,.8)] ring-1 ring-white/20">
                <img src="media/petals-cover.jpg" alt="Petals & Curls, Issue 14 cover: a marble bust with flowers" className="aspect-[2/3] w-full object-cover" />
                <div className="absolute inset-x-0 top-0 h-36" style={{ background: "linear-gradient(to bottom, rgba(42,6,64,.95), rgba(42,6,64,.6) 55%, rgba(42,6,64,0))" }} />

                <div className="absolute inset-x-4 top-3 text-center">
                  <div className="font-bodoni text-[34px] font-black italic leading-none text-[#ffd6f6]">Petals &amp; Curls</div>
                  <div className="mt-1 flex items-center gap-2 text-[8px] font-bold uppercase tracking-[0.3em] text-[#ffe94a]"><span className="h-px flex-1 bg-[#ffe94a]/50" />Issue 14 · Spring 2012<span className="h-px flex-1 bg-[#ffe94a]/50" /></div>
                </div>

                <div aria-hidden className="absolute right-3 top-[88px] grid h-[68px] w-[68px] rotate-12 place-items-center rounded-full bg-[#ffe94a] text-center text-[9px] font-black uppercase leading-tight text-[#3b0a52] shadow-lg">15 quiz<br />questions<br />inside!</div>

                <CoverLines />
              </div>

              {/* cover story */}
              <div className="self-center">
                <CoverStoryText />

                <div className="mt-10 max-w-md pt-4">
                  <div className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#ffe94a]">In this issue</div>
                  <ul className="mt-2 divide-y divide-white/10">
                    {contents.map((c) => (
                      <li key={c.label}>
                        <button onClick={c.go} disabled={!c.go} className="flex w-full items-baseline gap-3 py-2 text-left transition enabled:hover:text-[#ffe94a]">
                          <span className="font-bodoni text-lg italic">{c.label}</span>
                          <span className="flex-1 border-b border-dotted border-white/30" />
                          <span className="text-xs text-white/50">{c.here ? "you are here" : `p. ${c.page}`}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* cover features */}
            <section className="px-6 pb-14">
              <div className="mx-auto max-w-[1200px]">
                <div className="flex flex-wrap items-end justify-between gap-4 pb-4">
                  <div>
                    <Kicker>Cover features · pp. 14–31</Kicker>
                    <h2 className="mt-1 font-bodoni text-5xl font-black italic leading-none md:text-6xl">The headlines, unpacked.</h2>
                  </div>
                  <p className="max-w-xs font-bodoni text-lg italic text-white/60 md:text-right">Three stories from the cover, edited for people with meetings.</p>
                </div>

                {/* Laurel */}
                <div className="mt-10"><Laurel /></div>

                {/* 02 · Thistle */}
                <article className="mt-8 overflow-hidden rounded-[2rem] border border-white/15 bg-[#2a0640] shadow-2xl">
                  <div className="grid lg:grid-cols-[1.15fr_1fr]">
                    <div className="flex flex-col bg-black/25 p-8 md:p-12">
                      <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/60">The red-flag index</div>
                      <ul className="mt-3 divide-y divide-white/10">
                        {THISTLE_FLAGS.map(([label, n]) => (
                          <li key={label} className="flex items-center justify-between gap-4 py-3">
                            <span className="text-[15px] leading-snug text-white/90">{label}</span>
                            <span className="flex shrink-0 gap-0.5" aria-label={`${n} of 5 flags`}>{[1, 2, 3, 4, 5].map((i) => <Flag key={i} on={i <= n} />)}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5 bg-[#3b0a52] p-5">
                        <div className="flex items-end justify-between gap-4">
                          <div><div className="text-[10px] uppercase tracking-[0.3em] text-[#ffe94a]">Overall verdict</div><div className="font-bodoni text-xl italic">Proceed — with a notebook.</div></div>
                          <div className="font-bodoni text-4xl font-black italic leading-none text-[#ff4b5c]">{flagAvg.toFixed(1)}<span className="text-base text-white/50"> / 5</span></div>
                        </div>
                        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-[#ffe94a] to-[#ff4b5c]" style={{ width: `${(flagAvg / 5) * 100}%` }} /></div>
                      </div>
                      <div className="mt-6 border-t border-white/10 pt-5">
                        <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#ffe94a]">If you must</div>
                        <ul className="mt-2 space-y-1.5 font-bodoni text-lg italic text-white/85">
                          {THISTLE_KIT.map((x, i) => <li key={x} className="flex gap-3"><span className="text-[#ffe94a]">{i + 1}.</span>{x}</li>)}
                        </ul>
                      </div>
                    </div>

                    <div className="p-8 md:p-12">
                      <div className="flex items-center gap-4"><Folio n="02" /><Kicker>Love &amp; other hazards · p. 22</Kicker></div>
                      <h3 className="mt-4 font-bodoni text-5xl font-black italic leading-[1.02] md:text-6xl">Why You Shouldn't Date a Thistle</h3>
                      <div className="mt-2 font-bodoni text-2xl italic text-[#ffb3f0] md:text-3xl">The 11-page verdict, condensed.</div>
                      <div className="mt-1 text-[11px] uppercase tracking-[0.25em] opacity-50">By the Features Desk, with legal</div>
                      <p className="mt-5 text-[17px] leading-relaxed text-white/80">Our full investigation ran eleven pages and three lawyers. You have a lunch break. Left: the flags, ranked. Below: the only quote that matters.</p>
                      <div className="mt-8 flex items-center gap-5 bg-[#3b0a52] p-5">
                        <Medallion kind="thistle" size={96} />
                        <blockquote className="font-bodoni text-2xl font-bold italic leading-snug">“He isn't cold. He's archiving.”</blockquote>
                      </div>
                    </div>
                  </div>
                </article>

                {/* 03 · In / Out */}
                <article className="mt-8 overflow-hidden rounded-[2rem] border-2 border-[#ffe94a] shadow-2xl">
                  <div className="bg-[#3b0a52] px-8 py-8 text-center">
                    <div className="flex items-center justify-center gap-4"><Folio n="03" /><Kicker>The list · p. 28</Kicker></div>
                    <h3 className="mt-2 font-bodoni text-5xl font-black italic leading-none md:text-6xl">What's <span className="text-[#ffe94a]">IN</span> / What's <span className="text-[#ff8ad8]">OUT</span></h3>
                    <div className="mt-2 text-xs uppercase tracking-[0.4em] text-white/60">Spring 2012</div>
                  </div>
                  <div className="grid md:grid-cols-2">
                    <div className="bg-[#ffe94a] p-8 text-[#3b0a52] md:p-10">
                      <div className="font-bodoni text-4xl font-black italic">IN ✦</div>
                      <ul className="mt-3">{IN_LIST.map((x) => <li key={x} className="flex gap-3 border-b border-[#3b0a52]/15 py-3 text-[17px] font-semibold leading-snug"><span className="font-bodoni italic">+</span>{x}</li>)}</ul>
                    </div>
                    <div className="bg-[#2a0640] p-8 text-white/80 md:p-10">
                      <div className="font-bodoni text-4xl font-black italic text-[#ff8ad8]">OUT ✕</div>
                      <ul className="mt-3">{OUT_LIST.map((x) => <li key={x} className="flex gap-3 border-b border-white/10 py-3 text-[17px] leading-snug"><span className="font-bodoni italic text-[#ff8ad8]">–</span>{x}</li>)}</ul>
                    </div>
                  </div>
                </article>

              </div>
            </section>

            {/* mailbag */}
            <Mailbag />

            {/* ads */}
            <Ads />
          </>
        )}

        {/* ═════════ 02 · PAIRINGS & HOROSCOPES ═════════ */}
        {tab === "pairings" && (
          <>
            <section className="px-6 py-14">
              <div className="mx-auto max-w-[1100px]">
                <Kicker>petal astrology</Kicker>
                <h2 className="font-bodoni text-5xl font-black italic md:text-6xl">Should you? Shouldn't you?</h2>
                <p className="mt-2 max-w-xl text-white/65">Elodie Lavigne's pairing theory, popularized. Neurobiologists call it “petal astrology”. Your mother calls it “sweet”.</p>


                <div className="mt-8 grid items-stretch gap-6 md:grid-cols-[1fr_170px_1fr]">
                  <PairCard id={pa} onChange={setPa} />
                  <div className="grid place-items-center">
                    <div className="grid h-40 w-40 place-items-center rounded-full shadow-xl" style={{ background: `conic-gradient(#ffe94a ${score}%, rgba(255,255,255,.14) 0)` }}>
                      <div className="grid h-[8.4rem] w-[8.4rem] place-items-center rounded-full bg-[#3b0a52] text-center">
                        <div><div className="font-bodoni text-5xl font-black">{score}%</div><div className="mt-0.5 px-2 text-[10px] uppercase tracking-widest text-[#ffe94a]">{verdict[0]}</div></div>
                      </div>
                    </div>
                  </div>
                  <PairCard id={pb} onChange={setPb} />
                </div>

                <p className="mt-6 text-center font-bodoni text-2xl italic text-white/90">{verdict[1]}</p>

                <div className="mx-auto mt-8 max-w-2xl border border-white/15 bg-black/20 p-6">
                  <div className="mb-4 text-center text-[11px] font-bold uppercase tracking-[0.3em] text-white/60">The chemistry, petal by petal</div>
                  <div className="space-y-3">
                    {TRAITS.map((t) => (
                      <div key={t} className="grid grid-cols-[1fr_84px_1fr] items-center gap-3">
                        <div className="flex justify-end"><div className="h-2.5 rounded-full" style={{ width: `${fA.v[t] * 100}%`, background: fl(fA.id).color }} /></div>
                        <div className="text-center text-[11px] uppercase tracking-widest text-white/70">{TRAIT_LABEL[t]}</div>
                        <div className="flex justify-start"><div className="h-2.5 rounded-full" style={{ width: `${fB.v[t] * 100}%`, background: fl(fB.id).color }} /></div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 grid grid-cols-[1fr_84px_1fr] gap-3 font-bodoni text-sm italic text-white/70"><div className="text-right">{fl(fA.id).name}</div><div /><div>{fl(fB.id).name}</div></div>
                </div>
              </div>
            </section>

            <section className="px-6 pb-14">
              <div className="mx-auto max-w-[1200px]">
                <div className="pb-4">
                  <Kicker>Your week at the office, by flower</Kicker>
                  <h2 className="mt-1 font-bodoni text-5xl font-black italic leading-none md:text-6xl">Office horoscopes</h2>
                  {youId && !HORO.some(([k]) => k === youId) && <p className="mt-3 font-bodoni italic text-white/65">Your flower, {fl(youId).name}, isn't in this week's column. {fl(youId).name}s rarely are.</p>}
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {HORO.map(([k, a, b], i) => {
                    const you = k === youId;
                    return (
                      <div key={k} className={`relative overflow-hidden bg-white/[0.08] p-6 ${you ? "ring-2 ring-[#ffe94a]" : ""}`}>
                        <div className="flex items-start justify-between">
                          <Floriation kind={k} color={fl(k).color} size={72} />
                          {you ? <span className="text-[10px] font-bold uppercase tracking-[.25em] text-[#ffe94a]">← you</span> : <span className="font-bodoni text-sm italic text-white/40">No. {String(i + 1).padStart(2, "0")}</span>}
                        </div>
                        <div className="font-bodoni text-3xl font-black italic">{fl(k).name}</div>
                        <p className="mt-2 text-sm text-white/80">{a}</p>
                        <div className="mt-3 border-t border-white/20 pt-3 text-[11px] font-bold uppercase tracking-widest text-[#ffe94a]">{b}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <Colophon />

      {/* ═════════ QUIZ MODE (full-screen "page", not a menu tab) ═════════ */}
      {quizOpen && (
        <div role="dialog" aria-modal="true" aria-label="Which flower are you?" className="pc-fade fixed inset-0 z-50 overflow-y-auto bg-gradient-to-b from-[#3b0a52] via-[#4a1066] to-[#2a0640]">
          <div className="mx-auto flex min-h-full max-w-3xl flex-col px-5 py-6">
            <div className="flex items-center justify-between gap-4">
              <button onClick={closeQuiz} className="rounded-full border border-white/30 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white/90 transition hover:bg-white/10">← Back to the issue</button>
              <div className="text-right font-bodoni text-xl font-black italic">Petals &amp; Curls <span className="text-sm text-[#ffe94a]">· p. 34</span></div>
            </div>

            <div className="grid flex-1 place-items-center py-8">
              <div className="w-full max-w-2xl rounded-[2.5rem] bg-white p-8 text-[#3b0a52] shadow-2xl md:p-10">
                {step === -1 ? (
                  <div className="text-center">
                    <Medallion kind="orchid" size={150} />
                    <div className="mt-5 text-[11px] font-bold uppercase tracking-[0.35em] text-[#b0309a]">15 questions · 5 minutes · 1 flower</div>
                    <h3 className="mt-1 font-bodoni text-5xl font-black italic leading-none">Which flower are you?</h3>
                    <p className="mx-auto mt-3 max-w-md text-[#3b0a52]/70">Answer without thinking. The first thing that answers is the real you. Pick your first instinct before overthinking.</p>
                    <button onClick={() => setStep(0)} className="mt-6 rounded-full bg-[#c46bff] px-10 py-4 font-bold uppercase tracking-widest text-white shadow-lg transition hover:scale-105">Begin</button>
                  </div>
                ) : !done ? (
                  <div key={step} className="pc-fade">
                    <div className="h-1.5 rounded-full bg-[#3b0a52]/10"><div className="h-full rounded-full bg-gradient-to-r from-[#ff7bd0] to-[#c46bff] transition-all" style={{ width: `${(step / QUESTIONS.length) * 100}%` }} /></div>
                    <div className="mt-2 text-xs uppercase tracking-widest opacity-50">Question {step + 1} of {QUESTIONS.length}</div>
                    <h3 className="mt-5 font-bodoni text-3xl font-bold leading-snug">{QUESTIONS[step].q[0]}</h3>
                    <div className="mt-6 space-y-3">{QUESTIONS[step].q[1].map(([l, v]) => <button key={l} onClick={() => answer(QUESTIONS[step].t, v)} className="block w-full rounded-2xl border-2 border-[#3b0a52]/10 bg-[#faf1ff] px-5 py-4 text-left text-lg transition hover:border-[#c46bff] hover:bg-white">{l}</button>)}</div>
                  </div>
                ) : (
                  <div className="pc-fade text-center">
                    <div className="text-xs uppercase tracking-[0.3em] opacity-50">You are</div>
                    <div className="mt-3"><Medallion kind={res.a.id} size={200} /></div>
                    <h3 className="mt-4 font-bodoni text-6xl font-black italic">{fl(res.a.id).name}</h3>
                    <div className="mt-1 font-bodoni text-xl italic opacity-70">{res.a.tag}</div>
                    <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed">{res.a.d}</p>
                    <div className="mx-auto mt-6 max-w-xl bg-[#faf1ff] p-4 text-sm"><b>With a hint of {fl(res.b.id).name}</b> — {res.b.tag.toLowerCase()}</div>
                    <p className="mt-4 text-[11px] opacity-50">Entertainment only. Your real flower, if you have one, will let you know.</p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <button onClick={() => { setPa(res.a.id); closeQuiz(); turn("pairings"); }} className="rounded-full bg-[#3b0a52] px-8 py-3 text-sm font-bold uppercase tracking-widest text-[#ffe94a]">Check your pairings →</button>
                      <button onClick={reset} className="rounded-full border-2 border-[#3b0a52] px-8 py-3 text-sm font-bold uppercase tracking-widest">Take it again</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
