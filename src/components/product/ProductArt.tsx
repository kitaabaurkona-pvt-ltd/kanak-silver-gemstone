/* eslint-disable react-hooks/static-components -- pure, stateless SVG helpers; the root is memoised so they never remount needlessly */
import { memo, useId } from "react";
import type { Category, Metal, Motif } from "@/lib/types";

/**
 * Illustrated placeholder renders for products that don't have photos yet.
 * Swap in real photography by filling `images` on the product (Supabase `products.images`).
 */

type ArtProps = {
  category: Category;
  motif: Motif;
  metal: Metal;
  gemColor: string;
  gemstone: string;
  view?: number;
  className?: string;
  uid: string;
};

const METALS: Record<Metal, [string, string, string]> = {
  "Sterling Silver": ["#FBFCFD", "#C5CAD1", "#858C96"],
  "Rose Gold Plated": ["#FCE7DE", "#DFA38E", "#A2604F"],
  "Gold Plated": ["#FFF3CF", "#E0B95C", "#A2761F"],
  "Oxidised Silver": ["#D4D6D9", "#7E838A", "#43474D"],
};

const cos = (a: number) => Math.round(Math.cos(a) * 1e5) / 1e5;
const sin = (a: number) => Math.round(Math.sin(a) * 1e5) / 1e5;

function mix(hex: string, amt: number, to = "#ffffff") {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const a = p(hex);
  const b = p(to);
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * amt)).join(",")})`;
}

function ProductArt({ category, motif, metal, gemColor, gemstone, view = 0, className, uid }: ArtProps) {
  const instance = useId();
  const id = (uid + instance).replace(/[^a-zA-Z0-9]/g, "");
  const m = METALS[metal];
  const isPearl = gemstone === "Pearl";
  const isEye = gemstone === "Evil Eye Enamel" || motif === "evil-eye";
  const noGem = gemstone === "None";
  const bgA = view === 2 ? "#EEF0F4" : mix(gemColor === "#E5E7EB" ? "#D9C7B0" : gemColor, view === 1 ? 0.9 : 0.86, "#FBF7F2");
  const bgB = view === 2 ? "#DDE1E8" : mix(gemColor === "#E5E7EB" ? "#D9C7B0" : gemColor, 0.72, "#F1E8DE");
  const metalUrl = `url(#m${id})`;

  const Gem = ({ cx, cy, r, shape = "round" }: { cx: number; cy: number; r: number; shape?: "round" | "pear" | "heart" | "cushion" }) => {
    if (noGem) return <circle cx={cx} cy={cy} r={r * 0.9} fill={metalUrl} stroke={m[2]} strokeWidth={1} />;
    if (isPearl) return <circle cx={cx} cy={cy} r={r} fill={`url(#p${id})`} stroke="#d6cbbd" strokeWidth={0.8} />;
    if (isEye && shape === "round") {
      return (
        <g>
          <circle cx={cx} cy={cy} r={r} fill="#1E4FB8" />
          <circle cx={cx} cy={cy} r={r * 0.7} fill="#F7F9FF" />
          <circle cx={cx} cy={cy} r={r * 0.48} fill="#5DB4F0" />
          <circle cx={cx} cy={cy} r={r * 0.25} fill="#0B0F1A" />
          <circle cx={cx - r * 0.3} cy={cy - r * 0.35} r={r * 0.12} fill="#fff" opacity={0.9} />
        </g>
      );
    }
    let d = "";
    if (shape === "pear") d = `M ${cx} ${cy - r * 1.35} C ${cx + r * 1.1} ${cy - r * 0.2}, ${cx + r} ${cy + r}, ${cx} ${cy + r} C ${cx - r} ${cy + r}, ${cx - r * 1.1} ${cy - r * 0.2}, ${cx} ${cy - r * 1.35} Z`;
    if (shape === "heart") d = `M ${cx} ${cy + r} C ${cx - r * 1.6} ${cy - r * 0.1}, ${cx - r * 0.8} ${cy - r * 1.3}, ${cx} ${cy - r * 0.45} C ${cx + r * 0.8} ${cy - r * 1.3}, ${cx + r * 1.6} ${cy - r * 0.1}, ${cx} ${cy + r} Z`;
    if (shape === "cushion") d = `M ${cx - r} ${cy - r * 0.6} Q ${cx - r} ${cy - r} ${cx - r * 0.6} ${cy - r} L ${cx + r * 0.6} ${cy - r} Q ${cx + r} ${cy - r} ${cx + r} ${cy - r * 0.6} L ${cx + r} ${cy + r * 0.6} Q ${cx + r} ${cy + r} ${cx + r * 0.6} ${cy + r} L ${cx - r * 0.6} ${cy + r} Q ${cx - r} ${cy + r} ${cx - r} ${cy + r * 0.6} Z`;
    const facets = Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return `M ${cx} ${cy} L ${cx + cos(a) * r * 0.95} ${cy + sin(a) * r * 0.95}`;
    }).join(" ");
    return (
      <g>
        {d ? <path d={d} fill={`url(#g${id})`} stroke={mix(gemColor, 0.2, "#000000")} strokeWidth={0.8} /> : <circle cx={cx} cy={cy} r={r} fill={`url(#g${id})`} stroke={mix(gemColor, 0.25, "#000000")} strokeWidth={0.8} />}
        <path d={facets} stroke="#fff" strokeOpacity={0.28} strokeWidth={0.8} />
        <polygon
          points={Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            return `${cx + cos(a) * r * 0.5},${cy + sin(a) * r * 0.5}`;
          }).join(" ")}
          fill="#fff"
          fillOpacity={0.12}
          stroke="#fff"
          strokeOpacity={0.35}
          strokeWidth={0.6}
        />
        <ellipse cx={cx - r * 0.35} cy={cy - r * 0.4} rx={r * 0.22} ry={r * 0.12} fill="#fff" opacity={0.75} transform={`rotate(-30 ${cx - r * 0.35} ${cy - r * 0.4})`} />
      </g>
    );
  };

  const Sparkle = ({ x, y, s = 8 }: { x: number; y: number; s?: number }) => (
    <path d={`M ${x} ${y - s} Q ${x} ${y} ${x + s} ${y} Q ${x} ${y} ${x} ${y + s} Q ${x} ${y} ${x - s} ${y} Q ${x} ${y} ${x} ${y - s} Z`} fill="#fff" opacity={0.95} />
  );

  const Prongs = ({ cx, cy, r }: { cx: number; cy: number; r: number }) => (
    <g stroke={metalUrl} strokeWidth={4} strokeLinecap="round">
      {[45, 135, 225, 315].map((a) => {
        const rad = (a * Math.PI) / 180;
        return <line key={a} x1={cx + cos(rad) * r * 0.85} y1={cy + sin(rad) * r * 0.85} x2={cx + cos(rad) * r * 1.12} y2={cy + sin(rad) * r * 1.12} />;
      })}
    </g>
  );

  const Halo = ({ cx, cy, r, n = 14, gr = 5 }: { cx: number; cy: number; r: number; n?: number; gr?: number }) => (
    <g>
      <circle cx={cx} cy={cy} r={r + gr} fill={metalUrl} />
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        return <circle key={i} cx={cx + cos(a) * r} cy={cy + sin(a) * r} r={gr} fill={`url(#z${id})`} stroke={m[2]} strokeWidth={0.5} />;
      })}
    </g>
  );

  const Flower = ({ cx, cy, r }: { cx: number; cy: number; r: number }) => (
    <g>
      {Array.from({ length: 5 }, (_, i) => {
        const a = (i / 5) * 360;
        return (
          <g key={i} transform={`rotate(${a} ${cx} ${cy})`}>
            <ellipse cx={cx} cy={cy - r * 0.62} rx={r * 0.42} ry={r * 0.6} fill={metalUrl} />
            <ellipse cx={cx} cy={cy - r * 0.62} rx={r * 0.3} ry={r * 0.46} fill={noGem ? metalUrl : `url(#g${id})`} />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={r * 0.3} fill={`url(#z${id})`} stroke={m[2]} strokeWidth={1} />
    </g>
  );

  const Butterfly = ({ cx, cy, r }: { cx: number; cy: number; r: number }) => (
    <g>
      {[-1, 1].map((s) => (
        <g key={s}>
          <ellipse cx={cx + s * r * 0.55} cy={cy - r * 0.3} rx={r * 0.55} ry={r * 0.45} fill={metalUrl} transform={`rotate(${s * 25} ${cx + s * r * 0.55} ${cy - r * 0.3})`} />
          <ellipse cx={cx + s * r * 0.55} cy={cy - r * 0.3} rx={r * 0.4} ry={r * 0.32} fill={`url(#g${id})`} transform={`rotate(${s * 25} ${cx + s * r * 0.55} ${cy - r * 0.3})`} />
          <ellipse cx={cx + s * r * 0.4} cy={cy + r * 0.35} rx={r * 0.35} ry={r * 0.3} fill={metalUrl} />
          <ellipse cx={cx + s * r * 0.4} cy={cy + r * 0.35} rx={r * 0.24} ry={r * 0.2} fill={`url(#g${id})`} />
        </g>
      ))}
      <rect x={cx - r * 0.08} y={cy - r * 0.6} width={r * 0.16} height={r * 1.3} rx={r * 0.08} fill={m[2]} />
    </g>
  );

  const Moon = ({ cx, cy, r }: { cx: number; cy: number; r: number }) => (
    <g>
      <path d={`M ${cx + r * 0.2} ${cy - r} A ${r} ${r} 0 1 0 ${cx + r * 0.2} ${cy + r} A ${r * 0.75} ${r * 0.75} 0 1 1 ${cx + r * 0.2} ${cy - r} Z`} fill={metalUrl} stroke={m[2]} strokeWidth={0.8} />
      <Gem cx={cx + r * 0.35} cy={cy} r={r * 0.34} />
    </g>
  );

  const Infinity_ = ({ cx, cy, r }: { cx: number; cy: number; r: number }) => (
    <g>
      <path
        d={`M ${cx} ${cy} C ${cx + r * 0.5} ${cy - r * 0.8}, ${cx + r * 1.5} ${cy - r * 0.8}, ${cx + r * 1.5} ${cy} C ${cx + r * 1.5} ${cy + r * 0.8}, ${cx + r * 0.5} ${cy + r * 0.8}, ${cx} ${cy} C ${cx - r * 0.5} ${cy - r * 0.8}, ${cx - r * 1.5} ${cy - r * 0.8}, ${cx - r * 1.5} ${cy} C ${cx - r * 1.5} ${cy + r * 0.8}, ${cx - r * 0.5} ${cy + r * 0.8}, ${cx} ${cy} Z`}
        fill="none"
        stroke={metalUrl}
        strokeWidth={r * 0.28}
      />
      {Array.from({ length: 10 }, (_, i) => {
        const t = (i / 10) * Math.PI * 2;
        const x = cx + sin(t) * r * 1.35 * (cos(t) >= 0 ? 1 : 1);
        const y = cy + sin(t) * cos(t) * r * 1.1;
        return <circle key={i} cx={x} cy={y} r={r * 0.09} fill={`url(#z${id})`} />;
      })}
    </g>
  );

  /** A pendant-style focal element used for pendants, sets, mangalsutras, earrings etc. */
  const Focal = ({ cx, cy, r }: { cx: number; cy: number; r: number }) => {
    switch (motif) {
      case "heart":
        return (
          <g>
            <Gem cx={cx} cy={cy} r={r * 1.15} shape="heart" />
          </g>
        );
      case "evil-eye":
        return (
          <g>
            <circle cx={cx} cy={cy} r={r * 1.12} fill={metalUrl} />
            <Gem cx={cx} cy={cy} r={r} />
          </g>
        );
      case "halo":
        return (
          <g>
            <Halo cx={cx} cy={cy} r={r * 1.05} n={16} gr={r * 0.15} />
            <Gem cx={cx} cy={cy} r={r * 0.78} shape="cushion" />
          </g>
        );
      case "floral":
        return <Flower cx={cx} cy={cy} r={r * 1.2} />;
      case "infinity":
        return <Infinity_ cx={cx} cy={cy} r={r * 0.8} />;
      case "moon":
        return <Moon cx={cx} cy={cy} r={r * 1.1} />;
      case "butterfly":
        return <Butterfly cx={cx} cy={cy} r={r * 1.2} />;
      case "plain":
        return (
          <g>
            <rect x={cx - r * 0.75} y={cy - r * 1.1} width={r * 1.5} height={r * 2.2} rx={r * 0.35} fill={metalUrl} stroke={m[2]} strokeWidth={1} />
            <rect x={cx - r * 0.55} y={cy - r * 0.9} width={r * 1.1} height={r * 1.8} rx={r * 0.25} fill="none" stroke="#fff" strokeOpacity={0.5} />
            {!noGem && <Gem cx={cx} cy={cy} r={r * 0.32} />}
          </g>
        );
      case "drop":
        return (
          <g>
            <path d={`M ${cx} ${cy - r * 1.55} C ${cx + r * 1.25} ${cy - r * 0.2}, ${cx + r * 1.15} ${cy + r * 1.15}, ${cx} ${cy + r * 1.15} C ${cx - r * 1.15} ${cy + r * 1.15}, ${cx - r * 1.25} ${cy - r * 0.2}, ${cx} ${cy - r * 1.55} Z`} fill={metalUrl} />
            {isPearl ? <circle cx={cx} cy={cy + r * 0.05} r={r * 0.95} fill={`url(#p${id})`} /> : <Gem cx={cx} cy={cy} r={r} shape="pear" />}
          </g>
        );
      default:
        return (
          <g>
            <Prongs cx={cx} cy={cy} r={r} />
            <Gem cx={cx} cy={cy} r={r} />
          </g>
        );
    }
  };

  const Chain = ({ d, w = 3 }: { d: string; w?: number }) => (
    <g>
      <path d={d} fill="none" stroke={m[2]} strokeWidth={w + 1} strokeLinecap="round" opacity={0.5} />
      <path d={d} fill="none" stroke={metalUrl} strokeWidth={w} strokeDasharray={`${w * 1.6} ${w * 0.6}`} strokeLinecap="round" />
    </g>
  );

  const Earring = ({ cx, cy }: { cx: number; cy: number }) => {
    switch (motif) {
      case "hoop":
        return (
          <g>
            <circle cx={cx} cy={cy + 20} r={52} fill="none" stroke={m[2]} strokeWidth={13} opacity={0.4} />
            <circle cx={cx} cy={cy + 20} r={52} fill="none" stroke={metalUrl} strokeWidth={11} />
            {Array.from({ length: 9 }, (_, i) => {
              const a = Math.PI * 0.15 + (i / 8) * Math.PI * 0.7;
              return <circle key={i} cx={cx + cos(a) * 52} cy={cy + 20 + sin(a) * 52} r={4.5} fill={`url(#${noGem ? "z" : "g"}${id})`} />;
            })}
          </g>
        );
      case "drop":
      case "evil-eye":
        return (
          <g>
            <circle cx={cx} cy={cy - 40} r={11} fill={metalUrl} />
            <circle cx={cx} cy={cy - 40} r={7} fill={`url(#z${id})`} />
            <line x1={cx} y1={cy - 30} x2={cx} y2={cy} stroke={metalUrl} strokeWidth={3} />
            <Focal cx={cx} cy={cy + 30} r={28} />
          </g>
        );
      case "jhumka":
        return (
          <g>
            <Flower cx={cx} cy={cy - 50} r={22} />
            <path d={`M ${cx - 10} ${cy - 25} Q ${cx - 50} ${cy + 15} ${cx - 48} ${cy + 45} L ${cx + 48} ${cy + 45} Q ${cx + 50} ${cy + 15} ${cx + 10} ${cy - 25} Z`} fill={metalUrl} stroke={m[2]} strokeWidth={1} />
            {Array.from({ length: 6 }, (_, i) => (
              <circle key={i} cx={cx - 30 + i * 12} cy={cy + 20} r={3.5} fill={m[2]} opacity={0.6} />
            ))}
            {Array.from({ length: 9 }, (_, i) => (
              <g key={i}>
                <line x1={cx - 44 + i * 11} y1={cy + 45} x2={cx - 44 + i * 11} y2={cy + 58} stroke={metalUrl} strokeWidth={1.5} />
                <circle cx={cx - 44 + i * 11} cy={cy + 62} r={4.5} fill={isPearl ? `url(#p${id})` : i % 2 ? `url(#g${id})` : metalUrl} />
              </g>
            ))}
          </g>
        );
      case "butterfly":
        return <Butterfly cx={cx} cy={cy} r={36} />;
      default:
        return (
          <g>
            <Prongs cx={cx} cy={cy} r={30} />
            <Gem cx={cx} cy={cy} r={30} />
          </g>
        );
    }
  };

  const Wrist = ({ ankle = false }: { ankle?: boolean }) => {
    const cx = 200,
      cy = 200,
      rx = 150,
      ry = 92;
    const pt = (t: number) => [cx + cos(t) * rx, cy + sin(t) * ry] as const;
    if (motif === "tennis" || (category === "bangles" && motif === "band")) {
      const thick = category === "bangles";
      return (
        <g>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={m[2]} strokeWidth={thick ? 30 : 16} opacity={0.35} />
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={metalUrl} strokeWidth={thick ? 26 : 13} />
          {Array.from({ length: thick ? 11 : 26 }, (_, i) => {
            const t = thick ? Math.PI * 0.12 + (i / 10) * Math.PI * 0.76 : (i / 26) * Math.PI * 2;
            const [x, y] = pt(t);
            const front = sin(t) > -0.2;
            return <Gem key={i} cx={x} cy={y} r={thick ? 8 : front ? 6.5 : 5} />;
          })}
        </g>
      );
    }
    if (motif === "moon") {
      return (
        <g>
          <path d={`M ${pt(Math.PI * 1.15)[0]} ${pt(Math.PI * 1.15)[1]} A ${rx} ${ry} 0 1 0 ${pt(Math.PI * 1.85)[0]} ${pt(Math.PI * 1.85)[1]}`} fill="none" stroke={metalUrl} strokeWidth={14} strokeLinecap="round" />
          <Moon cx={pt(Math.PI * 1.15)[0]} cy={pt(Math.PI * 1.15)[1]} r={22} />
          <Moon cx={pt(Math.PI * 1.85)[0]} cy={pt(Math.PI * 1.85)[1]} r={22} />
        </g>
      );
    }
    const heavy = motif === "plain";
    const d = `M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy}`;
    const charms = motif === "charm" ? 5 : motif === "beads" ? 13 : motif === "evil-eye" || motif === "butterfly" ? (ankle ? 5 : 1) : motif === "infinity" ? 1 : 0;
    return (
      <g>
        <Chain d={d} w={heavy ? 9 : 3.5} />
        {Array.from({ length: charms }, (_, i) => {
          const t = charms === 1 ? Math.PI / 2 : Math.PI * 0.15 + (i / (charms - 1)) * Math.PI * 0.7;
          const [x, y] = pt(t);
          if (motif === "beads")
            return (
              <g key={i}>
                <line x1={x} y1={y} x2={x} y2={y + 12} stroke={metalUrl} strokeWidth={1.5} />
                <circle cx={x} cy={y + 17} r={6} fill={metalUrl} stroke={m[2]} strokeWidth={0.6} />
                <line x1={x - 3} y1={y + 19} x2={x + 3} y2={y + 19} stroke={m[2]} strokeWidth={1} />
              </g>
            );
          if (motif === "charm") {
            const shapes = ["heart", "round", "moon", "pear", "round"] as const;
            const s = shapes[i];
            return (
              <g key={i}>
                <line x1={x} y1={y} x2={x} y2={y + 12} stroke={metalUrl} strokeWidth={1.5} />
                {s === "moon" ? <Moon cx={x} cy={y + 26} r={13} /> : <Gem cx={x} cy={y + 24} r={11} shape={s === "round" ? "round" : s} />}
              </g>
            );
          }
          if (motif === "infinity") return <Infinity_ key={i} cx={x} cy={y} r={26} />;
          if (motif === "butterfly") return <Butterfly key={i} cx={x} cy={y + 10} r={ankle ? 15 : 28} />;
          return (
            <g key={i}>
              <circle cx={x} cy={y + (ankle ? 14 : 0)} r={ankle ? 13 : 26} fill={metalUrl} />
              <Gem cx={x} cy={y + (ankle ? 14 : 0)} r={ankle ? 11 : 22} />
            </g>
          );
        })}
      </g>
    );
  };

  const Ring = () => {
    const cx = 200;
    const by = 250;
    const head = 188;
    return (
      <g>
        {/* back of band */}
        <path d={`M ${cx - 105} ${by} A 105 46 0 0 1 ${cx + 105} ${by}`} fill="none" stroke={m[2]} strokeWidth={14} opacity={0.75} />
        {/* front of band */}
        <path d={`M ${cx - 105} ${by} A 105 46 0 0 0 ${cx + 105} ${by}`} fill="none" stroke={metalUrl} strokeWidth={motif === "plain" ? 24 : 16} />
        <path d={`M ${cx - 100} ${by + 4} A 100 42 0 0 0 ${cx + 100} ${by + 4}`} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={2} />
        {motif === "band" ? (
          Array.from({ length: 11 }, (_, i) => {
            const t = Math.PI * 0.12 + (i / 10) * Math.PI * 0.76;
            return <Gem key={i} cx={cx + cos(t) * 105} cy={by + sin(t) * 46} r={7.5} />;
          })
        ) : motif === "plain" ? (
          <g>
            <ellipse cx={cx} cy={by + 40} rx={52} ry={34} fill={metalUrl} stroke={m[2]} strokeWidth={1.2} />
            <ellipse cx={cx} cy={by + 40} rx={40} ry={24} fill="none" stroke="#fff" strokeOpacity={0.6} />
            {!noGem && <Gem cx={cx} cy={by + 40} r={16} shape="cushion" />}
          </g>
        ) : (
          <g>
            <path d={`M ${cx - 26} ${by - 40} L ${cx - 12} ${head + 30} M ${cx + 26} ${by - 40} L ${cx + 12} ${head + 30}`} stroke={metalUrl} strokeWidth={6} strokeLinecap="round" />
            <Focal cx={cx} cy={head} r={34} />
          </g>
        )}
      </g>
    );
  };

  const Necklace = ({ beads = false, heavy = false, withFocal = true }: { beads?: boolean; heavy?: boolean; withFocal?: boolean }) => {
    const d = `M 40 20 Q 200 ${withFocal ? 330 : 380} 360 20`;
    return (
      <g>
        {beads ? (
          <g>
            <path d={d} fill="none" stroke={metalUrl} strokeWidth={2} />
            <path d={d} fill="none" stroke="#111" strokeWidth={6} strokeDasharray="5 9" strokeLinecap="round" />
          </g>
        ) : (
          <Chain d={d} w={heavy ? 8 : 3} />
        )}
        {withFocal && (
          <g>
            <circle cx={200} cy={180} r={7} fill="none" stroke={metalUrl} strokeWidth={4} />
            <Focal cx={200} cy={motif === "drop" ? 238 : 228} r={motif === "infinity" ? 40 : 38} />
          </g>
        )}
      </g>
    );
  };

  const Piece = () => {
    switch (category) {
      case "rings":
        return <Ring />;
      case "toe-rings":
        return (
          <g>
            <g transform="translate(-70 20) scale(0.75) translate(66 0)">
              <Ring />
            </g>
            <g transform="translate(70 20) scale(0.75) translate(66 0)">
              <Ring />
            </g>
          </g>
        );
      case "earrings":
        return (
          <g>
            <Earring cx={130} cy={190} />
            <Earring cx={270} cy={190} />
          </g>
        );
      case "nose-pins":
        return (
          <g>
            <path d="M 200 200 L 200 290 Q 200 305 215 305 L 240 305" fill="none" stroke={metalUrl} strokeWidth={5} strokeLinecap="round" />
            {motif === "floral" ? <Flower cx={200} cy={190} r={56} /> : (
              <g>
                <Prongs cx={200} cy={190} r={52} />
                <Gem cx={200} cy={190} r={52} />
              </g>
            )}
          </g>
        );
      case "pendants":
        return <Necklace />;
      case "chains":
        return <Necklace withFocal={false} heavy={motif === "plain" && metal !== "Gold Plated"} />;
      case "mangalsutras":
        return <Necklace beads />;
      case "sets":
        return (
          <g>
            <g transform="translate(40 -10) scale(0.8)">
              <Necklace />
            </g>
            <g transform="translate(-8 190) scale(0.45)">
              <Earring cx={130} cy={190} />
            </g>
            <g transform="translate(228 190) scale(0.45)">
              <Earring cx={270} cy={190} />
            </g>
          </g>
        );
      case "anklets":
        return <Wrist ankle />;
      default:
        return <Wrist />;
    }
  };

  const zoom = view === 1 ? "translate(200 200) scale(1.45) translate(-200 -190)" : view === 3 ? "translate(200 175) scale(0.62) translate(-200 -200)" : "";

  return (
    <svg viewBox="0 0 400 400" className={className} role="img" aria-label="Product illustration" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`m${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={m[0]} />
          <stop offset="0.45" stopColor={m[1]} />
          <stop offset="0.7" stopColor={m[0]} />
          <stop offset="1" stopColor={m[2]} />
        </linearGradient>
        <radialGradient id={`g${id}`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor={mix(gemColor, 0.75)} />
          <stop offset="0.45" stopColor={gemColor} />
          <stop offset="1" stopColor={mix(gemColor, 0.45, "#000000")} />
        </radialGradient>
        <radialGradient id={`z${id}`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#E6EEF8" />
          <stop offset="1" stopColor="#9FB0C6" />
        </radialGradient>
        <radialGradient id={`p${id}`} cx="0.35" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#F3ECE2" />
          <stop offset="0.85" stopColor="#E2D3C2" />
          <stop offset="1" stopColor="#C9B8A4" />
        </radialGradient>
        <radialGradient id={`bg${id}`} cx="0.5" cy="0.4" r="0.75">
          <stop offset="0" stopColor={bgA} />
          <stop offset="1" stopColor={bgB} />
        </radialGradient>
        <filter id={`s${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id={`d${id}`} x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#2a1f14" floodOpacity="0.18" />
        </filter>
      </defs>
      <rect width="400" height="400" fill={`url(#bg${id})`} />
      {view === 3 && (
        <g>
          <rect x="70" y="250" width="260" height="110" rx="10" fill="#1D2340" />
          <rect x="70" y="250" width="260" height="22" rx="6" fill="#2A3157" />
          <text x="200" y="322" textAnchor="middle" fontFamily="serif" fontSize="22" letterSpacing="6" fill="#D9B46A">KANAK</text>
          <rect x="95" y="80" width="210" height="175" rx="12" fill="#F4EDE4" stroke="#E3D7C8" />
        </g>
      )}
      <ellipse cx="200" cy={view === 3 ? 245 : 345} rx={view === 3 ? 90 : 130} ry="14" fill="#3a2a1a" opacity="0.12" filter={`url(#s${id})`} />
      <g transform={zoom} filter={`url(#d${id})`}>
        <Piece />
      </g>
      <Sparkle x={view === 1 ? 250 : 268} y={view === 1 ? 110 : 120} s={9} />
      <Sparkle x={view === 1 ? 140 : 120} y={view === 1 ? 300 : 150} s={5} />
    </svg>
  );
}

export default memo(ProductArt);
