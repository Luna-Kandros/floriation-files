import { Floriation } from "../components/Floriation";
import { Reveal } from "../components/Common";
import { eraHref } from "../era";

function Head3({ n, title, em, sub }: { n: string; title: string; em?: string; sub?: string }) {
  return (
    <div className="mb-10 max-w-3xl">
      <div className="mono-label mb-3 flex items-center gap-3 text-[#7fe5c8]"><span className="h-px w-8 bg-[#7fe5c8]/60" />{n}</div>
      <h2 className="font-fraunces text-4xl font-light leading-[1.02] tracking-tight md:text-6xl">{title} {em ? <em className="font-semibold italic text-[#7fe5c8]">{em}</em> : null}</h2>
      {sub ? <p className="mt-5 text-base leading-relaxed text-white/65 md:text-lg">{sub}</p> : null}
    </div>
  );
}

const SURVIVAL = [
  { t: "The grey background", d: "A deliberately boring digital trace and the right numbers in the right analyses. In 2025, invisibility is bookkeeping." },
  { t: "Household camouflage", d: "Sharp smells — production, chemistry, perfume — to blind the analyzers. Official certificates for every tremor: allergy, migraine, VSD. The system loves paperwork more than truth." },
  { t: "Offline logistics", d: "Cash, button phones without biometrics, caches and hand-to-hand transfers through grey points. The cloud is not your friend." },
  { t: "Paperclip sabotage", d: "Small “mistakes” in documents, test tubes, requests and sensor calibrations, made from a perfectly ordinary row of the org chart." },
  { t: "The rule of three hands", d: "Isolated chains of two or three people, so that the failure of one never collapses the network. Nobody knows the whole route. The route survives." },
  { t: "Counter-bureaucratic noise", d: "Hotlines drowned in false signals, paranoid gadgets and privacy screens used as cover. Give the machine more machine to chew." },
];

export default function QuietHorizon() {
  return (
    <div className="relative overflow-hidden">
      {/* world strip — what world, what century, what slogans */}
      <section className="border-b border-white/8 px-4 pb-8 pt-10 md:px-6">
        <div className="mx-auto max-w-[1400px]">
          <div className="mono-label text-[10px] text-white/45">the world · the early 21st century · one generation after the seeding</div>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {([
              ["voluntary · legalized · monitored", "the state's version", "#ffd23f"],
              ["“a mirror does not argue.”", "living mirror", "#8fd3ff"],
              ["“we do not knock.”", "blackthorn", "#ff5d73"],
              ["the seeding ended in 2000. the fourth generation did not.", "the fact of the era", "#7fe5c8"],
            ] as [string, string, string][]).map(([t, who, c]) => (
              <div key={t} className="rounded-full border px-4 py-2" style={{ borderColor: c + "44", background: c + "0d" }}>
                <span className="text-[12.5px]" style={{ color: c }}>{t}</span>
                <span className="mono-label ml-2 text-[8px] text-white/40">{who}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* hero */}
      <section className="relative overflow-hidden px-4 pb-20 pt-14 md:px-6">
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(900px 520px at 80% -5%, #7fe5c822, transparent 60%), radial-gradient(700px 420px at 8% 10%, #ffb3d918, transparent 65%)" }} />
        <Floriation kind="windflower" color="#7fe5c8" size={340} float className="absolute -right-12 top-6 opacity-40" />
        <div className="relative mx-auto max-w-[1400px]">
          <div className="mono-label flex items-center gap-3 text-[#7fe5c8]"><span className="h-px w-10 bg-[#7fe5c8]/60" />era III · 2025 · second layer of the archive</div>
          <h1 className="mt-5 font-fraunces text-[clamp(52px,11vw,168px)] font-black leading-[0.86] tracking-tighter">
            The Quiet <em className="font-light italic text-[#7fe5c8]">Horizon</em>
          </h1>
          <div className="mt-9 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
            <div className="rounded-[28px] border border-white/12 bg-white/[0.04] p-7 md:p-9">
              <p className="text-lg leading-relaxed text-white/85 md:text-xl">
                The world learned to live with floriation — locked under the skin. No open camps; a friendly system instead: a line in the registry, a tracker bracelet, a daily blocker for everyone's peace of mind. In the fine print of the instructions: <b className="text-[#ffd23f]">reduced fertility</b> — the slow way to outwait the spontaneous line.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-white/85 md:text-xl">
                But in the forest enclaves of defectors, in closed families, and among those who secretly obtain the <b className="text-[#7fe5c8]">Clean Formula</b>, the fourth generation has already grown up: hybrid gifts, deaf to the old pills and the old machines.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="rounded-[28px] border-2 border-[#ffb3d9]/50 bg-[#ffe4f0] p-6 text-[#5c1638]">
                <div className="flex items-center gap-3">
                  <svg viewBox="0 0 48 48" className="h-11 w-11"><circle cx="24" cy="26" r="13" fill="#7fd67f" /><path d="M24 13c0-6 5-10 10-10-1 6-4 9-10 10z" fill="#4fae5a" /><path d="M24 13c0-5-4-9-9-9 1 5 3 8 9 9z" fill="#4fae5a" /><circle cx="20" cy="25" r="1.8" fill="#2c4a2c" /><circle cx="28" cy="25" r="1.8" fill="#2c4a2c" /><path d="M20 31c2 2 6 2 8 0" stroke="#2c4a2c" strokeWidth="1.8" fill="none" strokeLinecap="round" /></svg>
                  <div className="font-public text-sm font-extrabold uppercase tracking-[0.22em]">a care message</div>
                </div>
                <p className="mt-3 font-public text-lg font-semibold leading-snug">Hello, valued citizen! We noticed a missed dose. Your well-being is our protocol. 💚</p>
                <p className="mt-2 text-sm opacity-70">— and the bracelet already told someone who cares even more.</p>
              </div>
              <div className="rounded-[28px] border border-white/12 bg-[#0e151d] p-6">
                <div className="mono-label text-[10px] text-white/45">what this layer is</div>
                <p className="mt-2 leading-relaxed text-white/70">
                  The 2012 archive keeps its secrets sealed. This layer does not. Generation four, the registry economy, the resistance and its factions — read here, in the open, the way 2025 itself talks about them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* the three poles */}
      <section className="px-4 py-20 md:px-6">
        <div className="mx-auto max-w-[1400px]">
          <Head3 n="the map of the era" title="Three poles," em="one pressure." sub="The state's friendly system — and the two angers it feeds on. Everything else in 2025 stands somewhere between them." />
          <div className="grid gap-5 md:grid-cols-3">
            {([
              ["the system", "Registry, bracelets, blockers, the polite test.", "read the protocol", "#/protocol", "#ffd23f"],
              ["the mirror", "Open faces, torn bracelets, documents instead of slogans.", "read the file", "#/living-mirror", "#8fd3ff"],
              ["the thorn", "Fire, revenge, and consequences to file.", "read the file", "#/blackthorn", "#ff5d73"],
            ] as [string, string, string, string, string][]).map(([t, d, cta, href, c]) => (
              <a key={t} href={href} className="group rounded-[28px] border p-8 no-underline transition hover:-translate-y-1" style={{ borderColor: c + "44", background: c + "0d" }}>
                <h3 className="font-fraunces text-3xl capitalize" style={{ color: c }}>{t}</h3>
                <p className="mt-3 leading-relaxed text-white/75">{d}</p>
                <span className="mono-label mt-6 inline-block text-[10px] text-white/50 transition group-hover:text-white">{cta} →</span>
              </a>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {([["#/protocol", "the protocol"], ["#/gen4", "gen IV"], ["#/factions", "factions"], ["#/files", "files"]] as [string, string][]).map(([href, l]) => (
              <a key={l} href={href} className="mono-label rounded-full border border-white/15 px-4 py-2 text-[10px] text-white/60 no-underline transition hover:border-white/40 hover:text-white">{l} →</a>
            ))}
          </div>
        </div>
      </section>

      {/* survival */}
      <section className="border-y border-white/8 bg-[#0c131b] px-4 py-20 md:px-6">
        <div className="mx-auto max-w-[1400px]">
          <Head3 n="06 · field manual" title="How a small" em="person stays small." sub="Survival in the quiet horizon is not heroism. It is logistics, paperwork and the art of being boring in the right places." />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SURVIVAL.map((x, i) => (
              <Reveal key={x.t} delay={i * 60} className="rounded-[22px] border border-white/10 bg-[#0e151d] p-6">
                <div className="font-mono2 text-[10px] uppercase tracking-[0.25em] text-[#7be3a1]">0{i + 1} · {x.t}</div>
                <p className="mt-3 text-[14px] leading-relaxed text-white/65">{x.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* footer note */}
      <section className="px-4 pt-16 md:px-6">
        <div className="mx-auto max-w-[1400px] text-center">
          <p className="mx-auto max-w-2xl font-fraunces text-2xl italic leading-snug text-white/60">
            The web of 2025 is not in the archive yet. Its sites are being rebuilt quietly, in grey routes, by people with good reasons — they will appear in this layer when they are ready.
          </p>
          <a href={eraHref("2012")} className="mono-label mt-6 inline-block rounded-full border border-white/15 px-6 py-3 text-[11px] text-white/70 no-underline transition hover:border-white/40">← back to the rift era · 2012</a>
        </div>
      </section>
    </div>
  );
}
