import { Comments } from "../components/Comments";

/** thorn branch — the faction mark */
function Thorn({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 120" className={className} aria-hidden>
      <path d="M0 78 C90 40 170 96 260 52 C320 24 360 40 400 30" fill="none" stroke="#ff5d73" strokeWidth="3" opacity=".8" />
      {[[70, 55], [130, 74], [195, 62], [255, 52], [320, 36]].map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x} ${y} l12 -22 l-6 24 z`} fill="#ff5d73" opacity=".85" />
      ))}
    </svg>
  );
}

const LEDGER: { d: string; t: string; n: string; c: string }[] = [
  { d: "MAR 3", t: "Aklepios Bio workshop · district 9", n: "two injuries · both inspectors · no one claimed", c: "#ff5d73" },
  { d: "MAR 19", t: "FAMB bio-accounting center №7", n: "burned through to the VR suites · the polite test stopped being polite", c: "#ff5d73" },
  { d: "APR 2", t: "The safari bus · enclave route 4", n: "tires, cameras, sponsors · the tourists walked home and thought about it", c: "#ffb3d9" },
  { d: "APR 21", t: "An inspector's car · and an inspector's courage", n: "no casualties · he files his reports in another district now", c: "#ffb3d9" },
  { d: "MAY 7", t: "An awakening · metro line 2", n: "eleven bracelets cut in the crowd · the chaos spoke for itself", c: "#ff5d73" },
];

export default function Blackthorn() {
  return (
    <div className="grain min-h-screen bg-[#0c0a0b] font-oswald text-[#efe6e7]">
      <header className="flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-[#ff5d73]/25 px-6 py-5">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rotate-[-8deg] border-2 border-[#ff5d73] font-anton text-[15px] text-[#ff5d73]">B</span>
          <div>
            <div className="font-anton text-[20px] uppercase leading-none tracking-[0.08em]">Blackthorn</div>
            <div className="font-mono2 text-[9px] uppercase tracking-[0.28em] text-[#ff5d73]/80">Терновник · no charter · no members · only thorns</div>
          </div>
        </div>
        <nav className="ml-auto flex flex-wrap gap-x-6 gap-y-1 font-mono2 text-[10px] uppercase tracking-[0.22em] text-[#efe6e7]/50">
          {["the ledger", "the awakening", "rules of the thorn", "on the mirror"].map((x) => (
            <span key={x} className="cursor-default hover:text-[#ff5d73]">{x}</span>
          ))}
        </nav>
      </header>

      {/* hero */}
      <section className="relative overflow-hidden">
        <Thorn className="absolute inset-x-0 top-6 h-24 w-full opacity-30" />
        <div className="mx-auto max-w-[1100px] px-6 pb-16 pt-20">
          <div className="mono-label inline-block -rotate-2 border border-[#ff5d73]/50 px-3 py-1 text-[9px] text-[#ff5d73]">radicals · the eco-terror wing of the refusal</div>
          <h1 className="mt-6 font-anton text-[clamp(44px,8vw,110px)] uppercase leading-[0.92] tracking-[0.01em]">
            We do not knock.<br />
            <span className="text-[#ff5d73]">We let the door learn to fear.</span>
          </h1>
          <p className="mt-7 max-w-[62ch] text-[16px] leading-relaxed text-[#efe6e7]/75">
            Force and revenge. The workshop burns. The accounting center burns. The inspector learns a new caution and a new district. We do not argue with the system's hypocrisy — <b className="text-[#ff5d73]">we give it consequences to file.</b>
          </p>
          <div className="mt-8 flex flex-wrap gap-3 font-mono2 text-[10px] uppercase tracking-[0.22em]">
            <span className="border border-[#ff5d73]/50 px-4 py-2 text-[#ff5d73]">actions · 5 claimed · 0 denied</span>
            <span className="border border-white/15 px-4 py-2 text-white/60">bodies · 0 · the point was the smoke</span>
            <span className="border border-white/15 px-4 py-2 text-white/60">arrests · 0 · cells of three, names of none</span>
          </div>
        </div>
      </section>

      {/* the ledger */}
      <section className="border-y border-white/10 bg-[#130e10]">
        <div className="mx-auto max-w-[1100px] px-6 py-16">
          <div className="mono-label text-[10px] text-[#ff5d73]">01 · the ledger</div>
          <h2 className="mt-3 font-anton text-[clamp(28px,4.5vw,52px)] uppercase leading-tight">What the thorn has done.</h2>
          <div className="mt-8 space-y-3">
            {LEDGER.map((a) => (
              <div key={a.t} className="flex flex-wrap items-baseline gap-x-5 gap-y-1 border-l-2 pl-5" style={{ borderColor: a.c }}>
                <div className="font-mono2 text-[10px] uppercase tracking-[0.25em]" style={{ color: a.c }}>{a.d}</div>
                <div className="font-anton text-[18px] uppercase tracking-[0.04em]">{a.t}</div>
                <div className="text-[13px] text-[#efe6e7]/55">{a.n}</div>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-[60ch] font-mono2 text-[10px] leading-[2] uppercase tracking-[0.18em] text-[#efe6e7]/45">
            the ledger is not a boast. it is a receipt. every line here is a budget item they were going to sign anyway — we only moved up the date.
          </p>
        </div>
      </section>

      {/* the awakening */}
      <section className="mx-auto max-w-[1100px] px-6 py-16">
        <div className="grid gap-6 md:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="mono-label text-[10px] text-[#ff5d73]">02 · the awakening</div>
            <h2 className="mt-3 font-anton text-[clamp(28px,4.5vw,52px)] uppercase leading-tight">Rip the blocker out.<br />Let the chaos speak.</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-[#efe6e7]/75">
              In city crowds, on metro platforms, at the polish of their little compliance festivals — we find the registered, the medicated, the politely managed, and we cut them loose. Not gently. The withdrawal is ugly. The blooming is loud. The cameras are already there, and for once they film something true.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-[#efe6e7]/75">
              <b className="text-[#ff5d73]">The system calls it terror.</b> We call it the only interview the evening news cannot edit.
            </p>
          </div>
          <div className="rounded-[18px] border border-[#ff5d73]/30 bg-[#ff5d73]/[0.06] p-7">
            <div className="font-mono2 text-[9px] uppercase tracking-[0.22em] text-[#ff5d73]/80">rules of the thorn</div>
            <ul className="mt-4 space-y-3 text-[14px] leading-relaxed text-[#efe6e7]/80">
              <li>— Cells of three. No one knows six names.</li>
              <li>— No one is a target for who they are. Badges, not bloodlines.</li>
              <li>— The door is never the same twice.</li>
              <li>— If the press asks, we do not exist. If the mirror asks, we are already gone.</li>
            </ul>
            <Thorn className="mt-5 h-12 w-full opacity-70" />
          </div>
        </div>
      </section>

      {/* on the mirror */}
      <section className="border-t border-white/10 bg-[#130e10]">
        <div className="mx-auto grid max-w-[1100px] items-center gap-8 px-6 py-16 md:grid-cols-2">
          <div>
            <div className="mono-label text-[10px] text-[#ff5d73]">03 · on the mirror</div>
            <h2 className="mt-3 font-anton text-[clamp(26px,4vw,44px)] uppercase leading-tight">A pity tango.</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#efe6e7]/75">
              Living Mirror dances in front of the executioners' cameras and calls it courage. They read memos aloud. They take off bracelets on livestream. They believe a document can shame a machine.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#efe6e7]/75">
              We watched their broadcasts change exactly nothing, again, and we stopped waiting for the applause. <b className="text-[#ff5d73]">The mirror shows the face. The thorn rearranges it.</b>
            </p>
          </div>
          <blockquote className="rounded-[18px] border border-white/12 bg-white/[0.03] p-8">
            <p className="font-anton text-[22px] uppercase leading-snug tracking-[0.03em] text-[#ffb3d9]">“They call us the ugly answer. We note that the pretty one keeps failing its exams.”</p>
            <div className="mt-5 font-mono2 text-[9px] uppercase tracking-[0.22em] text-[#efe6e7]/45">— sprayed on the wall of center №7, afterwards</div>
          </blockquote>
        </div>
      </section>

      <div className="px-6 py-14">
        <div className="mx-auto max-w-[1100px]">
          <Comments readOnly id="blackthorn" title="Scrapes" sub="Comments are open. So is the door behind you." namePh="No names" textPh="Scratch it here…" btn="SCRATCH" likeIcon="✚" today="today"
            seed={[
              { n: "ash", t: "metro line 2 was the first time i saw my own flowers in four years. i am not thanking you. i am not forgiving you either.", d: "today", l: 666 },
              { n: "FLR-1188", t: "you are going to get someone killed and it will not be an inspector.", d: "today", l: 402 },
              { n: "thorn-9", t: "no bodies. five receipts. read the ledger again.", d: "today", l: 511 },
              { n: "a neighbour", t: "my block smelled of smoke on the 8th. my daughter breathed fine for the first time in a year. I don't know how to file that.", d: "yesterday", l: 289 },
            ]}
            cls={{ wrap: "", head: "font-anton text-4xl uppercase text-[#ff5d73]", sub: "mt-2 text-sm text-[#efe6e7]/55", form: "mt-6 grid max-w-xl gap-3", input: "w-full border border-[#ff5d73]/30 bg-[#1a1214] px-4 py-3 text-[#efe6e7] outline-none focus:border-[#ff5d73]", btn: "w-fit border border-[#ff5d73] px-7 py-2.5 font-mono2 text-[11px] uppercase tracking-[0.25em] text-[#ff5d73] hover:bg-[#ff5d73] hover:text-[#0c0a0b]", list: "mt-8 grid gap-4 md:grid-cols-2", item: "border-l-2 border-[#ff5d73]/40 bg-white/[0.03] p-5", name: "font-mono2 text-[10px] uppercase tracking-[0.25em] text-[#ff5d73]", text: "mt-2 text-[14px] leading-relaxed text-[#efe6e7]/85", meta: "mt-3 flex justify-between text-[10px] text-[#efe6e7]/40", like: "font-mono2" }} />
        </div>
      </div>
      <footer className="border-t border-[#ff5d73]/25 px-6 py-6 text-center font-mono2 text-[10px] uppercase tracking-[0.25em] text-[#efe6e7]/40">
        blackthorn · no charter · no members · only thorns
      </footer>
    </div>
  );
}
