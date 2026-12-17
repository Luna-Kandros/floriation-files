import { useState } from "react";
import { Floriation } from "../components/Floriation";
import { Portrait } from "../components/Portrait";
import { personById } from "../data/people";

type Case = {
  no: string;
  t: string;
  st: number;
  tag: string;
  lead: string;
  facts: string;
  opp: string;
  pos: string;
};

const CASES: Case[] = [
  {
    no: "12-CV-0447",
    t: "Class action: dismissal on suspicion of floriation",
    st: 1,
    tag: "Workplace",
    lead: "Maya Chen, personally",
    facts:
      "Six employees of a regional hospital network and a hotel chain were let go within weeks of their insurers rolling out new “risk coefficients”. Not one of them had an incident on shift: no complaints, no safety reports, no missed patients. The termination letters cite “elevated actuarial exposure”, which is a fancy way of saying a spreadsheet got nervous.",
    opp: "Both employers and their insurers, represented by corporate defense counsel who are very fond of the phrase “business necessity”.",
    pos: "Maya Chen is running this one herself. Our line: firing people over a statistical guess is still firing them on suspicion. The motion to compel is pending, and we want to see exactly how those coefficients were built and who signed off on them.",
  },
  {
    no: "12-CV-0512",
    t: "Expulsion after a school floriation incident",
    st: 2,
    tag: "Education",
    lead: "Maya Chen, student defense",
    facts:
      "A second-year student had a floriation episode in a corridor while the “Clean Campus” drive, run by student council head Julian Sterling, had everyone jumpy about bag and locker checks. The disciplinary committee under Associate Dean Jonathan Marlowe recorded no damage, no injury and no complaint. The expulsion paperwork moved ahead anyway.",
    opp: "The university administration and its disciplinary committee. The Clean Campus campaign sits in the background of the record, and we intend to keep it there in plain view.",
    pos: "Briefing is closed and we are waiting on the ruling. Our position: a medical event that harms nobody is not a disciplinary offense. We have demanded the full committee file and the written basis for the expulsion, and the student is attending classes under a stay.",
  },
  {
    no: "12-CV-0561",
    t: "Contract clause: blockers mandatory on duty",
    st: 0,
    tag: "Contracts",
    lead: "League contracts team",
    facts:
      "A large logistics operator put a standard clause into its employment agreements and NDAs. Every employee must take blockers on shift and hand their medical data to HR. The language was drafted with help from corporate lawyers in Daniel Park’s circle, who prefer to call this “medication integration”. We prefer to call it a medical exam with a signature line.",
    opp: "The logistics operator and its outside counsel.",
    pos: "Freshly filed. We ask the court to void the clause as an unreasonable intrusion into medical privacy and to bar HR from collecting the data. We are gathering anonymous declarations from drivers and warehouse staff, so if you work there, call us.",
  },
  {
    no: "AM-0033",
    t: "Amicus brief opposing public registry proposals",
    st: 1,
    tag: "Registry",
    lead: "League policy team, BNBC hearing delegation",
    facts:
      "After the Commission on Neurosafety and Bioethics (BNBC) opened public hearings on a federal registry of carriers and professional restrictions, the League filed an amicus curiae brief. The proposals come from the Clear Mind Coalition, whose media strategist Garrett Cole has appeared on every channel willing to give him a microphone.",
    opp: "The registry and occupational-ban proposals of the Clear Mind Coalition. The forum is the BNBC, where counsel Alexander Kogan keeps the hearing record.",
    pos: "We are at the hearing table. The brief argues that a registry is a list of names handed to every employer and landlord with a grudge, and that blanket bans on professions have no evidence behind them. We will answer the record point by point, including what gets said on television.",
  },
  {
    no: "12-CV-0589",
    t: "Unlawful dispersal and fines at a peaceful carrier-rights picket",
    st: 1,
    tag: "Public Space",
    lead: "Maya Chen with the League street-law team",
    facts:
      "A small, peaceful picket in defense of carriers’ rights stood on a public sidewalk with hand-lettered signs and a thermos or two. Police broke it up as an “unsanctioned mass gathering” and wrote fines for the participants. Meanwhile Brother Silas and the Order of the Ashen Vow keep their own pickets outside aid centers, with bullhorns, and the same department strolls past. Apparently the mass gathering rule only applies to people who disagree with the preacher.",
    opp: "The city police department and the mayor’s office under the administration of Richard Sterling.",
    pos: "Hearing stage. We want the fines vacated, an injunction against selective enforcement, and the dispatch logs for every call about pickets near aid centers. To be clear, we would defend Brother Silas’s right to stand on that sidewalk too. We just want one set of sidewalk rules for everybody.",
  },
  {
    no: "12-CV-0604",
    t: "Forty-eight-hour eviction on a neighbor’s say-so",
    st: 1,
    tag: "Housing",
    lead: "Maya Chen with the League housing desk",
    facts:
      "A young couple renting a one-bedroom got a notice to leave within 48 hours. The trigger was a complaint from a neighbor of the Margaret Finch school of vigilance, who accused them of “mental influence”. She had no incident, no photo, no witness and no lease violation to point to, only a strong feeling about the couple in 4B. The landlord decided a strong feeling was enough.",
    opp: "The landlord and the property management company, which would like the problem to go away before anyone asks for evidence.",
    pos: "We are at the emergency hearing stage. Evictions run through notice, stated cause and a court, and a two-day ultimatum built on gossip skips all three. We seek dismissal and a stay, and we are objecting to the neighbor’s statements as hearsay. The couple are still in their apartment, and they are staying there.",
  },
  {
    no: "12-CV-0618",
    t: "Prime-time broadcast of a minor’s private medical episode",
    st: 0,
    tag: "Privacy",
    lead: "Maya Chen with the League privacy team",
    facts:
      "A prime-time show of the Bianca Laurent variety aired phone footage from a subway car showing a teenager’s spontaneous floriation. Face unblurred, no call to the family, no consent. Within days the teenager was being mocked at school and hounded online. The segment was titled something with “shocking” in it. The producers apparently looked at a frightened kid and saw a ratings bump.",
    opp: "The production company and the network that aired the segment.",
    pos: "Just filed, with a pre-suit demand letter already delivered: pull the segment, take down the clips, publish a retraction. The complaint asserts public disclosure of private facts and emotional distress, and we are asking for a protective order that keeps the minor’s identity out of every record. The family asked us to say nothing else, so we won’t.",
  },
];

const OVERVIEW_CASES = CASES.slice(0, 4);
const FILTERS = ["All", "Workplace", "Education", "Contracts", "Registry", "Public Space", "Housing", "Privacy"];
const STEPS = ["Filed", "Hearing", "Ruling"];

const RIGHTS = [
  [
    "Can my employer demand that I take blockers?",
    "In 2012 no statute authorizes an employer to order medication, and none expressly forbids it, which is why we are in court. Ask for the demand in writing together with the policy it relies on, and do not sign any “voluntary” waiver of medical privacy. Keep your own copy of everything and call us before their deadline runs out.",
  ],
  [
    "Can my school tell my parents I should medicate?",
    "Schools may notify parents about an incident, but they may not force medical intervention or make your enrollment depend on it. Ask for the written order and a copy of the incident protocol, and refuse any bag or locker search that nobody can put on paper. If a hearing is scheduled, request your file before it and bring a parent or an advocate.",
  ],
  [
    "Can my coworker film me when I floriate?",
    "Filming a person in medical distress and passing it around can violate privacy and harassment rules, especially at work. Ask in writing for the video to be deleted, report it to HR with the date, time and witnesses, and request a copy of the report. Then send our template takedown demand to the coworker and the platform, and call us if the footage is still up after three days.",
  ],
  [
    "Can a contract ban me from floriating?",
    "Courts have not settled this yet, and a clause that tries to control your medical condition or demands disclosure is open to challenge as an unreasonable invasion of privacy. Ask for the full text in writing and time to review it, and strike or refuse any medical-disclosure or “voluntary” privacy waiver. Do not sign anything you cannot explain to a judge, and bring it to Thursday office hours first.",
  ],
];

const EMP = [["Regional hospital network", "safe"], ["Hospitality group", "safe"], ["Mid-size law firm", "mixed"], ["Logistics operator", "avoid"], ["Public-relations agencies", "safe"], ["Municipal contractor", "mixed"]];
const BADGE: Record<string, string> = { safe: "bg-[#8ef0b0] text-[#07331a]", mixed: "bg-[#ffe14d] text-[#3a3000]", avoid: "bg-[#ff6b6b] text-[#3a0505]" };
const SLOTS = ["18:00", "18:30", "19:00", "19:30"];

type Mode = "report" | "book" | null;
type Tab = "overview" | "docket";
type Errs = { name?: string; contact?: string; slot?: string };

function Tracker({ st }: { st: number }) {
  return (
    <div className="mt-6 flex items-center">
      {STEPS.map((s, i) => (
        <div key={s} className="flex flex-1 items-center">
          <div className={`grid h-7 w-7 place-items-center rounded-full text-[11px] font-black ${i <= st ? "bg-[#5a2bc0] text-white" : "bg-[#2a1650]/15"}`}>{i + 1}</div>
          <span className={`ml-2 text-xs font-bold ${i <= st ? "" : "opacity-40"}`}>{s}</span>
          {i < 2 ? <div className={`mx-3 h-0.5 flex-1 ${i < st ? "bg-[#5a2bc0]" : "bg-[#2a1650]/15"}`} /> : null}
        </div>
      ))}
    </div>
  );
}

function Dossier({ c }: { c: Case }) {
  return (
    <article className="pop rounded-md bg-[#f4f0ff] p-6 text-[#2a1650]">
      <div className="flex justify-between text-xs font-black uppercase tracking-widest">
        <span className="text-[#5a2bc0]">{c.tag}</span>
        <span className="font-mono2 font-medium opacity-60">No. {c.no}</span>
      </div>
      <h3 className="mt-3 text-2xl font-black leading-tight">{c.t}</h3>
      <Tracker st={c.st} />
      <div className="mt-6 inline-block rounded-t-md bg-[#5a2bc0] px-3 py-1 text-[10px] font-black uppercase tracking-[0.25em] text-white">Case summary · {c.no}</div>
      <div className="relative rounded-b-md rounded-tr-md border-2 border-[#5a2bc0] bg-white p-5">
        <div className="absolute right-4 top-4 -rotate-6 border-2 border-[#5a2bc0] px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-[#5a2bc0]">{STEPS[c.st]}</div>
        <div className="text-[10px] font-black uppercase tracking-[0.25em] text-[#5a2bc0]">Facts</div>
        <p className="mt-1 pr-16 text-sm font-semibold leading-relaxed">{c.facts}</p>
        <div className="my-4 border-t border-dashed border-[#2a1650]/30" />
        <div className="text-[10px] font-black uppercase tracking-[0.25em] text-[#5a2bc0]">Opposing party</div>
        <p className="mt-1 text-sm font-semibold leading-relaxed">{c.opp}</p>
        <div className="my-4 border-t border-dashed border-[#2a1650]/30" />
        <div className="text-[10px] font-black uppercase tracking-[0.25em] text-[#5a2bc0]">League&rsquo;s position</div>
        <p className="mt-1 text-sm font-semibold leading-relaxed">{c.pos}</p>
        <div className="mt-4 flex flex-wrap justify-between gap-2 bg-[#f4f0ff] px-3 py-2 text-[11px] font-black uppercase tracking-wider">
          <span>Lead: {c.lead}</span>
          <span className="opacity-60">Client: withheld</span>
        </div>
      </div>
    </article>
  );
}

export default function Hyacinth() {
  const [tab, setTab] = useState<Tab>("overview");
  const [filter, setFilter] = useState("All");
  const [r, setR] = useState(0);
  const [modal, setModal] = useState<Mode>(null);
  const [sent, setSent] = useState(false);
  const [fName, setFName] = useState("");
  const [fContact, setFContact] = useState("");
  const [fCat, setFCat] = useState("Workplace firing");
  const [fSlot, setFSlot] = useState("");
  const [errs, setErrs] = useState<Errs>({});
  const isSpam = (v: string) => /^(.)\1*$/.test(v.trim());
  const isName = (v: string) => (v.trim().match(/[A-Za-zА-Яа-яЁё]/g) || []).length >= 2 && !isSpam(v);
  const isContact = (v: string) => {
    const s = v.trim();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) return true;
    if (!/^[+\-() \d]+$/.test(s)) return false;
    const d = s.match(/\d/g)?.length ?? 0;
    return d >= 7 && d <= 15;
  };
  const openModal = (m: Exclude<Mode, null>) => {
    setModal(m);
    setSent(false);
    setErrs({});
    setFName("");
    setFContact("");
    setFSlot("");
  };
  const submitForm = () => {
    const e: Errs = {};
    if (!isName(fName)) e.name = "Please enter a name with at least two letters";
    if (!isContact(fContact)) e.contact = "Please enter a valid phone number or email";
    if (modal === "book" && !fSlot) e.slot = "Please pick a time slot";
    setErrs(e);
    if (Object.keys(e).length) return;
    setSent(true);
  };
  const switchTab = (t: Tab) => {
    setTab(t);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const inputCls = "w-full rounded-md border-2 border-[#2a1650]/25 bg-white px-4 py-3 outline-none focus:border-[#5a2bc0]";
  const shown = filter === "All" ? CASES : CASES.filter((c) => c.tag === filter);
  return (
    <div className="bg-[#170b36] font-archivo text-white">
      <header className="flex flex-wrap items-center gap-x-6 gap-y-3 bg-[#170b36] px-6 py-4">
        <div className="flex items-center gap-2"><Floriation kind="hyacinth" color="#c8a8ff" size={44} /><span className="text-xl font-black tracking-tight">HYACINTH<span className="text-[#c8a8ff]">LEAGUE</span></span></div>
        <div role="tablist" aria-label="Page view" className="ml-auto inline-flex items-center gap-2">
          {(["overview", "docket"] as Tab[]).map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => switchTab(t)}
              className={`rounded-full border-2 px-5 py-2 text-sm font-extrabold transition ${tab === t ? "border-[#ffe14d] bg-[#ffe14d] text-[#2a1650]" : "border-white/30 text-white/75 hover:border-[#ffe14d] hover:text-[#ffe14d]"}`}
            >
              {t === "overview" ? "Overview" : "Docket"}
            </button>
          ))}
        </div>
        <button onClick={() => openModal("report")} className="rounded-md bg-[#ffe14d] px-5 py-2.5 text-sm font-black uppercase text-[#2a1650]">Report discrimination</button>
      </header>

      {tab === "overview" ? (
        <>
          <section className="relative overflow-hidden bg-[#5a2bc0] px-6 py-16 md:py-24">
            <div className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: "repeating-linear-gradient(-45deg, #ffffff22 0 2px, transparent 2px 22px)" }} />
            <div className="relative mx-auto grid max-w-[1300px] items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
              <div>
                <div className="inline-block bg-white px-3 py-1 text-xs font-black uppercase tracking-[0.25em] text-[#5a2bc0]">The largest legal movement of the Rift</div>
                <h1 className="mt-5 text-[clamp(56px,10vw,150px)] font-black uppercase leading-[0.84] tracking-tighter">Equal<br />under<br />the <span className="bg-[#ffe14d] px-3 text-[#2a1650]">law.</span></h1>
                <p className="mt-8 max-w-xl text-xl font-semibold leading-snug text-white/90">Full legal equality for the gifted — for floriates, for carriers, for every person the era keeps renaming. No forced medicalization. No public registry. We take the cases nobody wants and write the precedents nobody has.</p>
              </div>
              <div className="relative mx-auto h-[360px] w-[280px]">
                {[0, 1, 2].map((i) => <div key={i} className="absolute inset-0 rounded-md border-4 border-[#2a1650] bg-[#f4f0ff] shadow-2xl" style={{ transform: `rotate(${(i - 1) * 7}deg) translateY(${i * -8}px)` }} />)}
                <div className="absolute inset-0 rotate-[3deg] rounded-md border-4 border-[#2a1650] bg-[#f4f0ff] p-5 text-[#2a1650]"><div className="text-[10px] font-black uppercase tracking-widest text-[#5a2bc0]">Binder</div><div className="mt-1 text-4xl font-black leading-none">12-0447</div><div className="my-4 h-px bg-[#2a1650]/30" />{["Complaint", "Exhibits A–F", "Witness list", "Motion to compel"].map((x) => <div key={x} className="border-b border-[#2a1650]/15 py-2 text-sm font-bold">{x}</div>)}<div className="absolute bottom-4 right-4 -rotate-12 border-[3px] border-[#e0243a] px-2 py-1 text-xl font-black uppercase text-[#e0243a]">Pending</div></div>
              </div>
            </div>
          </section>

          <section id="docket" className="mx-auto max-w-[1300px] px-6 pt-20 pb-10">
            <h2 className="text-5xl font-black uppercase tracking-tight">The docket</h2>
            <p className="mt-2 text-white/60">Active matters. Names withheld for the protection of clients.</p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {OVERVIEW_CASES.map((c) => (
                <article key={c.no} className="rounded-md bg-[#f4f0ff] p-6 text-[#2a1650]">
                  <div className="flex justify-between text-xs font-black uppercase tracking-widest"><span className="text-[#5a2bc0]">{c.tag}</span><span className="font-mono2 font-medium opacity-60">No. {c.no}</span></div>
                  <h3 className="mt-3 text-2xl font-black leading-tight">{c.t}</h3>
                  <Tracker st={c.st} />
                </article>
              ))}
            </div>
            <button onClick={() => switchTab("docket")} className="mt-8 cursor-pointer rounded-md border-2 border-[#ffe14d] px-6 py-3.5 text-sm font-black uppercase tracking-wide text-[#ffe14d] transition hover:bg-[#ffe14d] hover:text-[#2a1650]">View full docket &amp; case summaries &rarr;</button>
          </section>

          <section id="rights" className="bg-[#2a1650] px-6 py-20">
            <div className="mx-auto grid max-w-[1300px] gap-10 lg:grid-cols-[1fr_1.2fr]">
              <div><h2 className="text-5xl font-black uppercase leading-[0.95] tracking-tight">Know your <span className="text-[#ffe14d]">rights.</span></h2><p className="mt-4 text-white/70">The honest answer is often “nobody knows yet”. We are working on that.</p><div className="mt-8 space-y-2">{RIGHTS.map(([q], i) => <button key={q} onClick={() => setR(i)} className={`block w-full rounded-md border-2 px-4 py-3 text-left text-sm font-bold transition ${r === i ? "border-[#ffe14d] bg-[#ffe14d] text-[#2a1650]" : "border-white/20 hover:border-white/60"}`}>{q}</button>)}</div></div>
              <div key={r} className="pop relative min-h-[330px] rounded-md bg-[#f4f0ff] p-10 text-[#2a1650]"><div className="text-[110px] font-black leading-none text-[#5a2bc0]/20">?</div><p className="-mt-14 text-xl font-bold leading-snug md:text-[22px]">{RIGHTS[r][1]}</p><div className="mt-6 text-xs font-black uppercase tracking-widest text-[#5a2bc0]">Not legal advice — call the hotline</div></div>
            </div>
          </section>

          <section id="employers" className="mx-auto max-w-[1300px] px-6 pt-20 pb-12">
            <h2 className="text-5xl font-black uppercase tracking-tight">Safe employer directory</h2>
            <div className="mt-8 grid gap-3 md:grid-cols-3">{EMP.map(([n, b]) => <div key={n} className="flex items-center justify-between rounded-md border-2 border-white/15 p-5"><span className="font-bold">{n}</span><span className={`rounded px-2 py-1 text-[11px] font-black uppercase tracking-wider ${BADGE[b]}`}>{b}</span></div>)}</div>
          </section>

          <section id="intake" className="mx-auto max-w-[1300px] px-6 pt-0 pb-16">
            <div className="border-t border-white/15 pt-12">
              <div className="grid items-center gap-12 md:grid-cols-[280px_1fr]">
                <div className="md:translate-x-[16px] xl:translate-x-[56px] min-[1300px]:translate-x-[64px]!">
                  <div className="overflow-hidden rounded-md border border-white/30">
                    <Portrait p={personById("maya")!} tone="#c8a8ff" className="aspect-[2/3] w-full" />
                  </div>
                  <div className="mt-3 w-full text-center text-[11px] font-black uppercase tracking-[0.12em] text-[#c8a8ff]">Maya Chen &middot; Lead Counsel</div>
                </div>
                <div className="mx-auto w-full max-w-[760px]">
                  <h2 className="text-[clamp(44px,7vw,110px)] font-black uppercase leading-[0.86] tracking-tighter">Open office <span className="text-[#ffe14d]">hours.</span></h2>
                  <p className="mt-6 max-w-2xl text-xl font-semibold leading-snug text-white/90">Maya Chen&rsquo;s office hours, Thursdays 6&ndash;8 p.m. Bring your paperwork. Bring your questions. The first consultation is free and the second one usually is too.</p>
                  <button onClick={() => openModal("book")} className="mt-8 rounded-md bg-[#ffe14d] px-6 py-3.5 text-sm font-black uppercase text-[#2a1650]">Book a Thursday slot</button>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : (
        <section className="mx-auto min-h-[70vh] max-w-[1300px] px-6 py-14">
          <button onClick={() => switchTab("overview")} className="cursor-pointer text-sm font-black uppercase tracking-wider text-[#c8a8ff] hover:text-white">&larr; Back to overview</button>
          <h2 className="mt-6 text-5xl font-black uppercase tracking-tight md:text-7xl">The public docket</h2>
          <p className="mt-3 max-w-3xl text-lg text-white/70">Every matter the League is carrying, open to the public. Client names are hidden to protect them. Opposing parties and the League&rsquo;s positions are on the record, because that is where they belong.</p>

          <div className="mt-8 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`cursor-pointer rounded-md border-2 px-4 py-2 text-xs font-black uppercase tracking-wider transition ${filter === f ? "border-[#ffe14d] bg-[#ffe14d] text-[#2a1650]" : "border-white/20 text-white/80 hover:border-white/60"}`}>{f}</button>
            ))}
          </div>
          <div className="mt-3 text-xs font-bold uppercase tracking-widest text-white/50">Showing {shown.length} of {CASES.length} matters</div>

          <div key={filter} className="mx-auto mt-6 max-w-[920px] space-y-6">
            {shown.map((c) => <Dossier key={c.no} c={c} />)}
          </div>

          <div className="mt-14 border-t border-white/15 pt-8">
            <p className="max-w-xl text-lg font-semibold text-white/85">Think your story belongs on this list? Intake is free, and the League likes a good docket entry.</p>
          </div>
        </section>
      )}

      {modal && (
        <div className="fixed inset-0 z-[100] flex justify-center overflow-y-auto bg-[#170b36]/65 px-4 py-[7vh]" onClick={() => setModal(null)}>
          <div className="h-fit w-full max-w-[520px] rounded-md border-4 border-[#2a1650] bg-[#f4f0ff] p-8 text-[#2a1650] shadow-2xl" style={{ animation: "pop .3s ease both" }} onClick={(e) => e.stopPropagation()}>
            {sent ? (
              <div>
                <div className="text-xs font-black uppercase tracking-[0.25em] text-[#5a2bc0]">{modal === "book" ? "Office hours" : "Case intake"}</div>
                <p className="mt-4 text-2xl font-black leading-snug">
                  {modal === "book"
                    ? <>You&#39;re booked for Thursday at {fSlot}. Bring your paperwork, any written notices and your questions to Maya Chen&#39;s office hours.</>
                    : <>Intake logged. Bring any written notices or recordings to Maya Chen&#39;s Thursday office hours (6&ndash;8 p.m.).</>}
                </p>
                <button onClick={() => setModal(null)} className="mt-6 rounded-md bg-[#5a2bc0] px-6 py-3 text-sm font-black uppercase text-white">Close</button>
              </div>
            ) : (
              <div>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-3xl font-black uppercase leading-none">{modal === "book" ? "Book a Thursday office slot" : "Report discrimination"}</h3>
                  <button aria-label="close" onClick={() => setModal(null)} className="text-2xl leading-none opacity-60 hover:opacity-100">&times;</button>
                </div>
                <p className="mt-2 text-sm opacity-70">{modal === "book" ? "Maya Chen sees people on Thursdays, 6–8 p.m. Pick a slot. The first consultation is free." : "Tell the League what happened. Intake is free."}</p>

                {modal === "report" && (
                  <>
                    <div className="mt-5 text-[11px] font-black uppercase tracking-[0.25em] text-[#5a2bc0]">Category</div>
                    <div className="mt-2 flex flex-wrap gap-2">{["Workplace firing", "School pressure", "Contract clause", "Public registry"].map((c) => <button type="button" key={c} onClick={() => setFCat(c)} className={`rounded-md border-2 px-3.5 py-2 text-[12px] font-black uppercase tracking-wide ${fCat === c ? "border-[#5a2bc0] bg-[#5a2bc0] text-white" : "border-[#2a1650]/25 hover:border-[#5a2bc0]"}`}>{c}</button>)}</div>
                  </>
                )}

                {modal === "book" && (
                  <>
                    <div className="mt-5 text-[11px] font-black uppercase tracking-[0.25em] text-[#5a2bc0]">Time slot</div>
                    <div className="mt-2 flex flex-wrap gap-2">{SLOTS.map((s) => <button type="button" key={s} onClick={() => { setFSlot(s); setErrs((x) => ({ ...x, slot: undefined })); }} className={`rounded-md border-2 px-4 py-2 font-mono2 text-sm font-black tracking-wide ${fSlot === s ? "border-[#5a2bc0] bg-[#5a2bc0] text-white" : "border-[#2a1650]/25 hover:border-[#5a2bc0]"}`}>{s}</button>)}</div>
                    {errs.slot && <p className="mt-1 text-xs" style={{ color: "#C2593F" }}>{errs.slot}</p>}
                  </>
                )}

                <input value={fName} onChange={(e) => { setFName(e.target.value); setErrs((x) => ({ ...x, name: undefined })); }} placeholder="Name" className={`mt-4 ${inputCls}`} style={errs.name ? { borderColor: "#C2593F" } : undefined} />
                {errs.name && <p className="mt-1 text-xs" style={{ color: "#C2593F" }}>{errs.name}</p>}
                <input value={fContact} onChange={(e) => { setFContact(e.target.value); setErrs((x) => ({ ...x, contact: undefined })); }} placeholder="Phone or email" className={`mt-3 ${inputCls}`} style={errs.contact ? { borderColor: "#C2593F" } : undefined} />
                {errs.contact && <p className="mt-1 text-xs" style={{ color: "#C2593F" }}>{errs.contact}</p>}
                <button onClick={submitForm} className="mt-5 w-full rounded-md bg-[#ffe14d] px-6 py-3.5 text-sm font-black uppercase text-[#2a1650]">{modal === "book" ? "Reserve my slot" : "Send to the League"}</button>
              </div>
            )}
          </div>
        </div>
      )}
      <footer className="border-t border-white/10 bg-[#170b36] px-6 py-6 text-center text-xs text-[#c8a8ff]/55">The Hyacinth Civil Rights League · a 501(c)(3) · donations fund litigation</footer>
    </div>
  );
}
