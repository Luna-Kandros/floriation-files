import { useEffect, useState } from "react";
import { Portrait } from "../components/Portrait";
import { personById } from "../data/people";

const TICKER = ["WHO'S IN THE ROOM", "▲ FREE WILL IS NOT NEGOTIABLE", "▲ 71% OF PARENTS WANT DISCLOSURE", "▲ ARE THERE 'WEEDS' IN YOUR CHILD'S CLASSROOM?", "▲ POLLEN AT THE OFFICE: THE THREAT MAP", "▲ YOUR NEIGHBOUR MIGHT BE INFLUENCING YOU RIGHT NOW"];

const CLIPS = [
  { t: "Subway meltdown: she “makes him apologise”?", time: "02:14", v: "4.1M views", img: "media/clearmind2.jpg" },
  { t: "Office argument: why did the room go quiet?", time: "01:31", v: "1.8M views", img: "media/clearmind3.jpg" },
  { t: "School hallway: teachers “did nothing”", time: "00:48", v: "2.6M views", img: "media/clearmind4.jpg" },
  { t: "Wedding toast: guests “suddenly agreed”", time: "03:02", v: "960K views", img: "media/clearmind5.jpg" },
];

export default function ClearMind() {
  const [sig, setSig] = useState(412306);
  const [signed, setSigned] = useState(false);
  const [vote, setVote] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [zip, setZip] = useState("");
  const [modal, setModal] = useState<null | "watch" | "rep" | "tip">(null);
  const [mSent, setMSent] = useState(false);
  const [repZip, setRepZip] = useState("");
  const [tipMsg, setTipMsg] = useState("");
  const [tipWho, setTipWho] = useState("");
  const [err, setErr] = useState<{ name?: string; zip?: string; repZip?: string; tip?: string; who?: string }>({});
  const isSpam = (v: string) => /^(.)\1*$/.test(v.trim());
  const isName = (v: string) => (v.trim().match(/[A-Za-zА-Яа-яЁё]/g) || []).length >= 2 && !isSpam(v);
  const isNote = (v: string) => v.trim().length >= 2 && !isSpam(v);
  const submitPetition = () => {
    const e: { name?: string; zip?: string } = {};
    if (!isName(name)) e.name = "Please enter a name with at least two letters";
    if (!isNote(zip)) e.zip = "Please enter a ZIP or postcode";
    setErr(e);
    if (Object.keys(e).length) return;
    setSig(sig + 1); setSigned(true);
  };
  const submitRep = () => {
    const e: { repZip?: string } = {};
    if (!isNote(repZip)) e.repZip = "Please enter a ZIP or postcode";
    setErr(e);
    if (Object.keys(e).length) return;
    setMSent(true);
  };
  const submitTip = () => {
    const e: { tip?: string; who?: string } = {};
    if (!isNote(tipMsg)) e.tip = "Please write at least two different characters";
    if (tipWho.trim() !== "" && !isNote(tipWho)) e.who = "Please write at least two different characters";
    setErr(e);
    if (Object.keys(e).length) return;
    setMSent(true);
  };
  const openModal = (m: "watch" | "rep" | "tip") => { setModal(m); setMSent(false); setErr({}); };
  const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  useEffect(() => { const t = setInterval(() => setSig((s) => s + 1 + Math.floor(Math.random() * 3)), 1800); return () => clearInterval(t); }, []);
  const opts = [["YES — employers must be told", 94], ["NO — I enjoy being manipulated", 3], ["UNSURE", 3]] as const;
  const garrett = personById("garrett")!;
  return (
    <div className="bg-[#101c3f] font-public text-white">
      {/* live bar */}
      <div className="flex items-center gap-3 bg-[#d3202e] px-4 py-2">
        <span className="flex items-center gap-2 text-[13px] font-bold uppercase"><i className="h-2.5 w-2.5 rounded-full bg-white" style={{ animation: "pulse-dot 1s infinite" }} /> Live</span>
        <span className="text-[13px] font-bold">Clear Mind Tonight · 9pm · “The Disclosure Hour”</span>
        <span className="ml-auto hidden font-mono2 text-xs md:block">48,312 watching</span>
      </div>

      {/* masthead */}
      <header className="border-b border-white/15">
        <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-center gap-6 px-10 py-4">
        <div className="flex items-end gap-2">
          <span className="font-anton text-3xl uppercase leading-none">Clear<span className="text-[#6f9fe0]">Mind</span></span>
          <span className="pb-1 text-[11px] font-bold uppercase tracking-[0.35em] text-white/60">Coalition</span>
        </div>
        <nav className="ml-auto flex flex-wrap gap-6 text-[13px] font-bold uppercase tracking-wider">
          {([["Watch", "watch"], ["Petition", "petition"], ["The facts", "facts"], ["Contact your rep", "rep"]] as const).map(([x, k]) => <button type="button" key={x} onClick={() => (k === "rep" ? openModal("rep") : scrollToId(k === "watch" ? "desk" : k))} className="cursor-pointer opacity-85 hover:opacity-100">{x}</button>)}
        </nav>
        </div>
      </header>

      {/* ticker */}
      <div className="overflow-hidden bg-white py-2 text-[#101c3f]">
        <div className="flex w-max gap-12 whitespace-nowrap text-[15px] font-extrabold uppercase" style={{ animation: "marquee 38s linear infinite" }}>
          {[...TICKER, ...TICKER, ...TICKER].map((n, i) => <span key={i}>{n}</span>)}
        </div>
      </div>

      {/* hero */}
      <section className="relative overflow-hidden py-12" style={{ background: "repeating-linear-gradient(65deg, #14264f 0 34px, #10204a 34px 68px)" }}>
        <div className="mx-auto grid w-full max-w-[1400px] items-center gap-10 px-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h1 className="font-anton text-[clamp(52px,8vw,110px)] uppercase leading-[0.88]">
              Know who’s<br /><span className="text-[#ff4d5e]">in the room.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/85">
              When you feel suddenly calm, suddenly sure, suddenly compliant around someone, are those your feelings? Strict public safety. Mandatory disclosure. Occupational limits where free will matters most.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => openModal("watch")} className="rounded bg-[#d3202e] px-8 py-4 text-[15px] font-bold uppercase tracking-widest transition hover:brightness-110">WATCH LIVE</button>
            </div>
          </div>
          <div>
            <div className="relative aspect-video overflow-hidden border-2 border-white/80" style={{ background: "radial-gradient(circle at 68% 30%, #2a4a94, #0c1836 72%)" }}>
              <img src="media/clearmind1.jpg" alt="studio still" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_28%]" />
              <div className="absolute inset-0 opacity-30 scanlines" />
              <div className="absolute left-4 top-4 rounded bg-[#d3202e] px-3 py-1 text-[12px] font-bold uppercase">Live</div>
            </div>
            <div className="border-x-2 border-b-2 border-white/80 bg-white p-4 text-[#101c3f]">
              <div className="text-[12px] font-extrabold uppercase tracking-[0.25em] text-[#d3202e]">Tonight</div>
              <div className="mt-1 font-anton text-2xl uppercase leading-tight">Are your coworkers influencing you?</div>
            </div>
          </div>
        </div>
      </section>

      {/* poll + petition */}
      <section className="mx-auto grid w-full max-w-[1400px] gap-6 px-10 py-12 lg:grid-cols-2">
        {/* poll */}
        <div className="border-2 border-white/70 p-8">
          <div className="text-[12px] font-extrabold uppercase tracking-[0.3em] text-[#ff4d5e]">Instant poll</div>
          <h2 className="mt-3 font-anton text-[clamp(28px,3.4vw,44px)] uppercase leading-[0.95]">Should employers be told if a worker is gifted?</h2>
          <div className="mt-6 space-y-3">
            {opts.map(([l, v], i) => (
              <button key={l} onClick={() => setVote(i)} className="relative block w-full overflow-hidden border-2 border-white/70 p-4 text-left text-[17px] font-semibold">
                <span className="absolute inset-y-0 left-0 bg-white/15 transition-all duration-700" style={{ width: vote === null ? "0%" : `${v}%` }} />
                <span className="relative flex justify-between"><span>{l}</span>{vote !== null ? <span className="font-mono2">{v}%</span> : null}</span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-[12px] text-white/55">{(2112 + (vote !== null ? 1 : 0)).toLocaleString("en-US")} responses so far. Tap to see results. *Axis begins at 90%. Not a scientific survey.</p>
        </div>
        {/* petition */}
        <div id="petition" className="bg-white p-8 text-[#101c3f]">
          <div className="text-[12px] font-extrabold uppercase tracking-[0.3em] text-[#d3202e]">Petition</div>
          <h2 className="mt-3 font-anton text-[clamp(28px,3.4vw,44px)] uppercase leading-[0.95]">The Mandatory Disclosure Act</h2>
          <input value={name} onChange={(e) => { setName(e.target.value); setErr((x) => ({ ...x, name: undefined })); }} placeholder="Full name" className="mt-6 w-full border-2 border-[#101c3f]/30 px-4 py-3.5 text-[16px] outline-none focus:border-[#d3202e]" style={err.name ? { borderColor: "#C2593F" } : undefined} />
          {err.name && <p className="mt-1 text-xs" style={{ color: "#C2593F" }}>{err.name}</p>}
          <input value={zip} onChange={(e) => { setZip(e.target.value); setErr((x) => ({ ...x, zip: undefined })); }} placeholder="ZIP / postcode" className="mt-3 w-full border-2 border-[#101c3f]/30 px-4 py-3.5 text-[16px] outline-none focus:border-[#d3202e]" style={err.zip ? { borderColor: "#C2593F" } : undefined} />
          {err.zip && <p className="mt-1 text-xs" style={{ color: "#C2593F" }}>{err.zip}</p>}
          <button disabled={signed} onClick={submitPetition} className="mt-4 w-full bg-[#d3202e] py-4 text-[17px] font-bold uppercase tracking-[0.25em] text-white transition hover:brightness-110 disabled:opacity-60">{signed ? "Thank you, patriot" : "Sign now"}</button>
          {signed ? <p className="mt-3 text-[13px] font-bold text-[#d3202e]">Signature recorded. Urgent alerts enabled.</p> : null}
          <p className="mt-3 text-[11px] leading-relaxed text-[#101c3f]/60">By signing you agree to receive urgent alerts. Segment supported by members and partners.</p>
        </div>
      </section>

      {/* clips under review */}
      <section id="facts" className="mx-auto w-full max-w-[1400px] px-10 pb-12">
        <div className="text-[12px] font-extrabold uppercase tracking-[0.3em] text-[#ff4d5e]">The facts · evidence archive</div>
        <h2 className="mt-2 font-anton text-[clamp(34px,5vw,60px)] uppercase leading-none">Clips under review</h2>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CLIPS.map((c) => (
            <article key={c.t} className="group">
              <div className="relative aspect-video overflow-hidden border border-white/25" style={{ background: "radial-gradient(circle at 55% 35%, #24407c, #0d1a3c 75%)" }}>
                <img src={c.img} alt={c.t} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 opacity-25 scanlines" />
                <div className="absolute left-3 top-3 bg-[#ffd400] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-black">Manipulation?</div>
                <div className="absolute inset-0 grid place-items-center text-4xl text-white/80 transition group-hover:scale-110">▶</div>
                <div className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 font-mono2 text-[10px]">{c.time}</div>
              </div>
              <h3 className="mt-2 text-[15px] font-bold leading-snug">{c.t}</h3>
              <div className="mt-1 text-[12px] text-white/55">{c.v}</div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-[11px] text-white/45">Context removed for clarity. Our editors choose the 12 seconds that matter.</p>
      </section>

      {/* the desk — characters */}
      <section id="desk" className="w-full border-y border-white/15 bg-[#0c1836] py-12">
        <div className="mx-auto grid w-full max-w-[960px] items-start gap-12 px-10 md:grid-cols-[280px_1fr]">
          <div className="w-full">
            <Portrait p={garrett} tone="#6f9fe0" className="rounded-[6px]" />
            <div className="mt-3 text-center font-bold">{garrett.name}</div>
            <div className="text-center text-[12px] text-white/55">{garrett.role}</div>
          </div>
          <div>
            <div className="text-[12px] font-extrabold uppercase tracking-[0.3em] text-[#ffd400]">From the desk of the chief strategist</div>
            <blockquote className="mt-4 font-anton text-[clamp(22px,2.6vw,36px)] uppercase leading-[1.05]">
              “Free will is not negotiable. If your calm arrives without a reason — ask who paid for it.”
            </blockquote>
            <p className="mt-4 max-w-[640px] text-white/70">
              Garrett Cole appears nightly on the panel, funded — as the credits say — “by viewers like you (and some others)”. Model medicated citizen <b>Daniel Park</b> joins on Thursdays. The Coalition's tip-line takes calls around the clock.
            </p>
            <div className="mt-6 max-w-[640px] border border-white/25">
              <div className="border-b border-white/25 px-5 py-3 text-[11px] font-extrabold uppercase tracking-[0.3em] text-[#ffd400]">Broadcast schedule</div>
              <div className="divide-y divide-white/15 text-[15px]">
                <div className="flex items-baseline gap-3 px-5 py-3"><span className="w-[92px] shrink-0 font-mono2 text-[12px] text-white/55">Mon–Wed:</span><span className="font-bold">The Disclosure Hour</span></div>
                <div className="flex items-baseline gap-3 px-5 py-3"><span className="w-[92px] shrink-0 font-mono2 text-[12px] text-white/55">Thu:</span><span className="font-bold">Medicated Citizen Panel</span></div>
              </div>
            </div>
            <button type="button" onClick={() => openModal("tip")} className="mt-5 rounded bg-[#d3202e] px-6 py-3 text-[13px] font-bold uppercase tracking-[0.25em] transition hover:brightness-110">Call the tip-line →</button>
          </div>
        </div>
      </section>

      {/* viewer comments — wall only */}
      <section className="mx-auto w-full max-w-[1400px] px-10 py-12">
        <h2 className="font-anton text-4xl uppercase tracking-wide">Viewer comments</h2>
        <p className="mt-1 text-sm text-white/50">Moderated for consensus and tone.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            { n: "ConcernedMom_1982", t: "My daughter sits next to a WEED in math — and the teacher just smiles at her. These hothouse kids get away with everything. I'M JUST ASKING QUESTIONS.", d: "2h ago" },
            { n: "Mike_from_Ohio", t: "Finally someone says it. My manager gave me a raise out of nowhere. The flors are everywhere now. Coincidence??", d: "3h ago" },
            { n: "Dr_Not_A_Doctor", t: "This is why we need disclosure. Also, I do not take questions from people who floriate.", d: "5h ago" },
            { n: "quietfloriationer", t: "i came here to read the comments. i'm leaving. please stop sharing the clip of me.", d: "6h ago", flag: true },
          ].map((c) => (
            <article key={c.n} className="border border-white/25 bg-[#0c1836]">
              <div className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-2.5 ${c.flag ? "border-white/15 bg-[#4A151B]" : "border-white/20 bg-[#16223D]"}`}>
                <div className="text-[13px] font-bold uppercase tracking-wider text-[#ffd400]">{c.n}</div>
                <span className={`shrink-0 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${c.flag ? "bg-[#d3202e] text-white" : "border border-white/30 text-white/80"}`}>{c.flag ? "Flagged · Unverified" : "On air · Screened"}</span>
              </div>
              <div className="p-5">
                <p className="text-white/85">{c.t}</p>
                <div className="mt-3 font-mono2 text-[11px] text-white/45">{c.d}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {modal && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-[#0c1836]/75 px-4 py-[7vh]" onClick={() => setModal(null)}>
          <div className="w-full max-w-[560px] border-2 border-white/80 bg-[#101c3f] p-8 text-white shadow-2xl" style={{ animation: "pop .3s ease both" }} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div className="text-[12px] font-extrabold uppercase tracking-[0.3em] text-[#ff4d5e]">{modal === "watch" ? "Live stream" : modal === "rep" ? "Contact your rep" : "Tip-line"}</div>
              <button aria-label="close" onClick={() => setModal(null)} className="-mt-1 text-2xl leading-none text-white/60 hover:text-white">×</button>
            </div>
            {modal === "watch" && (
              <div>
                <div className="relative mt-4 aspect-video w-full overflow-hidden border-2 border-white/80" style={{ background: "radial-gradient(circle at 68% 30%, #2a4a94, #0c1836 72%)" }}>
                  <img src="https://gifdb.com/images/branded/high/breaking-news-dynamic-motion-eidp52sydbx008vb.gif" alt="live feed" className="h-full w-full object-cover" />
                  <div className="blink absolute left-3 top-3 bg-[#d3202e] px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest text-white">● ON AIR · LIVE FEED</div>
                  <div className="absolute inset-x-0 bottom-0 border-t-2 border-[#d3202e] bg-[#0c1836]/95 px-4 py-2.5 text-[12px] font-bold uppercase tracking-wide">THE DISCLOSURE HOUR · ARE YOUR COWORKERS INFLUENCING YOU?</div>
                </div>
              </div>
            )}
            {modal === "rep" && (mSent ? (
              <div>
                <p className="mt-4 text-[17px] font-bold">Letter dispatched to your district representative.</p>
                <button onClick={() => setModal(null)} className="mt-6 rounded bg-[#d3202e] px-6 py-3 text-[13px] font-bold uppercase tracking-[0.25em]">Close</button>
              </div>
            ) : (
              <div>
                <h3 className="mt-3 font-anton text-2xl uppercase leading-tight">Support the Mandatory Disclosure Act</h3>
                <div className="mt-4 border border-white/25 bg-white/5 p-4 text-[13px] leading-relaxed text-white/80">
                  Dear Representative, I am writing as your constituent to urge your support for the Mandatory Disclosure Act. Where free will matters most — at work, at school, at home — people deserve to know when they are being influenced. Transparency is not persecution; disclosure is not punishment. Please co-sponsor the Act and stand with the families of this district. Respectfully, a concerned constituent.
                </div>
                <input value={repZip} onChange={(e) => { setRepZip(e.target.value); setErr((x) => ({ ...x, repZip: undefined })); }} placeholder="ZIP / postcode" className="mt-4 w-full border-2 border-white/40 bg-transparent px-4 py-3 text-[15px] outline-none focus:border-[#ff4d5e]" style={err.repZip ? { borderColor: "#C2593F" } : undefined} />
                {err.repZip && <p className="mt-1 text-xs" style={{ color: "#C2593F" }}>{err.repZip}</p>}
                <button onClick={submitRep} className="mt-4 w-full rounded bg-[#d3202e] py-3.5 text-[14px] font-bold uppercase tracking-[0.25em] transition hover:brightness-110">Send letter</button>
              </div>
            ))}
            {modal === "tip" && (mSent ? (
              <div>
                <p className="mt-4 text-[17px] font-bold">Tip received. Producers screen every message — on air within the week.</p>
                <button onClick={() => setModal(null)} className="mt-6 rounded bg-[#d3202e] px-6 py-3 text-[13px] font-bold uppercase tracking-[0.25em]">Close</button>
              </div>
            ) : (
              <div>
                <h3 className="mt-3 font-anton text-2xl uppercase leading-tight">Send a message to the broadcast</h3>
                <textarea value={tipMsg} onChange={(e) => { setTipMsg(e.target.value); setErr((x) => ({ ...x, tip: undefined })); }} rows={4} placeholder="What should the nation know?" className="mt-4 w-full border-2 border-white/40 bg-transparent px-4 py-3 text-[15px] outline-none focus:border-[#ff4d5e]" style={err.tip ? { borderColor: "#C2593F" } : undefined} />
                {err.tip && <p className="mt-1 text-xs" style={{ color: "#C2593F" }}>{err.tip}</p>}
                <input value={tipWho} onChange={(e) => { setTipWho(e.target.value); setErr((x) => ({ ...x, who: undefined })); }} placeholder="Name or handle (optional)" className="mt-3 w-full border-2 border-white/40 bg-transparent px-4 py-3 text-[15px] outline-none focus:border-[#ff4d5e]" style={err.who ? { borderColor: "#C2593F" } : undefined} />
                {err.who && <p className="mt-1 text-xs" style={{ color: "#C2593F" }}>{err.who}</p>}
                <button onClick={submitTip} className="mt-4 w-full rounded bg-[#d3202e] py-3.5 text-[14px] font-bold uppercase tracking-[0.25em] transition hover:brightness-110">Send to the desk</button>
              </div>
            ))}
          </div>
        </div>
      )}
      <footer className="bg-[#d3202e] px-5 py-4 text-center text-[12px] font-bold uppercase tracking-[0.2em]">Clear Mind Coalition · funded by viewers like you (and some others)</footer>
    </div>
  );
}
