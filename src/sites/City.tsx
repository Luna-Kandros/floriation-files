import { useState } from "react";

/* ───────────────────────── types & shared styles ───────────────────────── */

type TabId = "overview" | "news" | "permits" | "ward" | "guides";

const TABS: { id: TabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "news", label: "City News" },
  { id: "permits", label: "Permits & Business" },
  { id: "ward", label: "Ward Watch & 311" },
  { id: "guides", label: "City Guides" },
];

const card = "rounded-2xl border border-white/10 bg-[#1d2735]";
const eyebrow = "text-[11px] font-bold uppercase tracking-[0.18em] text-[#17b897]";
const btnPrimary =
  "rounded-lg bg-[#17b897] px-5 py-3 text-sm font-bold text-[#08201b] transition hover:bg-[#2ccaa9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const field =
  "w-full rounded-lg border border-white/15 bg-[#161e29] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#17b897]";
const chip = (on: boolean) =>
  `rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
    on ? "bg-[#17b897] text-[#08201b]" : "border border-white/20 text-white/70 hover:border-[#17b897] hover:text-white"
  }`;

/* ───────────────────────────── data: news ───────────────────────────── */

type NewsItem = {
  id: string;
  kind: "life" | "care";
  tag: string;
  title: string;
  lead: string;
  body: string[];
  when: string;
  source: string;
};

// 5 × everyday city life, 3 × floriation-related (≈ 62 / 38)
const NEWS: NewsItem[] = [
  {
    id: "bridge",
    kind: "life",
    tag: "Roads",
    title: "Harbour Street Bridge: one eastbound lane closed for six weeks",
    lead: "Crews will replace the bridge bearings. Two lanes in each direction stay open during peak hours.",
    body: [
      "Works run from 09:30 to 15:30 on weekdays, with additional night shifts on the two weekends when the heaviest sections are lifted.",
      "Buses 17 and 42 keep their regular routes. The pedestrian and cycle path remains open throughout. A signed diversion via Canal Road is available for heavy vehicles.",
      "Drivers are asked to allow an extra 10–15 minutes at rush hour.",
    ],
    when: "Today",
    source: "Dept. of Transportation",
  },
  {
    id: "redline",
    kind: "life",
    tag: "Transit",
    title: "Red Line: delays of up to 12 minutes between Central Exchange and Mill Gate",
    lead: "A signal fault is slowing trains in both directions. Engineers are on site.",
    body: [
      "Trains are running at reduced speed through the affected section. Normal service is expected to resume by the evening peak.",
      "Passengers can transfer to the Blue Line at Central Exchange. Metro tickets are valid on parallel bus routes 17 and 42 until service is restored.",
    ],
    when: "Today",
    source: "Metro Transit",
  },
  {
    id: "school4",
    kind: "care",
    tag: "Schools",
    title: "Senior High School No. 4: brief altercation between students during break",
    lead: "Two students quarrelled in a corridor; one of them experienced a floriation. Lessons continued on schedule.",
    body: [
      "During the break between the second and third lessons, two students had an argument in a corridor of Senior High School No. 4. In the course of the argument, one of the students experienced a floriation.",
      "Several bystanders filmed the episode on their phones. The teacher on duty separated the students within a couple of minutes. No medical assistance was required for either student, and lessons continued according to the timetable.",
      "The school has reminded parents of its own policy on filming on school premises and of the counsellor's open hours. The Department of Education describes the situation as resolved.",
    ],
    when: "Yesterday",
    source: "Dept. of Education press office",
  },
  {
    id: "market",
    kind: "life",
    tag: "Community",
    title: "Eastside Farmers' Market opens for the season at Canal Square",
    lead: "Sixty stalls, card payments at most counters and a free table for first-time growers.",
    body: [
      "The market is open every Saturday from 08:00 to 14:00. Bicycle parking is available at the north gate, and Bus 9 stops directly outside.",
      "Organisers say stall applications for the autumn block open next month through the Permits & Business section of this portal.",
    ],
    when: "Yesterday",
    source: "Dept. of Markets & Trade",
  },
  {
    id: "signs",
    kind: "care",
    tag: "Business",
    title: "More than 140 cafés and hair salons in the centre now display an “Emotional Sobriety Zone” sign",
    lead: "The voluntary programme has grown steadily since it opened. Display of the sign carries no obligation.",
    body: [
      "The window sign is issued online by the Metro Department of Public Health. Certificates are issued without inspection of premises or staff, and the sign is described by the department as a courtesy notice for guests.",
      "The 311 line has received a number of questions from owners asking whether the sign changes their legal position. It does not: no requirement attaches to displaying it, and none attaches to not displaying it.",
      "Owners can request a sign through the generator in the Permits & Business section.",
    ],
    when: "2 days ago",
    source: "Metro Dept. of Public Health",
  },
  {
    id: "sweeping",
    kind: "life",
    tag: "Utilities",
    title: "Night street sweeping moves to Tuesdays and Fridays in Wards 2 and 7",
    lead: "Residents are asked to park on the marked side of the street between 01:00 and 05:00.",
    body: [
      "New schedule signs are being posted this week. Vehicles left on the sweeping side may be moved at the owner's expense.",
      "The change follows a pilot in which the new timetable cut average sweeping time by a fifth.",
    ],
    when: "3 days ago",
    source: "Dept. of Public Works",
  },
  {
    id: "marathon",
    kind: "life",
    tag: "Sport",
    title: "Riverside Half Marathon: Embankment closed to traffic on Sunday morning",
    lead: "About 6,000 runners are expected. Extra Green Line trains will run from 05:30.",
    body: [
      "The Embankment is closed to vehicles between 06:00 and 14:00. Bus 9 will be diverted via Canal Road and Bus 17 will terminate at Mill Gate.",
      "Spectator areas are marked at Old Mill Bridge and Canal Square. Water points and a first-aid post will be placed every 3 km.",
    ],
    when: "3 days ago",
    source: "Dept. of Parks & Recreation",
  },
  {
    id: "nightclubs",
    kind: "care",
    tag: "Licensing",
    title: "Licensing office circulates interim guidance for nightclubs and late-night venues",
    lead: "A one-page note from BNBC suggests a designated rest area, a short staff briefing and a “comfort check” at the door.",
    body: [
      "The note was issued by the federal regulator BNBC as a provisional instruction and is revised frequently. The Licensing Office has forwarded it to venues without changing any licence conditions.",
      "Venues are encouraged, not required, to designate a rest area and to brief door staff. Operators who wish to comment on the draft can do so through 311 or at the Licensing desk.",
    ],
    when: "4 days ago",
    source: "Licensing Office",
  },
];

const NOTICES = [
  ["Water supply", "Mill Lane, Thu 10:00–14:00 — planned maintenance"],
  ["Central Library", "Extended opening hours during exam weeks"],
  ["Parking", "Residents' permit renewal is open online"],
  ["Waste", "Bulky-item collection in Ward 9 on Saturday"],
];

/* ──────────────────────── data: search, transit ──────────────────────── */

const INDEX: { title: string; desc: string; kw: string; tab: TabId }[] = [
  { title: "Report a pothole", desc: "Roads & traffic request via 311", kw: "pothole road hole street repair", tab: "ward" },
  { title: "Broken traffic light", desc: "Signals and crossings", kw: "traffic light signal crossing", tab: "ward" },
  { title: "Event permit calculator", desc: "Requirements by event type and size", kw: "event permit concert market fair", tab: "permits" },
  { title: "Emotional Sobriety Zone sign", desc: "Voluntary window sign for venues", kw: "sobriety zone sign cafe bakery salon certificate", tab: "permits" },
  { title: "Ward Watch — your district", desc: "311 calls, lighting and transit by ward", kw: "ward district neighbourhood calm index watch", tab: "ward" },
  { title: "Submit a 311 request", desc: "Non-emergency requests, numbered on submission", kw: "311 report complaint request ticket", tab: "ward" },
  { title: "Tenancy and residents' associations", desc: "Housing rights and building committees", kw: "rent tenancy landlord housing hoa committee neighbour", tab: "guides" },
  { title: "Metro pass discount for transit staff", desc: "After the voluntary Calm Response course", kw: "pass discount transit metro staff course", tab: "guides" },
  { title: "Quiet rooms in civic centres", desc: "Open 08:00–20:00", kw: "quiet room civic centre library", tab: "guides" },
  { title: "Bridge works and road closures", desc: "Latest from the City News desk", kw: "bridge closure roadworks marathon embankment", tab: "news" },
  { title: "Red Line delays", desc: "Live status on the Overview page", kw: "red line metro delay train transit status", tab: "overview" },
  { title: "Bulky waste collection", desc: "Dates by ward", kw: "bulk waste garbage collection bin", tab: "news" },
];

const POPULAR = ["Pothole", "Event permit", "Sobriety Zone sign", "Metro pass", "Tenancy", "Quiet room", "311 request"];

type Level = "ok" | "warn" | "info";
const LINES: { name: string; dot: string; status: string; detail: string; level: Level }[] = [
  { name: "Red Line", dot: "#ef5350", status: "Delays", detail: "Up to 12 min between Central Exchange and Mill Gate — signal fault", level: "warn" },
  { name: "Blue Line", dot: "#42a5f5", status: "Good service", detail: "Running every 4 min at peak", level: "ok" },
  { name: "Green Line", dot: "#66bb6a", status: "Good service", detail: "Extra trains Sunday from 05:30", level: "ok" },
  { name: "Orange Line", dot: "#ffa726", status: "Planned works", detail: "Weekend shuttle buses Dock Road ↔ Northgate", level: "info" },
];

const levelCls: Record<Level, string> = {
  ok: "bg-[#17b897]/15 text-[#4fe0c1]",
  warn: "bg-amber-400/15 text-amber-300",
  info: "bg-sky-400/15 text-sky-300",
};

function Status({ level, children }: { level: Level; children: React.ReactNode }) {
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${levelCls[level]}`}>
    <span className="h-1.5 w-1.5 rounded-full bg-current" />{children}
  </span>;
}

/* ───────────────────────────── OVERVIEW ───────────────────────────── */

function Overview({ go, openNews }: { go: (t: TabId) => void; openNews: (id: string) => void }) {
  const [q, setQ] = useState("");
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = words.length
    ? INDEX.filter((i) => {
        const hay = `${i.title} ${i.desc} ${i.kw}`.toLowerCase();
        return words.every((w) => hay.includes(w));
      })
    : [];

  const headlines = ["bridge", "school4", "signs", "market"].map((id) => NEWS.find((n) => n.id === id)!);

  return (
    <>
      <section className="relative overflow-hidden px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#17b897]/10 blur-3xl" />
        <div className="relative mx-auto max-w-[1180px]">
          <div className={eyebrow}>City Services · Metro Portal</div>
          <h1 className="mt-3 text-[clamp(40px,6.5vw,84px)] font-extrabold leading-[0.98] tracking-tight">How can we help?</h1>
          <p className="mt-4 max-w-xl text-lg text-white/60">Permits, repairs, transit and neighbourhood information for every ward of the city — in one place.</p>

          <div className="mt-8 flex max-w-2xl overflow-hidden rounded-xl bg-white shadow-[0_12px_40px_rgba(0,0,0,0.35)] focus-within:ring-4 focus-within:ring-[#17b897]/40">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search services, permits, forms…"
              aria-label="Search services"
              className="min-w-0 flex-1 px-5 py-4 text-[#161e29] outline-none"
            />
            {q ? (
              <button type="button" onClick={() => setQ("")} className="px-4 text-sm font-semibold text-[#161e29]/60 hover:text-[#161e29]">Clear</button>
            ) : null}
            <button type="button" onClick={() => results[0] && go(results[0].tab)} className="bg-[#17b897] px-7 font-bold text-[#08201b] hover:bg-[#2ccaa9]">Search</button>
          </div>

          {words.length ? (
            <div className="mt-3 max-w-2xl overflow-hidden rounded-xl border border-white/10 bg-[#1d2735]">
              {results.length ? (
                results.slice(0, 6).map((r) => (
                  <button key={r.title} type="button" onClick={() => go(r.tab)} className="flex w-full items-center justify-between gap-4 border-b border-white/5 px-5 py-3 text-left last:border-0 hover:bg-white/5">
                    <span><span className="block font-semibold">{r.title}</span><span className="block text-xs text-white/50">{r.desc}</span></span>
                    <span className="shrink-0 text-xs font-bold text-[#17b897]">{TABS.find((t) => t.id === r.tab)?.label} →</span>
                  </button>
                ))
              ) : (
                <div className="px-5 py-4 text-sm text-white/60">
                  No matches. You can <button type="button" onClick={() => go("ward")} className="font-semibold text-[#17b897] underline">submit a 311 request</button> and an operator will point you to the right desk.
                </div>
              )}
            </div>
          ) : (
            <div className="mt-5 flex max-w-2xl flex-wrap items-center gap-2 text-sm">
              <span className="text-white/45">Popular searches:</span>
              {POPULAR.map((p) => (
                <button key={p} type="button" onClick={() => setQ(p)} className="rounded-full border border-white/15 px-3 py-1 text-white/75 hover:border-[#17b897] hover:text-white">{p}</button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="px-5 pb-12 sm:px-8">
        <div className="mx-auto grid max-w-[1180px] gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div className={`${card} p-6`}>
            <div className="flex items-center justify-between"><div className={eyebrow}>Transit status</div><span className="text-xs text-white/40">Updated a few minutes ago</span></div>
            <div className="mt-4 divide-y divide-white/5">
              {LINES.map((l) => (
                <div key={l.name} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
                  <span className="flex w-32 items-center gap-2 font-bold"><span className="h-3 w-3 rounded-full" style={{ background: l.dot }} />{l.name}</span>
                  <Status level={l.level}>{l.status}</Status>
                  <span className="min-w-[200px] flex-1 text-sm text-white/55">{l.detail}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={`${card} p-6`}>
            <div className={eyebrow}>Weather</div>
            <div className="mt-3 flex items-end gap-4"><div className="text-6xl font-extrabold leading-none">14°</div><div className="pb-1 text-white/60">Partly cloudy<br /><span className="text-xs">Wind 12 km/h · Rain 20%</span></div></div>
            <div className="mt-5 grid grid-cols-3 gap-2 text-center text-sm">
              {[["Tue", "☀", "15°"], ["Wed", "☂", "12°"], ["Thu", "⛅", "13°"]].map(([d, i, t]) => (
                <div key={d} className="rounded-lg bg-white/5 py-3"><div className="text-xs text-white/45">{d}</div><div className="text-xl">{i}</div><div className="font-bold">{t}</div></div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between text-sm"><span className="text-white/55">Air quality</span><Status level="ok">Good</Status></div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-12 sm:px-8">
        <div className="mx-auto max-w-[1180px]">
          <div className="flex items-end justify-between border-b border-white/10 pb-3">
            <h2 className="text-2xl font-extrabold tracking-tight">Top headlines</h2>
            <button type="button" onClick={() => go("news")} className="text-sm font-bold text-[#17b897] hover:underline">All city news →</button>
          </div>
          <div className="divide-y divide-white/10">
            {headlines.map((n) => (
              <button key={n.id} type="button" onClick={() => openNews(n.id)} className="group grid w-full gap-1 py-4 text-left sm:grid-cols-[110px_1fr] sm:gap-6">
                <span className="text-xs text-white/40 sm:pt-1.5"><span className="font-bold uppercase tracking-widest text-[#17b897]">{n.tag}</span><br />{n.when}</span>
                <span>
                  <span className="block font-serif text-xl font-bold leading-snug group-hover:text-[#4fe0c1]">{n.title}</span>
                  <span className="mt-1 block text-sm text-white/55">{n.lead}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#1d2735] px-5 py-10 sm:px-8">
        <div className="mx-auto grid max-w-[1180px] gap-6 text-center sm:grid-cols-2 lg:grid-cols-4">
          {[["1,946", "311 requests resolved this week"], ["3.4 days", "Average response time"], ["212", "Potholes filled this month"], ["64", "Event permits issued"]].map(([v, l]) => (
            <div key={l}><div className="text-4xl font-extrabold text-[#17b897]">{v}</div><div className="mt-1 text-sm text-white/55">{l}</div></div>
          ))}
        </div>
      </section>
    </>
  );
}

/* ───────────────────────────── NEWS ───────────────────────────── */

const MOST_READ = ["school4", "redline", "signs", "bridge", "marathon"];
const groupOf = (when: string) => (when === "Today" ? "Today" : when === "Yesterday" ? "Yesterday" : "Earlier this week");

function News({ openId, setOpenId }: { openId: string | null; setOpenId: (id: string | null) => void }) {
  const [filter, setFilter] = useState<"all" | "life" | "care">("all");

  const open = (id: string | null) => {
    setOpenId(id);
    if (typeof window !== "undefined") window.scrollTo({ top: 0 });
  };

  const article = openId ? NEWS.find((n) => n.id === openId) : null;
  if (article) return <Article n={article} open={open} />;

  const list = NEWS.filter((n) => filter === "all" || n.kind === filter);
  const [lead, ...others] = list;
  const subs = others.slice(0, 2);
  const rest = others.slice(2);
  const groups = (["Today", "Yesterday", "Earlier this week"] as const)
    .map((g) => [g, rest.filter((n) => groupOf(n.when) === g)] as const)
    .filter(([, a]) => a.length);

  return (
    <section className="px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-white pb-3">
          <div>
            <div className={eyebrow}>City News</div>
            <h1 className="mt-1 font-serif text-4xl font-bold tracking-tight sm:text-5xl">City chronicle</h1>
          </div>
          <div className="flex gap-5 text-sm font-semibold">
            {([["all", "All"], ["life", "Daily life"], ["care", "Floriation & wellbeing"]] as const).map(([k, l]) => (
              <button key={k} type="button" onClick={() => setFilter(k)} className={`border-b-2 pb-1 transition ${filter === k ? "border-[#17b897] text-white" : "border-transparent text-white/50 hover:text-white"}`}>{l}</button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_300px]">
          <div>
            {lead ? (
              <button type="button" onClick={() => open(lead.id)} className="group block text-left">
                <div className="text-xs"><span className="font-bold uppercase tracking-widest text-[#17b897]">{lead.tag}</span><span className="text-white/40"> · {lead.when} · {lead.source}</span></div>
                <h2 className="mt-3 font-serif text-3xl font-bold leading-[1.1] tracking-tight group-hover:text-[#4fe0c1] sm:text-5xl">{lead.title}</h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/70">{lead.lead}</p>
                <span className="mt-4 inline-block text-sm font-bold text-[#17b897]">Read the story →</span>
              </button>
            ) : null}

            {subs.length ? (
              <div className="mt-8 grid border-t border-white/10 sm:grid-cols-2">
                {subs.map((n, i) => (
                  <button key={n.id} type="button" onClick={() => open(n.id)} className={`group py-6 text-left ${i === 1 ? "border-t border-white/10 sm:border-l sm:border-t-0 sm:pl-6" : "sm:pr-6"}`}>
                    <div className="text-xs"><span className="font-bold uppercase tracking-widest text-[#17b897]">{n.tag}</span><span className="text-white/40"> · {n.when}</span></div>
                    <h3 className="mt-2 font-serif text-2xl font-bold leading-snug group-hover:text-[#4fe0c1]">{n.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">{n.lead}</p>
                  </button>
                ))}
              </div>
            ) : null}

            {groups.map(([g, items]) => (
              <div key={g} className="mt-6">
                <div className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40"><span>{g}</span><span className="h-px flex-1 bg-white/10" /></div>
                <div className="divide-y divide-white/10">
                  {items.map((n) => (
                    <button key={n.id} type="button" onClick={() => open(n.id)} className="group grid w-full gap-1 py-5 text-left sm:grid-cols-[120px_1fr] sm:gap-6">
                      <span className="text-xs text-white/40 sm:pt-1.5"><span className="font-bold uppercase tracking-widest text-[#17b897]">{n.tag}</span><br />{n.when}</span>
                      <span>
                        <span className="block font-serif text-xl font-bold leading-snug group-hover:text-[#4fe0c1]">{n.title}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-white/55">{n.lead}</span>
                        <span className="mt-1 block text-xs text-white/35">{n.source}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <aside className="space-y-8 lg:border-l lg:border-white/10 lg:pl-8">
            <div>
              <div className={eyebrow}>Most read</div>
              <ol className="mt-3 divide-y divide-white/10">
                {MOST_READ.map((id, i) => {
                  const n = NEWS.find((x) => x.id === id)!;
                  return (
                    <li key={id}>
                      <button type="button" onClick={() => open(id)} className="group flex w-full gap-3 py-3 text-left">
                        <span className="font-serif text-2xl font-bold leading-none text-white/25">{i + 1}</span>
                        <span className="text-sm font-semibold leading-snug group-hover:text-[#4fe0c1]">{n.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
            <div>
              <div className={eyebrow}>Service notices</div>
              <div className="mt-3 divide-y divide-white/10">
                {NOTICES.map(([a, b]) => <div key={a} className="py-3"><div className="text-sm font-bold">{a}</div><div className="text-sm text-white/55">{b}</div></div>)}
              </div>
            </div>
            <p className="border-t border-white/10 pt-4 text-sm text-white/50"><b className="text-white">News tip or correction?</b> Send it through a 311 request and choose the category “Other”.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Article({ n, open }: { n: NewsItem; open: (id: string | null) => void }) {
  const related = [
    ...NEWS.filter((x) => x.id !== n.id && x.kind === n.kind),
    ...NEWS.filter((x) => x.id !== n.id && x.kind !== n.kind),
  ].slice(0, 4);
  return (
    <section className="px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-[1180px]">
        <button type="button" onClick={() => open(null)} className="text-sm font-bold text-[#17b897] hover:underline">← City News</button>
        <div className="mt-6 grid gap-12 lg:grid-cols-[1fr_300px]">
          <article className="max-w-[720px]">
            <div className="text-xs"><span className="font-bold uppercase tracking-widest text-[#17b897]">{n.tag}</span><span className="text-white/40"> · {n.when} · {n.source}</span></div>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">{n.title}</h1>
            <p className="mt-5 border-l-4 border-[#17b897] pl-4 text-xl leading-relaxed text-white/70">{n.lead}</p>
            <div className="mt-8 space-y-5 font-serif text-[19px] leading-[1.75] text-white/85">
              {n.body.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="mt-10 border-t border-white/10 pt-4 text-xs text-white/40">Source: {n.source}. Corrections and questions can be sent through a 311 request.</div>
          </article>
          <aside className="lg:border-l lg:border-white/10 lg:pl-8">
            <div className={eyebrow}>More from the city</div>
            <div className="mt-3 divide-y divide-white/10">
              {related.map((r) => (
                <button key={r.id} type="button" onClick={() => open(r.id)} className="group block w-full py-4 text-left">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#17b897]">{r.tag}</span>
                  <span className="mt-1 block font-serif text-lg font-bold leading-snug group-hover:text-[#4fe0c1]">{r.title}</span>
                  <span className="mt-1 block text-xs text-white/40">{r.when}</span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── PERMITS & BUSINESS ───────────────────────────── */

const EVENT_TYPES = ["Outdoor concert", "Restaurant opening", "School fair", "Street market"] as const;
type EventType = (typeof EVENT_TYPES)[number];

type Req = { label: string; note: string; min: number; events?: EventType[]; flo?: boolean };
const REQS: Req[] = [
  { label: "Event application form", note: "Organiser details, site plan and dates", min: 0 },
  { label: "Food service registration", note: "Kitchen and supplier details", min: 0, events: ["Restaurant opening", "Street market"] },
  { label: "Emotional Sobriety Zone sign (optional)", note: "Voluntary window sign — see generator below", min: 0, events: ["Restaurant opening"], flo: true },
  { label: "Floriation hazard clause BHC-1", note: "Standard wording added to the application", min: 50, flo: true },
  { label: "Staff response protocol", note: "One page: who does what, and who to call", min: 100, flo: true },
  { label: "Counselor on site", note: "Present during opening hours of the fair", min: 150, events: ["School fair"], flo: true },
  { label: "Street use & traffic plan", note: "Closures, diversions, stewarding", min: 150, events: ["Outdoor concert", "Street market"] },
  { label: "Floriation hazard clause BHC-2", note: "Extended clause for larger gatherings", min: 250, flo: true },
  { label: "Designated rest & first-aid area", note: "A marked, staffed cool-down space away from the main floor", min: 300, flo: true },
  { label: "Filming policy signage", note: "Notice at entrances; “No-filming notice” for parents at school fairs", min: 300, flo: true },
  { label: "Medical post & first-aid plan", note: "Qualified staff and a designated location", min: 1000 },
  { label: "Multi-agency review panel", note: "Joint review by transport, health and licensing", min: 2500 },
];
const BASE_DAYS: Record<EventType, number> = { "Outdoor concert": 6, "Restaurant opening": 4, "School fair": 3, "Street market": 5 };

function PermitExplorer() {
  const [ev, setEv] = useState<EventType>("Outdoor concert");
  const [n, setN] = useState(300);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const reqs = REQS.filter((r) => n >= r.min && (!r.events || r.events.includes(ev)));
  const floCount = reqs.filter((r) => r.flo).length;
  const days = BASE_DAYS[ev] + Math.ceil(n / 200) + floCount;
  const ticked = reqs.filter((r) => done[r.label]).length;

  return (
    <div className={`${card} p-6 sm:p-7`}>
      <div className={eyebrow}>Permit Explorer</div>
      <h2 className="mt-1 text-2xl font-extrabold tracking-tight">What will my application need?</h2>
      <div className="mt-5 flex flex-wrap gap-2">
        {EVENT_TYPES.map((e) => <button key={e} type="button" onClick={() => setEv(e)} className={chip(ev === e)}>{e}</button>)}
      </div>
      <label htmlFor="att" className="mt-6 block text-sm text-white/60">Expected attendance: <b className="text-xl text-white">{n.toLocaleString("en-US")}</b> guests</label>
      <input id="att" type="range" min={20} max={5000} step={10} value={n} onChange={(e) => setN(+e.target.value)} className="mt-2 w-full accent-[#17b897]" />
      <div className="flex justify-between text-[11px] text-white/35"><span>20</span><span>5,000</span></div>

      <div className="mt-5 flex items-center justify-between text-xs text-white/50"><span>{reqs.length} items for this application</span><span>{ticked} of {reqs.length} prepared</span></div>
      <div className="mt-1 h-1.5 rounded-full bg-white/10"><div className="h-full rounded-full bg-[#17b897] transition-all" style={{ width: `${reqs.length ? (ticked / reqs.length) * 100 : 0}%` }} /></div>

      <div className="mt-4 space-y-2">
        {reqs.map((r) => (
          <label key={r.label} className="flex cursor-pointer items-start gap-3 rounded-lg bg-white/5 px-4 py-3 text-sm hover:bg-white/[0.08]">
            <input type="checkbox" checked={!!done[r.label]} onChange={(e) => setDone({ ...done, [r.label]: e.target.checked })} className="mt-1 h-4 w-4 accent-[#17b897]" />
            <span className="flex-1">
              <span className="block font-semibold">{r.label}</span>
              <span className="block text-xs text-white/50">{r.note}</span>
            </span>
            {r.min > 0 ? <span className="shrink-0 rounded bg-[#17b897]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#4fe0c1]">{r.min}+ guests</span> : null}
          </label>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
        <span className="text-white/60">Estimated review time</span>
        <b className="text-3xl">{days} <span className="text-base font-semibold text-white/60">business days</span></b>
      </div>
    </div>
  );
}

function SignGenerator() {
  const [name, setName] = useState("");
  const [kind, setKind] = useState("Café");
  const [serial, setSerial] = useState(884);
  const [issued, setIssued] = useState<{ name: string; kind: string; cert: number } | null>(null);

  const issue = () => {
    const v = name.trim();
    if (!v) return;
    setIssued({ name: v, kind, cert: serial });
    setSerial((s) => s + 1);
  };
  const shown = issued ?? { name: "Your venue name", kind, cert: serial };

  return (
    <section className="bg-[#1d2735] px-5 py-14 sm:px-8">
      <div className="mx-auto grid max-w-[1180px] items-center gap-10 md:grid-cols-2">
        <div>
          <div className={eyebrow}>Voluntary programme</div>
          <h2 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Make your venue an Emotional Sobriety Zone.</h2>
          <p className="mt-4 text-white/65">A calm, clearly signed environment for staff and guests. Enter the name of your café, bakery or salon and issue your certificate instantly.</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {["Café", "Bakery", "Salon", "Bar & restaurant"].map((k) => <button key={k} type="button" onClick={() => setKind(k)} className={chip(kind === k)}>{k}</button>)}
          </div>
          <label htmlFor="venue" className="mt-5 block text-sm text-white/60">Venue name</label>
          <div className="mt-1 flex max-w-md flex-col gap-3 sm:flex-row">
            <input id="venue" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && issue()} placeholder="e.g. Corner Bakery" className={field} />
            <button type="button" onClick={issue} disabled={!name.trim()} className={`${btnPrimary} shrink-0 disabled:cursor-not-allowed disabled:opacity-40`}>Issue certificate</button>
          </div>
          <p className="mt-4 max-w-md text-xs leading-relaxed text-white/45">Certificates are issued online without premise inspection. The sign is a voluntary courtesy notice for guests.</p>
        </div>

        <div className="mx-auto w-full max-w-[360px]">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-widest text-white/40">Window sign</span>
            <span className={issued ? "font-bold text-[#4fe0c1]" : "text-white/40"}>{issued ? "● Certificate issued" : "Preview — not yet issued"}</span>
          </div>
          <div className="rounded-2xl bg-white p-6 text-center text-[#161e29] shadow-[0_24px_50px_rgba(0,0,0,0.4)]">
            <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-[#17b897]" />
            <div className="text-[10px] font-bold uppercase leading-snug tracking-[0.2em] text-[#161e29]/60">Certified · Metro Department of Public Health</div>
            <div className="mt-4 border-y-4 border-[#161e29] py-4 text-3xl font-extrabold leading-tight">Emotional<br />Sobriety Zone</div>
            <div className="mt-4 text-[11px] font-bold uppercase tracking-widest text-[#0e8f76]">{shown.kind}</div>
            <div className={`mt-1 break-words font-extrabold leading-tight ${shown.name.length > 22 ? "text-xl" : "text-2xl"} ${issued ? "" : "text-[#161e29]/30"}`}>{shown.name}</div>
            <p className="mt-3 text-xs text-[#161e29]/60">Guests and staff are kindly invited to keep voices and tempers low.</p>
            <div className="mt-4 rounded bg-[#161e29] px-3 py-2 font-mono text-[10px] font-bold leading-snug tracking-wider text-white">CERT #ESZ-2012-{shown.cert} · ISSUED WITHOUT INSPECTION</div>
          </div>
          {issued ? <button type="button" onClick={() => { setIssued(null); setName(""); }} className="mt-3 text-xs font-semibold text-white/50 hover:text-white">Clear and start again</button> : null}
        </div>
      </div>
    </section>
  );
}

function Permits() {
  return (
    <>
      <section className="px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-[1180px]">
          <div className={eyebrow}>Permits & Business</div>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">Events, venues and licences</h1>
          <p className="mt-3 max-w-2xl text-white/55">Plan an event, open a venue or request a window sign. Requirements grow with the number of guests.</p>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <PermitExplorer />
            <div className="space-y-5">
              <div className={`${card} p-6`}>
                <div className={eyebrow}>How review works</div>
                <ol className="mt-4 space-y-4 text-sm">
                  {[["Submit", "Online form with the items listed on the left."], ["Review", "A case officer checks the paperwork and may ask questions."], ["Decision", "You receive the permit or a list of clarifications."]].map(([a, b], i) => (
                    <li key={a} className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#17b897] text-xs font-extrabold text-[#08201b]">{i + 1}</span><span><b>{a}.</b> <span className="text-white/60">{b}</span></span></li>
                  ))}
                </ol>
              </div>
              <div className={`${card} p-6 text-sm`}>
                <div className={eyebrow}>About interim guidance</div>
                <p className="mt-3 leading-relaxed text-white/65">Floriation-related clauses come from temporary instructions issued by the federal regulator BNBC. They are drafts, revised often, and the Licensing Office passes them on as guidance rather than conditions of licence.</p>
              </div>
              <div className={`${card} p-6 text-sm`}>
                <div className={eyebrow}>Licensing desk</div>
                <p className="mt-3 text-white/65">Mon–Fri, 09:00–17:00 · or dial 311 and say “licensing”.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <SignGenerator />
    </>
  );
}

/* ───────────────────────────── WARD WATCH & 311 ───────────────────────────── */

const WARDS = [
  { id: "Ward 4 · Midtown", calls: 1284, delta: "+18%", signs: 62, calm: 71,
    light: { l: "ok" as Level, t: "All street lamps operating" }, transit: { l: "warn" as Level, t: "Red Line delays at Central Exchange" },
    note: "Elevated 311 call volume — no violations reported this month.",
    cats: [["Roads & traffic", 31], ["Noise & neighbours", 24], ["Waste & cleaning", 18], ["Neighbour comfort", 16], ["Other", 11]] as [string, number][] },
  { id: "Ward 7 · Old Mill", calls: 412, delta: "−4%", signs: 14, calm: 88,
    light: { l: "warn" as Level, t: "3 lamps out on Mill Lane — repair booked" }, transit: { l: "warn" as Level, t: "Bus 17 on diversion via Canal Road" },
    note: "Call volume within seasonal range — no action needed.",
    cats: [["Roads & traffic", 38], ["Waste & cleaning", 27], ["Street lighting", 15], ["Noise & neighbours", 12], ["Other", 8]] as [string, number][] },
  { id: "Ward 2 · South Loop", calls: 903, delta: "+7%", signs: 38, calm: 76,
    light: { l: "ok" as Level, t: "Full coverage; Loop underpass upgraded" }, transit: { l: "ok" as Level, t: "Green Line normal service" },
    note: "Noise-related requests above seasonal average — no violations reported this month.",
    cats: [["Noise & neighbours", 34], ["Roads & traffic", 24], ["Waste & cleaning", 19], ["Neighbour comfort", 14], ["Other", 9]] as [string, number][] },
  { id: "Ward 9 · Eastside", calls: 667, delta: "+2%", signs: 21, calm: 83,
    light: { l: "warn" as Level, t: "LED upgrade on Harbour Rd — partial dimming overnight" }, transit: { l: "ok" as Level, t: "Blue Line and Bus 9 normal" },
    note: "Neighbour-watch participation up 6% — voluntary; no violations reported.",
    cats: [["Waste & cleaning", 29], ["Roads & traffic", 26], ["Noise & neighbours", 20], ["Street lighting", 14], ["Other", 11]] as [string, number][] },
];

type Ticket = { num: number; status: string; cat: string; ward: string; text: string; meta: string; likes: number };
const STATUS_CLS: Record<string, string> = {
  Open: "bg-amber-400/15 text-amber-300",
  "In progress": "bg-sky-400/15 text-sky-300",
  Closed: "bg-white/10 text-white/60",
  Referred: "bg-violet-400/15 text-violet-300",
  Received: "bg-[#17b897]/15 text-[#4fe0c1]",
};
const SEED: Ticket[] = [
  { num: 20540, status: "Open", cat: "Road & traffic", ward: "Ward 4 · Midtown", text: "Pothole at the corner of Dunmore and 5th, about the size of a dinner plate. Two cyclists have already swerved around it in front of me.", meta: "Opened 1 day ago", likes: 21 },
  { num: 20537, status: "In progress", cat: "Road & traffic", ward: "Ward 2 · South Loop", text: "Pedestrian signal on Loop Street stays red for several minutes. Crossing with a pram is a negotiation.", meta: "Crew assigned", likes: 15 },
  { num: 20533, status: "Closed", cat: "Neighbour comfort", ward: "Ward 7 · Old Mill", text: "Why is my block on the watch list? I did not register for a watch.", meta: "Closed — no action", likes: 47 },
  { num: 20521, status: "Closed", cat: "Waste & cleaning", ward: "Ward 9 · Eastside", text: "Bin collection was missed twice on Harbour Road.", meta: "Resolved — extra collection made", likes: 6 },
  { num: 20502, status: "Open", cat: "Venue sign enquiry", ward: "Ward 4 · Midtown", text: "Requesting an Emotional Sobriety Zone sign for our bakery. We have no floriation staff. Hand on heart.", meta: "Opened 6 days ago", likes: 3 },
  { num: 20418, status: "Referred", cat: "Neighbour comfort", ward: "Ward 9 · Eastside", text: "Repeated late-night noise in the shared stairwell at 418 Canal Rd; requesting a Courtesy Charter template and mediation dates.", meta: "Referred for information", likes: 12 },
];
const CATS = ["Road & traffic", "Street lighting", "Waste & cleaning", "Noise & neighbours", "Neighbour comfort", "Venue sign enquiry", "Other"];

function WardWatch() {
  const [wi, setWi] = useState(0);
  const w = WARDS[wi];
  return (
    <section className="px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-[1180px]">
        <div className={eyebrow}>Ward Watch</div>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">Your ward at a glance</h1>
        <p className="mt-3 max-w-2xl text-white/55">Monthly figures from the 311 line, street lighting and transit — by district.</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {WARDS.map((x, i) => <button key={x.id} type="button" onClick={() => setWi(i)} className={chip(wi === i)}>{x.id}</button>)}
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          <div className={`${card} p-6`}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <h2 className="text-2xl font-extrabold">{w.id}</h2>
              <div className="text-right"><div className="text-xs text-white/45">Calm index</div><div className="text-4xl font-extrabold text-[#17b897]">{w.calm}<span className="text-base text-white/40">/100</span></div></div>
            </div>
            <div className="mt-1 h-2 rounded-full bg-white/10"><div className="h-full rounded-full bg-[#17b897] transition-all" style={{ width: `${w.calm}%` }} /></div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-white/5 p-4"><div className="text-xs text-white/45">311 calls this month</div><div className="mt-1 text-3xl font-extrabold">{w.calls.toLocaleString("en-US")} <span className="text-sm font-semibold text-white/50">{w.delta}</span></div></div>
              <div className="rounded-xl bg-white/5 p-4"><div className="text-xs text-white/45">Venues displaying a sign</div><div className="mt-1 text-3xl font-extrabold">{w.signs}</div></div>
              <div className="rounded-xl bg-white/5 p-4"><div className="text-xs text-white/45">Street lighting</div><div className="mt-2"><Status level={w.light.l}>{w.light.l === "ok" ? "Normal" : "Works"}</Status></div><div className="mt-2 text-sm text-white/65">{w.light.t}</div></div>
              <div className="rounded-xl bg-white/5 p-4"><div className="text-xs text-white/45">Transit</div><div className="mt-2"><Status level={w.transit.l}>{w.transit.l === "ok" ? "Normal" : "Disruption"}</Status></div><div className="mt-2 text-sm text-white/65">{w.transit.t}</div></div>
            </div>
            <div className="mt-5">
              <div className="text-xs font-bold uppercase tracking-widest text-white/45">What residents call about</div>
              <div className="mt-3 space-y-2">
                {w.cats.map(([l, p]) => (
                  <div key={l} className="flex items-center gap-3 text-sm"><span className="w-40 shrink-0 text-white/70">{l}</span><div className="h-2 flex-1 rounded-full bg-white/10"><div className="h-full rounded-full bg-[#17b897]/80" style={{ width: `${p * 2.5}%` }} /></div><b className="w-9 text-right">{p}%</b></div>
                ))}
              </div>
            </div>
            <div className="mt-5 rounded-lg border border-white/10 bg-[#161e29] px-4 py-3 text-sm text-white/70"><span className="font-bold text-white">Ward note: </span>{w.note}</div>
            <p className="mt-3 text-xs text-white/40">The calm index reflects monthly 311 call volume per 10,000 residents across each ward.</p>
          </div>

          <div className={`${card} p-6`}>
            <div className={eyebrow}>This week · neighbour-watch summary</div>
            <div className="mt-5 space-y-5">
              {([["Resident requests received", 412, 100, "#8fa0b5"], ["Reviewed", 38, 9, "#17b897"], ["Referred to BNBC for guidance", 9, 2.2, "#ffc857"]] as const).map(([l, v, p, c]) => (
                <div key={l}><div className="flex justify-between text-sm"><span>{l}</span><b className="font-mono">{v}</b></div><div className="mt-1 h-3 rounded-full bg-white/10"><div className="h-full rounded-full" style={{ width: `${p}%`, background: c }} /></div></div>
              ))}
            </div>
            <p className="mt-6 text-xs leading-relaxed text-white/45">Anonymous trend reports are logged for district planning and transit routing only; formal mediation requires a signed housing or noise filing.</p>
          </div>
        </div>

        <Register311 />
      </div>
    </section>
  );
}

function Register311() {
  const [tickets, setTickets] = useState<Ticket[]>(SEED);
  const [next, setNext] = useState(20541);
  const [filter, setFilter] = useState<"All" | "Open" | "Closed">("All");
  const [liked, setLiked] = useState<Record<number, boolean>>({});
  const [cat, setCat] = useState(CATS[0]);
  const [ward, setWard] = useState(WARDS[0].id);
  const [text, setText] = useState("");
  const [by, setBy] = useState("");
  const [err, setErr] = useState("");
  const [ok, setOk] = useState<number | null>(null);

  const submit = () => {
    if (text.trim().length < 10) { setErr("Please describe the request in at least 10 characters."); return; }
    setErr("");
    const t: Ticket = { num: next, status: "Received", cat, ward, text: text.trim(), meta: by.trim() ? `Submitted by ${by.trim()} · just now` : "Submitted anonymously · just now", likes: 0 };
    setTickets([t, ...tickets]);
    setNext(next + 1);
    setOk(next);
    setText(""); setBy("");
  };
  const like = (num: number) => {
    const on = !liked[num];
    setLiked({ ...liked, [num]: on });
    setTickets(tickets.map((t) => (t.num === num ? { ...t, likes: t.likes + (on ? 1 : -1) } : t)));
  };
  const shown = tickets.filter((t) => filter === "All" || (filter === "Closed" ? t.status === "Closed" : t.status !== "Closed"));

  return (
    <div className="mt-14">
      <div className={eyebrow}>311 · Non-Emergency Requests</div>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight">Request register</h2>
      <p className="mt-2 text-sm text-white/50">Tickets are reviewed within 5–10 business days.</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[380px_1fr]">
        <div className={`${card} h-fit p-6`}>
          <div className="text-lg font-bold">Submit a new request</div>
          <div className="mt-4 space-y-3">
            <div><label htmlFor="cat" className="mb-1 block text-xs text-white/50">Category</label><select id="cat" value={cat} onChange={(e) => setCat(e.target.value)} className={field}>{CATS.map((c) => <option key={c}>{c}</option>)}</select></div>
            <div><label htmlFor="wd" className="mb-1 block text-xs text-white/50">Ward</label><select id="wd" value={ward} onChange={(e) => setWard(e.target.value)} className={field}>{WARDS.map((x) => <option key={x.id}>{x.id}</option>)}</select></div>
            <div><label htmlFor="txt" className="mb-1 block text-xs text-white/50">Describe your request</label><textarea id="txt" rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder="Location, what happened, since when…" className={field} /></div>
            <div><label htmlFor="by" className="mb-1 block text-xs text-white/50">Name (optional)</label><input id="by" value={by} onChange={(e) => setBy(e.target.value)} className={field} /></div>
            {err ? <div role="alert" className="text-sm text-amber-300">{err}</div> : null}
            <button type="button" onClick={submit} className={`${btnPrimary} w-full`}>Submit ticket</button>
            {ok ? <div role="status" className="rounded-lg border border-[#17b897]/40 bg-[#17b897]/10 px-4 py-3 text-sm">Thank you. Your request has been registered as <b className="font-mono text-[#4fe0c1]">#311-{ok}</b>.</div> : null}
          </div>
        </div>

        <div>
          <div className="mb-4 flex gap-2">{(["All", "Open", "Closed"] as const).map((f) => <button key={f} type="button" onClick={() => setFilter(f)} className={chip(filter === f)}>{f}</button>)}</div>
          <div className="space-y-3">
            {shown.map((t) => (
              <div key={t.num} className={`${card} p-5`}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-sm font-bold text-[#17b897]">#311-{t.num}</span>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${STATUS_CLS[t.status]}`}>{t.status}</span>
                  <span className="text-xs text-white/45">{t.cat} · {t.ward}</span>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed">{t.text}</p>
                <div className="mt-3 flex items-center justify-between text-xs text-white/45">
                  <span>{t.meta}</span>
                  <button type="button" onClick={() => like(t.num)} aria-pressed={!!liked[t.num]} className={`rounded-full border px-3 py-1 font-semibold transition ${liked[t.num] ? "border-[#17b897] bg-[#17b897]/15 text-[#4fe0c1]" : "border-white/15 hover:border-[#17b897]"}`}>▲ me too · {t.likes}</button>
                </div>
              </div>
            ))}
            {!shown.length ? <div className="text-sm text-white/50">No requests in this view.</div> : null}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────── CITY GUIDES ───────────────────────────── */

const GUIDES: Record<string, { q: string; a: string }[]> = {
  "Housing & tenancy": [
    { q: "Can I be asked to leave my flat because of a floriation?", a: "No. A floriation is not in itself a ground for ending a tenancy. A tenancy can end where there are documented, repeated neighbour complaints about noise in shared corridors — the same rule that applies to everyone. Keep a short log and speak to the building committee first." },
    { q: "What is a Courtesy Charter?", a: "Residents' associations and building committees may adopt a charter for shared spaces: quiet hours in corridors, behaviour on stairwells, use of the lobby. Adoption is voluntary and by member vote; the city provides a template on request through 311." },
    { q: "How do I respond to a neighbour complaint?", a: "Ask your landlord or committee for the complaint in writing, then request free mediation through 311. Mediation is usually arranged within 10 business days." },
  ],
  "Getting around": [
    { q: "Is there a discount on the monthly pass for transport staff?", a: "Yes. Metro Transit employees who complete the voluntary four-hour Calm Response stabilisation course receive 15% off the monthly pass. Ask your depot for the booking form." },
    { q: "Where is the quiet carriage?", a: "After 20:00 the last carriage on the Blue and Green Lines is marked as quiet: conversations are kept low and phone calls are discouraged." },
    { q: "My ticket is not accepted during a delay.", a: "During disruptions, Metro tickets are valid on parallel bus routes. Show the ticket and ask the driver or station attendant for a delay note." },
  ],
  "Business owners": [
    { q: "Do I have to display an Emotional Sobriety Zone sign?", a: "No. Participation is completely voluntary, and venues can generate a window notice online at any time without an inspection." },
    { q: "Who writes the rules for venues and events?", a: "Floriation-related wording comes from temporary instructions of the federal regulator BNBC, written in draft form and updated often. The city turns them into forms and guidance rather than licence conditions." },
    { q: "Is staff training available?", a: "A free two-hour “Calm Floor” session is offered monthly at the Licensing Office. It covers the staff response protocol and quiet-room set-up." },
  ],
  "Everyday wellbeing": [
    { q: "Someone near me is experiencing a floriation. What should I do?", a: "There is no required action. If you wish to help: give space, keep your voice low, offer water, and ask before you touch. Filming is not recommended in schools and clinics." },
    { q: "Where can I find a quiet room?", a: "Six civic centres and the Central Library have quiet rooms, open 08:00–20:00 daily. No booking is needed." },
    { q: "Is there a counselling line?", a: "Dial 311 and choose option 4 for a free counselling line, open 24 hours." },
  ],
};

function Guides() {
  const keys = Object.keys(GUIDES);
  const [k, setK] = useState(keys[0]);
  const [open, setOpen] = useState<string | null>(GUIDES[keys[0]][0].q);
  return (
    <section className="px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-[1180px]">
        <div className={eyebrow}>City Guides</div>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">Resident's handbook</h1>
        <p className="mt-3 max-w-2xl text-white/55">Short answers to common questions about living, working and getting around in the city.</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {keys.map((x) => <button key={x} type="button" onClick={() => { setK(x); setOpen(GUIDES[x][0].q); }} className={chip(k === x)}>{x}</button>)}
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="space-y-3">
            {GUIDES[k].map((g) => {
              const on = open === g.q;
              return (
                <div key={g.q} className={`${card} overflow-hidden`}>
                  <button type="button" onClick={() => setOpen(on ? null : g.q)} aria-expanded={on} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold hover:bg-white/5">
                    <span>{g.q}</span><span className={`text-xl text-[#17b897] transition ${on ? "rotate-45" : ""}`}>+</span>
                  </button>
                  {on ? <div className="border-t border-white/10 px-5 py-4 text-[15px] leading-relaxed text-white/75">{g.a}</div> : null}
                </div>
              );
            })}
          </div>
          <aside className="space-y-5">
            <div className={`${card} p-5`}>
              <div className={eyebrow}>Useful numbers</div>
              <div className="mt-3 divide-y divide-white/5 text-sm">
                {[["311", "Non-emergency services, 24/7"], ["311 · option 4", "Counselling line"], ["Metro Transit info", "Daily 05:00–01:00"], ["Licensing desk", "Mon–Fri 09:00–17:00"]].map(([a, b]) => (
                  <div key={a} className="flex justify-between gap-3 py-2.5"><b>{a}</b><span className="text-right text-white/55">{b}</span></div>
                ))}
              </div>
            </div>
            <div className={`${card} p-5 text-sm text-white/60`}>Guides are updated when BNBC revises its interim instructions. If something looks out of date, tell us through a 311 request.</div>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── ROOT ───────────────────────────── */

export default function City() {
  const [tab, setTab] = useState<TabId>("overview");
  const [openNews, setOpenNews] = useState<string | null>(null);

  const go = (t: TabId) => {
    setTab(t);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const openArticle = (id: string) => { setOpenNews(id); go("news"); };

  return (
    <div className="min-h-screen bg-[#161e29] font-public text-[#e6edf5]">
      <div className="flex items-center justify-between gap-4 bg-[#0e141c] px-5 py-1.5 text-[11px] text-white/55 sm:px-8">
        <span>Dial <b className="text-white">311</b> for non-emergency services · 24/7</span>
        <span>Available in EN · ES · FR</span>
      </div>

      <header className="border-b border-white/10 bg-[#1d2735] px-5 py-4 sm:px-8">
        <div className="mx-auto flex max-w-[1180px] items-center gap-4">
          <button type="button" onClick={() => go("overview")} className="flex items-center gap-3 text-left" aria-label="City Services home">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#17b897]">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#08201b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21V9l6-4v16M9 21V3l6 3v15M15 21v-9l6 2v7M2 21h20" /></svg>
            </span>
            <span><span className="block text-lg font-extrabold leading-tight">City Services</span><span className="block text-xs text-white/50">Metro Portal</span></span>
          </button>
        </div>
      </header>

      <nav aria-label="Portal sections" className="sticky top-0 z-30 border-b border-white/10 bg-[#161e29]/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1180px] gap-1 overflow-x-auto px-3 sm:px-6">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => { setOpenNews(null); go(t.id); }}
              aria-current={tab === t.id ? "page" : undefined}
              className={`whitespace-nowrap border-b-2 px-4 py-3.5 text-sm font-semibold transition ${tab === t.id ? "border-[#17b897] text-white" : "border-transparent text-white/55 hover:text-white"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </nav>

      <main>
        <div hidden={tab !== "overview"}><Overview go={go} openNews={openArticle} /></div>
        <div hidden={tab !== "news"}><News openId={openNews} setOpenId={setOpenNews} /></div>
        <div hidden={tab !== "permits"}><Permits /></div>
        <div hidden={tab !== "ward"}><WardWatch /></div>
        <div hidden={tab !== "guides"}><Guides /></div>
      </main>

      <footer className="border-t border-white/10 bg-[#0e141c] px-5 py-8 sm:px-8">
        <div className="mx-auto max-w-[1180px] text-xs text-white/45">
          <b className="text-white/70">City Services · Metro Portal</b><br />
          Non-emergency municipal services, transit updates, and licensing · Dial 311.
        </div>
      </footer>
    </div>
  );
}
