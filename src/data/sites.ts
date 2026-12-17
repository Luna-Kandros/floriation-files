export type Veil = "wipe" | "wipeV" | "rise" | "iris" | "slash" | "arch" | "diamond" | "vine" | "steps";

export type Site = {
  id: string;
  no: number;
  name: string;
  kind: string;
  blurb: string;
  url: string;
  color: string;
  glyph: string;
  lens: string[];
  pos: [number, number];
  veil: Veil;
  lp?: "top";
  vbg: string;
  vfg: string;
  note: string;
};

export const SITES: Site[] = [
  { id: "asklepios", no: 8, name: "Asklepios Institute", kind: "Pharma & research", blurb: "The institute that turned public fear into a prescription.", url: "www.asklepios-institute.ch", color: "#3fd2c2", glyph: "⚗", lens: ["medical", "academic"], pos: [20, 20], veil: "wipeV", vbg: "#e8f7f6", vfg: "#0b3b3a", note: "He set out to create a cure for his own affliction. And what did it turn into?" },
  { id: "openroot", no: 9, name: "Open Root Center", kind: "Therapy & community", blurb: "A rented townhouse where nobody is a case number.", url: "www.openroot.org", color: "#f0a23e", glyph: "❦", lens: ["medical", "academic"], pos: [66, 40], veil: "iris", vbg: "#f0a23e", vfg: "#2b1608", note: "From a little girl who believed in a true pairing — to the organizer of a psychotherapy center. She truly believes in what she does." },
  { id: "hyacinth", no: 10, name: "Hyacinth League", kind: "Civil rights", blurb: "The lawyers forcing the quiet precedents, one binder at a time.", url: "www.hyacinthleague.org", color: "#a06bf7", glyph: "⚖", lens: ["legal"], pos: [76, 18], lp: "top", veil: "wipe", vbg: "#5a2bc0", vfg: "#ffffff", note: "Largest legal advocacy movement of 2012. No statute either way yet — every case is a draft of the law." },
  { id: "clearmind", no: 11, name: "Clear Mind Coalition", kind: "Advocacy & pressure", blurb: "The loud conscience of the frightened majority.", url: "www.clearmindcoalition.com", color: "#6f9fe0", glyph: "▲", lens: ["media", "legal"], pos: [9, 40], veil: "slash", vbg: "#d3202e", vfg: "#ffffff", note: "What will you do — support the new government while the country slides into dystopia? Or do everything to stop it?" },
  { id: "motherroot", no: 12, name: "Church of the Mother Stem", kind: "Faith & shelter", blurb: "Green roofs, warm kettles, and no forms to fill.", url: "www.motherstem.church", color: "#5fc06c", glyph: "❧", lens: ["spiritual", "underground"], pos: [89, 73], veil: "vine", vbg: "#12351f", vfg: "#f4e3b0", note: "For those who truly want to flower." },
  { id: "ashenvow", no: 13, name: "Order of the Ashen Vow", kind: "Ascetic order", blurb: "The garden is the grave; the mind is a temple.", url: "www.ashenvow.net", color: "#c4c9d4", glyph: "∅", lens: ["spiritual"], pos: [8, 70], veil: "rise", vbg: "#101010", vfg: "#d8d8d8", note: "They remind you of monks, somehow. Are they really so wrong?" },
  { id: "seraphina", no: 14, name: "Seraphina", kind: "Private retreats", blurb: "The door is always open to the tired. Contribution negotiable.", url: "www.seraphina-retreats.com", color: "#e8a2b0", glyph: "☾", lens: ["spiritual", "underground"], pos: [30, 76], veil: "arch", vbg: "#3a1d33", vfg: "#f2c9b8", note: "In the end, someone was going to do it. You are simply jealous that it was not you." },
  { id: "bnbc", no: 15, name: "BNBC", kind: "Government commission", blurb: "The law, written in pencil, in real time.", url: "www.bnbc.gov", color: "#b8b04f", glyph: "§", lens: ["legal", "civic"], pos: [38, 10], veil: "steps", vbg: "#dfe5dc", vfg: "#1b2a3a", note: "Neurosafety and bioethics — that is what it is called now. Dull to read, but the whole world is bureaucracy; learn to speak their language." },
  { id: "schools", no: 16, name: "Schools Portal", kind: "Education system", blurb: "Protocol 4-A: when a student floriates in your classroom. Step one — breathe.", url: "www.schools-portal.gov/floriation-in-schools", color: "#d9a13b", glyph: "✎", lens: ["civic", "academic"], pos: [86, 30], veil: "steps", vbg: "#f5ead2", vfg: "#4a3416", note: "When a small child first floriated, the adults had to write manuals, and the children got one more reason to show off or end up isolated. It was never about the floriation." },
  { id: "harlow", no: 17, name: "Harlow Falls", kind: "The town", blurb: "The small sky where the storm is being weathered.", url: "www.harlowfalls-town.org", color: "#7fa3dd", glyph: "⌂", lens: ["civic"], pos: [72, 58], veil: "iris", vbg: "#cfe3f5", vfg: "#19364f", note: "Some say small towns are quieter. Let us hope so." },
  { id: "media", no: 19, name: "FloriationWatch", kind: "Airwaves & feeds", blurb: "The panic, monetized with charm.", url: "www.floriationwatch.tv", color: "#ef5fa7", glyph: "✶", lens: ["media"], pos: [28, 46], veil: "slash", vbg: "#ef5fa7", vfg: "#12001a", note: "Viral clips, talk shows, paid spokespeople." },
  { id: "city", no: 20, name: "The City", kind: "Civic machine", blurb: "Permits, hazard clauses, and quiet monitoring.", url: "www.city.gov/neuro-services", color: "#9aa8ba", glyph: "◈", lens: ["civic", "legal"], pos: [50, 25], veil: "wipe", vbg: "#27313f", vfg: "#dde6f0", note: "Keep your reputation above the required threshold, and your life will be pleasantly dull." },
  { id: "petals", no: 21, name: "Petals & Curls", kind: "The magazine that flowered first", blurb: "Quizzes, horoscopes and petal astrology for the office age.", url: "www.petalsandcurls.com", color: "#e77bff", glyph: "✿", lens: ["media"], pos: [48, 50], veil: "iris", vbg: "#ff7bd0", vfg: "#2a0640", note: "Pop floriography. Dismissed by neurobiologists. Read by everyone." },
  { id: "tigerseye", no: 22, name: "Tiger's Eye", kind: "Esoteric shop", blurb: "Crystals in the window. Incense in the air.", url: "www.tigerseye-crystals.com", color: "#e0a82e", glyph: "◉", lens: ["underground", "spiritual"], pos: [45, 78], veil: "diamond", vbg: "#142230", vfg: "#e0a82e", note: "Does anyone still believe in the language of stones? Tiger's eye symbolizes strength, courage, protection, and financial luck." },
];

export type EdgeType = "conflict" | "funds" | "ally" | "oversight";
export type Edge = { a: string; b: string; type: EdgeType; label: string; bend?: number };

export const EDGES: Edge[] = [
  { a: "asklepios", b: "openroot", type: "conflict", label: "pills vs. therapy" },
  { a: "ashenvow", b: "openroot", type: "conflict", label: "doctrinal hostility" },
  { a: "hyacinth", b: "clearmind", type: "conflict", label: "lawsuits vs. bans" },
  { a: "motherroot", b: "asklepios", type: "conflict", label: "'spiritual poisoning'", bend: -0.3 },
  { a: "asklepios", b: "media", type: "funds", label: "pharma ad money" },
  { a: "clearmind", b: "media", type: "funds", label: "paid spokespeople" },
  { a: "bnbc", b: "asklepios", type: "oversight", label: "IRB monitoring" },
  { a: "bnbc", b: "motherroot", type: "oversight", label: "investigates", bend: 0.25 },
  { a: "bnbc", b: "seraphina", type: "oversight", label: "investigates" },
  { a: "city", b: "bnbc", type: "oversight", label: "advice & rules" },
  { a: "schools", b: "harlow", type: "ally", label: "the town and its schools" },
  { a: "schools", b: "openroot", type: "ally", label: "referral protocols" },
  { a: "schools", b: "clearmind", type: "conflict", label: "parent committees" },
  { a: "petals", b: "media", type: "ally", label: "glossy gossip" },
  { a: "petals", b: "openroot", type: "conflict", label: "lifts & vulgarizes theory" },
  { a: "tigerseye", b: "openroot", type: "ally", label: "quiet referrals" },
  { a: "clearmind", b: "ashenvow", type: "ally", label: "shared rhetoric" },
];

export const EDGE_STYLE: Record<EdgeType, { color: string; dash: string; name: string }> = {
  conflict: { color: "#ff5d73", dash: "5 4", name: "Conflict" },
  funds: { color: "#ffc857", dash: "1 5", name: "Money" },
  ally: { color: "#7be3a1", dash: "0", name: "Alliance" },
  oversight: { color: "#7de3ff", dash: "10 3 2 3", name: "Oversight" },
};

export const siteById = (id: string) => SITES.find((s) => s.id === id);
