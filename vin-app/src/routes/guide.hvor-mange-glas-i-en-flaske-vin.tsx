import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, GlassWater, PartyPopper, Wine, Info } from "lucide-react";

const SITE_URL = "https://vin-companion-tool.lovable.app";
const PATH = "/guide/hvor-mange-glas-i-en-flaske-vin";

export const Route = createFileRoute("/guide/hvor-mange-glas-i-en-flaske-vin")({
  head: () => ({
    meta: [
      { title: "Hvor mange glas er der i en flaske vin? – Komplet guide | Vinhjælpen" },
      {
        name: "description",
        content:
          "En standardflaske vin på 750 ml rækker til cirka 5 glas. Se vores nemme opslagsguide for magnum, bobler og dessertvin – og beregn automatisk til festen.",
      },
      {
        property: "og:title",
        content: "Hvor mange glas er der i en flaske vin? – Komplet guide",
      },
      {
        property: "og:description",
        content:
          "En standardflaske vin på 750 ml rækker til cirka 5 glas. Se vores nemme opslagsguide for magnum, bobler og dessertvin.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: SITE_URL + PATH },
    ],
    links: [{ rel: "canonical", href: SITE_URL + PATH }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Hvor mange glas er der i en flaske vin?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "En standardflaske rød- eller hvidvin på 750 ml rækker til cirka 5 glas, når hvert glas hældes op med en standardportion på 150 ml.",
              },
            },
            {
              "@type": "Question",
              name: "Hvor mange glas er der i en magnumflaske?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "En magnumflaske indeholder 1,5 liter, hvilket svarer til cirka 10 glas vin ved standardportioner på 150 ml per glas.",
              },
            },
            {
              "@type": "Question",
              name: "Hvor mange glas er der i en flaske bobler?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "En standardflaske champagne eller bobler på 750 ml rækker til cirka 6 glas, da man typisk hælder 125 ml op i en champagneglas eller flute.",
              },
            },
            {
              "@type": "Question",
              name: "Hvor meget vin skal jeg købe til en fest?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Brug vores Fest-Beregner på Vinhjælpen til at indtaste antal gæster, festtype og varighed – så får du et præcist estimat på flasker bobler, hvidvin, rødvin og dessertvin.",
              },
            },
          ],
        }),
      },
    ],
  }),
  component: GuidePage,
});

function GuidePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <Wine className="h-4 w-4 text-primary" />
            <span className="font-medium">Vinhjælpen</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Tilbage
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
        <nav
          aria-label="Brødkrumme"
          className="text-xs uppercase tracking-[0.18em] text-muted-foreground"
        >
          <Link to="/" className="hover:text-foreground">
            Forside
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Guide</span>
        </nav>

        <article>
          <h1 className="mt-6 text-balance text-3xl font-semibold leading-tight sm:text-5xl">
            Hvor mange glas er der i{" "}
            <span className="text-primary">en flaske vin</span>?
          </h1>
          <p className="mt-4 max-w-3xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Det korte svar: En standardflaske på 750 ml rækker til cirka{" "}
            <strong className="text-foreground">5 glas</strong>, når du hælder
            klassiske 150 ml op. Her får du det fulde overblik – også for
            magnum, bobler og dessertvin.
          </p>

          {/* Quick-reference cards */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <RefCard
              icon={<Wine className="h-5 w-5 text-primary" />}
              title="Standardflaske"
              subtitle="750 ml"
              value="5 glas"
              note="à 150 ml"
            />
            <RefCard
              icon={<GlassWater className="h-5 w-5 text-primary" />}
              title="Bobler & Champagne"
              subtitle="750 ml"
              value="6 glas"
              note="à 125 ml (flute)"
            />
            <RefCard
              icon={<Wine className="h-5 w-5 text-primary" />}
              title="Magnum"
              subtitle="1,5 L"
              value="10 glas"
              note="à 150 ml"
            />
            <RefCard
              icon={<GlassWater className="h-5 w-5 text-primary" />}
              title="Dessertvin"
              subtitle="750 ml"
              value="8-10 glas"
              note="à 75-90 ml"
            />
          </div>

          {/* Detailed sections */}
          <section className="mt-12">
            <h2 className="text-2xl font-semibold sm:text-3xl">
              Standardflaske (750 ml)
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
              Den almindelige rød- eller hvidvin på 750 ml er beregnet til at
              række til omkring 5 glas, hvis du hælder standardportioner på
              150 ml op. Det svarer til, at en flaske indeholder cirka 25 cl
              vin per glas. Serverer du større glas (f.eks. 175-200 ml),
              falder antallet naturligvis til 4 glas per flaske.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-semibold sm:text-3xl">
              Bobler, champagne og sparkling wine
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
              Ved bobler hælder man typisk mindre op, fordi kulsyren fylder i
              glasset og smagen koncentreres. En standardflaske champagne på 750
              ml rækker derfor til cirka{" "}
              <strong className="text-foreground">6 glas</strong> à 125 ml i en
              klassisk champagneglas (flute). Ved en magnum champagne på 1,5 L
              får du cirka 12 glas.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-semibold sm:text-3xl">
              Magnum og større formater
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
              En magnumflaske indeholder 1,5 liter – altså to standardflasker.
              Ved 150 ml per glas giver det cirka{" "}
              <strong className="text-foreground">10 glas</strong>. Større
              formater som Jeroboam (3 L) og Imperiale (6 L) ganges op
              tilsvarende. Magnum er populær til større fester, da vinen
              modner langsommere og holder sig frisk længere.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-semibold sm:text-3xl">
              Dessertvin og sød vin
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
              Dessertvin serveres i mindre portioner – typisk 75-90 ml per
              glas. En flaske på 750 ml rækker derfor til cirka{" "}
              <strong className="text-foreground">8-10 glas</strong>. Det er
              også helt normalt, at en dessertvinflaske er mindre (375 ml),
              hvilket så giver 4-5 glas.
            </p>
          </section>

          {/* CTA to party calculator */}
          <div className="mt-12 rounded-3xl border border-primary/20 bg-primary/5 p-6 sm:p-10">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <PartyPopper className="h-3.5 w-3.5" />
              Planlægger du en fest?
            </div>
            <h2 className="mt-3 text-balance text-2xl font-semibold leading-tight sm:text-3xl">
              Beregn præcis hvor meget vin du skal bruge
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80">
              Indtast antal gæster, festtype og varighed i vores Fest-Beregner
              – så får du et præcist estimat på, hvor mange flasker bobler,
              hvidvin, rødvin og dessertvin du skal have klar.
            </p>
            <div className="mt-6">
              <Link
                to="/"
                className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <PartyPopper className="mr-2 h-4 w-4" />
                Gå til Fest-Beregneren
              </Link>
            </div>
          </div>

          {/* Tip box */}
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Godt at vide:</strong>{" "}
              Restauranter hælder ofte 125 ml op som en "standardservering", så
              de kan få 6 glas ud af en flaske. Når du planlægger hjemme, er 5
              glas à 150 ml det mest realistiske udgangspunkt for en middag.
            </p>
          </div>
        </article>
      </main>

      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Vinhjælpen
      </footer>
    </div>
  );
}

function RefCard({
  icon,
  title,
  subtitle,
  value,
  note,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  value: string;
  note: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
      <div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-primary/10">
        {icon}
      </div>
      <p className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
        {title}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>
      <p className="mt-2 text-2xl font-semibold text-foreground">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{note}</p>
    </div>
  );
}
