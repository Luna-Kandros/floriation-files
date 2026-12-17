import { useState } from "react";
import { FLOWERS } from "../data/flowers";
import { PEOPLE } from "../data/people";
import { Floriation } from "../components/Floriation";
import { Link } from "../router";

const catalog = FLOWERS.filter((x) => x.id !== "lily");

export default function FlowersPage() {
  const [id, setId] = useState(() => catalog[Math.floor(Math.random() * catalog.length)].id);
  const rem = catalog.length % 4;
  const petalSpan = ["col-span-4", "col-span-3", "col-span-2", "col-span-1"][rem];
  const f = catalog.find((x) => x.id === id)!;
  const carriers = PEOPLE.filter((p) => p.flower === id);
  return (
    <div className="px-4 md:px-6">
      <section className="mx-auto max-w-[1400px] pt-14">
        <div className="mono-label text-[#b794ff]">floriography</div>
        <h1 className="mt-3 max-w-4xl font-fraunces text-[clamp(48px,8vw,120px)] font-light leading-[0.92] tracking-tight">The living <em className="font-bold text-[#ff8ad8]">language</em> of flowers.</h1>
        <p className="mt-6 max-w-2xl text-lg text-white/65">A person's flower is never chosen — it emerges from the knot of temperament, experience, defense mechanisms and early fractures, and stays the same for life. Thousands of species exist; below are the specimens currently indexed in this archive. Select an entry to inspect the field notes.</p>
        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(360px,460px)_1fr]">
          <aside className="relative self-start overflow-hidden rounded-[2rem] border p-8 lg:sticky lg:top-20" style={{ borderColor: f.color + "66", background: `radial-gradient(90% 60% at 50% 0%, ${f.color}30, #0e0919 75%)` }}>
            <div key={f.id} className="pop">
              <div className="grid h-[300px] place-items-center"><Floriation kind={f.id} color={f.color} size={280} float /></div>
              <h2 className="text-center font-fraunces text-5xl">{f.name}</h2>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {f.meaning.map((m) => <span key={m} className="mono-label rounded-full border px-3 py-1 text-[10px]" style={{ borderColor: f.color + "88", color: f.color }}>{m}</span>)}
              </div>
              <div className="mt-6 space-y-4 text-sm">
                <div><div className="mono-label text-[10px] text-white/40">the street reads it as</div><p className="mt-1 text-white/75">{f.street}</p></div>
                <div><div className="mono-label text-[10px] text-white/40">archive note</div><p className="mt-1 text-white/75">{f.note}</p></div>
                <div><div className="mono-label text-[10px] text-white/40">on file</div>
                  {carriers.length ? carriers.map((c) => <Link key={c.slug} to="/people" className="mt-1 block text-white">{c.name}</Link>) : <p className="mt-1 text-white/40">No one filed under this flower yet.</p>}
                </div>
              </div>
            </div>
          </aside>
          <div>
            <div className="grid grid-cols-4 gap-3">
              {catalog.map((x) => (
                <button key={x.id} onClick={() => setId(x.id)} className="group relative aspect-square overflow-hidden rounded-2xl border transition hover:-translate-y-1" style={{ borderColor: id === x.id ? x.color : "#ffffff1c", background: id === x.id ? x.color + "22" : "#0e0919" }}>
                  <div className="absolute inset-0 grid place-items-center transition duration-500 group-hover:scale-110"><Floriation kind={x.id} color={x.color} size={92} /></div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-2 pt-6 text-left text-sm font-medium">{x.name}</div>
                </button>
              ))}
              {/* the transition card — always closes the last row exactly */}
              <div className={`flex flex-col justify-center rounded-2xl border border-[#e77bff]/40 bg-[#e77bff]/[0.07] p-5 ${petalSpan}`}>
                <div className="mono-label text-[10px] text-[#e77bff]">the glossy version</div>
                <h3 className="mt-2 font-fraunces text-2xl">Petals &amp; Curls</h3>
                <p className="mt-2 text-sm text-white/70">Quizzes, pairings and office horoscopes. Serious researchers call it petal astrology.</p>
                <Link to="/s/petals" className="mono-label mt-4 inline-block text-[10px] text-[#e77bff]">visit the site →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
