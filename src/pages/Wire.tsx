import { useState } from "react";
import { SecHead } from "../components/Common";

type Item = { y: string; tag: string; style: "archive" | "broad" | "wire" | "tab" | "press" | "forum"; src: string; h: string; b: string };

const ITEMS: Item[] = [
  { y: "1880s", tag: "history", style: "archive", src: "Notebook of Mme Vernière · folio 12", h: "To the editor of the botanical review: the dictionaries disagree", b: "I have now two hundred drawings and one hundred letters, and I must ask: when the same flower speaks two languages across one border, which one does the soul speak? I no longer believe the dictionary is universal. I believe it is French, or English, or wrong." },
  { y: "2012", tag: "law", style: "press", src: "Dean of Students · annual report", h: "Twelve 'stress-related episodes' on campus: protocol followed, dean insists", b: "Associate Dean Jonathan Marlowe files the year in incidents: four classrooms cleared, two dorm floors evacuated, nobody hurt. 'The protocol is three steps and a quiet office,' he writes. 'What we cannot regulate is the ten seconds before it.' The word floriation appears nowhere in the report." },
  { y: "2010", tag: "pop", style: "tab", src: "www.floriationwatch.tv", h: "WATCH: He floriated on the 6 train. Look what happens NEXT", b: "A woman watched it happen, and what she did next shocked even the producers. 9 million views and counting. Experts disagree, so we asked an expert who agrees with us." },
  { y: "2011", tag: "faith", style: "forum", src: "Mother Stem prayer wall", h: "re: anyone sheltering a seventeen-year-old?", b: "We have a room, a warm kettle, and no forms. Come to the green door. If you are followed, do not come to the green door." },
  { y: "2012", tag: "science", style: "broad", src: "The Metropolitan Ledger", h: "Blockers enter trials; clinicians call it a measured breakthrough", b: "A Basel formulation that dampens limbic over-reaction is now prescribed on a strictly voluntary basis — to ‘gifted persons’, as the intake paperwork now reads. Open Root's therapists remain unconvinced. 'We are not against medicine,' one told us. 'We are against being told it's the only door.'" },
  { y: "2012", tag: "law", style: "press", src: "Hyacinth League", h: "Statement on workplace dismissals", b: "No statute either way. Employers who dismiss on suspicion will meet us in court. We will win slowly, one binder at a time." },
  { y: "2012", tag: "law", style: "wire", src: "BNBC docket", h: "Draft occupational rule opens for public comment", b: "Proposed limits on gifted persons in courts, police and government service. Rev. 3 superseded; see pencil edits. Comment period open." },
  { y: "2012", tag: "pop", style: "tab", src: "petalsandcurls.com", h: "IS YOUR BOSS A LAUREL? 5 signs you can't unsee", b: "Does he arrive early, win effortlessly, and never share credit? Congratulations: maybe nothing. But also maybe a Laurel." },
  { y: "2012", tag: "pop", style: "tab", src: "petalsandcurls.com", h: "WHY YOU SHOULD NEVER DATE A THISTLE (11 pages)", b: "Page 4 will surprise you. Page 7 is a diagram. Page 9 is eleven pages in one. His ex 'does not recognise herself in the description'." },
  { y: "2012", tag: "pop", style: "tab", src: "party report · the underground", h: "Petal transfer tattoos are the season's must-have lie", b: "Six dollars buys twelve glowing collarbones. Door staff at three clubs report a new question at the rope: real, or PETAL•ON? Nobody has a test. Everybody has an opinion." },
  { y: "2012", tag: "law", style: "broad", src: "The Metropolitan Ledger", h: "Insurers add a new line to every quote: 'undisclosed neuro-active condition'", b: "Three major carriers confirm the new rate factor for household and life policies. Actuaries call it routine hygiene. A claims adjuster we reached at dinner said the quiet part: 'We don't need to prove anything. We just need the form to exist.'"},
  { y: "2012", tag: "pop", style: "forum", src: "qnet · night rides board", h: "thread: the duet at the old boiler room", b: "she sang the song about the funeral and half the room was crying and NOT ONE person left wrecked. the dj does something. i don't know what. i slept fine after. 41 replies." },
  { y: "2012", tag: "science", style: "press", src: "Clinical blog · anonymous", h: "On 'emotional sobriety zones': a kitchen confession", b: "We hang the sign by the door. In the kitchen, the salad station is staffed by an unmedicated Iris who 'improves digestion and mood'. The prix fixe is $180. The sign is free." },
  { y: "2012", tag: "faith", style: "tab", src: "evening broadcast transcript", h: "PREACHER: 'cleanse the nation of the floral contagion' — after the break: 'your love should be real, not chemical'", b: "Minute 12: foam, thunder, damnation. Minute 13: a meadow, a golden retriever, and Asklepios-Lite. The ratings were excellent." },
];

const CLS: Record<Item["style"], string> = {
  archive: "bg-[#2a2113] text-[#e8d6a8] font-source border border-[#e8d6a8]/30",
  broad: "bg-[#ece4d4] text-[#1d1a14] font-source",
  wire: "bg-[#06121a] text-[#7de3ff] font-mono2 border border-[#7de3ff]/40",
  tab: "bg-[#ef5fa7] text-[#12001a] font-archivo",
  press: "bg-white text-[#14202c] font-sora",
  forum: "bg-[#0a1a0f] text-[#86e07a] font-mono2 border border-[#86e07a]/30",
};
const HEAD: Record<Item["style"], string> = { archive: "font-cormorant text-3xl italic", broad: "font-playfair text-2xl font-extrabold leading-tight", wire: "text-lg font-bold uppercase leading-tight", tab: "font-anton text-3xl uppercase leading-[0.95]", press: "text-xl font-semibold leading-tight", forum: "text-base font-bold" };

export default function Wire() {
  const [tag, setTag] = useState<string | null>(null);
  const tags = ["history", "science", "law", "faith", "pop"];
  const list = ITEMS.filter((i) => !tag || i.tag === tag);
  return (
    <div className="px-4 md:px-6">
      <section className="mx-auto max-w-[1400px] pt-14">
        <SecHead eyebrow="the wire" title="History," em="as it was printed.">Clippings from a dozen outlets, each in its own voice. The same era, read through very different windows.</SecHead>
        <div className="mb-8 flex flex-wrap gap-2">
          <button onClick={() => setTag(null)} className={`mono-label rounded-full border px-3 py-1.5 text-[10px] ${!tag ? "border-white bg-white text-black" : "border-white/20 text-white/60"}`}>all</button>
          {tags.map((t) => (
            <button key={t} onClick={() => setTag(tag === t ? null : t)} className={`mono-label rounded-full border px-3 py-1.5 text-[10px] ${tag === t ? "border-[#b794ff] bg-[#b794ff] text-black" : "border-white/20 text-white/60"}`}>{t}</button>
          ))}
        </div>
        <div className="gap-5 md:columns-2 lg:columns-3">
          {list.map((i, k) => (
            <article key={k} className={`mb-5 break-inside-avoid rounded-xl p-6 ${CLS[i.style]}`} style={{ transform: `rotate(${((k % 3) - 1) * 0.5}deg)` }}>
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] opacity-70"><span>{i.src}</span><span className="font-bold">{i.y}</span></div>
              <h3 className={`mt-3 ${HEAD[i.style]}`}>{i.h}</h3>
              <p className="mt-3 text-sm leading-relaxed opacity-85">{i.b}</p>
              {i.style === "archive" ? <div className="mt-4 inline-block -rotate-3 border-2 border-[#e8d6a8]/60 px-2 py-0.5 font-mono2 text-[10px] uppercase tracking-widest">copy · reading room</div> : null}
            </article>
          ))}
        </div>
      </section>


    </div>
  );
}
