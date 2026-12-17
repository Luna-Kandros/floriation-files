import { useState, type KeyboardEvent, type ReactNode } from "react";
import { Comments } from "../components/Comments";
import { Portrait } from "../components/Portrait";
import { PEOPLE } from "../data/people";

const ROOMS = [["1B", "Workplace dispute · mediation", "In session"], ["2C", "Household dispute · mediation", "Free"], ["3A", "Incident review · closed", "In session"], ["3C", "Interview room", "Cleaning"], ["4A", "Large conference (cramped)", "Free"]];
const CHIP: Record<string, string> = { "In session": "bg-[#ffe9a3] text-[#4a3a00]", Free: "bg-[#c9efc9] text-[#14401a]", Cleaning: "bg-[#d5dbe3] text-[#2a3440]" };
const HAY = ("proposed rule open for public comment docket bnbc-2012-0007 draft not final § 4(a) persons known to carry a gift of mental influence with a documented gift of mental influence shall not serve be assigned as jurors in any proceeding presiding officers where the gift is material too broad investigate crimes or accidents involving mental influence mediate disputes in workplaces, schools and households advise lawmakers on occupational limits in courts, police and government report an incident workplace dispute suspected mental influence accident / injury household dispute mediation rooms today workplace dispute household dispute incident review interview room large conference staff directory alexander kogan senior legal advisor conflict mediator a rule that cannot be erased will be broken the first time it is wrong irene delacroix commissioner appointed 2011 public safety clear standards public comments comment id bnbc-0007-0112 hyacinth civil rights league 4(a) as proposed is overbroad, and lacks any evidentiary standard for documented. we urge withdrawal. concerned parent please add schools. please add day-care. please add anywhere there are children. anonymous who decides what is documented? and where do the documents live? form ns-12 reports are not evidence written submissions room 4-114 docket 2012-0007").toLowerCase();

/* ───────────── Rulemaking & Memos: data ───────────── */

type MemoStatus = "Active Guidance" | "Under Review" | "Draft";
type Memo = { id: string; kind: string; topic: string; status: MemoStatus; issued: string; applies: string; rev: string; summary: string; limit: string; note: string };

const MEMOS: Memo[] = [
  {
    id: "BNBC-2012-03", kind: "Memo", topic: "Courts & Civil Contracts", status: "Active Guidance", issued: "06 Feb 2012", applies: "Courts, notaries", rev: "Rev. 1",
    summary: "Recommends that courts apply a 24-hour “cooling-off period” when a transaction or notarized agreement is contested and one party asserts undisclosed emotional influence at the moment of signing.",
    limit: "A proposal to bar persons who carry a gift from entering into transactions and notarized agreements was considered and rejected.",
    note: "Blanket bar rejected. Hyacinth says “emotional influence” is undefined — fair point, still undefined. Courts remain free to disregard. — A.K.",
  },
  {
    id: "BNBC-2012-04", kind: "Circular", topic: "Insurance Policies & Disclosure", status: "Draft", issued: "13 Feb 2012 (circulated)", applies: "Insurers, underwriters", rev: "Rev. 0",
    summary: "Proposes that an alleged or self-reported “gift” not be treated as a standalone ground for refusal of cover or premium surcharge absent an individual, documented risk assessment. Carriers are invited to comment.",
    limit: "No carrier is required to collect, hold or report such information. Not in effect; do not cite.",
    note: "Asklepios consulted on terminology only. We hold no patient data and want none. Counsel to review before wider circulation. — A.K.",
  },
  {
    id: "BNBC-2012-05", kind: "Memo", topic: "Public Schools & Youth", status: "Active Guidance", issued: "20 Feb 2012", applies: "School districts", rev: "Rev. 2",
    summary: "Expressly prohibits school districts from conducting compulsory screening of students or maintaining lists of “suspected carriers.” Permits school administration to require the presence of a second staff member at closed-door conversations where an incident has been recorded.",
    limit: "Does not authorize any testing, labelling or status disclosure of students. The second-staff-member rule applies only after a recorded incident.",
    note: "Clear Mind asked for status disclosure to staff. No. Second adult in the room, nothing more. Revisit after spring term. — A.K.",
  },
  {
    id: "BNBC-2012-06", kind: "Circular", topic: "Procurement & Tenders", status: "Under Review", issued: "27 Feb 2012", applies: "Contracting officers", rev: "Rev. 1",
    summary: "Advises contracting officers not to insert bidder “disclosure of gifted personnel” clauses into tender documents. Standard conflict-of-interest and workplace-safety certifications are to be used instead.",
    limit: "Does not restrict who may bid on, or perform, a federal contract. Agency comments are being weighed.",
    note: "Clauses asking bidders to “certify” their staff have no legal basis. Awaiting comments from the procurement office. — A.K.",
  },
  {
    id: "BNBC-2012-08", kind: "Advisory", topic: "Unregistered Wellness & Spiritual Assemblies", status: "Under Review", issued: "05 Mar 2012", applies: "BNBC field staff", rev: "Rev. 1",
    summary: "Provides for monitoring of closed retreats, circles and congregations that conduct group emotional-influence sessions without a medical licence.",
    limit: "The Commission has no authority to close any venue without a court order. Monitoring means visit, observe, report.",
    note: "No closure power without a warrant. Copy Hyacinth. Clear Mind is pressing for a licensing regime — outside our remit. — A.K.",
  },
];

const MEMO_STYLE: Record<MemoStatus, { stamp: string; bar: string; card: string }> = {
  "Active Guidance": { stamp: "border-[#6b6620] bg-[#f6f2dd] text-[#4f4a14]", bar: "bg-[#b8b04f]", card: "border-[#1b2a3a]/20" },
  "Under Review": { stamp: "border-[#1b2a3a] bg-white text-[#1b2a3a]", bar: "bg-[#1b2a3a]", card: "border-[#1b2a3a]/20" },
  Draft: { stamp: "border-dashed border-[#1b2a3a]/50 bg-white text-[#1b2a3a]/60", bar: "bg-[#1b2a3a]/25", card: "border-dashed border-[#1b2a3a]/35" },
};

/* ───────────── FOIA: data ───────────── */

type FoiaKind = "partial" | "denied" | "sealed" | "pending";
type Foia = { no: string; who: string; type: string; subject: string; filed: string; closed: string; kind: FoiaKind; label: string; note: string };

const FOIA: Foia[] = [
  { no: "FOIA-12-031", who: "The Harbor Ledger", type: "Press", subject: "Aggregate mediation intake counts by room (1B–4A) and dispute type, 2011–2012.", filed: "01 Mar 2012", closed: "—", kind: "pending", label: "PENDING", note: "In queue. Response due within 110 business days of the date stamp." },
  { no: "FOIA-12-024", who: "Whitfield & Marsh LLP", type: "Counsel", subject: "Form NS-12 incident reports naming a specific employer, 2011–2012.", filed: "24 Feb 2012", closed: "08 Mar 2012", kind: "denied", label: "DENIED — EXEMPTION 6", note: "Third-party personal privacy. NS-12 reports are not evidence; requester may seek records through process in the underlying proceeding." },
  { no: "FOIA-12-021", who: "Meridian Mutual Casualty", type: "Insurer", subject: "Interagency comments and correspondence concerning draft Circular BNBC-2012-04 (insurance policies).", filed: "21 Feb 2012", closed: "13 Mar 2012", kind: "sealed", label: "SEALED — INTERAGENCY", note: "Material originates with other agencies and was referred to them for consultation. File sealed pending their review." },
  { no: "FOIA-12-017", who: "Capitol Press Pool", type: "Press", subject: "Transcripts of closed consultations between Commissioner Irene Delacroix and representatives of the judicial committee.", filed: "30 Jan 2012", closed: "05 Mar 2012", kind: "sealed", label: "SEALED — EXEMPTION 5", note: "Deliberative-process material. Existence of the consultations acknowledged; contents withheld." },
  { no: "FOIA-12-009", who: "Clear Mind Coalition", type: "Advocacy", subject: "Transfer to the Commission of lists of patients receiving MF-3 prescriptions at Asklepios clinics.", filed: "09 Jan 2012", closed: "23 Jan 2012", kind: "denied", label: "DENIED — NO STATUTORY REGISTRY", note: "No statutory registry exists and the Commission holds no such records. Private medical records are protected by law; Asklepios Institute databases are not accessible to the State." },
  { no: "FOIA-11-048", who: "Hyacinth Civil Rights League", type: "Advocacy", subject: "Methodological criteria for determining a “documented gift” in draft § 4(a).", filed: "03 Oct 2011", closed: "02 Mar 2012", kind: "partial", label: "PARTIALLY GRANTED", note: "Draft Rev. 4 released with pencil annotations. Staff working papers withheld." },
];

const FOIA_STAMP: Record<FoiaKind, string> = {
  partial: "border-[#6b6620] bg-[#f6f2dd] text-[#4f4a14]",
  denied: "border-[#c0342b] bg-white text-[#a12a22]",
  sealed: "border-[#1b2a3a] bg-[#1b2a3a] text-white",
  pending: "border-dashed border-[#1b2a3a]/50 bg-white text-[#1b2a3a]/65",
};
const FOIA_FILTERS: { k: "all" | FoiaKind; label: string }[] = [
  { k: "all", label: "All requests" }, { k: "partial", label: "Partially granted" }, { k: "denied", label: "Denied" }, { k: "sealed", label: "Sealed" }, { k: "pending", label: "Pending" },
];

/* ───────────── Tabs ───────────── */

type Tab = "overview" | "memos" | "foia" | "contact";
const TABS: { id: Tab; no: string; label: string; count?: number }[] = [
  { id: "overview", no: "01", label: "Overview" },
  { id: "memos", no: "02", label: "Rulemaking & Memos", count: MEMOS.length },
  { id: "foia", no: "03", label: "FOIA & Sealed Docket", count: FOIA.length },
  { id: "contact", no: "04", label: "Contact & Reception" },
];

function Band({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return (
    <section className="bg-[#1b2a3a] px-6 py-10 text-white">
      <div className="mx-auto max-w-[1100px]">
        <div className="font-mono2 text-[11px] uppercase tracking-[0.3em] text-[#b8b04f]">{kicker}</div>
        <h1 className="mt-3 font-source text-[clamp(28px,4vw,48px)] font-semibold leading-tight">{title}</h1>
        {children}
      </div>
    </section>
  );
}

/* ───────────── Tab: Rulemaking & Memos ───────────── */

function MemoRegister() {
  const [f, setF] = useState<"All" | MemoStatus>("All");
  const [open, setOpen] = useState<string | null>(null);
  const list = MEMOS.filter((m) => f === "All" || m.status === f);
  return (
    <>
      <Band kicker="Section 02 · Register of interim instructions" title="Rulemaking & Memos">
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-white/75">Temporary instructions, circulars and advisories issued by the Commission in 2012. The law is still being written, in pencil; these documents are the Commission’s working answers while it does. Register as of 14 March 2012.</p>
      </Band>
      <div className="mx-auto grid max-w-[1100px] gap-8 px-6 py-10 lg:grid-cols-[1fr_300px]">
        <div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by status">
            <span className="mr-1 font-mono2 text-[11px] uppercase tracking-widest text-[#1b2a3a]/55">Status:</span>
            {(["All", "Active Guidance", "Under Review", "Draft"] as const).map((s) => {
              const n = s === "All" ? MEMOS.length : MEMOS.filter((m) => m.status === s).length;
              const on = f === s;
              return (
                <button key={s} type="button" aria-pressed={on} onClick={() => setF(s)} className={`flex cursor-pointer items-center gap-2 rounded border px-3 py-1.5 text-[13px] font-semibold ${on ? "border-[#1b2a3a] bg-[#1b2a3a] text-white" : "border-[#1b2a3a]/25 bg-white hover:bg-[#f6f2dd]"}`}>
                  {s}<span className={`font-mono2 text-[10px] ${on ? "text-[#b8b04f]" : "text-[#1b2a3a]/50"}`}>{n}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-3 font-mono2 text-[11px] uppercase tracking-widest text-[#1b2a3a]/50">Showing {list.length} of {MEMOS.length} entries</div>
          <div className="mt-4 space-y-4">
            {list.map((m) => {
              const st = MEMO_STYLE[m.status];
              const isOpen = open === m.id;
              return (
                <article key={m.id} className={`flex overflow-hidden rounded border bg-white ${st.card}`}>
                  <div className={`w-1.5 shrink-0 ${st.bar}`} />
                  <div className="min-w-0 flex-1 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="font-mono2 text-[11px] uppercase tracking-widest text-[#1b2a3a]/55">{m.kind} {m.id}</div>
                        <h3 className="mt-1 font-source text-2xl font-semibold leading-snug">{m.topic}</h3>
                      </div>
                      <span className={`-rotate-2 border-2 px-2 py-0.5 font-mono2 text-[11px] font-bold uppercase tracking-widest ${st.stamp}`}>{m.status}</span>
                    </div>
                    <p className="mt-3 font-source text-lg leading-snug">{m.summary}</p>
                    <div className="mt-3 border-l-4 border-[#b8b04f] bg-[#f6f2dd]/70 px-3 py-2 text-[13px] leading-relaxed"><b className="mr-1 font-mono2 text-[11px] uppercase tracking-widest">Limits</b>{m.limit}</div>
                    <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-[#1b2a3a]/15 pt-3 font-mono2 text-[11px] sm:grid-cols-3">
                      <div><dt className="uppercase tracking-widest text-[#1b2a3a]/45">Issued</dt><dd className="mt-0.5">{m.issued}</dd></div>
                      <div><dt className="uppercase tracking-widest text-[#1b2a3a]/45">Applies to</dt><dd className="mt-0.5">{m.applies}</dd></div>
                      <div><dt className="uppercase tracking-widest text-[#1b2a3a]/45">Revision</dt><dd className="mt-0.5">{m.rev}</dd></div>
                    </dl>
                    <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : m.id)} className="mt-3 cursor-pointer font-mono2 text-[11px] font-bold uppercase tracking-widest text-[#1b2a3a]/70 hover:text-[#1b2a3a]">{isOpen ? "▾ Hide staff annotation" : "▸ Staff annotation"}</button>
                    {isOpen ? <div className="mt-2 border border-dashed border-[#1b2a3a]/25 bg-[#dfe5dc]/50 px-4 py-2 font-caveat text-2xl leading-snug text-[#2a5db0]">{m.note}</div> : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
        <aside className="space-y-5 lg:sticky lg:top-4 lg:self-start">
          <div className="rounded border border-[#1b2a3a]/20 bg-white p-5">
            <h3 className="font-mono2 text-[11px] font-bold uppercase tracking-widest text-[#b8b04f]">How to read this register</h3>
            <dl className="mt-3 space-y-3 text-[13px] leading-relaxed">
              <div><dt className="font-bold">Active Guidance</dt><dd className="text-[#1b2a3a]/70">Issued and in circulation. Staff apply it in mediation and when advising courts and schools.</dd></div>
              <div><dt className="font-bold">Under Review</dt><dd className="text-[#1b2a3a]/70">Circulated; comments from agencies and the public are being weighed. May be amended or withdrawn.</dd></div>
              <div><dt className="font-bold">Draft</dt><dd className="text-[#1b2a3a]/70">Internal working text. Not in effect. Do not cite.</dd></div>
            </dl>
          </div>
          <p className="text-[12px] leading-relaxed text-[#1b2a3a]/60">Comments on any instrument: Room 4-114, marked with the instrument number. Interested bodies are consulted, among them Hyacinth Civil Rights League and Clear Mind Coalition.</p>
        </aside>
      </div>
    </>
  );
}

/* ───────────── Tab: FOIA & Sealed Docket ───────────── */

function FoiaLog() {
  const [f, setF] = useState<"all" | FoiaKind>("all");
  const rows = FOIA.filter((r) => f === "all" || r.kind === f);
  return (
    <>
      <Band kicker="Section 03 · Freedom of Information" title="FOIA Request Log & Sealed Docket">
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-white/75">Incoming requests received since 2011 and their disposition. Sealed entries are listed by number only; the existence of a request is public even where the records are not.</p>
      </Band>
      <div className="mx-auto max-w-[1100px] px-6 py-10">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5" role="group" aria-label="Filter requests by status">
          {FOIA_FILTERS.map(({ k, label }) => {
            const n = k === "all" ? FOIA.length : FOIA.filter((r) => r.kind === k).length;
            const on = f === k;
            return (
              <button key={k} type="button" aria-pressed={on} onClick={() => setF(k)} className={`cursor-pointer rounded border p-3 text-left ${on ? "border-[#1b2a3a] bg-[#1b2a3a] text-white" : "border-[#1b2a3a]/20 bg-white hover:bg-[#f6f2dd]"}`}>
                <div className={`font-source text-3xl font-semibold ${on ? "text-[#b8b04f]" : ""}`}>{n}</div>
                <div className="font-mono2 text-[10px] uppercase tracking-widest opacity-70">{label}</div>
              </button>
            );
          })}
        </div>
        <div className="mt-5 overflow-x-auto rounded border border-[#1b2a3a]/20 bg-white">
          <table className="w-full min-w-[860px] border-collapse text-left text-[13px]">
            <caption className="border-b border-[#1b2a3a]/20 bg-[#f6f2dd] px-4 py-2 text-left font-mono2 text-[11px] uppercase tracking-widest text-[#1b2a3a]/70">Request log · since 2011 · as of 14 March 2012</caption>
            <thead>
              <tr className="border-b-2 border-[#1b2a3a] font-mono2 text-[10px] uppercase tracking-widest text-[#1b2a3a]/60">
                <th scope="col" className="px-4 py-2 font-bold">Request no.</th>
                <th scope="col" className="px-4 py-2 font-bold">Requester</th>
                <th scope="col" className="px-4 py-2 font-bold">Records sought · disposition</th>
                <th scope="col" className="px-4 py-2 font-bold">Filed / Closed</th>
                <th scope="col" className="px-4 py-2 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1b2a3a]/10">
              {rows.map((r) => (
                <tr key={r.no} className="align-top">
                  <th scope="row" className="whitespace-nowrap px-4 py-4 font-mono2 text-xs font-bold">{r.no}</th>
                  <td className="px-4 py-4"><div className="font-bold">{r.who}</div><div className="font-mono2 text-[10px] uppercase tracking-widest text-[#1b2a3a]/50">{r.type}</div></td>
                  <td className="px-4 py-4"><div className="font-source text-base leading-snug">{r.subject}</div><div className="mt-1.5 text-[12px] leading-relaxed text-[#1b2a3a]/65">{r.note}</div></td>
                  <td className="whitespace-nowrap px-4 py-4 font-mono2 text-[11px] leading-relaxed"><div>{r.filed}</div><div className="text-[#1b2a3a]/55">{r.closed}</div></td>
                  <td className="px-4 py-4"><span className={`inline-block -rotate-2 border-2 px-2 py-1 font-mono2 text-[10px] font-bold uppercase leading-tight tracking-wider ${FOIA_STAMP[r.kind]}`}>{r.label}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded border border-[#1b2a3a]/20 bg-white p-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono2 text-[11px] font-bold uppercase tracking-widest text-[#1b2a3a]/70">Notice</span>
              <h3 className="font-source text-2xl font-semibold">How to file · Form G-14</h3>
            </div>
            <div className="mt-3 border-b-4 border-[#b8b04f] bg-[#f6f2dd] px-3 py-2 text-[13px]">Paper filings only. Current backlog: <b>110 business days</b>.</div>
            <ol className="mt-4 space-y-3 text-[14px] leading-relaxed">
              {[
                ["Obtain the form.", "Form G-14 is available at the Public Reception & Filing Desk, Room 4-114, or on written request."],
                ["Complete it in ink.", "One request per form. Describe the records sought as specifically as you can."],
                ["Submit the original and one copy.", "In person at Room 4-114 (Mon–Fri, 09:00–16:30) or by postal mail marked “FOIA — Form G-14, Room 4-114”."],
                ["Keep your date-stamped receipt.", "It carries your request number (FOIA-YY-NNN). The 110-business-day period runs from the date stamp."],
                ["Await the decision letter.", "Delivered by post. Appeal instructions are enclosed with every decision."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-[#1b2a3a] bg-[#b8b04f] font-mono2 text-[11px] font-bold">{i + 1}</span><span><b>{t}</b> <span className="text-[#1b2a3a]/75">{d}</span></span></li>
              ))}
            </ol>
            <div className="mt-5">
              <div className="flex gap-[3px]" aria-hidden="true">{Array.from({ length: 22 }).map((_, i) => <span key={i} className="h-3 flex-1 border border-[#1b2a3a]/30 bg-[#dfe5dc]" />)}</div>
              <div className="mt-1.5 font-mono2 text-[10px] uppercase tracking-widest text-[#1b2a3a]/50">1 square = 1 week · 22 weeks = 110 business days</div>
            </div>
            <p className="mt-4 text-[12px] text-[#1b2a3a]/55">Requests by telephone, fax or electronic mail are not accepted.</p>
          </div>
          <div className="rounded border border-[#1b2a3a]/20 bg-white p-6">
            <h3 className="font-mono2 text-[11px] font-bold uppercase tracking-widest text-[#b8b04f]">Key to dispositions</h3>
            <dl className="mt-3 space-y-3 text-[13px] leading-relaxed">
              <div><dt className="font-bold">Exemption 5</dt><dd className="text-[#1b2a3a]/70">Inter- and intra-agency deliberative material.</dd></div>
              <div><dt className="font-bold">Exemption 6</dt><dd className="text-[#1b2a3a]/70">Personnel, medical and similar files whose release would invade personal privacy.</dd></div>
              <div><dt className="font-bold">Interagency</dt><dd className="text-[#1b2a3a]/70">Records controlled by another agency; referred for its review.</dd></div>
              <div><dt className="font-bold">No statutory registry</dt><dd className="text-[#1b2a3a]/70">The records requested do not exist; no law creates or authorizes them.</dd></div>
            </dl>
            <p className="mt-4 border-t border-[#1b2a3a]/15 pt-3 text-[12px] text-[#1b2a3a]/60">Sealed docket index: 14 restricted interagency files, withheld under Exemption 6 and listed by number only.</p>
          </div>
        </div>
      </div>
    </>
  );
}

/* ───────────── Tab: Contact & Reception ───────────── */

function Contact() {
  const sheet = [
    ["Facility", "Interagency Annex, 4th Floor"],
    ["Office", "Room 4-114 — Public Reception & Filing Desk"],
    ["Hours", "Mon–Fri, 09:00–16:30. Closed on federal holidays."],
    ["Walk-in mediation intake", "Until 14:00"],
    ["Public information line", "(202) 555-0147 · Mon–Fri, 09:00–16:30. Not an emergency service."],
    ["Written submissions", "Commission on Neurosafety and Bioethics, Room 4-114, marked with the docket or form number."],
  ];
  const rules = [
    ["Guest badge", "A guest badge is required at the turnstile and must remain visible while in the building."],
    ["Recording", "Unapproved audio and video recording is prohibited in meeting rooms (Rooms 1B–4A). Requests for approval must be made in writing before the meeting."],
    ["Lighting", "Standard fluorescent lighting is installed throughout the Annex, including all meeting rooms."],
    ["Duty mediator", "A duty mediator is present at every in-person meeting."],
  ];
  return (
    <>
      <Band kicker="Section 04 · Public Reception" title="Contact & Reception">
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-white/75">Location, hours and conditions of entry. Please read the building rules before your visit.</p>
      </Band>
      <div className="mx-auto grid max-w-[1100px] gap-8 px-6 py-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <div className="rounded border border-[#1b2a3a]/20 bg-white">
            <div className="border-b-2 border-[#1b2a3a] px-6 py-3 font-mono2 text-[11px] font-bold uppercase tracking-widest">Reference sheet · Public Reception</div>
            <dl className="divide-y divide-[#1b2a3a]/10">
              {sheet.map(([k, v]) => <div key={k} className="grid gap-1 px-6 py-3 sm:grid-cols-[190px_1fr]"><dt className="font-mono2 text-[11px] uppercase tracking-widest text-[#1b2a3a]/55">{k}</dt><dd className="font-source text-lg leading-snug">{v}</dd></div>)}
            </dl>
          </div>
          <div className="rounded border border-[#1b2a3a]/20 bg-white p-6">
            <h3 className="font-mono2 text-[11px] font-bold uppercase tracking-widest text-[#b8b04f]">Hours of service</h3>
            <div className="mt-4 flex h-6 overflow-hidden border border-[#1b2a3a]/40">
              <div className="grid place-items-center bg-[#b8b04f] font-mono2 text-[10px] font-bold uppercase tracking-widest text-[#1b2a3a]" style={{ width: "66.67%" }}>Walk-in intake</div>
              <div className="grid flex-1 place-items-center bg-[#dfe5dc] font-mono2 text-[10px] uppercase tracking-widest text-[#1b2a3a]/60">Scheduled only</div>
            </div>
            <div className="mt-1.5 flex justify-between font-mono2 text-[11px] text-[#1b2a3a]/60"><span>09:00</span><span style={{ marginLeft: "-8%" }}>14:00</span><span>16:30</span></div>
          </div>
          <div className="rounded border border-[#1b2a3a]/20 bg-white p-6">
            <h3 className="font-source text-2xl font-semibold">Building rules</h3>
            <ol className="mt-4 divide-y divide-[#1b2a3a]/10">
              {rules.map(([t, d], i) => <li key={t} className="flex gap-4 py-3"><span className="font-mono2 text-xs font-bold text-[#b8b04f]">R-{i + 1}</span><span className="text-[14px] leading-relaxed"><b>{t}.</b> <span className="text-[#1b2a3a]/75">{d}</span></span></li>)}
            </ol>
            <div className="mt-3 border-l-4 border-[#b8b04f] bg-[#f6f2dd] px-4 py-2.5 text-[13px] leading-relaxed"><b className="font-mono2 text-[11px] uppercase tracking-widest">Notice to visitors</b> — Fluorescent lighting. Turnstile access. A duty mediator will be present at your meeting.</div>
          </div>
        </div>
        <aside className="lg:sticky lg:top-4 lg:self-start">
          <div className="mx-auto w-full max-w-[290px] rounded-lg border border-[#1b2a3a]/30 bg-white shadow-sm">
            <div className="mx-auto h-2.5 w-16 rounded-b-md border border-t-0 border-[#1b2a3a]/30 bg-[#dfe5dc]" />
            <div className="mt-3 bg-[#1b2a3a] py-2.5 text-center font-mono2 text-2xl font-bold tracking-[0.4em] text-white">VISITOR</div>
            <div className="space-y-4 p-4 font-mono2 text-[10px] uppercase tracking-widest text-[#1b2a3a]/55">
              {["Name", "Visiting", "Room", "Date"].map((x) => <div key={x}><div>{x}</div><div className="mt-4 border-b border-[#1b2a3a]/40" /></div>)}
            </div>
            <div className="border-t-4 border-[#b8b04f] px-4 py-2.5 text-center font-mono2 text-[10px] uppercase leading-relaxed tracking-widest">Wear visibly · Return at turnstile on exit</div>
          </div>
          <p className="mt-3 text-center text-[11px] text-[#1b2a3a]/55">Illustration of the guest badge issued at the turnstile.</p>
        </aside>
      </div>
    </>
  );
}

/* ───────────── Page ───────────── */

export default function Bnbc() {
  const [tab, setTab] = useState<Tab>("overview");
  const [pencil, setPencil] = useState(true);
  const [done, setDone] = useState<string | null>(null);
  const [type, setType] = useState("Workplace dispute");
  const [q, setQ] = useState("");
  const [searchMsg, setSearchMsg] = useState<string | null>(null);
  const kogan = PEOPLE.find((p) => p.slug === "alexander")!;
  const irene = PEOPLE.find((p) => p.slug === "irene")!;

  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = TABS.findIndex((t) => t.id === tab);
    let n = -1;
    if (e.key === "ArrowRight") n = (i + 1) % TABS.length;
    else if (e.key === "ArrowLeft") n = (i - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = TABS.length - 1;
    if (n < 0) return;
    e.preventDefault();
    setTab(TABS[n].id);
    document.getElementById(`tab-${TABS[n].id}`)?.focus();
  };

  return (
    <div className="bg-[#dfe5dc] font-public text-[#1b2a3a]">
      <div className="flex items-center gap-2 bg-[#1b2a3a] px-4 py-1.5 text-[11px] text-white/80"><span className="grid h-3 w-5 place-items-center bg-[#b8b04f] text-[8px] text-[#1b2a3a]">▮▮</span>An official website of the United States government</div>
      <header className="border-b-4 border-[#b8b04f] bg-white">
        <div className="flex flex-wrap items-center gap-5 px-6 py-4">
          <div className="grid h-14 w-14 place-items-center rounded-full border-4 border-[#1b2a3a] bg-[#b8b04f] font-source text-3xl font-bold">§</div>
          <div><div className="text-lg font-extrabold leading-tight">Commission on Neurosafety and Bioethics</div><div className="font-mono2 text-[11px] uppercase tracking-widest text-[#1b2a3a]/60">BNBC · interagency body</div></div>
          <div className="ml-auto hidden text-right font-mono2 text-[11px] uppercase leading-relaxed tracking-widest text-[#1b2a3a]/55 md:block">Public Reception · Room 4-114<br />Mon–Fri 09:00–16:30</div>
        </div>
        <div role="tablist" aria-label="Sections of the BNBC portal" onKeyDown={onTabKey} className="-mb-1 flex gap-1 overflow-x-auto px-6 [scrollbar-width:none]">
          {TABS.map((t) => {
            const on = tab === t.id;
            return (
              <button
                key={t.id}
                id={`tab-${t.id}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls={`panel-${t.id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setTab(t.id)}
                className={`flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap border-x border-t border-b-4 px-4 py-2.5 text-sm font-semibold outline-none focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#b8b04f] ${on ? "border-[#1b2a3a] bg-[#1b2a3a] text-white" : "border-x-[#1b2a3a]/20 border-t-[#1b2a3a]/20 border-b-[#b8b04f] bg-[#dfe5dc] hover:bg-[#f6f2dd]"}`}
              >
                <span className={`font-mono2 text-[10px] ${on ? "text-[#b8b04f]" : "text-[#1b2a3a]/50"}`}>{t.no}</span>
                {t.label}
                {t.count ? <span className={`border px-1.5 font-mono2 text-[10px] ${on ? "border-white/30 text-white/80" : "border-[#1b2a3a]/30 text-[#1b2a3a]/60"}`}>{t.count}</span> : null}
              </button>
            );
          })}
        </div>
      </header>

      {/* ───── 01 · Overview (original content, unchanged) ───── */}
      <div role="tabpanel" id="panel-overview" aria-labelledby="tab-overview" hidden={tab !== "overview"}>
        <section className="bg-[#1b2a3a] px-6 py-14 text-white">
          <div className="mx-auto max-w-[1100px]"><div className="font-mono2 text-[11px] uppercase tracking-[0.3em] text-[#b8b04f]">Mandate</div><h1 className="mt-3 max-w-3xl font-source text-[clamp(32px,5vw,64px)] font-semibold leading-tight">Balancing public safety and civil liberties while the law is still being written.</h1><form className="mt-8 max-w-xl" onSubmit={(e) => { e.preventDefault(); const s = q.trim().toLowerCase(); setSearchMsg(s && HAY.includes(s) ? "1 public docket match found in BNBC-2012-0007 (scroll below)" : "0 public matches. 14 restricted interagency files withheld under Exemption 6."); }}><div className="flex overflow-hidden rounded bg-white"><input value={q} onChange={(e) => setQ(e.target.value)} required placeholder="Search the docket, rules and reports…" className="flex-1 px-4 py-3 text-[#1b2a3a] outline-none" /><button className="bg-[#b8b04f] px-6 font-bold text-[#1b2a3a]">Search</button></div></form>{searchMsg ? <div className="mt-3 max-w-xl rounded border border-white/25 bg-white/10 px-4 py-2.5 font-mono2 text-[12px] leading-relaxed text-white/85">{searchMsg}</div> : null}</div>
        </section>
        <section className="mx-auto grid max-w-[1100px] gap-6 px-6 py-14 md:grid-cols-3">
          {[["Investigate", "Crimes or accidents involving mental influence."], ["Mediate", "Disputes in workplaces, schools and households."], ["Advise", "Lawmakers on occupational limits in courts, police and government."]].map(([t, d], i) => <div key={t} className="rounded border border-[#1b2a3a]/20 bg-white p-6"><div className="font-mono2 text-xs text-[#b8b04f]">0{i + 1}</div><div className="mt-1 text-xl font-bold">{t}</div><p className="mt-2 text-sm text-[#1b2a3a]/70">{d}</p></div>)}
        </section>
        <section id="rulemaking" className="mx-auto max-w-[1100px] px-6 pb-14">
          <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-source text-3xl font-semibold">Proposed rule — open for public comment</h2><label className="flex cursor-pointer items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={pencil} onChange={() => setPencil(!pencil)} />Show pencil edits (Rev. 3 → Rev. 4)</label></div>
          <div className="paper-lines relative mt-5 rounded border border-[#1b2a3a]/20 bg-white p-8 font-source text-xl leading-[28px]">
            <div className="mb-3 font-mono2 text-[11px] uppercase tracking-widest text-[#1b2a3a]/50">Docket BNBC-2012-0007 · Draft · Not final</div>
            <b>§ 4(a)</b> Persons{" "}
            {pencil ? (<><del className="text-[#1b2a3a]/50 decoration-[#c0342b]">known to carry a gift of mental influence</del> <ins className="font-caveat text-2xl text-[#2a5db0] no-underline">with a documented gift of mental influence</ins></>) : "with a documented gift of mental influence"}{" "}shall not{" "}
            {pencil ? (<><del className="text-[#1b2a3a]/50 decoration-[#c0342b]">serve</del> <ins className="font-caveat text-2xl text-[#2a5db0] no-underline">be assigned</ins></>) : "be assigned"}{" "}as{" "}
            {pencil ? (<><del className="text-[#1b2a3a]/50 decoration-[#c0342b]">jurors in any proceeding</del> <ins className="font-caveat text-2xl text-[#2a5db0] no-underline">presiding officers where the gift is material</ins></>) : "presiding officers where the gift is material"}.
            {pencil ? <span className="absolute right-6 top-5 -rotate-6 font-caveat text-2xl text-[#c0342b]">too broad? — A.K.</span> : null}
          </div>
          <p className="mt-3 text-sm text-[#1b2a3a]/60">Rev. 3 is superseded; do not cite it in active proceedings. Pencil annotations reflect preliminary staff review only.</p>
        </section>
        <section className="mx-auto grid max-w-[1100px] gap-8 px-6 pb-14 lg:grid-cols-2">
          <div id="reports" className="rounded border border-[#1b2a3a]/20 bg-white p-6">
            <h3 className="text-xl font-extrabold">Report an incident</h3>
            {done ? <div className="mt-4 rounded bg-[#c9efc9] p-5 text-sm"><b>Received.</b> Reference <span className="font-mono2">{done}</span>. A mediator will be in touch. Please do not confront the other party.</div> : (
              <form className="mt-4 space-y-3" onSubmit={(e) => { e.preventDefault(); setDone("BNBC-12-" + Math.floor(10000 + Math.random() * 89999)); }}>
                <label className="block text-xs font-bold uppercase tracking-widest">Type</label>
                <select value={type} onChange={(e) => setType(e.target.value)} className="w-full rounded border border-[#1b2a3a]/30 px-3 py-2">{["Workplace dispute", "Suspected mental influence", "Accident / injury", "Household dispute"].map((x) => <option key={x}>{x}</option>)}</select>
                <label className="block text-xs font-bold uppercase tracking-widest">Describe what happened</label>
                <textarea required rows={4} className="w-full rounded border border-[#1b2a3a]/30 px-3 py-2" />
                <button className="rounded bg-[#1b2a3a] px-6 py-2.5 font-bold text-white">Submit report</button>
                <p className="text-[11px] text-[#1b2a3a]/55">Form NS-12 · Reports are not evidence. They may be shared with relevant agencies.</p>
              </form>
            )}
          </div>
          <div id="mediation" className="rounded border border-[#1b2a3a]/20 bg-white p-6">
            <h3 className="text-xl font-extrabold">Mediation rooms · today</h3>
            <div className="mt-4 divide-y divide-[#1b2a3a]/10">{ROOMS.map(([r, n, s]) => <div key={r} className="flex items-center gap-4 py-3"><span className="font-mono2 text-xl font-bold">{r}</span><span className="flex-1 text-sm">{n}</span><span className={`rounded px-2 py-1 text-[11px] font-bold ${CHIP[s]}`}>{s}</span></div>)}</div>
            <p className="mt-3 text-[11px] text-[#1b2a3a]/55">Fluorescent lighting. Turnstile access. Please keep your badge visible.</p>
          </div>
        </section>
        <section className="mx-auto grid max-w-[1100px] items-start px-6 pb-14 md:grid-cols-2 gap-8">
          <div className="flex items-start gap-5">
            <div className="w-[170px] shrink-0 rounded border border-[#1b2a3a]/30 bg-white p-2"><Portrait p={kogan} tone="#b8b04f" /><div className="mt-2 border-t border-[#1b2a3a]/20 pt-2 font-mono2 text-[10px] uppercase tracking-widest">staff · mediator</div></div>
            <div><div className="font-mono2 text-[11px] uppercase tracking-widest text-[#b8b04f]">staff directory</div><h3 className="font-source text-3xl font-semibold">{kogan.name}</h3><p className="text-sm text-[#1b2a3a]/60">{kogan.role}</p><blockquote className="mt-3 border-l-4 border-[#b8b04f] pl-4 font-source text-xl italic">“{kogan.quote}”</blockquote></div>
          </div>
          <div className="flex items-start gap-5">
            <div className="w-[170px] shrink-0 rounded border border-[#1b2a3a]/30 bg-white p-2"><Portrait p={irene} tone="#b8b04f" /><div className="mt-2 border-t border-[#1b2a3a]/20 pt-2 font-mono2 text-[10px] uppercase tracking-widest">commissioner</div></div>
            <div><div className="font-mono2 text-[11px] uppercase tracking-widest text-[#b8b04f]">commission</div><h3 className="font-source text-3xl font-semibold">Irene Delacroix</h3><p className="text-sm text-[#1b2a3a]/60">Commissioner · appointed 2011</p><blockquote className="mt-3 border-l-4 border-[#b8b04f] pl-4 font-source text-xl italic">“Public safety, clear standards.”</blockquote></div>
          </div>
        </section>
        <div id="comments" className="bg-white px-6 py-14">
          <div className="mx-auto max-w-[1100px]">
            <Comments readOnly slot={<div className="flex w-full flex-wrap items-center gap-4 border-l-4 border-[#b8b04f] bg-[#f6f2dd] px-5 py-4"><span className="text-xl">§</span><span className="text-[13px] leading-relaxed text-[#1b2a3a]/80"><b>Written submissions:</b> Commission on Neurosafety and Bioethics, Room 4-114, marked &ldquo;Docket 2012-0007&rdquo;. Ask for Alexander Kogan&rsquo;s desk. Pencil is welcome; threats are filed separately.</span></div>} id="bnbc" title="Public comments · Docket BNBC-2012-0007" sub="Comments become part of the public record and may be posted without redaction." namePh="Name / organisation (optional)" textPh="Your comment on the proposed rule…" btn="Submit comment" likeIcon="+1" today="Mar 2012" seed={[
              { n: "Comment ID BNBC-0007-0112 · Hyacinth Civil Rights League", t: "§ 4(a) as proposed is overbroad, and lacks any evidentiary standard for 'documented'. We urge withdrawal.", d: "Mar 12", l: 0 },
              { n: "Comment ID BNBC-0007-0113 · Concerned parent", t: "Please add schools. Please add day-care. Please add anywhere there are children.", d: "Mar 12", l: 0 },
              { n: "Comment ID BNBC-0007-0114 · Anonymous", t: "Who decides what is 'documented'? And where do the documents live?", d: "Mar 13", l: 0 },
            ]} cls={{ wrap: "", head: "font-source text-3xl font-semibold", sub: "mt-1 text-sm text-[#1b2a3a]/60", form: "mt-5 grid max-w-2xl gap-3", input: "w-full rounded border border-[#1b2a3a]/30 px-3 py-2.5 outline-none focus:border-[#1b2a3a]", btn: "w-fit rounded bg-[#1b2a3a] px-6 py-2.5 font-bold text-white", list: "mt-8 divide-y divide-[#1b2a3a]/15 border-y border-[#1b2a3a]/15", item: "py-5", name: "font-mono2 text-xs font-bold", text: "mt-1 font-source text-lg", meta: "mt-2 flex gap-4 font-mono2 text-[11px] text-[#1b2a3a]/50", like: "" }} />
          </div>
        </div>
      </div>

      {/* ───── 02 · Rulemaking & Memos ───── */}
      <div role="tabpanel" id="panel-memos" aria-labelledby="tab-memos" hidden={tab !== "memos"}><MemoRegister /></div>

      {/* ───── 03 · FOIA & Sealed Docket ───── */}
      <div role="tabpanel" id="panel-foia" aria-labelledby="tab-foia" hidden={tab !== "foia"}><FoiaLog /></div>

      {/* ───── 04 · Contact & Reception ───── */}
      <div role="tabpanel" id="panel-contact" aria-labelledby="tab-contact" hidden={tab !== "contact"}><Contact /></div>

      <footer className="bg-[#1b2a3a] px-6 py-6 text-center text-xs text-white/50">BNBC · Accessibility · Privacy · No FEAR · Last reviewed 14 March 2012</footer>
    </div>
  );
}
