/* ============================================================
   Ambient room — «воздух помещения».
   Не поток шума, а почти пустая комната с редкими событиями:
   гул здания на грани слышимости + мягкие всплески
   (далёкая улица, вентиляция, отблеск по стеклу).
   Без нот, ритма и мелодии. Работает как белый шум
   по ненавязчивости — но им не является.
   ============================================================ */

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let room: GainNode | null = null;
let built = false;
type Level = 0 | 1 | 2 | 3;
const LEVEL_GAIN: Record<Level, number> = { 0: 0, 1: 0.09, 2: 0.17, 3: 0.5 };
let level: Level = 2; // по умолчанию — «2 волны»: ровно тот тихий уровень
let duck = 1;     // 0..1 множитель «глубины комнаты»
let warmupHooked = false;

const STORE = "bloom_ambient_v1";

function loadState(): Level {
  try {
    const raw = localStorage.getItem(STORE);
    if (raw) {
      const d = JSON.parse(raw) as { level?: number; on?: boolean; vol?: number };
      if (typeof d.level === "number") return Math.min(3, Math.max(0, Math.round(d.level))) as Level;
      // миграция со старого профиля { on, vol }
      if (typeof d.on === "boolean") {
        if (!d.on) return 0;
        return (d.vol ?? 0.22) > 0.6 ? 3 : (d.vol ?? 0.22) > 0.05 ? 2 : 1;
      }
    }
  } catch { /* ignore */ }
  return 2;
}

function saveState() {
  try { localStorage.setItem(STORE, JSON.stringify({ level })); } catch { /* ignore */ }
}

/* ——— шумовые буферы ——— */

function fillPink(data: Float32Array) {
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < data.length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.969 * b2 + white * 0.153852;
    b3 = 0.8665 * b3 + white * 0.3104856;
    b4 = 0.55 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.016898;
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
    b6 = white * 0.115926;
  }
}

function fillBrown(data: Float32Array) {
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.5;
  }
}

let pinkBuf: AudioBuffer | null = null;

function noiseBuffer(kind: "pink" | "brown", seconds: number): AudioBuffer {
  const ac = ctx!;
  const buf = ac.createBuffer(1, Math.floor(ac.sampleRate * seconds), ac.sampleRate);
  const data = buf.getChannelData(0);
  if (kind === "pink") fillPink(data); else fillBrown(data);
  return buf;
}

function lfo(target: AudioParam, rate: number, depth: number) {
  const ac = ctx!;
  const osc = ac.createOscillator();
  osc.frequency.value = rate;
  const g = ac.createGain();
  g.gain.value = depth;
  osc.connect(g).connect(target);
  osc.start();
}

/* ——— слои комнаты ——— */

function buildBed() {
  const ac = ctx!;
  // давление воздуха: коричневый шум, почти всё срезано
  const src = ac.createBufferSource();
  src.buffer = noiseBuffer("brown", 6);
  src.loop = true;
  const lp = ac.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 180;
  lp.Q.value = 0.4;
  const g = ac.createGain();
  g.gain.value = 0.085;
  src.connect(lp).connect(g).connect(room!);
  src.start();
  lfo(lp.frequency, 0.02, 25);

  // гул оборудования здания — синус на грани восприятия, с дрейфом
  const hum = ac.createOscillator();
  hum.type = "sine";
  hum.frequency.value = 58;
  const hg = ac.createGain();
  hg.gain.value = 0.022;
  hum.connect(hg).connect(room!);
  hum.start();
  lfo(hum.frequency, 0.013, 0.6);
}

type SwellKind = "street" | "vent" | "glass";

const SWELLS: Record<SwellKind, { dur: [number, number]; peak: number; f: number; q: number; type: BiquadFilterType; pan: number }> = {
  // далеко проехала машина / дунул ветер — мягкая широкая вспышка
  street: { dur: [5, 10], peak: 0.22, f: 480, q: 0.8, type: "bandpass", pan: 0.5 },
  // вентиляция дёрнулась — короче и уже
  vent:   { dur: [3, 6], peak: 0.15, f: 300, q: 2.2, type: "bandpass", pan: 0.4 },
  // еле слышный отблеск по стеклу — редкий и светлый
  glass:  { dur: [2, 4], peak: 0.05, f: 5200, q: 1.4, type: "highpass", pan: 0.6 },
};

function spawnSwell(kind: SwellKind) {
  const ac = ctx!;
  if (ac.state !== "running" || !pinkBuf) return;
  const s = SWELLS[kind];
  const dur = s.dur[0] + Math.random() * (s.dur[1] - s.dur[0]);
  const t = ac.currentTime;

  const src = ac.createBufferSource();
  src.buffer = pinkBuf;
  src.playbackRate.value = 0.85 + Math.random() * 0.3;
  const flt = ac.createBiquadFilter();
  flt.type = s.type;
  flt.frequency.value = s.f * (0.9 + Math.random() * 0.25);
  flt.Q.value = s.q;
  const g = ac.createGain();
  const p = ac.createStereoPanner();
  p.pan.value = (Math.random() * 2 - 1) * s.pan;

  // огибающая: медленный подъём (≈45% длительности) и растворение
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(s.peak * (0.7 + Math.random() * 0.3), t + dur * 0.45);
  g.gain.setTargetAtTime(0.0001, t + dur * 0.45, dur * 0.22);

  src.connect(flt).connect(g).connect(p).connect(room!);
  src.start(t);
  src.stop(t + dur + 2);
}

function scheduleSwells() {
  const roll = Math.random();
  spawnSwell(roll < 0.45 ? "street" : roll < 0.85 ? "vent" : "glass");
  const next =
    roll < 0.45 ? 12000 + Math.random() * 24000 :
    roll < 0.85 ? 18000 + Math.random() * 40000 :
    45000 + Math.random() * 75000;
  window.setTimeout(scheduleSwells, next);
}

function build() {
  const ac = ctx!;
  master = ac.createGain();
  master.gain.value = 0;
  master.connect(ac.destination);

  room = ac.createGain();
  room.gain.value = 1;
  room.connect(master);

  pinkBuf = noiseBuffer("pink", 8);
  buildBed();

  // первое событие — не сразу: комната сначала должна «простыть»
  window.setTimeout(scheduleSwells, 9000);

  document.addEventListener("visibilitychange", () => {
    if (!ctx || level === 0) return;
    if (document.hidden) ctx.suspend().catch(() => {});
    else if (duck > 0.05) ctx.resume().catch(() => {});
  });

  built = true;
}

function targetGain(): number {
  if (level === 0 || duck <= 0.02) return 0;
  return LEVEL_GAIN[level] * duck;
}

function applyGain(fade = 0.8) {
  if (!master || !ctx) return;
  master.gain.setTargetAtTime(targetGain(), ctx.currentTime, fade / 3);
}

function ensureCtx(): boolean {
  if (ctx) return true;
  const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return false;
  ctx = new Ctor();
  return true;
}

/* ——— public API ——— */



export function ambientLevel(): Level {
  return level;
}

/** Цикл уровней: 2 → 3 → 0 (крестик) → 1 → 2 … Вызывать из клика. */
export function cycleAmbient(): Level {
  const next = ({ 0: 1, 1: 2, 2: 3, 3: 0 } as Record<Level, Level>)[level];
  level = next;
  if (next > 0) {
    if (ensureCtx()) {
      if (!built) build();
      ctx!.resume().catch(() => {});
    }
    hookWarmup();
  }
  applyGain();
  saveState();
  return next;
}

/** «Глубина комнаты»: 0 — тишина (assessment), 0.3 — страница со своими звуками, 1 — полная. */
export function duckAmbient(level: number) {
  const l = Math.min(1, Math.max(0, level));
  if (Math.abs(duck - l) < 0.01) return;
  duck = l;
  applyGain(1.2);
  if (ctx && level > 0) {
    if (l <= 0.02) ctx.suspend().catch(() => {});
    else ctx.resume().catch(() => {});
  }
}

/** Если комната включена — поднимаем звук после первого жеста (политика autoplay). */
function hookWarmup() {
  if (warmupHooked || level === 0) return;
  warmupHooked = true;
  const start = () => {
    window.removeEventListener("pointerdown", start);
    window.removeEventListener("keydown", start);
    if (level === 0) return;
    if (ensureCtx()) {
      if (!built) build();
      ctx!.resume().catch(() => {});
      applyGain(1.5);
    }
  };
  window.addEventListener("pointerdown", start);
  window.addEventListener("keydown", start);
}

/* профиль при загрузке: по умолчанию комната дышит (ждём первый жест) */
{
  level = loadState();
  if (level > 0) hookWarmup();
}
