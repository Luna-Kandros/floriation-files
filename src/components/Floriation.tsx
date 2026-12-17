import { useId, type CSSProperties } from "react";

type Shape = { n: number; len: number; wid: number; layers?: number; tip?: "p" | "r"; center?: number; twist?: number };

const SHAPES: Record<string, Shape> = {
  daisy: { n: 14, len: 44, wid: 7, tip: "r", center: 9 },
  rose: { n: 5, len: 30, wid: 16, tip: "r", layers: 4, twist: 28, center: 3 },
  lily: { n: 6, len: 46, wid: 11, tip: "p", layers: 2, twist: 30, center: 3 },
  poppy: { n: 4, len: 38, wid: 26, tip: "r", layers: 2, twist: 45, center: 7 },
  iris: { n: 6, len: 42, wid: 16, tip: "r", layers: 2, twist: 60, center: 3 },
  sunflower: { n: 22, len: 44, wid: 7, tip: "p", layers: 2, twist: 8, center: 15 },
  fmn: { n: 5, len: 28, wid: 16, tip: "r", center: 5 },
  marigold: { n: 16, len: 38, wid: 11, tip: "r", layers: 3, twist: 11, center: 4 },
  camellia: { n: 8, len: 36, wid: 15, tip: "r", layers: 3, twist: 22, center: 5 },
  laurel: { n: 8, len: 46, wid: 9, tip: "p", center: 2 },
  thistle: { n: 26, len: 40, wid: 3, tip: "p", layers: 2, twist: 7, center: 10 },
  hyacinth: { n: 6, len: 30, wid: 10, tip: "p", layers: 3, twist: 20, center: 2 },
  windflower: { n: 6, len: 42, wid: 19, tip: "r", center: 6 },
  orchid: { n: 5, len: 42, wid: 17, tip: "r", layers: 2, twist: 36, center: 4 },
  periwinkle: { n: 5, len: 40, wid: 15, tip: "p", layers: 2, twist: 36, center: 4 },
  cactus: { n: 18, len: 40, wid: 6, tip: "p", layers: 2, twist: 10, center: 8 },
  lotus: { n: 8, len: 40, wid: 18, tip: "p", layers: 2, twist: 22, center: 5 },
  bell: { n: 5, len: 34, wid: 20, tip: "r", layers: 2, twist: 36, center: 5 },
  violet: { n: 5, len: 28, wid: 20, tip: "r", layers: 2, twist: 50, center: 4 },
  clover: { n: 9, len: 22, wid: 18, tip: "r", layers: 2, twist: 14, center: 3 },
  puff: { n: 18, len: 36, wid: 2, tip: "p", center: 6 },
  tulip: { n: 6, len: 38, wid: 14, tip: "p", layers: 2, twist: 18, center: 4 },
  star: { n: 10, len: 30, wid: 6, tip: "p", center: 4 },
  drop: { n: 6, len: 26, wid: 12, tip: "p", layers: 2, twist: 26, center: 3 },
  spider: { n: 12, len: 48, wid: 3, tip: "p", twist: 10, center: 5 },
  spike: { n: 10, len: 24, wid: 5, layers: 3, twist: 9, center: 3 },
  herb: { n: 8, len: 40, wid: 6, tip: "p", center: 2 },
};

/** flower id → shape key */
const ALIAS: Record<string, string> = {
  whitelotus: "lotus", pinklotus: "lotus",
  ashpoppy: "poppy",
  blackiris: "iris", whiteiris: "iris",
  wildrose: "rose", hellebore: "rose", whitepeony: "rose",
  mountainsage: "herb", greysage: "herb", clarysage: "herb", wormwood: "herb", ivy: "herb", thyme: "herb",
  snowdrop: "drop", lilyvalley: "drop",
  jasmine: "star", chicory: "star",
  lavender: "spike", lilac: "hyacinth", heather: "hyacinth",
  belladonna: "bell", datura: "bell",
  whiteclover: "clover",
  dandelion: "puff",
  blacktulip: "tulip",
  spiderlily: "spider",
  burdock: "thistle",
  cornflower: "daisy", immortelle: "daisy", violet: "violet",
};

function petal(L: number, W: number, tip: "p" | "r") {
  if (tip === "p")
    return `M0 0 C ${-W} ${-L * 0.35} ${-W * 0.7} ${-L * 0.8} 0 ${-L} C ${W * 0.7} ${-L * 0.8} ${W} ${-L * 0.35} 0 0Z`;
  return `M0 0 C ${-W * 1.1} ${-L * 0.15} ${-W * 1.25} ${-L * 0.95} 0 ${-L} C ${W * 1.25} ${-L * 0.95} ${W * 1.1} ${-L * 0.15} 0 0Z`;
}

type Props = { kind?: string; color?: string; size?: number | string; className?: string; style?: CSSProperties; float?: boolean; strength?: number };

/** Soft glowing, semi-transparent flower of light. Pure SVG, no residue. */
export function Floriation({ kind = "lily", color = "#c9a8ff", size = 120, className = "", style, float = false, strength = 1 }: Props) {
  const id = useId().replace(/:/g, "");
  const s = SHAPES[ALIAS[kind] ?? kind] ?? SHAPES.lily;
  const layers = s.layers ?? 1;
  const d = petal(s.len, s.wid, s.tip ?? "p");
  const petals = [];
  for (let l = 0; l < layers; l++) {
    const sc = 1 - l * 0.28;
    for (let i = 0; i < s.n; i++) {
      petals.push(
        <path key={`${l}-${i}`} d={d} transform={`rotate(${(i * 360) / s.n + (l * 180) / s.n}) scale(${sc})`} fill={`url(#g${id})`} stroke={color} strokeOpacity={0.65 * strength} strokeWidth={0.6} />
      );
    }
  }
  return (
    <svg viewBox="-60 -60 120 120" width={size} height={size} className={(float ? "floriation-float " : "") + className} style={{ mixBlendMode: "screen", overflow: "visible", ...style }} aria-hidden>
      <defs>
        <radialGradient id={`g${id}`} cx="0" cy="0" r="50" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={color} stopOpacity={0.03 * strength} />
          <stop offset="0.55" stopColor={color} stopOpacity={0.18 * strength} />
          <stop offset="1" stopColor={color} stopOpacity={0.42 * strength} />
        </radialGradient>
        <filter id={`f${id}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter={`url(#f${id})`}>
        {petals}
        <circle r={(s.center ?? 4) + 6} fill={color} opacity={0.12 * strength} />
        <circle r={s.center ?? 4} fill={color} opacity={0.55 * strength} />
        <circle r={Math.max(1.5, (s.center ?? 4) / 3)} fill="#fff" opacity={0.9 * strength} />
      </g>
    </svg>
  );
}
