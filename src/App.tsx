import { useEffect, useState, type ComponentType, type FormEvent } from "react";
import { useHash } from "./router";
import { currentEra, eraHref } from "./era";
import { Floriation } from "./components/Floriation";
import { siteById, type Site } from "./data/sites";
import { ArchiveBar, ArchiveFooter, CaptureFoot, Dock, Veil } from "./components/Frame";
import Hub from "./pages/Hub";
import Setting from "./pages/Setting";
import FloriationPage from "./pages/FloriationPage";
import People from "./pages/People";
import FlowersPage from "./pages/FlowersPage";
import Wire from "./pages/Wire";
import Vault from "./pages/Vault";
import QuietHorizon from "./pages/QuietHorizon";
import LivingMirror from "./sites/LivingMirror";
import { Protocol25, GenIV25, Factions25, Files25 } from "./pages/Era3";
import Blackthorn from "./sites/Blackthorn";
import Asklepios from "./sites/Asklepios";
import OpenRoot from "./sites/OpenRoot";
import Hyacinth from "./sites/Hyacinth";
import ClearMind from "./sites/ClearMind";
import MotherRoot from "./sites/MotherRoot";
import AshenVow from "./sites/AshenVow";
import Seraphina from "./sites/Seraphina";
import Bnbc from "./sites/Bnbc";
import Schools from "./sites/Schools";
import Harlow from "./sites/Harlow";
import Media from "./sites/Media";
import City from "./sites/City";
import Petals from "./sites/Petals";
import TigersEye from "./sites/TigersEye";

/** Era-3 access gate: a plain credential prompt — no accounts. The session stays open per tab. */
const GATE_KEY = "era25-gate";
function Gate25({ onPass }: { onPass: () => void }) {
  const [login, setLogin] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (login.trim() === "admin" && pw === "Windflower") onPass();
    else setErr(true);
  };
  return (
    <div className="fixed inset-0 z-[300] grid place-items-center overflow-auto bg-[#0a1017] p-4">
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(800px 480px at 50% -10%, rgba(127,229,200,0.10), transparent 60%)" }} />
      <Floriation kind="windflower" color="#7fe5c8" size={300} float className="pointer-events-none absolute -right-10 top-6 opacity-30" />
      <form onSubmit={submit} className="relative w-full max-w-md rounded-[28px] border border-white/12 bg-white/[0.04] p-8">
        <div className="mono-label flex items-center gap-3 text-[#7fe5c8]"><span className="h-px w-8 bg-[#7fe5c8]/60" />era III · 2025 · access</div>
        <h1 className="mt-4 font-fraunces text-5xl font-light leading-none">Sealed layer.</h1>
        <p className="mt-4 leading-relaxed text-white/65">This layer of the archive is not open yet. Enter the staff credentials to continue.</p>
        <label htmlFor="gate-login" className="mono-label mt-7 block text-[10px] text-white/45">login</label>
        <input id="gate-login" value={login} onChange={(e) => { setLogin(e.target.value); setErr(false); }} autoComplete="username" className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 font-mono2 text-sm outline-none focus:border-[#7fe5c8]" />
        <label htmlFor="gate-pw" className="mono-label mt-4 block text-[10px] text-white/45">password</label>
        <input id="gate-pw" type="password" value={pw} onChange={(e) => { setPw(e.target.value); setErr(false); }} autoComplete="current-password" className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 font-mono2 text-sm outline-none focus:border-[#7fe5c8]" />
        <button type="submit" className="mt-6 w-full rounded-full bg-[#7fe5c8] px-6 py-3 text-sm font-semibold text-[#0a1017] transition hover:brightness-110">Enter</button>
        {err ? <p role="alert" className="mt-4 rounded-xl border border-[#ff5d73]/40 bg-[#ff5d73]/10 px-4 py-2.5 text-sm text-[#ffb3c0]">Access denied. Check the login and password.</p> : null}
        <a href={eraHref("2012")} className="mono-label mt-6 inline-block text-[10px] text-white/45 no-underline hover:text-white">← back to the rift era · 2012</a>
      </form>
    </div>
  );
}

const SITE_PAGES: Record<string, ComponentType> = {
  asklepios: Asklepios,
  openroot: OpenRoot,
  hyacinth: Hyacinth,
  clearmind: ClearMind,
  motherroot: MotherRoot,
  ashenvow: AshenVow,
  seraphina: Seraphina,
  bnbc: Bnbc,
  schools: Schools,
  harlow: Harlow,
  media: Media,
  city: City,
  petals: Petals,
  tigerseye: TigersEye,
};

const PAGES: Record<string, { C: ComponentType; title: string }> = {
  "/": { C: Hub, title: "The Floriation Files" },
  "/setting": { C: Setting, title: "The Setting · The Floriation Files" },
  "/floriation": { C: FloriationPage, title: "How Floriation Works · The Floriation Files" },
  "/people": { C: People, title: "People Index · The Floriation Files" },
  "/flowers": { C: FlowersPage, title: "Language of Flowers · The Floriation Files" },
  "/wire": { C: Wire, title: "The Wire · The Floriation Files" },
  "/vault": { C: Vault, title: "The Staff Room · The Floriation Files" },
};

const PAGES25: Record<string, { C: ComponentType; title: string }> = {
  "/": { C: QuietHorizon, title: "The Quiet Horizon · 2025 · The Floriation Files" },
  "/protocol": { C: Protocol25, title: "The Protocol · 2025 · The Floriation Files" },
  "/gen4": { C: GenIV25, title: "Gen IV · 2025 · The Floriation Files" },
  "/factions": { C: Factions25, title: "Factions · 2025 · The Floriation Files" },
  "/files": { C: Files25, title: "Files · 2025 · The Floriation Files" },
  "/living-mirror": { C: LivingMirror, title: "Living Mirror · 2025 · The Floriation Files" },
  "/blackthorn": { C: Blackthorn, title: "Blackthorn · 2025 · The Floriation Files" },
};

const siteFor = (h: string): Site | undefined => (h.startsWith("/s/") ? siteById(h.slice(3).split("/")[0]) : undefined);

export default function App() {
  const hash = useHash();
  const [shown, setShown] = useState(hash);
  const [veil, setVeil] = useState<{ p: "idle" | "in" | "out"; site?: Site }>({ p: "idle" });
  const [gateOk, setGateOk] = useState(() => {
    try { return sessionStorage.getItem(GATE_KEY) === "1"; } catch { return false; }
  });

  useEffect(() => {
    if (hash === shown) return;
    const from = siteFor(shown);
    const to = siteFor(hash);
    // internal site navigation (sub-pages of one capture): swap in place, no veil
    if (from && to && from.id === to.id) {
      setShown(hash);
      window.scrollTo(0, 0);
      return;
    }
    const target = siteFor(hash);
    setVeil({ p: "in", site: target });
    const t1 = window.setTimeout(() => {
      setShown(hash);
      window.scrollTo(0, 0);
      setVeil({ p: "out", site: target });
    }, 420);
    const t2 = window.setTimeout(() => setVeil({ p: "idle" }), 880);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [hash]);

  const era = currentEra();
  const site = era === "2012" ? siteFor(shown) : undefined;
  const SiteC = site ? SITE_PAGES[site.id] : undefined;
  const page = era === "2025" ? PAGES25[shown] ?? PAGES25["/"] : PAGES[shown] ?? PAGES["/"];

  useEffect(() => {
    if (era === "2025" && !gateOk) { document.title = "Restricted layer · The Floriation Files"; return; }
    document.title = site ? `${site.name} — captured · The Floriation Files` : page.title;
  }, [site, page, era, gateOk]);

  if (era === "2025" && !gateOk) {
    return <Gate25 onPass={() => { try { sessionStorage.setItem(GATE_KEY, "1"); } catch { /* private mode — in-memory only */ } setGateOk(true); }} />;
  }

  return (
    <div className={`grain min-h-screen ${era === "2025" ? "bg-[#0a1017] text-[#e7f2ef]" : "bg-[#0b0716] text-[#ece6ff]"}`}>
      <ArchiveBar site={site} path={shown} />
      <div key={shown}>
        {site && SiteC ? (
          <>
            <SiteC />
            <CaptureFoot site={site} />
          </>
        ) : (
          <>
            <page.C />
            <ArchiveFooter />
          </>
        )}
      </div>
      <Dock currentId={site?.id} />
      <Veil p={veil.p} site={veil.site} />
    </div>
  );
}
