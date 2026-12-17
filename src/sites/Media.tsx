import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { Floriation } from "../components/Floriation";
const eraShampoo = "media/era-shampoo.jpg";
const eraPetals = "media/era-petals.jpg";
const eraSeed = "media/era-seed.jpg";

const CLIPS = [
  ["He floriated on the 6 train (WATCH)", "9.1M", "rose", "#ff5c8a"],
  ["BOSS FLORIATES in meeting… then everyone says YES?!", "4.2M", "laurel", "#8be28b"],
  ["Prom queen glows. The whole gym goes silent.", "3.7M", "lily", "#fff1c9"],
  ["Doctor: 'It's NOT contagious.' (is he lying?)", "2.9M", "iris", "#8f7bff"],
  ["Mom films daughter's floriation: 9M views, zero consent", "2.4M", "marigold", "#ffa63a"],
  ["Talk-show brawl: 'manipulation' vs 'mood'", "1.8M", "poppy", "#ff5a4d"],
];

const SHOWS = [
  ["TALK OF THE NATION", "Mon–Fri · 8pm", "Manipulation or mood?"],
  ["FLORIATIONWATCH LIVE", "Nightly · 10pm", "Clips. Panic. Cake."],
  ["THE MEDICATED CITIZEN", "Sun · 7pm", "Meet someone perfectly normal."],
];

const BLOCK_MSG =
  "You cannot watch this clip without registering. Use the Register button in the top bar.";

const ERROR_TEXT =
  "TRANSACTION FAILED (ERR-402): High panic surge in your area. Registration could not be completed — try again later.";

/* ---------- formatting helpers (any characters accepted, only grouped) ---------- */
const fmtCard = (v: string) =>
  (v.replace(/\s/g, "").slice(0, 16).match(/.{1,4}/g) || []).join(" ");
const fmtExp = (v: string) => {
  const raw = v.replace(/[\s/]/g, "").slice(0, 4);
  return raw.length > 2 ? `${raw.slice(0, 2)}/${raw.slice(2)}` : raw;
};

/* ---------- satirical registration (paywall) — only from the header button ---------- */
function Paywall({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [card, setCard] = useState("");
  const [exp, setExp] = useState("");
  const [cvc, setCvc] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      if (timer.current) clearTimeout(timer.current);
    };
  }, [onClose]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    if (![email, card, exp, cvc].every((x) => x.trim())) return;
    setStatus("loading");
    timer.current = setTimeout(() => setStatus("error"), 1200);
  };

  const field =
    "w-full rounded border-2 border-white/20 bg-[#12001a] px-3 py-3 text-white outline-none placeholder:text-white/30 focus:border-[#ffe94a]";
  const label = "mb-1 block font-anton text-xs uppercase tracking-widest text-[#ffe94a]";

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/80 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="paywall-title"
        className="relative w-full max-w-md rounded-xl border-4 border-[#ef5fa7] bg-[#12001a] p-6 shadow-[8px_8px_0_#ffe94a]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-[#ef5fa7] font-anton text-[#12001a] hover:bg-[#ffe94a]"
        >
          ✕
        </button>

        <div className="inline-block bg-[#ffe94a] px-2 py-0.5 font-anton text-xs uppercase text-[#12001a]">
          ★ members only ★
        </div>
        <h2 id="paywall-title" className="mt-3 font-anton text-3xl uppercase leading-snug">
          Unlock <span className="text-[#ef5fa7]">uncensored</span> clips
          <span className="mt-2 block w-fit bg-[#ffe94a] px-1 text-[#12001a]">$9.99 / month</span>
        </h2>
        <p className="mt-2 text-[11px] text-white/50">
          Billed discreetly as “Botanical Wellness Media LLC”
        </p>

        <form onSubmit={submit} className="mt-5 grid gap-4">
          <div>
            <label htmlFor="pw-email" className={label}>Email</label>
            <input
              id="pw-email"
              className={field}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@totally-calm.com"
              autoComplete="email"
              inputMode="email"
              required
            />
          </div>
          <div>
            <label htmlFor="pw-card" className={label}>Card number</label>
            <input
              id="pw-card"
              className={`${field} font-mono tracking-widest`}
              value={card}
              onChange={(e) => setCard(fmtCard(e.target.value))}
              placeholder="0000 0000 0000 0000"
              autoComplete="cc-number"
              inputMode="numeric"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="pw-exp" className={label}>Expires (MM/YY)</label>
              <input
                id="pw-exp"
                className={`${field} font-mono`}
                value={exp}
                onChange={(e) => setExp(fmtExp(e.target.value))}
                placeholder="MM/YY"
                autoComplete="cc-exp"
                inputMode="numeric"
                required
              />
            </div>
            <div>
              <label htmlFor="pw-cvc" className={label}>CVC</label>
              <input
                id="pw-cvc"
                className={`${field} font-mono`}
                value={cvc}
                onChange={(e) => setCvc(e.target.value.slice(0, 4))}
                placeholder="123"
                autoComplete="cc-csc"
                inputMode="numeric"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="bg-[#ef5fa7] px-4 py-3 font-anton uppercase tracking-wide text-[#12001a] transition hover:bg-[#ffe94a] disabled:cursor-wait disabled:opacity-70"
          >
            {status === "loading" ? "Verifying card…" : "START FREE 10-SECOND PREVIEW ($9.99)"}
          </button>

          {status === "loading" && (
            <div role="status" className="flex items-center gap-3 border-2 border-[#ffe94a] px-3 py-2 text-sm text-[#ffe94a]">
              <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-[#ffe94a] border-t-transparent" />
              Verifying card…
            </div>
          )}
          {status === "error" && (
            <div role="alert" className="border-2 border-[#ff4d4d] bg-[#ff4d4d]/15 px-3 py-3 text-[13px] font-bold leading-snug text-[#ffb3b3]">
              {ERROR_TEXT}
            </div>
          )}
        </form>

        <p className="mt-4 text-[10px] leading-relaxed text-white/35">
          Subscription renews automatically at $9.99/mo until canceled in account settings.
        </p>
      </div>
    </div>
  );
}

export default function Media() {
  const [payOpen, setPayOpen] = useState(false);
  const [heroBlocked, setHeroBlocked] = useState(false);
  const [clipBlocked, setClipBlocked] = useState<boolean[]>(Array(CLIPS.length).fill(false));

  const openPay = () => setPayOpen(true);
  const blockClip = (i: number) =>
    setClipBlocked((prev) => prev.map((v, j) => (j === i ? true : v)));
  const onKeyBlock = (fn: () => void) => (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fn();
    }
  };

  return (
    <div className="bg-[#12001a] font-archivo text-white">
      <div className="overflow-hidden bg-[#ffe94a] py-1.5 text-[#12001a]"><div className="flex w-max gap-12 whitespace-nowrap font-anton text-sm uppercase" style={{ animation: "marquee 30s linear infinite" }}>{Array.from({ length: 12 }).map((_, i) => <span key={i}>★ the panic, monetized with charm ★ subscribe ★ hit the bell</span>)}</div></div>

      <header className="flex flex-wrap items-center gap-6 px-6 py-4">
        <div className="font-anton text-4xl uppercase tracking-tight">Floriation<span className="bg-[#ef5fa7] px-2 text-[#12001a]">Watch</span></div>
        <button onClick={openPay} className="ml-auto bg-[#ef5fa7] px-5 py-2 font-anton uppercase text-[#12001a] hover:bg-[#ffe94a]">Register</button>
      </header>

      {/* 1. main screen with player */}
      <section className="relative overflow-hidden px-6 py-14">
        <Floriation kind="rose" color="#ef5fa7" size={520} className="absolute -right-20 -top-10 opacity-60" float />
        <div className="relative mx-auto grid max-w-[1300px] items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <h1 className="font-anton text-[clamp(56px,10vw,160px)] uppercase leading-[0.88]">The <span className="bg-[#ffe94a] px-2 text-[#12001a]">panic,</span><br />monetized<br /><span className="text-[#ef5fa7]">with charm.</span></h1>
          <div
            role="button"
            tabIndex={0}
            aria-label="Play video"
            onClick={() => setHeroBlocked(true)}
            onKeyDown={onKeyBlock(() => setHeroBlocked(true))}
            className="group relative aspect-video cursor-pointer overflow-hidden rounded-xl border-4 border-[#ef5fa7]"
            style={{ background: "radial-gradient(circle at 50% 40%, #6a1b5a, #12001a)" }}
          >
            {heroBlocked ? (
              <div className="absolute inset-0 grid place-items-center bg-[#12001a] p-6">
                <p className="max-w-[34ch] text-center font-anton text-base uppercase leading-snug text-[#ffe94a]">{BLOCK_MSG}</p>
              </div>
            ) : (
              <>
                <Floriation kind="lily" color="#fff" size={220} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" float />
                <div className="absolute inset-0 grid place-items-center"><div className="grid h-20 w-20 place-items-center rounded-full bg-white text-3xl text-[#12001a] transition group-hover:scale-110 group-hover:bg-[#ffe94a]">▶</div></div>
                <div className="absolute bottom-3 left-3 bg-[#ffe94a] px-2 py-0.5 font-anton text-sm uppercase text-[#12001a]">Exclusive</div>
                <div className="absolute bottom-3 right-3 bg-black/70 px-2 py-0.5 text-xs">9,114,208 views</div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 2. trending now */}
      <section className="mx-auto max-w-[1300px] px-6 py-10">
        <h2 className="font-anton text-5xl uppercase">Trending <span className="text-[#ef5fa7]">now</span></h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{CLIPS.map(([t, v, k, c], i) => (
          <article key={t} role="button" tabIndex={0} onClick={() => blockClip(i)} onKeyDown={onKeyBlock(() => blockClip(i))} className="group cursor-pointer">
            <div className="relative aspect-video overflow-hidden rounded-lg border-2 border-white/20 transition group-hover:border-[#ef5fa7]" style={{ background: `radial-gradient(circle at 50% 50%, ${c}55, #12001a 70%)` }}>
              {clipBlocked[i] ? (
                <div className="absolute inset-0 grid place-items-center bg-[#12001a] p-4">
                  <p className="max-w-[30ch] text-center font-anton text-xs uppercase leading-snug text-[#ffe94a]">{BLOCK_MSG}</p>
                </div>
              ) : (
                <>
                  <Floriation kind={k} color={c} size={150} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition group-hover:scale-125" />
                  <div className="absolute left-2 top-2 bg-[#ef5fa7] px-2 font-anton text-xs uppercase text-[#12001a]">#{i + 1}</div>
                  <div className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 text-[11px]">{v} views</div>
                </>
              )}
            </div>
            <h3 className="mt-3 font-anton text-xl uppercase leading-tight">{t}</h3>
          </article>
        ))}</div>
      </section>

      {/* 3. ad insert: the era, for sale */}
      <section className="mx-auto max-w-[1300px] px-6 py-14">
        <div className="font-mono2 text-[10px] uppercase tracking-[0.3em] text-white/50">Sponsored Offers · As Seen On Air</div>
        <h2 className="mt-2 font-anton text-5xl uppercase">The era, <span className="text-[#ffe94a]">for sale</span></h2>
        <p className="mt-2 max-w-[60ch] text-sm text-white/55">Trending viewer picks &amp; partner listings · Ships nationwide.</p>
        <div className="mt-8 rounded-2xl border border-white/15 bg-white/[0.03] p-3">
          <div className="grid gap-3 md:grid-cols-3">
            {([
              { img: eraShampoo, t: "Pollen-Free™ Neutralizing Shampoo", price: "$39.99 · ★ 4.7 (842 reviews)", d: "Botanical cleansing formula with baking soda and peppermint oil for daily commuters.", f: "Cosmetic hair & skin cleanser. Individual results vary." },
              { img: eraPetals, t: "Glow-On Temporary Petals™", price: "$24.99 · ★ 4.9 (2,110 reviews)", d: "UV-reactive peel-and-stick floral decals for clubs and festivals — washes off cleanly in warm water before Monday morning.", f: "Cosmetic adhesive decal. Patch test before use." },
              { img: eraSeed, t: "Heirloom Flower Starter Jar™", price: "$499.00 · ★ 4.2 (63 reviews)", d: "Sealed glass terrarium kit with rare bulb and mineral soil. Limited numbered batch.", f: "Sold as a botanical novelty collectible. All sales final." },
            ]).map((a) => (
              <article key={a.t} className="flex flex-col overflow-hidden rounded-xl bg-[#12001a]">
                <img src={a.img} alt={a.t} className="aspect-[16/9] w-full object-cover" />
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-anton text-xl uppercase leading-tight">{a.t}</h3>
                  <p className="mt-2 font-mono2 text-[12px] text-[#ffe94a]">{a.price}</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-white/75">{a.d}</p>
                  <p className="mt-auto pt-3 font-mono2 text-[9px] leading-relaxed text-white/35">{a.f}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. on air: schedule left, sponsor right */}
      <section className="mx-auto grid max-w-[1300px] gap-8 px-6 py-14 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="font-anton text-5xl uppercase">On <span className="text-[#ffe94a]">air</span> <span className="ml-2 inline-block animate-pulse bg-[#ef5fa7] px-2 align-middle font-anton text-sm text-[#12001a]">● LIVE</span></h2>
          <div className="mt-6 divide-y-2 divide-white/15 border-y-2 border-white/15">{SHOWS.map(([a, b, c]) => (
            <div key={a} className="flex flex-wrap items-center justify-between gap-2 py-5">
              <div><div className="font-anton text-3xl uppercase">{a}</div><div className="text-sm text-white/60">{c}</div></div>
              <div className="bg-[#ffe94a] px-3 py-1 font-anton text-sm uppercase text-[#12001a]">{b}</div>
            </div>
          ))}</div>
          <p className="mt-3 text-[10px] text-white/35">Opinions expressed by guests are their own and do not necessarily reflect FloriationWatch.</p>
        </div>

        <aside className="lg:pt-16">
          <div className="relative rotate-1 border-4 border-[#ef5fa7] bg-[#f4fbff] p-6 text-[#12001a] shadow-[8px_8px_0_#ffe94a]">
            <div className="font-mono2 text-[10px] uppercase tracking-[0.3em] text-[#12001a]/60">Sponsored broadcast</div>
            <div className="mt-3 flex items-start gap-3">
              <div className="text-5xl leading-none">💊</div>
              <div>
                <div className="font-anton text-4xl uppercase leading-[0.95]">Asklepios <span className="bg-[#12001a] px-1.5 text-[#ffe94a]">MF-3</span><sup className="text-lg">®</sup></div>
              </div>
            </div>
            <p className="mt-4 font-anton text-xl uppercase leading-tight">Overwhelmed by sensory flare-ups?</p>
            <p className="mt-2 text-[15px] font-semibold leading-snug">Ask your physician if Asklepios MF-3® is right for you. <span className="bg-[#ef5fa7] px-1">Targeted receptor modulation for third-generation patients.</span></p>
            <div className="mt-5 border-t-2 border-dashed border-[#12001a]/30 pt-3 text-[9px] leading-relaxed text-[#12001a]/55">
              Available by prescription only. Common side effects include mild drowsiness, dry mouth, and lightheadedness. Do not drive until you know how MF-3 affects you.
            </div>
          </div>
        </aside>
      </section>


      <footer className="bg-[#ef5fa7] px-6 py-4 text-center font-anton text-sm uppercase tracking-widest text-[#12001a]">© 2012 FloriationWatch Media · Viewer-submitted & licensed broadcast clips</footer>

      {payOpen && <Paywall onClose={() => setPayOpen(false)} />}
    </div>
  );
}
