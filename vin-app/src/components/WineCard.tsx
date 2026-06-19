import type { WineRec, WineType } from "@/lib/wine-data";
import { flagEmoji, districtFromRegion } from "@/lib/wine-data";
import { ArrowRight, MapPin } from "lucide-react";

const BOTTLE_COLOR: Record<WineType, { glass: string; liquid: string; label: string; capsule: string }> = {
  red:     { glass: "#3a1418", liquid: "#722F37", label: "#f4ede1", capsule: "#1f0a0c" },
  white:   { glass: "#3a4a2b", liquid: "#e8d889", label: "#f6f1e3", capsule: "#1a2412" },
  bubbles: { glass: "#2c2c2c", liquid: "#f0e5b8", label: "#1a1a1a", capsule: "#d4af37" },
  rose:    { glass: "#c8a89d", liquid: "#e8a4a4", label: "#fff6f1", capsule: "#6b3a3a" },
  dessert: { glass: "#2a1810", liquid: "#b8741f", label: "#f4ede1", capsule: "#3a2010" },
  orange:  { glass: "#5a3a1a", liquid: "#d98a3a", label: "#f4ede1", capsule: "#3a2010" },
};

function Bottle({ type }: { type: WineType }) {
  const c = BOTTLE_COLOR[type];
  return (
    <svg viewBox="0 0 60 180" className="h-40 w-auto drop-shadow-sm" aria-hidden>
      {/* Cap */}
      <rect x="24" y="2" width="12" height="14" rx="1" fill={c.capsule} />
      {/* Neck */}
      <rect x="25" y="14" width="10" height="36" fill={c.glass} />
      {/* Shoulder */}
      <path
        d={`M25 50 Q15 60 15 80 L15 168 Q15 176 23 176 L37 176 Q45 176 45 168 L45 80 Q45 60 35 50 Z`}
        fill={c.glass}
      />
      {/* Liquid highlight (subtle) */}
      <path
        d={`M18 84 L18 165 Q18 173 24 173 L36 173 Q42 173 42 165 L42 84 Z`}
        fill={c.liquid}
        opacity="0.18"
      />
      {/* Label */}
      <rect x="17" y="96" width="26" height="52" rx="1" fill={c.label} />
      <rect x="20" y="104" width="20" height="2" fill={c.glass} opacity="0.55" />
      <rect x="20" y="110" width="14" height="1.5" fill={c.glass} opacity="0.4" />
      <rect x="20" y="138" width="10" height="1.5" fill={c.glass} opacity="0.4" />
      {/* Glass shine */}
      <rect x="20" y="58" width="2" height="34" fill="#fff" opacity="0.18" rx="1" />
    </svg>
  );
}

export type WineCardProps = {
  wine: WineRec;
  badge: string;
  ctaPrefix?: string; // default: "Se tilbud hos"
  variant?: "default" | "alternative";
};

export function WineCard({ wine, badge, ctaPrefix = "Se tilbud hos", variant = "default" }: WineCardProps) {
  const isAlt = variant === "alternative";
  const onSale = wine.priceCurrent < wine.priceOriginal;
  const savePct = onSale
    ? Math.round(((wine.priceOriginal - wine.priceCurrent) / wine.priceOriginal) * 100)
    : 0;

  return (
    <article className={[
      "group flex h-full flex-col overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-xl",
      isAlt
        ? "border-amber-200/60 bg-[#f5f3ec] hover:shadow-amber-900/10"
        : "border-border bg-card hover:shadow-primary/10",
    ].join(" ")}>
      {/* Top: badge + bottle image */}
      <div className={["relative px-6 pt-5 pb-3", isAlt ? "bg-[#e9e6dc]" : "bg-[#f9f9f9]"].join(" ")}>
        <div className="flex items-start justify-between gap-2">
          <span className={[
            "inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-wider",
            isAlt
              ? "border-amber-300/60 bg-amber-100 text-amber-900"
              : "border-primary/20 bg-primary/5 text-primary",
          ].join(" ")}>
            {isAlt ? "Sommelierens Alternative Valg 💡" : badge}
          </span>
          {onSale && (
            <span className="inline-flex items-center rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-sm">
              Spar {savePct}%
            </span>
          )}
        </div>
        <div className="mt-2 flex h-44 items-end justify-center">
          <Bottle type={wine.type} />
        </div>
        <div className="mt-3 flex items-center justify-center gap-1.5">
          <span className="text-base leading-none" aria-hidden>{flagEmoji[wine.country]}</span>
          <span className="inline-flex items-center gap-1 rounded-full border border-border/60 bg-card/80 px-3 py-1 text-[11px] font-medium tracking-wide text-muted-foreground backdrop-blur-sm">
            <MapPin className="h-3 w-3 text-primary/70" />
            {districtFromRegion(wine.region)}, {wine.country}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col px-6 pb-6 pt-5">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          {wine.grape}
        </p>
        <h4 className="mt-1.5 text-lg font-bold leading-snug text-foreground">
          {wine.name}
        </h4>
        <p className="mt-1 text-sm text-muted-foreground">{wine.region}</p>
        <p className="mt-3 text-sm leading-relaxed text-foreground/80">
          {isAlt ? <><span className="font-semibold text-foreground">Prøv noget anderledes:</span> {wine.note}</> : wine.note}
        </p>

        {/* Price */}
        <div className="mt-5 flex items-baseline gap-3">
          <span className="text-3xl font-bold text-foreground">
            {wine.priceCurrent} kr.
          </span>
          {onSale && (
            <span className="text-sm text-muted-foreground line-through">
              {wine.priceOriginal} kr.
            </span>
          )}
        </div>

        {/* CTA */}
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_8px_24px_-12px_var(--primary)] transition-all hover:bg-primary/95 hover:shadow-[0_14px_32px_-12px_var(--primary)] group-hover:translate-y-[-1px]"
        >
          <span className="truncate">
            {ctaPrefix} {wine.store}
          </span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
        <p className="mt-2 text-center text-[11px] text-muted-foreground">
          Trygt køb · Levering 1–3 hverdage
        </p>
      </div>
    </article>
  );
}
