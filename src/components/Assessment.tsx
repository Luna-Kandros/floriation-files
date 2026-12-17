import { useEffect, useRef, useState } from "react";
import {
  QUESTIONS, T, LOR, CLASS_COLOR, CLASS_VECTORS,
  buildReport, type Scores,
} from "../data/assessment";

const KEY = "floriation_assessment_v1";

type Screen = "cover" | "quiz" | "result";
type Subject = { sex: "" | "F" | "M"; age: string };

const emptyScores = (): Scores => ({ p: 0, r: 0, c: 0, a: 0, shadow: 0, mask: 0 });

const SURF = "rounded-2xl border border-white/[0.08] bg-white/[0.03]";

function loadSaved(): { idx: number; scores: Scores; subject: Subject } | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const d = JSON.parse(raw);
    if (d && typeof d.idx === "number" && d.idx > 0 && d.idx < QUESTIONS.length && d.scores) return d;
  } catch { /* ignore */ }
  return null;
}

export default function Assessment({ onClose }: { onClose: () => void }) {
  const [screen, setScreen] = useState<Screen>("cover");
  const [idx, setIdx] = useState(0);
  const [scores, setScores] = useState<Scores>(emptyScores);
  const [subject, setSubject] = useState<Subject>({ sex: "", age: "" });
  const saved = useRef(loadSaved());
  const locked = useRef(false);

  const total = QUESTIONS.length;

  const persist = (i: number, sc: Scores, subj: Subject) => {
    try { localStorage.setItem(KEY, JSON.stringify({ idx: i, scores: sc, subject: subj })); } catch { /* ignore */ }
  };

  const answer = (choice: number) => {
    if (locked.current || screen !== "quiz") return;
    locked.current = true;
    const q = QUESTIONS[idx];
    const scoreKey = q[0] === "m" ? "mask" : q[0] === "s" ? "shadow" : q[0];
    const next: Scores = { ...scores, [scoreKey]: scores[scoreKey] + choice };
    if (idx + 1 >= total) {
      try { localStorage.removeItem(KEY); } catch { /* ignore */ }
      saved.current = null;
      setScores(next);
      setScreen("result");
      window.scrollTo(0, 0);
    } else {
      setScores(next);
      setIdx(idx + 1);
      persist(idx + 1, next, subject);
    }
    setTimeout(() => { locked.current = false; }, 60);
  };

  useEffect(() => {
    if (screen !== "quiz") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key >= "1" && e.key <= "4") answer(Number(e.key) - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const begin = (fresh: boolean) => {
    if (fresh) {
      try { localStorage.removeItem(KEY); } catch { /* ignore */ }
      saved.current = null;
      setIdx(0);
      setScores(emptyScores());
    } else if (saved.current) {
      setIdx(saved.current.idx);
      setScores(saved.current.scores);
      if (saved.current.subject) setSubject(saved.current.subject);
    }
    setScreen("quiz");
    window.scrollTo(0, 0);
  };

  /* ─────────────── cover ─────────────── */
  if (screen === "cover") {
    return (
      <div className="mx-auto max-w-[860px] px-4 pb-24 pt-6 md:px-6">
        <button onClick={onClose} className="mono-label text-[10px] text-white/40 transition hover:text-white/80">← back to the neurobiology file</button>
        <h1 className="mt-12 font-fraunces text-[clamp(34px,6vw,64px)] font-light leading-[1.02] tracking-tight">
          Resonance &amp; Class <em className="text-[#c9a8ff]">Assessment</em>
        </h1>
        <div className="mono-label mt-4 text-[10px] text-white/45">the floriation files · appendix · the evangellos protocol · scylla evangellos · 2011</div>

        <div className={`mt-8 p-7 md:p-9 ${SURF}`}>
          <p className="text-[15px] leading-relaxed text-white/75">
            This instrument maps your <b className="text-white">functional neuro-class</b> under the third-generation
            taxonomy and separately measures your <b className="text-white">resonance capacity</b> — the ability to
            couple with another person&rsquo;s signal. It is a research protocol, not a diagnosis, and not a game.
            There are no correct answers. Answer from instinct.
          </p>
          <p className="mt-4 text-[13px] leading-relaxed text-white/45">
            The protocol contains {total} items, including control prompts that are not marked. Progress is kept in
            this browser only and can be resumed. Scoring, class vectors and validity thresholds are reproduced from
            the archive copy without changes.
          </p>

          <div className="mt-7 flex flex-wrap items-end gap-x-10 gap-y-5">
            <div>
              <div className="mono-label text-[9px] text-white/40">subject · sex</div>
              <div className="mt-2 flex gap-2">
                {(["F", "M"] as const).map((sx) => (
                  <button key={sx} onClick={() => setSubject({ ...subject, sex: sx })}
                    className={`rounded-full border px-5 py-1.5 font-mono2 text-[11px] uppercase tracking-[0.18em] transition ${subject.sex === sx ? "border-[#c9a8ff] bg-[#c9a8ff]/15 text-[#c9a8ff]" : "border-white/15 text-white/50 hover:border-white/35 hover:text-white/80"}`}>
                    {sx}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="mono-label text-[9px] text-white/40">subject · age</div>
              <input value={subject.age} onChange={(e) => setSubject({ ...subject, age: e.target.value.replace(/\D/g, "").slice(0, 2) })}
                inputMode="numeric" placeholder="—" className="mt-2 w-20 rounded-lg border border-white/15 bg-transparent px-3 py-1.5 text-center font-mono2 text-[13px] text-white/80 outline-none transition placeholder:text-white/25 focus:border-white/40" />
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button onClick={() => begin(true)} className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[#0b0716] transition hover:scale-[1.02]">Begin assessment</button>
          {saved.current && (
            <button onClick={() => begin(false)} className="rounded-full border border-white/25 px-8 py-3.5 text-sm font-semibold text-white/85 transition hover:border-white/60">
              Continue from item {saved.current.idx + 1}
            </button>
          )}
        </div>
      </div>
    );
  }

  /* ─────────────── quiz ─────────────── */
  if (screen === "quiz") {
    const q = QUESTIONS[idx];
    const pct = Math.round((idx / total) * 100);
    return (
      <div className="mx-auto max-w-[860px] px-4 pb-24 pt-6 md:px-6">
        <button onClick={onClose} className="mono-label text-[10px] text-white/40 transition hover:text-white/80">← leave the protocol</button>
        <div className="mt-10 flex items-center justify-between">
          <div className="mono-label text-[10px] text-white/45">item {String(idx + 1).padStart(3, "0")} / {total}</div>
          <div className="mono-label text-[10px] text-white/30">{pct}%</div>
        </div>
        <div className="mt-2.5 h-[3px] overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full transition-all duration-300" style={{ width: `${pct}%`, background: "linear-gradient(90deg,#ff8ad8,#7de3ff,#ffd23f,#c9a8ff)" }} />
        </div>

        <p className="mt-10 font-fraunces text-[clamp(19px,2.6vw,27px)] font-medium leading-snug">{q[1]}</p>

        <div className="mt-7 flex flex-col gap-2.5">
          {[q[2], q[3], q[4], q[5]].map((o, i) => (
            <button key={i} onClick={() => answer(i)}
              className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-left text-[15px] leading-relaxed text-white/85 transition hover:border-white/30 hover:bg-white/[0.07]">
              <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/[0.07] font-mono2 text-[11px] text-white/55">{i + 1}</span>
              <span>{o}</span>
            </button>
          ))}
        </div>
        <div className="mono-label mt-7 text-center text-[9px] text-white/25">press 1–4 · answer from instinct</div>
      </div>
    );
  }

  /* ─────────────── result ─────────────── */
  const rep = buildReport(scores);
  const { protocol, cls, res, shadow, profile } = rep;
  const clsInfo = cls.key ? LOR.classes[cls.key] : null;
  const accent = cls.key ? CLASS_COLOR[cls.key] : "#c9a8ff";
  const subtypeText = cls.subtype ? LOR.subtypes[cls.subtype] : null;

  const statusLabel =
    protocol.status === "invalid" ? "protocol invalid" :
    cls.status === "unclassified" ? "unclassified / rudimentary drift" :
    cls.status === "hybrid" ? `hybrid reading — ${LOR.classes[cls.secondKey].title} is close` :
    cls.status === "clear" ? "clear profile" : "moderate profile";

  const axes: { label: string; v: number; norm?: number; warn?: boolean }[] = [
    { label: "projection", v: profile.p, norm: cls.key ? CLASS_VECTORS[cls.key].p : undefined },
    { label: "permeability", v: profile.r, norm: cls.key ? CLASS_VECTORS[cls.key].r : undefined },
    { label: "control", v: profile.c, norm: cls.key ? CLASS_VECTORS[cls.key].c : undefined },
    { label: "autonomy", v: profile.a, norm: cls.key ? CLASS_VECTORS[cls.key].a : undefined },
    { label: "shadow", v: profile.shadow },
    { label: "mask index", v: profile.mask, warn: profile.mask > T.mask },
  ];

  return (
    <div className="mx-auto max-w-[860px] px-4 pb-24 pt-6 md:px-6">
      <div className="mt-2 flex flex-wrap items-start justify-between gap-6">
        <div>
          <div className="mono-label text-white/40">the evangellos protocol · subject {(subject.sex || "—")}{subject.age ? `, ${subject.age}` : ""}</div>
          <h1 className="mt-3 font-fraunces text-[clamp(38px,7vw,76px)] font-light leading-[0.95] tracking-tight"
            style={{ color: protocol.status === "invalid" ? "#ff6b6b" : accent, textShadow: `0 0 34px ${protocol.status === "invalid" ? "#ff6b6b" : accent}44` }}>
            {protocol.status === "invalid" ? "Invalid Protocol" : cls.key ? clsInfo!.title : "Unclassified"}
          </h1>
          {protocol.status !== "invalid" && <div className="mono-label mt-3 text-[10px] text-white/50">{statusLabel}</div>}
        </div>
        <div className={`mt-2 -rotate-[5deg] rounded-lg border-2 px-4 py-2 font-mono2 text-[9px] uppercase tracking-[0.28em] ${protocol.status === "invalid" ? "border-[#ff6b6b]/60 text-[#ff6b6b]/90" : "border-[#7fe5c8]/60 text-[#7fe5c8]/90"}`}>
          evangellos · 2011 · {protocol.status === "invalid" ? "invalid" : "valid"}
        </div>
      </div>

      {protocol.status === "invalid" ? (
        <div className="mt-8 rounded-2xl border border-[#ff6b6b]/35 bg-[#ff6b6b]/[0.06] p-7">
          <p className="text-[15px] leading-relaxed text-white/80">{protocol.reason === "flat" ? LOR.invalid.flat : LOR.invalid.mask}</p>
        </div>
      ) : cls.status === "unclassified" ? (
        <div className={`mt-8 p-7 ${SURF}`}>
          <div className="font-fraunces text-xl">{LOR.unclassified.title}</div>
          <p className="mt-3 text-[15px] leading-relaxed text-white/75">{LOR.unclassified.text}</p>
        </div>
      ) : (
        <>
          <p className="mt-8 font-fraunces text-[clamp(19px,2.4vw,25px)] font-light italic leading-snug text-white/90">{clsInfo!.tagline}</p>
          <p className="mt-4 max-w-[62ch] text-[15.5px] leading-relaxed text-white/75">{clsInfo!.text}</p>
          {subtypeText && <p className="mt-4 text-[15px] leading-relaxed text-white/90"><b>Subtype · {subtypeText}</b></p>}
        </>
      )}

      {protocol.status !== "invalid" && (
        <>
          <div className={`mt-8 max-w-[420px] p-6 ${SURF}`}>
            <div className="mono-label text-[9px] text-white/40">resonance capacity</div>
            <div className="mt-2 font-fraunces text-2xl" style={{ color: "#7de3ff" }}>{res.level} · {Math.round(res.value * 100)}%</div>
          </div>
          <p className="mt-5 max-w-[62ch] text-[15px] leading-relaxed text-white/70">{LOR.resonance[res.level]}</p>
        </>
      )}

      <div className={`mt-8 p-7 ${SURF}`}>
        <div className="mono-label text-[9px] text-white/40">axes · profile against the {cls.key ? LOR.classes[cls.key].title.toLowerCase() : "class"} norm</div>
        <div className="mt-5 flex flex-col gap-4">
          {axes.map((ax) => (
            <div key={ax.label}>
              <div className="flex items-baseline justify-between">
                <span className="font-mono2 text-[10px] uppercase tracking-[0.22em] text-white/55">
                  {ax.label}
                  {ax.v >= 0.4 && ax.v <= 0.6 && <span className="ml-2 text-[8px] tracking-[0.3em] text-white/30">· MID</span>}
                </span>
                <span className="font-mono2 text-[11px] text-white/80">{Math.round(ax.v * 100)}%</span>
              </div>
              <div className="relative mt-1.5 h-2 overflow-visible rounded-full bg-white/[0.08]">
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.round(ax.v * 100)}%`, background: ax.warn ? "#ff6b6b" : accent + "cc" }} />
                {ax.norm !== undefined && (
                  <div className="absolute -top-1 h-4 w-[2px] rounded bg-white/85" style={{ left: `${Math.round(ax.norm * 100)}%` }} title="class norm" />
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="mono-label mt-5 text-[8px] text-white/30">the white tick marks the class vector</div>
      </div>

      {protocol.status !== "invalid" && <p className="mt-6 max-w-[62ch] text-[15px] leading-relaxed text-white/70">{LOR.shadow[shadow.level]}</p>}

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <button onClick={() => { setIdx(0); setScores(emptyScores()); setScreen("cover"); window.scrollTo(0, 0); }}
          className="rounded-full border border-white/25 px-8 py-3.5 text-sm font-semibold text-white/85 transition hover:border-white/60">Run again</button>
        <button onClick={onClose} className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[#0b0716] transition hover:scale-[1.02]">← back to the file</button>
      </div>
    </div>
  );
}
