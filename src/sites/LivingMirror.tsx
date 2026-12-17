import { Comments } from "../components/Comments";
import { Floriation } from "../components/Floriation";

/** a torn-off tracker bracelet, drawn once and reused */
function Bracelet({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 90" className={className} aria-hidden>
      <rect x="12" y="26" width="86" height="38" rx="19" fill="none" stroke="#0d2433" strokeWidth="3" strokeDasharray="7 5" />
      <rect x="108" y="30" width="98" height="30" rx="6" fill="#dce8f0" stroke="#0d2433" strokeWidth="2.5" />
      <circle cx="128" cy="45" r="5" fill="#8fd3ff" stroke="#0d2433" strokeWidth="2" />
      <path d="M143 41 h50 M143 49 h38" stroke="#0d2433" strokeWidth="2.5" strokeLinecap="round" opacity=".6" />
    </svg>
  );
}

const ROLL: [string, string, string][] = [
  ["M. Adeyemi", "FLR-2214", "teacher · on air every friday"],
  ["K. Novak", "FLR-0977", "paramedic · gave the name in episode 41"],
  ["I. Sørensen", "FLR-3301", "chemist · published the blocker's full schedule"],
  ["R. Álvarez", "FLR-1188", "student · bracelet cut live, 40k viewers"],
  ["“grandma flora”", "FLR-0031", "74 · refused to register · knitting on camera"],
];

const DROPS: { t: string; d: string; v: string }[] = [
  { t: "The fertility fine print", d: "§ 14.3 of the state services user agreement, annotated line by line, read aloud in a kitchen.", v: "1.2M views" },
  { t: "The blocker's full schedule", d: "Every metabolite the wristband measures, and the exact thresholds that notify your curator before they notify you.", v: "840k views" },
  { t: "Bio-accounting center №7 — intake script", d: "The polite VR test, verbatim. The part where politeness ends is highlighted.", v: "610k views" },
  { t: "A letter from the analysis department", d: "FAMB's own counter-propaganda memo on “acceptable faces of the gifted problem”. We did not edit it. We did not need to.", v: "2.1M views" },
];

export default function LivingMirror() {
  return (
    <div className="min-h-screen bg-[#eef4f8] font-source text-[#0d2433]">
      <div className="border-b border-[#0d2433]/12 bg-white">
        <header className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-8 gap-y-3 px-6 py-5">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#0d2433] text-[#0d2433]">◧</span>
            <div>
              <div className="font-fraunces text-[19px] font-bold leading-none">Living Mirror</div>
              <div className="font-mono2 text-[9px] uppercase tracking-[0.28em] text-[#0d2433]/55">Живое зеркало · est. 2023</div>
            </div>
          </div>
          <nav className="ml-auto flex flex-wrap gap-x-6 gap-y-1 font-mono2 text-[10px] uppercase tracking-[0.22em] text-[#0d2433]/60">
            {["principle", "broadcasts", "the open roll", "what we don't do"].map((x) => (
              <span key={x} className="cursor-default hover:text-[#0d2433]">{x}</span>
            ))}
          </nav>
        </header>
      </div>

      {/* hero */}
      <section className="relative overflow-hidden border-b border-[#0d2433]/12">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-16 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <div className="mono-label rounded-full border border-[#0d2433]/25 px-3 py-1 text-[9px] text-[#0d2433]/70">pacifists · the information wing of the refusal</div>
            <h1 className="mt-6 font-fraunces text-[clamp(42px,7vw,88px)] font-black leading-[0.95]">
              A mirror does not argue.<br />
              <span className="text-[#2f7fa8]">It just shows the face.</span>
            </h1>
            <p className="mt-6 max-w-[58ch] text-[17px] leading-relaxed text-[#0d2433]/80">
              We fight without violence or blood. We go live with open faces, cut our neuro-bracelets on camera, and publish what the system would prefer stayed unpublished — documents, formulas, fine print. So the normals see clearly: <b>the executioner is the system, not the gifted.</b>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full bg-[#0d2433] px-5 py-2.5 font-mono2 text-[10px] uppercase tracking-[0.22em] text-white">members on the open roll · 2,418</span>
              <span className="rounded-full border border-[#0d2433]/25 px-5 py-2.5 font-mono2 text-[10px] uppercase tracking-[0.22em] text-[#0d2433]/70">faces hidden · 0</span>
              <span className="rounded-full border border-[#0d2433]/25 px-5 py-2.5 font-mono2 text-[10px] uppercase tracking-[0.22em] text-[#0d2433]/70">acts of violence · 0</span>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-[24px] border border-[#0d2433]/12 bg-white p-8 shadow-[0_24px_60px_rgba(13,36,51,0.10)]">
              <Bracelet className="w-full" />
              <div className="mt-4 font-mono2 text-[10px] uppercase tracking-[0.22em] text-[#0d2433]/55">exhibit one · the thing we take off</div>
              <Floriation kind="daisy" color="#8fd3ff" size={110} float className="mx-auto mt-4" />
              <p className="mt-4 text-center text-[13px] leading-relaxed text-[#0d2433]/70">“They track the chemistry of our wrists. We show the chemistry of their memos. It is not a fair fight — it is a visible one.”</p>
            </div>
          </div>
        </div>
      </section>

      {/* the paper house principle */}
      <section className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="mono-label text-[10px] text-[#2f7fa8]">01 · the principle</div>
        <h2 className="mt-3 font-fraunces text-[clamp(30px,4.6vw,52px)] font-black leading-tight">The Paper House.</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ["No masks, ever.", "Every member is public: name, face, bracelet number. The system runs on secrecy and rumor; we refuse it the courtesy. You cannot doxx a window."],
            ["No violence, ever.", "No burned centers, no hunted inspectors, no “awakenings” in crowds. The moment we take a body, the mirror becomes a fist — and fists are what they know how to fight."],
            ["Documents instead of slogans.", "A leaked file has changed more votes than any march. We publish the original, the annotation, and the face of whoever is willing to read it aloud."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-[20px] border border-[#0d2433]/12 bg-white p-7">
              <h3 className="font-fraunces text-[21px] font-bold">{t}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-[#0d2433]/75">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* broadcasts */}
      <section className="border-y border-[#0d2433]/12 bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-16">
          <div className="mono-label text-[10px] text-[#2f7fa8]">02 · what a week looks like</div>
          <h2 className="mt-3 font-fraunces text-[clamp(30px,4.6vw,52px)] font-black leading-tight">Broadcasts &amp; drops.</h2>
          <div className="mt-8 divide-y divide-[#0d2433]/10 border-y border-[#0d2433]/10">
            {DROPS.map((d) => (
              <div key={d.t} className="flex flex-wrap items-baseline gap-x-6 gap-y-1 py-5">
                <div className="font-fraunces text-[19px] font-bold">{d.t}</div>
                <div className="max-w-[52ch] text-[14px] text-[#0d2433]/70">{d.d}</div>
                <div className="ml-auto font-mono2 text-[10px] uppercase tracking-[0.22em] text-[#2f7fa8]">{d.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* the open roll */}
      <section className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="mono-label text-[10px] text-[#2f7fa8]">03 · the open roll</div>
        <h2 className="mt-3 font-fraunces text-[clamp(30px,4.6vw,52px)] font-black leading-tight">Nothing to leak. <span className="text-[#2f7fa8]">Published in advance.</span></h2>
        <div className="mt-8 overflow-x-auto rounded-[18px] border border-[#0d2433]/12 bg-white">
          <table className="w-full min-w-[560px] text-left">
            <thead>
              <tr className="font-mono2 text-[9px] uppercase tracking-[0.22em] text-[#0d2433]/50">
                <th className="px-5 py-3">name</th><th className="px-5 py-3">bracelet</th><th className="px-5 py-3">note</th>
              </tr>
            </thead>
            <tbody>
              {ROLL.map(([n, b, note]) => (
                <tr key={b} className="border-t border-[#0d2433]/8">
                  <td className="px-5 py-3 font-fraunces text-[15px] font-bold">{n}</td>
                  <td className="px-5 py-3 font-mono2 text-[11px] text-[#2f7fa8]">{b}</td>
                  <td className="px-5 py-3 text-[13px] text-[#0d2433]/70">{note}</td>
                </tr>
              ))}
              <tr className="border-t border-[#0d2433]/8"><td colSpan={3} className="px-5 py-3 font-mono2 text-[10px] uppercase tracking-[0.22em] text-[#0d2433]/45">· · · and 2,413 more, all volunteers</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* what we don't do */}
      <section className="border-t border-[#0d2433]/12 bg-[#e3edf3]">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-6 py-16 md:grid-cols-2">
          <div>
            <div className="mono-label text-[10px] text-[#2f7fa8]">04 · the quarrel</div>
            <h2 className="mt-3 font-fraunces text-[clamp(26px,4vw,42px)] font-black leading-tight">“A pity tango in front of the executioners' cameras.”</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#0d2433]/75">
              That is Blackthorn's verdict on us, and we keep it framed. Their way is fire; ours is daylight. They say the cameras only ever film our compliance. We say the cameras are the only reason the fertility clause has a public face now.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-[#0d2433]/75">
              We do not answer their attacks with attacks. We answer them with the paperwork their attacks keep generating — the budgets, the sweeps, the new sensor contracts. <b>The mirror does not argue.</b>
            </p>
          </div>
          <div className="rounded-[20px] border border-[#0d2433]/12 bg-white p-8">
            <div className="font-mono2 text-[9px] uppercase tracking-[0.22em] text-[#0d2433]/50">our position in one line</div>
            <p className="mt-4 font-fraunces text-[26px] font-bold leading-snug">“So the normals see clearly that the executioner is the system, not the gifted.”</p>
            <div className="mt-6 border-t border-[#0d2433]/10 pt-4 font-mono2 text-[10px] leading-relaxed text-[#0d2433]/55">
              Living Mirror is not a shelter, not a clinic and not a church. We do not hand out soup or silence. We hand out evidence.
            </div>
          </div>
        </div>
      </section>

      <div className="bg-[#0d2433] px-6 py-14">
        <div className="mx-auto max-w-[1200px]">
          <Comments readOnly id="livingmirror" title="The comment window" sub="Open under every broadcast. We read it all out loud, including this." namePh="Name or none" textPh="Say it plainly…" btn="POST" likeIcon="◧" today="today"
            seed={[
              { n: "viewer 4418", t: "watched the letter get read twice. my father worked thirty years for that department. he turned the tv off and then asked me to play it again.", d: "today", l: 912 },
              { n: "registered · FLR-2290", t: "you publish names. we wear numbers. I know which one of us is hiding.", d: "today", l: 1440 },
              { n: "just a normie", t: "honest question: why not fight back? they'd fold in a week.", d: "yesterday", l: 87 },
              { n: "moderator", t: "because then the mirror becomes a fist, and fists are what they know how to fight. — pinned", d: "yesterday", l: 2210 },
            ]}
            cls={{ wrap: "", head: "font-fraunces text-3xl font-black text-white", sub: "mt-2 text-sm text-white/55", form: "mt-6 grid max-w-xl gap-3", input: "w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white outline-none focus:border-[#8fd3ff]", btn: "w-fit rounded-full bg-[#8fd3ff] px-6 py-2.5 font-mono2 text-[11px] uppercase tracking-[0.22em] text-[#0d2433]", list: "mt-8 grid gap-4 md:grid-cols-2", item: "rounded-2xl border border-white/12 bg-white/[0.06] p-5", name: "font-mono2 text-[10px] uppercase tracking-[0.22em] text-[#8fd3ff]", text: "mt-2 text-[14px] leading-relaxed text-white/85", meta: "mt-3 flex justify-between text-[10px] text-white/45", like: "font-mono2" }} />
        </div>
      </div>
      <footer className="bg-[#0d2433] px-6 py-6 text-center font-mono2 text-[10px] uppercase tracking-[0.25em] text-white/40">
        living mirror · the paper house principle · nothing to leak, published in advance
      </footer>
    </div>
  );
}
