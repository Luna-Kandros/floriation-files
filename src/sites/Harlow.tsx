import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

/* ═════════════════════════ routing (internal, no URL changes) ═════════════════════════ */

type PageId = "home" | "hall" | "notices" | "residents" | "community" | "map" | "visitors" | "glance" | "history";

const PAGES: Record<PageId, { title: string; blurb: string }> = {
  home: { title: "Home", blurb: "" },
  hall: { title: "Town Hall & Departments", blurb: "Who to call, when they are in, and which door to knock on." },
  notices: { title: "Public Notices & Meetings", blurb: "Agendas, minutes, closures, and whatever else got pinned to the board." },
  residents: { title: "Residents’ Services", blurb: "Transfer station, winter rules, permits, licenses, and the questions people actually ask." },
  community: { title: "Community & The Courier", blurb: "Neighbours, suppers, committees, and the Thursday letters page." },
  map: { title: "Town Map & Directory", blurb: "From the top of the pass to the bottom of the valley. Scroll down to drive it." },
  visitors: { title: "Visitor Information", blurb: "A few words of local courtesy, and a few practical ones." },
  glance: { title: "Harlow Falls at a Glance", blurb: "The whole town on one enamel plate." },
  history: { title: "How We Got Here", blurb: "Sawmills, the fire, the long quiet, and the old mill bays opening again." },
};

const NAV_GROUPS: { label: string; items: PageId[] }[] = [
  { label: "Town Government", items: ["hall", "notices"] },
  { label: "Residents", items: ["residents", "community"] },
  { label: "Visit & Explore", items: ["map", "visitors", "glance", "history"] },
];

const Nav = createContext<(p: PageId) => void>(() => {});

function Lnk({ to, className = "", children }: { to: PageId; className?: string; children: ReactNode }) {
  const go = useContext(Nav);
  return (
    <a
      href="#"
      onClick={(e) => {
        e.preventDefault();
        go(to);
      }}
      className={className}
    >
      {children}
    </a>
  );
}

/* ═════════════════════════ data ═════════════════════════ */

const NOTICES = [
  {
    tag: "Town Hall",
    short: "Council meets Thursday, 7 p.m.",
    text: "Council meets Thursday, 7 p.m., in the Town Hall. Agenda: potholes on the mountain switchbacks, the autumn fair permit, and “matters of community comfort.” Public comment is three minutes. Coffee is provided by the clerk.",
    color: "#fff3a8",
    by: "Town Clerk · posted Monday",
  },
  {
    tag: "Road closure",
    short: "Ridge Road closed Saturday.",
    text: "Ridge Road (the pass road) is closed to all traffic this Saturday, Sept. 29, 7 a.m.–3 p.m., from the Gorge Bridge to Main Street, for culvert and rockfall work. There is no detour; the pass road is the only road. The High Pass Diner is on the pass side of the closure and will be open. Please plan accordingly and leave early.",
    color: "#bfe6ff",
    by: "Public Works · posted Tuesday",
  },
  {
    tag: "Lost",
    short: "Grey tabby, answers to Biscuit.",
    text: "Grey tabby, answers to Biscuit (when he feels like it). Last seen near the east gate. Very calm. Suspiciously calm. If found, please bring him to Falls Apothecary or to Mrs. Pell on Pine Street. Reward: one slice of pie.",
    color: "#ffd0d0",
    by: "Pine St. · posted Wednesday",
  },
  {
    tag: "Open late",
    short: "Shops open till 9 on Friday.",
    text: "Hartley’s Hardware, the High Pass Diner and Falls Apothecary are open until 9 p.m. on Fridays, as always. Everyone is welcome. Park on the left side of Main Street.",
    color: "#d3f5c8",
    by: "Main Street merchants · every Friday",
  },
  {
    tag: "Fire safety week",
    short: "October 7–13.",
    text: "Fire Safety Week, October 7–13, in memory of the forest fire of the 1940s. Open house at the Fire Hall Saturday 10–2, free buckets of sand, and a wreath at the Memorial Grove. We do not joke about matches.",
    color: "#ffe0b8",
    by: "Volunteer Fire Company",
  },
];
const TILTS = [-2, 1.5, -1, 2, -1.5];

const NEWS: [string, string, PageId, boolean?][] = [
  ["Sep 26", "Ridge Road closed Saturday for culvert and rockfall work. No detour; leave early.", "notices", true],
  ["Sep 24", "Council agenda posted: switchback potholes, autumn fair permit, “community comfort.”", "notices", true],
  ["Sep 21", "Lost: grey tabby, Biscuit. Last seen near the East Gate — reward is a slice of pie.", "notices"],
  ["Sep 7", "Second-installment property taxes are due October 15.", "residents"],
  ["Aug 30", "Population sign at the town limit corrected by hand. Highway Dept. asked not to repaint it.", "glance"],
  ["Aug 16", "Two more workshops open on Sawmill Row — a cabinetmaker and a bike repair bay.", "map"],
];

const EVENTS: [string, string, string, string][] = [
  ["SEP", "27", "Town Council, 7 p.m.", "Town Hall"],
  ["SEP", "28", "Shops open late until 9", "Main Street"],
  ["SEP", "29", "Ridge Road closed 7–3", "Gorge Bridge to Main St."],
  ["OCT", "6", "Bulky Waste Day", "Transfer Station, 8–4"],
  ["OCT", "7", "Fire Safety Week begins", "Fire Hall"],
  ["OCT", "13", "Autumn Fair", "Main Street, all day"],
  ["OCT", "15", "Property tax installment due", "Tax Collector"],
];

const AGENDA = [
  "Call to order",
  "Approval of minutes (Sept. 13)",
  "Public Works report: potholes on the mountain switchbacks",
  "Autumn Fair: street closure and food permits",
  "Gorge Bridge (continued)",
  "Matters of community comfort",
  "Public comment (three minutes, please)",
  "Adjourn",
];

const DOCS: [string, string][] = [
  ["Council minutes · September 13, 2012", "88 KB"],
  ["Council minutes · August 23, 2012", "91 KB"],
  ["Town budget FY 2012–13", "214 KB"],
  ["Gorge Bridge inspection summary", "1.2 MB"],
  ["Autumn Fair street-closure request", "36 KB"],
];

const RULES = [
  "Everyone is welcome in our shops. Wipe your boots.",
  "Ask before you step past a neighbour’s gate.",
  "We do not stare at the night sky above the ridge, and we do not ask what keeps the lights on after dark.",
  "Bring a coat. Bring cash. Bring no questions.",
];

const ERAS = [
  {
    year: "1874",
    title: "Sawmills on the river",
    short: "Logging camps and three sawmills below the falls.",
    long: "Three sawmills run below the falls, with logging camps upstream. Timber goes down the valley by wagon; flour, nails and news come back up. The Town Hall is built in the same decade and has kept Monday-to-Thursday hours ever since.",
  },
  {
    year: "1940s",
    title: "The ridge fire",
    short: "Forest fire burns the upper slope; the town rebuilds.",
    long: "A forest fire burns the upper slope and several upper streets. The town rebuilds over the following years, largely by resident labour. The slope above the Gorge Bridge is replanted in 1951 and later named the Fire Memorial Grove.",
  },
  {
    year: "1950s",
    title: "Main Street fills in",
    short: "Hardware store, diner, and family pharmacy open.",
    long: "Hartley’s Hardware opens in 1952 and mounts the Courier mailbox by its door. The diner at the foot of the pass and the family apothecary open soon after. Main Street stays the busiest half-mile in the valley into the 1970s.",
  },
  {
    year: "1980s",
    title: "Mill closures",
    short: "Timber camps close; population drops.",
    long: "The last large timber operations close in the early 1980s. The mill buildings stand empty, and the population falls to its low point in 1994. Younger residents leave for work over the pass.",
  },
  {
    year: "2010–12",
    title: "New storefronts on Sawmill Row",
    short: "A few empty houses sell; small workshops open.",
    long: "Young locals still leave over the pass for college and city jobs, while a trickle of newcomers—people tired of city noise, a few quiet tradesfolk—have bought up old houses and reopened a few bays on Sawmill Row. The census count at the town limit is updated from 8,812 to 9,012.",
  },
];

/* strip map */
type Cat = "shop" | "town" | "sight" | "work";
const CATS: Record<Cat, { label: string; color: string }> = {
  shop: { label: "Shops & eats", color: "#b32424" },
  town: { label: "Town services", color: "#2e5f8f" },
  sight: { label: "Sights", color: "#1d4a3a" },
  work: { label: "Farms & works", color: "#a8741a" },
};
type Stop = { id: string; name: string; ft: number; mile: number; cat: Cat; text: string; info?: string[]; kind?: "hardware" | "diner" | "apothecary" };

const STOPS: Stop[] = [
  { id: "summit", name: "High Pass Summit", ft: 3960, mile: 0.0, cat: "sight", text: "Top of the pass. Stone marker, chain-up area, and the best wind in the county.", info: ["Chains required when posted (Nov 1–Apr 15)", "No services. Bring a coat."] },
  { id: "overlook", name: "Ridge Overlook", ft: 3880, mile: 0.4, cat: "sight", text: "Picnic tables, a wooden railing, and a view down the valley. Day use only; the gate is locked at dusk.", info: ["Open sunrise to dusk", "Gate closes at dusk. Nobody has proposed changing that."] },
  { id: "diner", name: "High Pass Diner", ft: 3790, mile: 0.9, cat: "shop", kind: "diner", text: "Roadside diner at the foot of the pass. Truckers, hikers, the plow crew, and half the Town Council before Thursday meetings.", info: ["Open 5 a.m.–8 p.m. daily, Fri until 9", "Pie until it is gone"] },
  { id: "grove", name: "Fire Memorial Grove", ft: 3700, mile: 1.3, cat: "sight", text: "The slope replanted by the town in 1951, after the forest fire of the 1940s. A stone with the names of the families who stayed and rebuilt.", info: ["Wreath ceremony opens Fire Safety Week"] },
  { id: "bridge", name: "Gorge Bridge", ft: 3610, mile: 1.6, cat: "sight", text: "Steel and timber, 1938. Inspected every year. Standing. The Town Council prefers to discuss it.", info: ["Closed to traffic Saturday, mile 1.6 to Main St."] },
  { id: "falls", name: "Harlow Falls", ft: 3540, mile: 2.0, cat: "sight", text: "A forty-one-foot drop, a viewing rail, and spray in your face. The town is named for it, and for a man named Harlow who did not stay long.", info: ["Rail walk: 5 minutes from the road", "Wet boards. Mind the moss."] },
  { id: "mill", name: "Sawmill Row", ft: 3480, mile: 2.4, cat: "work", text: "The old mill buildings, closed in the 1980s. Now a cabinetmaker, a welding shop, a bicycle repair, a bakery oven that starts at 4 a.m., and two empty bays. The lights are on again.", info: ["Workshop space: ask at Town Hall", "Most open Mon–Sat, early"] },
  { id: "hall", name: "Town Hall", ft: 3420, mile: 2.8, cat: "town", text: "Built in the 1870s. Clerk, tax collector, council chamber, and the notice board out front. Please knock.", info: ["Mon–Thu 9–4", "Council: Thursdays, 7 p.m."] },
  { id: "hardware", name: "Hartley’s Hardware", ft: 3412, mile: 2.9, cat: "shop", kind: "hardware", text: "Hardware store since 1952. Everything from tire chains to lanterns. If we do not have it, somebody’s uncle does.", info: ["Mon–Sat 7–6, Fri until 9", "Courier letters box by the door"] },
  { id: "apothecary", name: "Falls Apothecary", ft: 3405, mile: 2.9, cat: "shop", kind: "apothecary", text: "The old family pharmacy. Herbal tea for mountain headaches, mint lozenges, plasters, and good advice.", info: ["Tue–Sat 9–5:30, Fri until 9"] },
  { id: "fire", name: "Volunteer Fire Hall", ft: 3398, mile: 3.0, cat: "town", text: "Thirty-one volunteers and one very clean engine. Sand piles for winter, buckets for Fire Safety Week, pancake breakfast second Sunday of the month.", info: ["Drill: Wednesdays 7 p.m.", "Emergencies: dial 911"] },
  { id: "library", name: "Library & Grange Hall", ft: 3385, mile: 3.1, cat: "town", text: "Two buildings, one parking lot. Books on one side, Saturday suppers and the newcomers’ potluck on the other.", info: ["Library: Tue, Thu, Sat 10–5", "Grange supper: first Saturday, 6 p.m."] },
  { id: "transfer", name: "Transfer Station", ft: 3300, mile: 4.0, cat: "work", text: "The town dump, politely renamed. Sticker from the clerk. Please do not leave food out; bears raid unlocked bins at dusk all autumn.", info: ["Wed 12–5 · Sat 8–4", "Bulky Waste Day: Saturday, October 6"] },
  { id: "east", name: "East Gate", ft: 3262, mile: 4.6, cat: "sight", text: "The old toll gate (no toll since 1911). Main Street ends here and Valley Road begins. Biscuit the cat was last seen near here.", info: ["See Public Notices"] },
  { id: "farms", name: "Valley Road Farms", ft: 3100, mile: 6.1, cat: "work", text: "Orchards, hay, root vegetables, and the Caldwell farm stand (honesty box, bring exact change).", info: ["Stands open dawn to dusk, Sept–Oct"] },
  { id: "timber", name: "Harlow Timber & Mill", ft: 3040, mile: 7.4, cat: "work", text: "A small-scale cut on the slopes and a planer mill on the valley floor. Selective logging only, and about a dozen jobs.", info: ["Mon–Fri 6:30–3:30"] },
];

/* ═════════════════════════ small shared pieces ═════════════════════════ */

function Panel({ title, more, children, className = "" }: { title: string; more?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`overflow-hidden rounded border border-[#17304a]/25 bg-white shadow-sm ${className}`}>
      <h3 className="flex items-center justify-between bg-gradient-to-b from-[#2a6a52] to-[#1d4a3a] px-3 py-1.5 font-merri text-sm font-black uppercase tracking-wider text-white shadow-[inset_0_1px_0_rgba(255,255,255,.3)]">
        <span>{title}</span>
        {more && <span className="text-[11px] font-bold normal-case tracking-normal text-[#ffe14d]">{more}</span>}
      </h3>
      <div className="p-4">{children}</div>
    </section>
  );
}

function H2({ children }: { children: ReactNode }) {
  return <h2 className="border-b-2 border-[#1d4a3a] pb-1 font-merri text-2xl font-black">{children}</h2>;
}

function Mountain({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 160" className={className} preserveAspectRatio="none" aria-hidden>
      <path d="M0 160 V90 L60 30 L120 90 L180 40 L260 100 L330 20 L400 95 L470 35 L560 105 L640 25 L720 100 L800 40 L880 105 L960 30 L1040 100 L1120 45 L1200 90 V160Z" fill="#3d7a66" opacity=".55" />
      <path d="M0 160 V100 L30 40 L60 100 L90 20 L120 100 L160 50 L200 110 L240 30 L280 110 L330 60 L370 120 L420 20 L460 120 L520 50 L560 120 L610 30 L660 110 L710 60 L760 120 L810 20 L850 110 L900 55 L950 120 L1000 25 L1040 110 L1090 60 L1140 120 L1200 40 V160Z" fill="#1d4a3a" />
      <path d="M0 160 V130 L50 80 L90 130 L140 70 L190 135 L250 90 L300 140 L360 80 L420 140 L490 90 L540 140 L610 80 L670 140 L740 95 L800 140 L870 85 L930 140 L1000 90 L1060 140 L1130 80 L1200 135 V160Z" fill="#12362a" />
    </svg>
  );
}

/* ═════════════════════════ footer ═════════════════════════ */

function Footer() {
  return (
    <footer className="bg-[#12362a] text-white/70">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-6 py-10 md:grid-cols-[1.2fr_repeat(3,1fr)]">
        <div>
          <div className="font-merri text-lg font-black text-white">Town of Harlow Falls</div>
          <p className="mt-2 text-sm leading-relaxed">
            12 Main Street, Harlow Falls
            <br />
            Phone (555) 0142 · clerk@harlowfalls.org
            <br />
            Office hours Mon–Thu 9–4 · Please knock
          </p>
        </div>
        {NAV_GROUPS.map((g) => (
          <div key={g.label}>
            <div className="text-xs font-bold uppercase tracking-[0.25em] text-[#9fd0ff]">{g.label}</div>
            <ul className="mt-2 space-y-1 text-sm">
              {g.items.map((p) => (
                <li key={p}>
                  <Lnk to={p} className="hover:text-white hover:underline">» {PAGES[p].title}</Lnk>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 px-6 py-4">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-6 gap-y-3 text-xs text-white/50">
          <span>Last updated Wednesday, September 26, 2012</span>
          <span>Site kept by the Town Clerk’s office (and Dale’s nephew). Best viewed at 1024×768, or whatever you have.</span>
          <span className="ml-auto flex items-center gap-2">
            Visitors:
            <span className="flex gap-0.5">
              {"0041207".split("").map((d, i) => (
                <b key={i} className="rounded-sm border border-white/20 bg-black px-1.5 py-0.5 font-mono text-sm text-[#ffe14d]">{d}</b>
              ))}
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}

/* ═════════════════════════ inner-page shell ═════════════════════════ */

function Inner({ page, children }: { page: PageId; children: ReactNode }) {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#2e5f8f] to-[#6fa0d4] px-6 pb-14 pt-8">
        <div className="relative z-10 mx-auto max-w-[1200px]">
          <h1 className="font-merri text-[clamp(28px,4vw,44px)] font-black leading-tight text-white">{PAGES[page].title}</h1>
          <p className="mt-1 max-w-xl text-[#eaf4ff]">{PAGES[page].blurb}</p>
        </div>
        <Mountain className="absolute inset-x-0 bottom-0 h-10 w-full" />
      </section>
      <div className={`mx-auto max-w-[1200px] px-6 py-8 ${page === "map" ? "" : "grid gap-6 md:grid-cols-[230px_1fr]"}`}>
        {page !== "map" && (
        <aside className="space-y-5 self-start md:sticky md:top-4">
          <Panel title="Town site">
            <div className="space-y-4 text-sm">
              <Lnk to="home" className="block font-bold text-[#2e5f8f] hover:underline">« Home</Lnk>
              {NAV_GROUPS.map((g) => (
                <div key={g.label}>
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#17304a]/50">{g.label}</div>
                  <ul className="mt-1 space-y-0.5">
                    {g.items.map((p) => (
                      <li key={p}>
                        <Lnk
                          to={p}
                          className={`block rounded px-2 py-1 ${p === page ? "bg-[#1d4a3a] font-bold text-white" : "text-[#17304a] hover:bg-[#dce9f6]"}`}
                        >
                          {PAGES[p].title}
                        </Lnk>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Panel>
          <Panel title="Need the clerk?">
            <p className="text-sm leading-relaxed">
              12 Main Street
              <br />
              (555) 0142
              <br />
              <span className="text-[#17304a]/60">Mon–Thu 9–4. The door sticks; push.</span>
            </p>
          </Panel>
        </aside>
        )}
        <main className="min-w-0">{children}</main>
      </div>
    </>
  );
}

/* ═════════════════════════ HOME ═════════════════════════ */

const TILES: [PageId, string, string, string][] = [
  ["notices", "⚑", "Public notices", "Agendas, closures, lost cats"],
  ["map", "⌖", "Town map & directory", "Everything in town, top to bottom"],
  ["residents", "☰", "Residents’ services", "Dump, permits, plowing"],
  ["hall", "⌂", "Town Hall", "Departments & phone numbers"],
  ["glance", "▥", "At a glance", "Facts, figures, the sign"],
  ["visitors", "☺", "Visitors", "Local courtesy, parking, rooms"],
  ["history", "◷", "History", "Sawmills to today"],
  ["community", "✉", "The Courier", "Neighbours & letters"],
];

function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#2e5f8f] via-[#6fa0d4] to-[#c4def2] px-6 pb-40 pt-14">
        <svg viewBox="0 0 1200 300" className="pointer-events-none absolute inset-x-0 top-0 w-full opacity-30" aria-hidden>
          <ellipse cx="200" cy="80" rx="120" ry="18" fill="#fff" />
          <ellipse cx="270" cy="68" rx="70" ry="14" fill="#fff" />
          <ellipse cx="900" cy="130" rx="150" ry="20" fill="#fff" />
          <ellipse cx="990" cy="116" rx="80" ry="14" fill="#fff" />
        </svg>
        <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <div className="text-sm font-bold uppercase tracking-[0.3em] text-[#d9ecff]">Incorporated 1874 · A logging town, rebuilt after the fire</div>
            <h1 className="mt-3 font-merri text-[clamp(44px,7vw,96px)] font-black leading-[1.02] text-white">Welcome to Harlow Falls.</h1>
            <p className="mt-5 max-w-md text-xl text-[#eaf4ff]">
              A quiet town at the foot of the pass. Pine ridges press close, the falls never stop, and everyone knows their neighbour’s business, most of it. A couple of shuttered houses have new owners this fall, and the bakery oven still starts at four.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Lnk to="map" className="rounded border border-[#a58a00] bg-gradient-to-b from-[#ffe97a] to-[#ffd21f] px-5 py-2.5 text-sm font-black uppercase tracking-wider text-[#17304a] shadow-lg">
                Drive the town map →
              </Lnk>
              <Lnk to="notices" className="rounded border-2 border-white/80 px-5 py-2.5 text-sm font-black uppercase tracking-wider text-white hover:bg-white/15">
                Public notices
              </Lnk>
            </div>
          </div>

          <div className="mx-auto w-full max-w-xs rotate-2">
            <div className="rounded-lg border-8 border-[#f2f6fa] bg-[#1d4a3a] p-6 text-center text-white shadow-2xl">
              <div className="font-merri text-sm font-bold uppercase tracking-widest">Welcome to</div>
              <div className="font-merri text-3xl font-black">HARLOW FALLS</div>
              <div className="mt-2 font-merri text-lg">
                Pop.{" "}
                <span className="inline-flex items-baseline gap-2">
                  <s className="text-white/50">8,812</s>
                  <span className="-rotate-6 font-caveat text-3xl text-[#ffe14d]">9,012</span>
                </span>
              </div>
              <div className="mt-3 border-t border-white/25 pt-2 text-[11px] uppercase tracking-[0.3em] text-white/60">Drive slowly · we know every dog</div>
            </div>
            <div className="mx-auto h-24 w-3 bg-[#5b4630]" />
          </div>
        </div>
        <Mountain className="absolute inset-x-0 bottom-0 h-40 w-full" />
      </section>

      <div className="mx-auto grid max-w-[1200px] gap-6 px-6 py-10 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <Panel title="I would like to…">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {TILES.map(([to, glyph, t, s]) => (
                <Lnk key={to} to={to} className="group block rounded border border-[#17304a]/20 bg-gradient-to-b from-white to-[#eaf2fa] p-3 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-[#1d4a3a] hover:shadow-md">
                  <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-[#1d4a3a] text-2xl text-[#ffe14d] shadow-inner">{glyph}</span>
                  <span className="mt-2 block text-sm font-black leading-tight">{t}</span>
                  <span className="mt-0.5 block text-[11px] leading-tight text-[#17304a]/60">{s}</span>
                </Lnk>
              ))}
            </div>
            <p className="mt-4 border-t border-dotted border-[#17304a]/30 pt-3 text-sm">
              <b>Popular:</b>{" "}
              {["Transfer station hours", "Burn permits", "Winter parking ban", "Dog licenses"].map((x, i) => (
                <span key={x}>
                  {i > 0 && " · "}
                  <Lnk to="residents" className="text-[#2e5f8f] underline">{x}</Lnk>
                </span>
              ))}
            </p>
          </Panel>

          <Panel title="A word from the Town Council">
            <p className="text-[15px] leading-relaxed">
              Harlow Falls is a small mountain town with one main road, one river, and a great many opinions about the weather. If you are new to the valley, stop by the clerk’s window for your transfer sticker, say good morning to your neighbours, and keep your trash bins locked against the bears.
            </p>
            <p className="mt-3 font-caveat text-2xl text-[#17304a]/80">Doris Whitcombe, Chair, Town Council</p>
          </Panel>

          <Panel title="Town news" more={<Lnk to="notices">All notices »</Lnk>}>
            <ul className="divide-y divide-dotted divide-[#17304a]/30">
              {NEWS.map(([d, t, to, isNew]) => (
                <li key={t} className="flex gap-3 py-2 text-sm">
                  <span className="w-14 shrink-0 font-bold text-[#2e5f8f]">{d}</span>
                  <span className="flex-1">
                    {t}{" "}
                    {isNew && <b className="rounded bg-[#d3202e] px-1 text-[10px] uppercase tracking-wider text-white">New</b>}{" "}
                    <Lnk to={to} className="text-[#2e5f8f] underline">more »</Lnk>
                  </span>
                </li>
              ))}
            </ul>
          </Panel>

        </div>

        <aside className="space-y-6">
          <Panel title="At the pass · 6 a.m.">
            <div className="flex items-center gap-4">
              <div className="font-merri text-5xl font-black">41°</div>
              <div className="text-sm leading-snug">
                Clear, wind NW 8 mph.
                <br />
                <b>Tonight:</b> frost likely.
                <br />
                <b>Thursday:</b> sunny, high 58°.
              </div>
            </div>
            <div className="mt-3 rounded bg-[#d3f5c8] px-3 py-1.5 text-sm">
              Ridge Road: <b>OPEN</b> <span className="text-[#17304a]/60">(closes Saturday)</span>
            </div>
          </Panel>
          <Panel title="Upcoming" more={<Lnk to="notices">Calendar »</Lnk>}>
            <ul className="space-y-2.5">
              {EVENTS.map(([m, d, t, w]) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="w-11 shrink-0 overflow-hidden rounded border border-[#17304a]/30 text-center leading-none shadow-sm">
                    <span className="block bg-[#b32424] py-0.5 text-[9px] font-black tracking-widest text-white">{m}</span>
                    <span className="block bg-white py-1 font-merri text-lg font-black">{d}</span>
                  </span>
                  <span className="text-sm leading-tight">
                    <b>{t}</b>
                    <br />
                    <span className="text-xs text-[#17304a]/60">{w}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
        </aside>
      </div>
    </>
  );
}

/* ═════════════════════════ TOWN HALL ═════════════════════════ */

const DEPTS: [string, string, string, string][] = [
  ["Town Clerk", "Births, deaths, marriages, deeds, dog licenses, burn permits, transfer station stickers", "Mon–Thu 9–4", "555-0142"],
  ["Tax Collector", "Property tax, payment plans, abatements", "Tue & Thu 10–3", "555-0143"],
  ["Public Works", "Roads, plowing, sand, culverts, the transfer station, the bridge", "Mon–Fri 7–3:30", "555-0136"],
  ["Volunteer Fire Company", "Fire prevention, burn warden, drills. Emergencies: dial 911", "Drill Wed 7 p.m.", "555-0120"],
  ["Library", "Books, the town’s only public computer, and a good chair", "Tue, Thu, Sat 10–5", "555-0151"],
  ["The Courier", "Weekly paper, out Thursdays. Letters box at Hartley’s Hardware", "Letters by Wed noon", "555-0177"],
];

function HallPage() {
  return (
    <div className="space-y-8 rounded border border-[#17304a]/15 bg-white/70 p-6">
      <section>
        <H2>Departments</H2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr className="bg-[#1d4a3a] text-left text-white">
                {["Department", "What they do", "When", "Phone"].map((h) => (
                  <th key={h} className="px-3 py-2 font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DEPTS.map(([a, b, c, d], i) => (
                <tr key={a} className={i % 2 ? "bg-[#eaf2fa]" : "bg-white"}>
                  <td className="px-3 py-2 font-bold">{a}</td>
                  <td className="px-3 py-2">{b}</td>
                  <td className="whitespace-nowrap px-3 py-2">{c}</td>
                  <td className="whitespace-nowrap px-3 py-2 font-mono">{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="grid gap-6 md:grid-cols-2">
        <div>
          <H2>Town Council</H2>
          <ul className="mt-3 space-y-1 text-[15px]">
            {[
              ["Doris Whitcombe", "Chair"],
              ["Ed Aldous", "Roads & bridge"],
              ["Marta Lindqvist", "Budget"],
              ["Tom Hartley Jr.", "Business"],
              ["Ruth Pell", "Records"],
            ].map(([n, r]) => (
              <li key={n} className="flex items-end gap-2">
                <b>{n}</b>
                <span className="mb-1 flex-1 border-b border-dotted border-[#17304a]/40" />
                <span className="text-[#17304a]/70">{r}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-[#17304a]/70">Meets Thursdays, 7 p.m. Everyone is welcome to sit in. Nobody has ever been asked to leave.</p>
        </div>
        <div className="rounded border-2 border-dashed border-[#17304a]/30 bg-[#fff9e0] p-5">
          <div className="text-xs font-bold uppercase tracking-[0.25em] text-[#8a5a00]">Posted on the door</div>
          <p className="mt-2 font-caveat text-3xl leading-tight">
            Office hours Mon–Thu 9–4.
            <br />
            Friday the clerk is at the farm stand.
            <br />
            Please knock. The door sticks; push.
          </p>
        </div>
      </section>
    </div>
  );
}

/* ═════════════════════════ NOTICES ═════════════════════════ */

function NoticesPage() {
  const [sel, setSel] = useState(1);
  const n = NOTICES[sel];
  return (
    <div className="space-y-8 rounded border border-[#17304a]/15 bg-white/70 p-6">
      <section>
        <H2>Notice board</H2>
        <p className="mt-2 text-sm text-[#17304a]/70">The board outside Town Hall, as it looks this week. Press a note to read the whole thing.</p>
        <div
          className="mt-4 rounded-lg border-[10px] border-[#5b4630] p-5 shadow-xl"
          style={{
            backgroundColor: "#b88a54",
            backgroundImage: "radial-gradient(rgba(0,0,0,.18) 1px, transparent 1.4px), radial-gradient(rgba(255,255,255,.12) 1px, transparent 1.4px)",
            backgroundSize: "9px 9px, 13px 13px",
            backgroundPosition: "0 0, 4px 5px",
          }}
        >
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
            {NOTICES.map((x, i) => (
              <button
                key={x.tag}
                type="button"
                aria-pressed={i === sel}
                onClick={() => setSel(i)}
                className={`hz-note relative p-4 pt-7 text-left shadow-lg ${i === sel ? "ring-4 ring-[#17304a]/60" : ""}`}
                style={{ background: x.color, "--r": `${TILTS[i]}deg` } as CSSProperties}
              >
                <i className="absolute left-1/2 top-2.5 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[#d3202e] shadow-[0_2px_3px_rgba(0,0,0,.4)]" />
                <span className="block font-merri text-base font-black">{x.tag}</span>
                <span className="mt-1 block text-[13px] leading-snug">{x.short}</span>
              </button>
            ))}
          </div>
        </div>
        <div key={sel} className="hz-fade mt-4 rounded border-l-8 p-4" style={{ background: n.color, borderColor: "#17304a" }}>
          <div className="font-merri text-lg font-black">{n.tag}</div>
          <p className="mt-1 leading-relaxed">{n.text}</p>
          <div className="mt-2 font-caveat text-xl text-[#17304a]/70">{n.by}</div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div>
          <H2>Council agenda · Thursday, Sept. 27</H2>
          <ol className="mt-3 list-decimal space-y-1 pl-6 text-[15px]">
            {AGENDA.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ol>
          <p className="mt-3 text-sm text-[#17304a]/70">No other business has been filed. Additional items must be filed with the clerk by Tuesday noon.</p>
        </div>
        <div>
          <H2>From the minutes · Sept. 13</H2>
          <div className="mt-3 rounded border border-[#17304a]/20 bg-[#fffdf3] p-4 font-mono text-[13px] leading-relaxed shadow-inner">
            6. Public Works. Potholes on the switchbacks noted.
            <br />
            7. Gorge Bridge, continued. Mr. Aldous reported the bridge is standing.
            <br />
            8. Autumn Fair approved, with pie.
            <br />
            9. Other business: none.
            <br />
            10. Adjourned, 8:12 p.m.
          </div>
        </div>
      </section>

      <section>
        <H2>Public records</H2>
        <ul className="mt-3 divide-y divide-dotted divide-[#17304a]/30">
          {DOCS.map(([t, s]) => (
            <li key={t} className="flex items-center gap-3 py-2 text-sm">
              <span className="rounded bg-[#b32424] px-1.5 py-0.5 text-[10px] font-black text-white">PDF</span>
              <span className="flex-1">{t}</span>
              <span className="text-xs text-[#17304a]/50">{s}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-sm text-[#17304a]/70">Paper copies are at the clerk’s window. The scanner works on Thursdays, usually.</p>
      </section>
    </div>
  );
}

/* ═════════════════════════ RESIDENTS ═════════════════════════ */

const SERVICES: { t: string; body: ReactNode }[] = [
  {
    t: "Transfer station (the dump)",
    body: (
      <>
        <p>Open <b>Wednesday 12–5</b> and <b>Saturday 8–4</b>. A sticker is required; get one from the Town Clerk ($20 a year, one per household vehicle). Bulky Waste Day is Saturday, October 6.</p>
        <p className="mt-2">Please do not leave food waste outside the fence. Bears raid unlocked bins at dusk all autumn.</p>
      </>
    ),
  },
  {
    t: "Winter: parking ban, plowing, chains",
    body: (
      <>
        <p>From Nov. 1 to Apr. 1 there is no parking on Main Street between 1 and 6 a.m. Plow priority: Ridge Road, Main Street, Valley Road, then side streets. Sand piles are behind the Fire Hall; bring your own shovel.</p>
        <p className="mt-2">Chains are required on the pass when the sign says so (Hartley’s sells them).</p>
      </>
    ),
  },
  {
    t: "Burn permits",
    body: <p>Open burning requires a free permit from the Town Clerk or the Fire Warden (by phone or at the window). No burning is permitted on high-wind or red-flag days.</p>,
  },
  {
    t: "Taxes, dog licenses, vehicle registration",
    body: <p>Property tax is due in two installments, October 15 and April 15. Dogs must be licensed by January 1 ($8, or $12 if you do not know whether he has been neutered). Vehicles are registered at the clerk’s window.</p>,
  },
  {
    t: "New to town? Start here",
    body: (
      <ol className="list-decimal space-y-1 pl-5">
        <li>Register your vehicle and license your dog at the clerk’s window.</li>
        <li>Buy a transfer station sticker.</li>
        <li>Introduce yourself to the neighbours on both sides and swap phone numbers in case of winter storms or power outages.</li>
        <li>Come to the newcomers’ potluck at the Grange Hall, first Saturday of the month.</li>
      </ol>
    ),
  },
  {
    t: "Potholes, fallen trees, and other road problems",
    body: <p>Call Public Works at 555-0136. The switchbacks are on the list. They have been on the list. They are on the Council agenda this Thursday.</p>,
  },
  {
    t: "Questions we get asked",
    body: (
      <dl className="space-y-3">
        <div>
          <dt className="font-bold">Who do I call about the Gorge Bridge?</dt>
          <dd>Public Works. The bridge is fine.</dd>
        </div>
        <div>
          <dt className="font-bold">Is there cell service?</dt>
          <dd>In town, mostly; past the diner, none. Plan ahead before driving the pass.</dd>
        </div>
      </dl>
    ),
  },
];

function ResidentsPage() {
  return (
    <div className="rounded border border-[#17304a]/15 bg-white/70 p-6">
      <H2>Services & permits</H2>
      <div className="mt-4 space-y-2">
        {SERVICES.map((s, i) => (
          <details key={s.t} open={i === 0} className="group overflow-hidden rounded border border-[#17304a]/20 bg-white">
            <summary className="cursor-pointer select-none bg-gradient-to-b from-[#f4f8fc] to-[#dce9f6] px-4 py-2.5 font-bold marker:text-[#1d4a3a]">{s.t}</summary>
            <div className="px-5 py-4 text-[15px] leading-relaxed">{s.body}</div>
          </details>
        ))}
      </div>
    </div>
  );
}

/* ═════════════════════════ TOWN MAP ═════════════════════════ */

const TREES =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='46' height='54'%3E%3Cpath d='M23 4 35 27h-6l10 19H7l10-19h-6z' fill='%231d4a3a' fill-opacity='.16'/%3E%3C/svg%3E\")";

function Sign({ kind }: { kind: "hardware" | "diner" | "apothecary" }) {
  if (kind === "hardware")
    return (
      <div className="bg-[#1d4a3a] p-2">
        <div className="rounded border-2 border-[#e8c27a] px-4 py-3 text-center text-[#f6e7b8]">
          <div className="text-[10px] font-bold uppercase tracking-[0.4em]">Since 1952</div>
          <h3 className="font-merri text-3xl font-black leading-none">Hartley’s</h3>
          <div className="font-merri text-sm font-bold uppercase tracking-[0.35em]">Hardware</div>
          <div className="mt-2 text-[11px] uppercase tracking-wider text-[#f6e7b8]/80">Tire chains · Lanterns · Nails by the pound</div>
        </div>
        <div className="mt-2 flex items-center gap-3 rounded bg-black/25 p-2 text-[#f6e7b8]">
          <svg viewBox="0 0 48 48" className="h-12 w-12 shrink-0" aria-hidden>
            <rect x="6" y="16" width="30" height="22" rx="11" fill="#2e5f8f" />
            <rect x="6" y="28" width="30" height="10" fill="#2e5f8f" />
            <rect x="14" y="36" width="4" height="10" fill="#5b4630" />
            <rect x="34" y="8" width="3" height="18" fill="#d3202e" />
            <rect x="34" y="8" width="10" height="7" fill="#d3202e" />
            <rect x="12" y="24" width="18" height="3" rx="1.5" fill="#0d2438" />
          </svg>
          <div className="text-xs leading-snug">
            <b className="font-merri text-sm">The Courier box</b>
            <br />
            Mailbox of <i>The Harlow Falls Courier</i>, by the door. Letters in by Wednesday noon.
          </div>
        </div>
      </div>
    );
  if (kind === "diner")
    return (
      <div className="bg-[#fff6e0] text-[#7a1d1d]">
        <div className="h-3" style={{ backgroundImage: "repeating-conic-gradient(#b32424 0% 25%, #fff6e0 0% 50%)", backgroundSize: "12px 12px" }} />
        <div className="px-4 py-3 text-center">
          <div className="text-[10px] font-bold uppercase tracking-[0.4em]">Last stop before the pass</div>
          <h3 className="font-merri text-3xl font-black leading-none">
            High Pass <span className="font-caveat text-4xl text-[#b32424]">Diner</span>
          </h3>
          <div className="mx-auto mt-3 max-w-[280px] -rotate-1 rounded border-4 border-double border-[#fff6e0] bg-[#17304a] p-3 text-[#fff6e0] shadow">
            <div className="text-[9px] font-bold uppercase tracking-[0.35em] text-[#9fd0ff]">On the door</div>
            <p className="font-merri text-base font-black leading-snug">
              Coffee hot. Pie fresh.
              <br />
              Phones and cameras stay in your pocket.
            </p>
          </div>
        </div>
      </div>
    );
  return (
    <div className="border-b-4 border-double border-[#8a6a3d] bg-[#efe3c2] px-4 py-3 text-[#3b2a17]">
      <div className="text-center">
        <div className="text-[10px] font-bold uppercase tracking-[0.35em]">Family-run · No chains · No databases</div>
        <h3 className="font-merri text-2xl font-black uppercase tracking-[0.18em]">Falls Apothecary</h3>
      </div>
      <ul className="mt-3 space-y-1.5 text-sm">
        {[
          ["Herbal tea for mountain headaches", "tin"],
          ["Mint lozenges", "paper bag"],
          ["Adhesive plasters", "box of 20"],
        ].map(([a, b]) => (
          <li key={a} className="flex items-end gap-2">
            <span className="font-semibold">{a}</span>
            <span className="mb-1 flex-1 border-b border-dotted border-[#3b2a17]/50" />
            <span className="font-caveat text-lg">{b}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-center font-caveat text-xl leading-tight">No prescription, no forms, no questions.</p>
    </div>
  );
}

function StopCard({ st }: { st: Stop }) {
  const cat = CATS[st.cat];
  return (
    <article className="overflow-hidden rounded border border-[#17304a]/25 bg-white shadow-md">
      {st.kind && <Sign kind={st.kind} />}
      <div className="p-4">
        {!st.kind && <h3 className="font-merri text-lg font-black leading-tight">{st.name}</h3>}
        <div className="text-xs">
          <b className="uppercase tracking-wider" style={{ color: cat.color }}>{cat.label}</b>
          <span className="text-[#17304a]/55"> · {st.ft.toLocaleString("en-US")} ft</span>
        </div>
        <p className="mt-2 text-sm leading-snug">{st.text}</p>
        {st.info && (
          <ul className="mt-2 space-y-0.5 border-t border-dotted border-[#17304a]/30 pt-2 text-xs text-[#17304a]/80">
            {st.info.map((x) => (
              <li key={x}>» {x}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

function MapPage() {
  const [filter, setFilter] = useState<Cat | "all">("all");
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.45;
      let a = 0;
      rows.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) a = i;
      });
      setActive(a);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const s = STOPS[active];
  const frac = active / (STOPS.length - 1);

  return (
    <div>
      <div className="rounded border border-[#17304a]/15 bg-white/70 p-5">
        <Lnk to="home" className="mb-3 inline-block text-sm font-bold text-[#2e5f8f] hover:underline">« Back to Town Home</Lnk>
        <p className="text-[15px] leading-relaxed">
          This is the whole town. There is one road (Ridge Road, which becomes Main Street, which becomes Valley Road), one river, and {STOPS.length} places worth stopping. It drops about 900 feet from the top of the pass to the last farm. Scroll down to drive it.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold uppercase tracking-wider text-[#17304a]/60">Highlight:</span>
          {(["all", "shop", "town", "sight", "work"] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1 font-bold ${filter === c ? "border-[#17304a] bg-[#17304a] text-white" : "border-[#17304a]/30 bg-white hover:bg-[#dce9f6]"}`}
            >
              {c !== "all" && <i className="h-2.5 w-2.5 rounded-full" style={{ background: CATS[c].color }} />}
              {c === "all" ? "Everything" : CATS[c].label}
            </button>
          ))}
        </div>
      </div>

      {/* altimeter */}
      <div className="sticky top-2 z-20 mt-4 rounded bg-[#17304a] px-4 py-2 text-white shadow-lg">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-sm">
          <span>
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#9fd0ff]">Now passing</span>{" "}
            <b className="font-merri">{s.name}</b>
          </span>
          <span className="font-mono text-[#ffe14d]">
            {s.ft.toLocaleString("en-US")} ft · mile {s.mile.toFixed(1)}
          </span>
        </div>
        <div className="relative mt-2 h-1.5 rounded bg-white/20">
          <i className="absolute inset-y-0 left-0 rounded bg-[#9fd0ff]" style={{ width: `${frac * 100}%` }} />
          <i className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#17304a] bg-[#ffe14d]" style={{ left: `${frac * 100}%` }} />
        </div>
        <div className="mt-1 flex justify-between text-[10px] uppercase tracking-widest text-white/50">
          <span>High Pass 3,960 ft</span>
          <span>Valley 3,040 ft</span>
        </div>
      </div>

      {/* strip map */}
      <div className="relative mt-4 overflow-hidden rounded-lg border-4 border-[#8a6a3d]/70 bg-[#f1ead2]" style={{ backgroundImage: TREES }}>
        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden>
          {[120, 300, 480, 660, 840].map((y, i) => (
            <path key={y} d={`M0 ${y} C 25 ${y - 40}, 40 ${y + 40}, 60 ${y} S 90 ${y - 30}, 100 ${y + 10 + i * 2}`} fill="none" stroke="#8a6a3d" strokeOpacity=".25" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
          <path d="M82 0 C 60 90, 96 170, 70 250 S 30 380, 62 470 S 92 600, 66 700 S 36 850, 72 1000" fill="none" stroke="#6fa0d4" strokeWidth="9" strokeLinecap="round" vectorEffect="non-scaling-stroke" opacity=".75" />
        </svg>
        {/* the road */}
        <div className="pointer-events-none absolute inset-y-0 left-5 w-4 -translate-x-1/2 border-x-2 border-white/70 bg-[#6b6f73] md:left-1/2">
          <i className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2" style={{ backgroundImage: "repeating-linear-gradient(to bottom,#ffe14d 0 10px,transparent 10px 22px)" }} />
        </div>

        <ol className="relative py-4">
          {STOPS.map((st, i) => {
            const left = i % 2 === 0;
            const dim = filter !== "all" && st.cat !== filter;
            return (
              <li
                key={st.id}
                ref={(el) => {
                  rows.current[i] = el;
                }}
                className={`grid grid-cols-[40px_1fr] items-start px-2 py-4 transition-opacity md:grid-cols-[1fr_64px_1fr] md:px-4 ${dim ? "opacity-25" : ""}`}
              >
                <div className="relative z-10 flex flex-col items-center md:col-start-2 md:row-start-1">
                  <span className="grid h-7 w-7 place-items-center rounded-full border-[3px] border-white text-[11px] font-black text-white shadow" style={{ background: CATS[st.cat].color }}>
                    {i + 1}
                  </span>
                  <span className="mt-1 rounded bg-[#17304a] px-1 text-[10px] font-bold text-white">mi {st.mile.toFixed(1)}</span>
                </div>
                <div className={`md:row-start-1 ${left ? "md:col-start-1" : "md:col-start-3"}`}>
                  <StopCard st={st} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="mt-3 text-sm text-[#17304a]/60">Not to scale. Distances taken from the Highway Department’s odometer, which is honest but old.</p>
    </div>
  );
}

/* ═════════════════════════ AT A GLANCE ═════════════════════════ */

function GlancePage() {
  const pop = [
    { y: 2010, v: 8812 },
    { y: 2011, v: 8910 },
    { y: 2012, v: 9012 },
  ];
  const pts = STOPS.map((x) => [10 + (x.mile / 7.4) * 380, 12 + ((3960 - x.ft) / 920) * 86]);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const hall = pts[STOPS.findIndex((x) => x.id === "hall")];

  return (
    <div className="space-y-8">
      <div className="relative rounded-2xl border-[10px] border-[#f2f6fa] bg-[#1d4a3a] p-6 text-white shadow-2xl">
        {["left-3 top-3", "right-3 top-3", "left-3 bottom-3", "right-3 bottom-3"].map((p) => (
          <i key={p} className={`absolute ${p} h-3 w-3 rounded-full bg-[#c9d6df] shadow-inner`} />
        ))}
        <div className="text-center">
          <div className="text-[10px] font-bold uppercase tracking-[0.5em] text-[#e8c27a]">Town of Harlow Falls · Est. 1874</div>
          <div className="mt-1 font-merri text-3xl font-black">AT A GLANCE</div>
          <div className="mx-auto mt-3 h-px w-40 bg-[#e8c27a]/60" />
        </div>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            ["3,420 ft", "Above sea level", "Thin air, thick coffee."],
            ["Timber & farms", "Valley economy", "Small-scale logging on the slopes, orchards and hay on the valley floor."],
            ["+200", "New residents in two years", "8,812 to 9,012. The sign has been corrected by hand."],
            ["0", "Town ordinances on Floriation", "No local restrictions, registries, or special permits."],
          ].map(([n, l, d]) => (
            <div key={l} className="rounded-lg border border-white/20 bg-black/15 p-4">
              <dt className="font-merri text-3xl font-black text-[#ffe14d]">{n}</dt>
              <dd className="mt-1 text-sm font-bold uppercase tracking-wider text-[#9fd0ff]">{l}</dd>
              <dd className="mt-1 text-sm text-white/80">{d}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Panel title="Population, as counted by the clerk">
          <div className="grid grid-cols-3 gap-3">
            {pop.map((p) => (
              <div key={p.y} className="rounded-lg border border-[#17304a]/20 bg-white/80 px-3 py-4 text-center">
                <div className="font-merri text-2xl font-black text-[#1d4a43]">{p.v.toLocaleString("en-US")}</div>
                <div className="mt-1 text-xs font-bold uppercase tracking-wider text-[#17304a]/60">{p.y}</div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Ridge Road, pass to valley">
          <svg viewBox="0 0 400 120" className="w-full rounded bg-gradient-to-b from-[#c4def2] to-[#eaf4ff]">
            <path d={`${line} L390 120 L10 120Z`} fill="#1d4a3a" />
            <path d={line} fill="none" stroke="#12362a" strokeWidth="2" />
            {pts.map((p, i) => (
              <circle key={STOPS[i].id} cx={p[0]} cy={p[1]} r="2.5" fill="#ffe14d" />
            ))}
            <line x1={hall[0]} y1={hall[1]} x2={hall[0]} y2={hall[1] - 14} stroke="#17304a" strokeWidth="1.5" />
            <rect x={hall[0] - 52} y={hall[1] - 30} width="104" height="16" rx="3" fill="#fff" />
            <text x={hall[0]} y={hall[1] - 18.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#17304a">Town Hall · 3,420 ft</text>
            <text x="12" y="10" fontSize="8" fill="#17304a">Pass 3,960</text>
            <text x="388" y="112" textAnchor="end" fontSize="8" fill="#fff">Valley 3,040</text>
          </svg>
          <p className="mt-2 text-xs text-[#17304a]/60">Each yellow dot is a stop on the <Lnk to="map" className="underline">town map</Lnk>.</p>
        </Panel>
      </div>

      <Panel title="Quick facts">
        <table className="w-full text-sm">
          <tbody>
            {[
              ["Incorporated", "1874"],
              ["Population (2012 estimate)", "9,012"],
              ["Elevation (Town Hall)", "3,420 ft"],
              ["Area", "41 square miles, mostly vertical"],
              ["Roads", "63 miles, 22 of them paved"],
              ["Average snowfall", "96 inches"],
              ["Growing season", "About 118 days"],
              ["Volunteer firefighters", "31"],
              ["Town ordinances on Floriation", "0"],
            ].map(([a, b], i) => (
              <tr key={a} className={i % 2 ? "bg-[#eaf2fa]" : ""}>
                <td className="px-3 py-1.5 font-bold">{a}</td>
                <td className="px-3 py-1.5">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}

/* ═════════════════════════ VISITORS ═════════════════════════ */

const VISIT: { t: string; b: string }[] = [
  { t: "Parking", b: "Left side of Main Street, nose in. The pull-offs at the Falls and Overlook are free. Do not block the Fire Hall, the plow bay, or Mrs. Pell." },
  { t: "Ridge Overlook", b: "Open sunrise to dusk. The gate closes at dusk. Please be back down the hill before then." },
  { t: "Cell service & phones", b: "Reasonable in town, absent past the High Pass Diner. The High Pass Diner asks guests to keep phones and cameras in their pockets at the counter." },
  { t: "Where to stay", b: "There is no hotel. There are three rooms over the Grange Hall and a few spare rooms on Pine Street. Ask at the diner or at Town Hall. Bring cash." },
  { t: "Winter driving", b: "Chains are required on the pass when posted. Hartley’s sells them. Hartley’s will also tell you how to put them on." },
];

function VisitorsPage() {
  return (
    <div className="space-y-8">
      <div className="relative rounded-xl border-[8px] border-[#f2f6fa] bg-[#17304a] p-6 text-white shadow-xl md:p-8">
        <div className="text-sm font-bold uppercase tracking-[0.3em] text-[#9fd0ff]">Visitors, please note</div>
        <h2 className="mt-1 font-merri text-3xl font-black leading-tight md:text-4xl">A few words of local courtesy.</h2>
        <p className="mt-3 max-w-xl text-white/70">An old rule of mountain valleys: do not reach over someone else’s fence without an invitation, do your own work, and be kind to the neighbours.</p>
        <ol className="mt-6 space-y-4">
          {RULES.map((r, i) => (
            <li key={r} className="flex gap-5 border-b border-white/15 pb-4">
              <span className="font-merri text-3xl font-black text-[#9fd0ff]">{i + 1}</span>
              <span className="text-xl">{r}</span>
            </li>
          ))}
        </ol>
        <p className="mt-5 font-caveat text-2xl text-[#ffe14d]">Say good morning. Hold the door. Mind your own fence.</p>
      </div>

      <div className="space-y-2">
        {VISIT.map((v, i) => (
          <details key={v.t} open={i === 0} className="overflow-hidden rounded border border-[#17304a]/20 bg-white">
            <summary className="cursor-pointer select-none bg-gradient-to-b from-[#f4f8fc] to-[#dce9f6] px-4 py-2.5 font-bold">{v.t}</summary>
            <p className="px-5 py-4 text-[15px] leading-relaxed">{v.b}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

/* ═════════════════════════ HISTORY ═════════════════════════ */

function HistoryPage() {
  const [sel, setSel] = useState(ERAS.length - 1);
  const e = ERAS[sel];
  return (
    <div className="space-y-8 rounded border border-[#17304a]/15 bg-white/70 p-6">
      <section>
        <H2>The almanac, page by page</H2>
        <div className="relative mt-8 grid gap-4 md:grid-cols-5">
          <div className="absolute left-0 right-0 top-4 hidden h-1 bg-[#17304a]/20 md:block" />
          {ERAS.map((x, i) => (
            <button key={x.year} type="button" onClick={() => setSel(i)} className={`relative pt-10 text-left transition ${i === sel ? "" : "opacity-70 hover:opacity-100"}`}>
              <i className={`absolute left-0 top-1.5 h-5 w-5 rounded-full border-4 border-[#17304a] transition ${i === sel ? "scale-125 bg-[#ffe14d]" : "bg-[#dce9f6]"}`} />
              <div className="font-merri text-xl font-black">{x.year}</div>
              <div className="text-sm font-bold text-[#2e5f8f]">{x.title}</div>
              <p className="mt-1 text-sm text-[#17304a]/75">{x.short}</p>
            </button>
          ))}
        </div>
        <div key={sel} className="hz-fade relative mt-8 rounded-none border-2 border-[#1d4a3a]/35 bg-[#fffdf6] p-6 pr-28 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-[0.25em] text-[#2e5f8f]">Almanac page · {e.year}</div>
          <h3 className="mt-1 font-merri text-2xl font-black">{e.title}</h3>
          <p className="mt-2 text-lg leading-relaxed">{e.long}</p>
          <div className="absolute right-4 top-4 rotate-6 rounded border-2 border-[#d3202e]/70 px-2 py-1 font-merri text-sm font-black uppercase tracking-widest text-[#d3202e]/70">{e.year}</div>
        </div>
      </section>
      <section>
        <H2>Almanac notes</H2>
        <ul className="mt-3 grid gap-x-8 gap-y-1 text-[15px] md:grid-cols-2">
          {[
            "Deepest snow on record: 171 inches, winter of 1967–68",
            "Gorge Bridge built 1938, rebuilt deck 1974",
            "Memorial Grove replanted 1951",
            "Hartley’s Hardware: since 1952",
            "Last logging camp closed: 1980s",
            "Population low point: 1994",
            "First new family to move onto Sawmill Row: 2010",
            "Sign at the town limit corrected: August 2012",
          ].map((x) => (
            <li key={x}>» {x}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/* ═════════════════════════ COMMUNITY & COURIER ═════════════════════════ */

function CommunityPage() {
  return (
    <div className="space-y-8">
      <section className="rounded border border-[#17304a]/15 bg-white/70 p-6">
        <H2>Letters to The Courier · Thursday edition</H2>
        <div className="mt-4 space-y-4">
          {([
            ["The two houses up the ridge that stood empty these twenty years have people in them again this winter. One family is already in; the other is fixing the porch before the snow flies. That is two more driveways to check in a storm, and two more plates at the potluck.", "Walt, Ridge Rd."],
            ["My grandson left to study in the city over the pass in August, same as half his graduating class, and I do not blame him. But the fire company runs on young legs, and we are short of them again. Drill night on Wednesdays is open to anyone sixteen and up.", "Ruth Pell, Pine St."],
            ["We have sold a month of tire chains and lanterns in two weeks to visitors outfitting for the pass. Ask at the counter and we will show you how to fit the chains before you need them — half of you are buying for a mountain winter you have never driven. And the pass closes when it closes.", "Tom Hartley Jr., Main St."],
          ] as [string, string][]).map(([letter, who]) => (
            <div key={who} className="rounded border border-[#17304a]/20 bg-[#fffdf6] p-4">
              <p className="font-merri text-[17px] leading-relaxed">“{letter}”</p>
              <div className="mt-2 text-sm text-[#17304a]/60">{who} · letters to The Courier</div>
            </div>
          ))}
        </div>
      </section>
      <section className="rounded border border-[#17304a]/15 bg-white/70 p-6">
        <H2>Around town</H2>
        <ul className="mt-3 grid gap-x-8 gap-y-2 text-[15px] md:grid-cols-2">
          {[
            ["Newcomers’ potluck", "Grange Hall, first Saturday, 6 p.m. Bring a dish and nothing else."],
            ["Autumn Fair committee", "Meets Mondays at 6 p.m. at the diner to assign booth spaces and road barricades."],
            ["Volunteer Fire Company", "Drill Wednesdays at 7. New hands always wanted."],
            ["Library book sale", "Third Saturday. Fill a bag for two dollars."],
          ].map(([a, b]) => (
            <li key={a}>
              <b>{a}.</b> {b}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/* ═════════════════════════ page ═════════════════════════ */

/* internal addressation: #/s/harlow/<page> — back/forward walk the town, not the app */
function readPage(): PageId {
  const m = typeof location !== "undefined" ? location.hash.match(/^#\/s\/harlow(?:\/([\w-]+))?/) : null;
  return m && m[1] && m[1] in PAGES ? (m[1] as PageId) : "home";
}

export default function Harlow() {
  const [page, setPage] = useState<PageId>(readPage);

  useEffect(() => {
    const f = () => setPage(readPage());
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);

  const go = (p: PageId) => {
    setPage(p);
    if (typeof window !== "undefined") {
      window.location.hash = p === "home" ? "/s/harlow" : `/s/harlow/${p}`;
      window.scrollTo({ top: 0 });
    }
  };

  return (
    <Nav.Provider value={go}>
      <div className="min-h-screen bg-[#dce9f6] font-nunito text-[#17304a]">
        <style>{`
          @keyframes hz-fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
          .hz-fade{animation:hz-fade .3s ease both}
          .hz-note{transform:rotate(var(--r));transition:transform .2s ease, box-shadow .2s ease}
          .hz-note:hover{transform:rotate(0deg) scale(1.05);box-shadow:0 14px 28px rgba(0,0,0,.3);z-index:5}
          @media (prefers-reduced-motion:reduce){.hz-fade{animation:none}.hz-note{transition:none}}
        `}</style>

        <div key={page} className="hz-fade">
          {page === "home" && <Home />}
          {page === "hall" && <Inner page="hall"><HallPage /></Inner>}
          {page === "notices" && <Inner page="notices"><NoticesPage /></Inner>}
          {page === "residents" && <Inner page="residents"><ResidentsPage /></Inner>}
          {page === "community" && <Inner page="community"><CommunityPage /></Inner>}
          {page === "map" && <Inner page="map"><MapPage /></Inner>}
          {page === "visitors" && <Inner page="visitors"><VisitorsPage /></Inner>}
          {page === "glance" && <Inner page="glance"><GlancePage /></Inner>}
          {page === "history" && <Inner page="history"><HistoryPage /></Inner>}
        </div>

        <Footer />
      </div>
    </Nav.Provider>
  );
}
