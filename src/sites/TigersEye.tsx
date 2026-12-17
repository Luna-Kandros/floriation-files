import { useState } from "react";
const img = "media/tigerseye.jpg";
import { Comments } from "../components/Comments";
import { Link } from "../router";

const GEMS = [["Amethyst", "#9b6bff", "$14"], ["Rose quartz", "#ff9fc4", "$11"], ["Citrine", "#ffc83d", "$12"], ["Obsidian", "#2d2b3a", "$9"], ["Moonstone", "#bfd5ff", "$18"], ["Tiger's eye", "#c0861c", "$16"]];
const CARDS = [["The Tower", "Something you've been avoiding is going to arrive. (It was going to anyway.)"], ["The Moon", "You will feel too much on Thursday. Wear light colours."], ["Strength", "Gentleness is a decision. You've been making it daily."]];

export default function TigersEye() {
  const [flip, setFlip] = useState<number[]>([]);
  const strands = Array.from({ length: 12 });
  return (
    <div className="bg-[#101c28] font-cinzel text-[#f1dfb4]">
      <header className="relative overflow-hidden px-6 pb-6 pt-8 text-center">
        <h1 className="inline-block px-6 py-2 text-[clamp(44px,8vw,110px)] font-extrabold tracking-[0.12em] text-[#ffd77a]" style={{ textShadow: "0 0 10px #e0a82e, 0 0 40px #e0a82e88, 0 0 80px #e0a82e55" }}>TIGER'S EYE</h1>
        <div className="mt-1 text-xs tracking-[0.5em] text-[#6fd6d0]" style={{ textShadow: "0 0 10px #6fd6d0" }}>CRYSTALS · TAROT · INCENSE · CHARMS · OPEN LATE</div>
      </header>

      <section className="relative isolate overflow-hidden">
        <img src={img} alt="storefront at night" className="h-[520px] w-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101c28] via-transparent to-[#101c28]/60" />
        <div className="absolute inset-x-0 bottom-10 px-6 text-center"><p className="font-caveat text-4xl text-[#ffd77a] md:text-6xl">open late. ask nothing.</p></div>
        {[0, 1, 2].map((i) => <span key={i} className="absolute bottom-24 h-24 w-6 rounded-full bg-white/20 blur-xl" style={{ left: `${30 + i * 16}%`, animation: `smoke ${5 + i}s ease-out ${i}s infinite` }} />)}
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-20">
        <h2 className="text-center text-4xl font-extrabold tracking-[0.1em]">Front of shop</h2>
        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-6">{GEMS.map(([n, c, p]) => <div key={n} className="group text-center"><div className="mx-auto h-24 w-24 transition group-hover:scale-110" style={{ clipPath: "polygon(50% 0, 100% 35%, 80% 100%, 20% 100%, 0 35%)", background: `linear-gradient(135deg, #fff9, ${c} 40%, #0006)`, boxShadow: `0 0 30px ${c}` }} /><div className="mt-3 text-sm">{n}</div><div className="font-caveat text-2xl text-[#ffd77a]">{p}</div></div>)}</div>
        <div className="mt-16 grid gap-8 md:grid-cols-[1.2fr_1fr]">
          <div><div className="text-center text-xs tracking-[0.5em] text-[#d9b45e]">PICK A CARD</div><div className="mt-1 text-center font-caveat text-2xl text-[#f1dfb4]/70">three-card reading · click to turn</div><div className="mt-4 grid grid-cols-3 gap-3">{CARDS.map(([t, d], i) => <button key={t} onClick={() => setFlip(flip.includes(i) ? flip.filter((x) => x !== i) : [...flip, i])} className="relative aspect-[2/3] [perspective:800px]"><div className="absolute inset-0 transition duration-700 [transform-style:preserve-3d]" style={{ transform: flip.includes(i) ? "rotateY(180deg)" : "none" }}><div className="absolute inset-0 overflow-hidden rounded-xl border-2 border-[#d9b45e] [backface-visibility:hidden]" style={{ background: "conic-gradient(from 90deg at 50% 50%, #4b2d87 0deg 90deg, #3b2470 90deg 180deg, #4b2d87 180deg 270deg, #3b2470 270deg 360deg)" }}><span className="absolute inset-[6px] rounded-lg border border-[#d9b45e]/45" /><svg viewBox="0 0 40 40" className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2"><path d="M20 2 L23 17 L38 20 L23 23 L20 38 L17 23 L2 20 L17 17 Z" fill="#f0d68c" stroke="#d9b45e" strokeWidth="1" /></svg></div><div className="absolute inset-0 flex flex-col justify-center rounded-xl bg-[#f1dfb4] p-3 text-center text-[#2a1a05] [backface-visibility:hidden] [transform:rotateY(180deg)]"><div className="text-sm font-extrabold">{t}</div><p className="mt-2 font-fraunces text-[11px] leading-snug">{d}</p></div></div></button>)}</div></div>
          <div className="rounded-3xl border border-[#e0a82e]/40 bg-[#1b2c3d] p-8 text-center"><div className="text-xs tracking-[0.4em] text-[#6fd6d0]">best seller</div><div className="mt-3 text-5xl text-[#ffd77a]">◉</div><h3 className="mt-3 text-2xl font-extrabold">Anti-Floriation Charm</h3><div className="font-caveat text-4xl text-[#ffd77a]">$19.99*</div><p className="mt-3 font-fraunces text-sm text-[#f1dfb4]/80">Guaranteed protection from unwanted floriation in a 3-metre radius. Wear it close to the heart.</p><p className="mt-4 font-fraunces text-[9px] text-[#f1dfb4]/45">*Traditional folk talisman sold for spiritual comfort only. Not a medical or clinical device.</p></div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-[1100px] items-start gap-10 lg:grid-cols-[1fr_260px]">
          <div>
            <Comments id="tigerseye" validate title="Shop reviews" sub="Notes left at the counter after dark." namePh="Your name" textPh="Tell us about your visit…" btn="Leave review" likeIcon="✦" today="this week" seed={[
          { n: "Karen P. ★★★★★", t: "Bought the anti-floriation charm before a long flight. Still nervous, smells wonderful like cedarwood though.", d: "this week", l: 17 },
          { n: "Dev ★★★★★", t: "Stopped in at midnight for incense and a three-card pull. The woman behind the counter didn't ask a single question.", d: "this week", l: 66 },
          { n: "Tourist ★★★☆☆", t: "Nice crystals. Very friendly staff. Slightly odd that no one wanted to talk about the curtain.", d: "last week", l: 8 },
        ]} cls={{ wrap: "", head: "text-4xl font-extrabold tracking-[0.1em]", sub: "mt-2 font-fraunces text-[#f1dfb4]/60", form: "mt-6 grid max-w-xl gap-3", input: "w-full rounded-xl border border-[#e0a82e]/40 bg-[#0b141d] px-4 py-3 font-fraunces outline-none focus:border-[#ffd77a]", btn: "w-fit rounded-full border border-[#ffd77a] px-8 py-2.5 text-sm tracking-[0.2em] text-[#ffd77a] hover:bg-[#ffd77a] hover:text-[#101c28]", list: "mt-10 grid gap-5 md:grid-cols-3", item: "rounded-2xl border border-[#e0a82e]/30 bg-[#1b2c3d] p-6", name: "text-sm font-extrabold tracking-wider text-[#ffd77a]", text: "mt-3 font-fraunces leading-snug", meta: "mt-4 flex justify-between font-fraunces text-xs text-[#f1dfb4]/45", like: "text-[#6fd6d0]" }} />
          </div>
          <aside className="flex flex-col items-center">
            <div className="font-caveat text-lg text-[#f0d9a8]">staff only →</div>
            <Link to="/vault" className="group relative mt-4 block px-6 py-6" aria-label="Part the bead curtain">
              <div className="flex h-[280px] w-[220px] justify-around">
                {strands.map((_, i) => {
                  const dir = i < 5.5 ? -1 : 1;
                  const shift = dir * (2 + Math.abs(i - 5.5) * 2.1);
                  return (
                    <div key={i} className="flex h-full flex-col items-center gap-1.5 transition-transform duration-700 ease-out group-hover:translate-x-0" style={{ transform: `translateX(${shift}px)`, transitionDelay: `${i * 45}ms` }}>
                      {Array.from({ length: 13 }).map((__, j) => {
                        const c = ["#e0a82e", "#6fd6d0", "#d98fa0", "#8e75a8"][(i + j) % 4];
                        const sz = 9 + ((i + j) % 3) * 3;
                        return <span key={j} className="rounded-full" style={{ width: sz, height: sz, background: c, opacity: 0.88 }} />;
                      })}
                    </div>
                  );
                })}
              </div>
            </Link>
            <div className="w-full border-t border-[#e0a82e]/30 pt-2.5 text-center text-[10px] uppercase tracking-[0.5em] text-[#f0d9a8]/85">part the curtain</div>
          </aside>
        </div>
      </section>
      <footer className="border-t border-[#e0a82e]/30 px-6 py-6 text-center text-[10px] tracking-[0.4em] text-[#f1dfb4]/40">TIGER'S EYE · narrow street · open late</footer>
    </div>
  );
}
