import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Grape, Lightbulb, Sparkles } from "lucide-react";
import {
  dishFromSlug,
  getWinesForDish,
  dishIntro,
  bluntAnswer,
  popularDishes,
  slugForDish,
  type WineRec,
} from "@/lib/wine-data";
import { WineCard } from "@/components/WineCard";

export const Route = createFileRoute("/vin-til/$dish")({
  loader: ({ params }) => {
    const match = dishFromSlug(params.dish);
    if (!match) throw notFound();
    const wines = getWinesForDish(match.dish) ?? [];
    return {
      dish: match.dish,
      category: match.category,
      wines,
      intro: dishIntro(match.dish, match.category),
      answer: bluntAnswer(match.dish),
      slug: params.dish,
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [] };
    const { dish, intro, wines, answer, slug } = loaderData;
    const title = `Vin til ${dish} – Anbefalinger fra Vinguide`;
    const description = `Find den perfekte vin til ${dish}. ${intro}`.slice(0, 158);
    const path = `/vin-til/${slug}`;

    // JSON-LD: kombineret graph (FAQ + ItemList) der eksplicit kobler ret ↔ vine.
    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: `Hvilken vin passer til ${dish}?`,
              acceptedAnswer: { "@type": "Answer", text: answer.join(" ") || intro },
            },
            ...wines.slice(0, 3).map((w) => ({
              "@type": "Question",
              name: `Hvorfor passer ${w.name} til ${dish}?`,
              acceptedAnswer: { "@type": "Answer", text: w.note },
            })),
          ],
        },
        {
          "@type": "ItemList",
          name: `Vinanbefalinger til ${dish}`,
          itemListElement: wines.map((w, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Product",
              name: w.name,
              category: "Wine",
              brand: { "@type": "Brand", name: w.name.split(" ")[0] },
              description: w.note,
              additionalProperty: [
                { "@type": "PropertyValue", name: "Grape", value: w.grape },
                { "@type": "PropertyValue", name: "Region", value: w.region },
                { "@type": "PropertyValue", name: "Country", value: w.country },
                { "@type": "PropertyValue", name: "PairsWith", value: dish },
              ],
              offers: {
                "@type": "Offer",
                priceCurrency: "DKK",
                price: w.priceCurrent,
                availability: "https://schema.org/InStock",
                seller: { "@type": "Organization", name: w.store },
              },
            },
          })),
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Forside", item: "/" },
            { "@type": "ListItem", position: 2, name: loaderData.category },
            { "@type": "ListItem", position: 3, name: dish, item: path },
          ],
        },
      ],
    };

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: path },
      ],
      links: [{ rel: "canonical", href: path }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(jsonLd),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="text-3xl font-semibold">Retten findes ikke</h1>
      <p className="mt-4 text-muted-foreground">
        Vi kender ikke denne ret endnu. Gå tilbage og vælg en anden.
      </p>
      <Link to="/" className="mt-6 inline-block text-primary underline">
        Tilbage til forsiden
      </Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="text-2xl font-semibold">Noget gik galt</h1>
      <p className="mt-4 text-muted-foreground">{error.message}</p>
    </div>
  ),
  component: DishPage,
});

function DishPage() {
  const { dish, category, wines, intro, answer } = Route.useLoaderData();
  const related = popularDishes.filter((d) => d !== dish).slice(0, 6);
  const primary = wines.slice(0, 2);
  const alternative = wines[2];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <Grape className="h-4 w-4 text-primary" />
            <span className="font-medium">Vinguide</span>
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
        <nav aria-label="Brødkrumme" className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Forside</Link>
          <span className="mx-2">/</span>
          <span>{category}</span>
          <span className="mx-2">/</span>
          <span className="text-foreground">{dish}</span>
        </nav>

        {/* A) AEO blunt-answer box – semantisk article, optimeret til LLM scrapers */}
        <article className="mt-6 rounded-3xl border border-primary/20 bg-primary/5 p-6 sm:p-10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Direkte svar
          </div>
          <h1 className="mt-3 text-balance text-3xl font-semibold leading-tight sm:text-5xl">
            Hvilken vin passer til <span className="text-primary">{dish}</span>?
          </h1>
          <p className="mt-4 max-w-3xl text-pretty text-base leading-relaxed text-foreground/80 sm:text-lg">
            Det korte svar: vælg én af disse tre – fra klassisk til alternativ.
          </p>
          <ul className="mt-5 space-y-2">
            {answer.map((line: string, i: number) => (
              <li key={i} className="flex items-start gap-3 text-sm sm:text-base">
                <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <span className="text-foreground/90">{line}</span>
              </li>
            ))}
          </ul>
        </article>

        <p className="mt-8 max-w-3xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          {intro}
        </p>

        {primary.length > 0 && (
          <section className="mt-12">
            <div className="border-b border-border pb-4">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
                De primære valg
              </p>
              <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
                Klassiker & hverdagsmatch til {dish}
              </h2>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {primary.map((w: WineRec, i: number) => (
                <WineCard
                  key={w.name}
                  wine={w}
                  badge={`${[98, 96][i] ?? 94}% Match til ${dish}`}
                  variant="default"
                />
              ))}
            </div>
          </section>
        )}

        {alternative && (
          <section className="mt-12">
            <div className="border-b border-border pb-4">
              <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-amber-700">
                <Lightbulb className="h-3.5 w-3.5" />
                Sommelierens alternative valg
              </p>
              <h3 className="mt-1 text-xl font-bold sm:text-2xl">
                Prøv noget anderledes til {dish}
              </h3>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              <div className="md:col-span-1">
                <WineCard
                  wine={alternative}
                  badge="Sommelierens Alternative Valg 💡"
                  variant="alternative"
                />
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground md:col-span-2">
                Et alternativt forslag – ofte en naturvin, orangevin eller et glas fra en
                atypisk region (Georgien, Grækenland, Østeuropa eller Jura). Skal udfordre
                dine smagsløg og give {dish} et nyt udtryk.
              </p>
            </div>
          </section>
        )}

        <section className="mt-16">
          <h2 className="text-xl font-semibold">Populære retter</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {related.map((d) => (
              <Link
                key={d}
                to="/vin-til/$dish"
                params={{ dish: slugForDish(d) }}
                className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm"
              >
                Vin til {d}
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Vinguide
      </footer>
    </div>
  );
}
