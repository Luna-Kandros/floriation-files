import { Floriation } from "./Floriation";

/* Period-accurate nonsense. Each ad belongs to a site and speaks its dialect. */

export function TattooAd({ className = "" }: { className?: string }) {
  return (
    <aside className={`relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#ff7bd0] via-[#c46bff] to-[#6a4bff] p-6 text-white ${className}`}>
      <div className="mono-label text-[10px] opacity-80">advertisement</div>
      <div className="font-bodoni text-5xl font-black italic leading-none">PETAL•ON</div>
      <p className="mt-2 max-w-[16rem] text-sm font-semibold">Temporary floriation transfers. 12 for $6.99.<br />Look like you feel too much — on weekends only.</p>
      <div className="mt-4 flex gap-3">
        {["rose", "lily", "poppy"].map((k, i) => (
          <div key={k} className="grid h-14 w-14 -rotate-6 place-items-center rounded-full bg-white/15 backdrop-blur" style={{ transform: `rotate(${(i - 1) * 9}deg)` }}>
            <Floriation kind={k} color="#fff" size={44} />
          </div>
        ))}
      </div>
      <p className="mt-4 text-[10px] leading-tight opacity-75">Not a medical device. Will not fool anyone who has actually floriated. Wash off with soap.</p>
    </aside>
  );
}

export function PollenFreeAd({ className = "" }: { className?: string }) {
  return (
    <aside className={`relative overflow-hidden rounded-[28px] border-4 border-black bg-[#ffe94a] p-6 text-black ${className}`}>
      <div className="flex items-center gap-4">
        <div className="relative h-28 w-14 shrink-0 rounded-t-xl rounded-b-3xl border-[3px] border-black bg-gradient-to-b from-white to-[#9be8ff]">
          <div className="absolute -top-3 left-1/2 h-4 w-6 -translate-x-1/2 rounded-sm border-[3px] border-black bg-[#ef5fa7]" />
          <div className="absolute inset-x-1 top-8 text-center font-anton text-[10px] leading-tight">POLLEN FREE</div>
        </div>
        <div>
          <div className="font-anton text-3xl uppercase leading-none">Pollen-Free™<br />Shampoo</div>
          <div className="mt-1 text-xs font-bold">Neutralizes pheromones. <span className="bg-black px-1 text-[#ffe94a]">3× the price.</span></div>
        </div>
      </div>
      <p className="mt-3 text-[9px] leading-tight opacity-70">floriation flowers leave no residue. We know. Ingredients: water, baking soda, reassurance.</p>
    </aside>
  );
}

export function SobrietySign({ className = "" }: { className?: string }) {
  return (
    <div className={`relative mx-auto w-fit rotate-[-1.5deg] rounded-md border-2 border-current bg-white/90 px-6 py-5 text-center text-[#14202c] shadow-xl ${className}`}>
      <div className="font-public text-[10px] font-bold uppercase tracking-[0.3em]">Voluntary program</div>
      <div className="font-public text-2xl font-extrabold uppercase leading-tight">Emotional<br />Sobriety Zone</div>
      <div className="mx-auto my-2 h-px w-16 bg-current/40" />
      <div className="font-public text-xs">Please leave your feelings at the door.</div>
    </div>
  );
}

export function LiteAd({ className = "" }: { className?: string }) {
  return (
    <aside className={`relative flex flex-col overflow-hidden rounded-xl text-white ${className}`} style={{ background: "linear-gradient(180deg,#8fd3ff 0%,#c9f0b0 55%,#5fa86a 100%)" }}>
      <div className="relative grid flex-1 place-items-center px-6 pb-5 pt-3 text-center">
        <svg viewBox="0 0 400 120" className="absolute inset-x-0 bottom-2 w-full overflow-visible opacity-60" preserveAspectRatio="none"><path d="M0 70 C60 30 120 100 200 60 S340 30 400 70 V150 H0Z" fill="#3f8f55" /></svg>
        <div className="relative">
          <div className="flex items-center justify-center gap-2.5">
            <span className="rounded bg-black/60 px-2 py-0.5 font-oswald text-[10px] uppercase tracking-widest">ad break</span>
            <span className="font-sora text-xs font-semibold uppercase tracking-[0.3em] text-[#0b3b3a]">Asklepios-Lite</span>
          </div>
          <p className="mx-auto mt-2 max-w-xl font-fraunces text-2xl font-medium italic leading-snug text-[#0b3b3a]">“Because your love should be real — not chemical.”</p>
          <div className="mt-3 text-xl">♪ ♫</div>
        </div>
      </div>
      <p className="relative bg-[#0b3b3a] px-3 py-1.5 text-[9px] leading-tight text-white/80">Prescription only. May cause fatigue, headache and emotional blunting at higher doses. Ask your doctor.</p>
    </aside>
  );
}

export function SeedAd({ className = "" }: { className?: string }) {
  return (
    <aside className={`relative overflow-hidden rounded-[28px] border border-[#d9b36a]/50 bg-[#2b1b2a] p-6 text-[#f4dcc0] ${className}`}>
      <div className="flex items-center gap-5">
        <div className="relative h-32 w-20 shrink-0 rounded-b-3xl rounded-t-lg border border-white/30 bg-white/5">
          <div className="absolute -top-2 left-1/2 h-3 w-14 -translate-x-1/2 rounded bg-[#d9b36a]" />
          <div className="absolute bottom-1 left-1/2 h-14 w-1 -translate-x-1/2 bg-[#8fd18f]" />
          <Floriation kind="rose" color="#ffd7a8" size={52} className="absolute left-1/2 top-3 -translate-x-1/2" float />
        </div>
        <div>
          <div className="font-cormorant text-3xl font-semibold italic leading-none">Mother Stem<span className="align-super text-sm">®</span> Seed</div>
          <p className="mt-2 text-xs">A single genuine seed. Plant it. Awaken it. <b>$5,000.</b></p>
          <p className="mt-2 font-mono2 text-[9px] uppercase tracking-widest text-[#d9b36a]">limited · hand-jarred · no returns</p>
        </div>
      </div>
      <p className="mt-3 text-[9px] opacity-60">Results depend on the openness of the grower. Please do not ask what is in the jar.</p>
    </aside>
  );
}

export function RetreatAd({ className = "" }: { className?: string }) {
  return (
    <aside className={`relative overflow-hidden rounded-[28px] bg-[#f3e1d3] p-6 text-[#4b2b3d] ${className}`}>
      <div className="font-cormorant text-4xl font-light italic leading-none">Awaken your<br />inner flower</div>
      <p className="mt-3 text-sm">Five days. Country lodge. Journalling, breath, stillness. <b>$2,400, all-in.</b></p>
      <div className="mt-4 inline-block rounded-full bg-[#4b2b3d] px-4 py-1.5 text-xs font-semibold text-[#f3e1d3]">Limited floriation circle · 12 places</div>
      <Floriation kind="orchid" color="#d1558f" size={110} className="absolute -right-4 -top-4 opacity-70" float />
    </aside>
  );
}
