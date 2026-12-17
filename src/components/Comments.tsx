import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

export type Comment = { n: string; t: string; d?: string; l?: number };

export type CommentCls = {
  wrap?: string;
  head?: string;
  headSlot?: string;
  frame?: string;
  sub?: string;
  list?: string;
  item?: string;
  name?: string;
  text?: string;
  meta?: string;
  like?: string;
  form?: string;
  input?: string;
  btn?: string;
};

type Props = {
  id: string;
  seed: Comment[];
  title: string;
  sub?: string;
  cls: CommentCls;
  namePh?: string;
  textPh?: string;
  btn?: string;
  likeIcon?: string;
  today?: string;
  itemStyle?: (i: number) => CSSProperties;
  prepend?: boolean;
  /** When true, the board is read-only: no form, just the wall (most boards on this archive). */
  readOnly?: boolean;
  /** Optional block rendered where the form would be — e.g. a character you can talk to. */
  slot?: ReactNode;
  /** Optional block rendered in the header row, right of the title — e.g. a house note. */
  headSlot?: ReactNode;
  /** When true, the note and the cards share one outer frame (a board on the wall). */
  frame?: boolean;
  /** When true, guarded submission: name ≥2 letters, note ≥2 chars, visible inline errors. */
  validate?: boolean;
};

/** Per-site comment board. Each site passes its own class set, so it always looks native. */
export function Comments({ id, seed, title, sub, cls, namePh = "Name", textPh = "Write something…", btn = "Post", likeIcon = "♥", today = "just now", itemStyle, prepend = true, readOnly = false, slot, headSlot, frame, validate = false }: Props) {
  const key = `floriationfiles-comments-${id}`;
  const [mine, setMine] = useState<Comment[]>([]);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [n, setN] = useState("");
  const [t, setT] = useState("");
  const [err, setErr] = useState<{ name?: string; text?: string }>({});
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setMine(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, [key]);
  const all = prepend ? [...mine, ...seed] : [...seed, ...mine];
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate) {
      const spam = (v: string) => /^(.)\1*$/.test(v.trim());
      const nameOk = (n.trim().match(/[A-Za-zА-Яа-яЁё]/g) || []).length >= 2 && !spam(n);
      const textOk = t.trim().length >= 2 && !spam(t);
      setErr({
        name: nameOk ? undefined : "Please enter a name with at least two letters",
        text: textOk ? undefined : "Please write at least two different characters",
      });
      if (!nameOk || !textOk) return;
    }
    if (!t.trim()) return;
    const next = [{ n: n.trim() || "Anonymous", t: t.trim(), d: today, l: 0 }, ...mine];
    setMine(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* ignore */
    }
    setT("");
  };
  const wall = (
    <>
      {slot ? <div className={cls.form}>{slot}</div> : null}
      {!readOnly ? (
        <form onSubmit={submit} className={cls.form}>
          <input value={n} onChange={(e) => { setN(e.target.value); setErr((x) => ({ ...x, name: undefined })); }} placeholder={namePh} className={cls.input} style={validate && err.name ? { borderColor: "#C2593F" } : undefined} />
          {validate && err.name ? <p className="mt-1 text-xs" style={{ color: "#C2593F" }}>{err.name}</p> : null}
          <textarea value={t} onChange={(e) => { setT(e.target.value); setErr((x) => ({ ...x, text: undefined })); }} placeholder={textPh} rows={2} className={cls.input} style={validate && err.text ? { borderColor: "#C2593F" } : undefined} />
          {validate && err.text ? <p className="mt-1 text-xs" style={{ color: "#C2593F" }}>{err.text}</p> : null}
          <button type="submit" className={cls.btn}>
            {btn}
          </button>
        </form>
      ) : null}
      <div className={cls.list}>
        {all.map((c, i) => {
          const k = `${c.n}-${c.t.slice(0, 12)}-${i}`;
          const on = liked[k];
          return (
            <article key={k} className={cls.item} style={itemStyle?.(i)}>
              <div className={cls.name}>{c.n}</div>
              <p className={cls.text}>{c.t}</p>
              <div className={cls.meta}>
                <span>{c.d}</span>
                <button type="button" className={cls.like} onClick={() => setLiked({ ...liked, [k]: !on })}>
                  {likeIcon} {(c.l ?? 0) + (on ? 1 : 0)}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
  return (
    <section className={cls.wrap}>
      <div className="flex flex-wrap items-start justify-between gap-x-10 gap-y-4">
        <div>
          <h3 className={cls.head}>{title}</h3>
          {sub ? <p className={cls.sub}>{sub}</p> : null}
        </div>
        {headSlot ? <div className={cls.headSlot}>{headSlot}</div> : null}
      </div>
      {frame ? <div className={cls.frame}>{wall}</div> : wall}
    </section>
  );
}


