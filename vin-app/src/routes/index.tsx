import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PartyPopper, UtensilsCrossed, Grape, Sparkles, Info } from "lucide-react";
import { PartyCalculator } from "@/components/PartyCalculator";
import { FoodPairing } from "@/components/FoodPairing";
import { popularDishes, slugForDish } from "@/lib/wine-data";

const SITE_URL = "https://vin-companion-tool.lovable.app";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vinhjælpen – Find den perfekte vin til enhver lejlighed" },
      {
        name: "description",
        content:
          "Vinhjælpen hjælper dig med at vælge den rigtige vin – beregn til festen eller match vinen med maden.",
      },
      { property: "og:title", content: "Vinhjælpen" },
      {
        property: "og:description",
        content:
          "Find den perfekte vin til enhver lejlighed – fest eller middag.",
      },
      { property: "og:url", content: SITE_URL + "/" },
    ],
    links: [{ rel: "canonical", href: SITE_URL + "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              name: "Vinhjælpen",
              url: SITE_URL,
              description:
                "Vinhjælpen hjælper dig med at vælge den rigtige vin – beregn til festen eller match vinen med maden.",
            },
            {
              "@type": "Organization",
              name: "Vinhjælpen",
              url: SITE_URL,
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

type Tab = "fest" | "mad";

function Index() {
  const [tab, setTab] = useState<Tab>("fest");

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, var(--primary) 0, transparent 40%), radial-gradient(circle at 80% 0%, var(--primary) 0, transparent 35%)",
          }}
        />
        <div className="relative mx-auto max-w-5xl px-6 pt-16 pb-12 text-center sm:pt-24 sm:pb-16">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
            <Grape className="h-3.5 w-3.5 text-primary" />
            Vinhjælpen
          </div>
          <h1 className="text-balance text-4xl font-semibold leading-[1.05] text-foreground sm:text-6xl">
            Den rette vin <span className="text-primary">til enhver</span>{" "}
            lejlighed.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Beregn præcis hvor meget vin du skal bruge til festen – eller find
            det perfekte match til aftenens menu. Enkelt, hurtigt og uden
            besvær.
          </p>
        </div>
      </header>

      {/* Tabs */}
      <main className="mx-auto max-w-5xl px-6 pb-24">
        <div
          role="tablist"
          aria-label="Vælg værktøj"
          className="mx-auto grid w-full max-w-2xl grid-cols-2 gap-2 rounded-2xl border border-border bg-card p-2 shadow-sm"
        >
          <TabButton
            active={tab === "fest"}
            onClick={() => setTab("fest")}
            icon={<PartyPopper className="h-5 w-5" />}
            label="Fest-Beregner"
          />
          <TabButton
            active={tab === "mad"}
            onClick={() => setTab("mad")}
            icon={<UtensilsCrossed className="h-5 w-5" />}
            label="Vin til maden"
          />
        </div>

        <section className="mt-10">
          {tab === "fest" ? (
            <Panel
              key="fest"
              eyebrow="Værktøj"
              title="Fest-Beregner"
              description="Indtast antal gæster, festtype og varighed – så regner vi ud, hvor mange flasker bobler, hvidvin og rødvin du har brug for."
            >
              <PartyCalculator />
            </Panel>
          ) : (
            <Panel
              key="mad"
              eyebrow="Værktøj"
              title="Vin til maden"
              description="Vælg en ret nedenfor og få håndplukkede vinanbefalinger, der løfter måltidet."
            >
              <FoodPairing />
            </Panel>
          )}
        </section>

        {/* Populære retter – intern linkbuilding til /vin-til/[slug] */}
        <section className="mt-16">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
              Populære retter
            </p>
          </div>
          <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
            Spring direkte til vinen
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            De ti mest søgte retter på Vinhjælpen – klik dig direkte til
            anbefalingerne.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {popularDishes.map((d) => (
              <Link
                key={d}
                to="/vin-til/$dish"
                params={{ dish: slugForDish(d) }}
                className="group rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm"
              >
                <span className="block text-xs uppercase tracking-wider text-muted-foreground group-hover:text-primary">
                  Vin til
                </span>
                <span className="mt-1 block">{d}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* Nyttige guides */}
      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="flex items-center gap-2">
          <Info className="h-4 w-4 text-primary" />
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
            Nyttige guides
          </p>
        </div>
        <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
          Lær mere om vin
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            to="/guide/hvor-mange-glas-i-en-flaske-vin"
            className="group rounded-xl border border-border bg-card px-5 py-4 text-sm font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm"
          >
            <span className="block text-xs uppercase tracking-wider text-muted-foreground group-hover:text-primary">
              Guide
            </span>
            <span className="mt-1 block">
              Hvor mange glas er der i en flaske vin?
            </span>
          </Link>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Vinhjælpen
      </footer>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={[
        "group inline-flex items-center justify-center gap-2.5 rounded-xl px-4 py-4 text-sm font-medium transition-all duration-300 sm:text-base",
        active
          ? "bg-primary text-primary-foreground shadow-[0_8px_24px_-12px_var(--primary)]"
          : "text-muted-foreground hover:bg-secondary hover:text-foreground",
      ].join(" ")}
    >
      <span
        className={[
          "transition-transform duration-300",
          active ? "scale-110" : "group-hover:scale-105",
        ].join(" ")}
      >
        {icon}
      </span>
      {label}
    </button>
  );
}

function Panel({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="animate-fade-in rounded-3xl border border-border bg-card p-8 shadow-sm sm:p-14">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
        {description}
      </p>

      <div className="mt-10">{children}</div>
    </div>
  );
}
