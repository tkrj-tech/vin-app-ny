import { useMemo, useState } from "react";
import { Sparkles, Wine, GlassWater, Calculator, GlassWaterIcon } from "lucide-react";
import {
  calculateBottles,
  partyTypes,
  budgetLevels,
  bestPicksForBudget,
  countries,
  countryLabels,
  districtsFor,
  type PartyType,
  type BudgetLevel,
  type Country,
} from "@/lib/wine-data";
import { WineCard } from "./WineCard";

export function PartyCalculator() {
  const [guests, setGuests] = useState(80);
  const [hours, setHours] = useState(7);
  const [type, setType] = useState<PartyType>("Helnatsfest");
  const [budget, setBudget] = useState<BudgetLevel>("Medium");
  const [country, setCountry] = useState<Country>("Alle");
  const [district, setDistrict] = useState<string>("");
  const [result, setResult] = useState<ReturnType<typeof calculateBottles> | null>(null);

  const districts = useMemo(() => districtsFor(country), [country]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setResult(calculateBottles(guests, type, hours, budget));
  }

  const selectArrow =
    "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23722F37%22 stroke-width=%222%22><polyline points=%226 9 12 15 18 9%22/></svg>')] bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10";

  return (
    <div className="space-y-12">
    <div className="grid gap-8 md:grid-cols-[1.1fr_1fr]">
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Antal gæster">
            <input
              type="number"
              min={1}
              value={guests}
              onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))}
              className="input-base"
            />
          </Field>
          <Field label="Varighed i timer">
            <input
              type="number"
              min={1}
              max={24}
              value={hours}
              onChange={(e) => setHours(Math.max(1, Number(e.target.value)))}
              className="input-base"
            />
          </Field>
        </div>

        <Field label="Festtype">
          <select
            value={type}
            onChange={(e) => setType(e.target.value as PartyType)}
            className={`input-base ${selectArrow}`}
          >
            {partyTypes.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Budget-niveau">
          <div className="grid grid-cols-3 gap-2">
            {budgetLevels.map((b) => (
              <button
                type="button"
                key={b}
                onClick={() => setBudget(b)}
                className={[
                  "rounded-xl border px-3 py-3 text-sm font-medium transition-all",
                  budget === b
                    ? "border-primary bg-primary text-primary-foreground shadow-[0_8px_24px_-15px_var(--primary)]"
                    : "border-border bg-card text-foreground hover:border-primary/40",
                ].join(" ")}
              >
                {b}
              </button>
            ))}
          </div>
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Foretrukket vinland">
            <select
              value={country}
              onChange={(e) => {
                setCountry(e.target.value as Country);
                setDistrict("");
              }}
              className={`input-base ${selectArrow}`}
            >
              {countries.map((c) => (
                <option key={c} value={c}>
                  {countryLabels[c]}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Distrikt (valgfrit)">
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              disabled={country === "Alle" || districts.length === 0}
              className={`input-base ${selectArrow} disabled:opacity-50`}
            >
              <option value="">Alle distrikter</option>
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <button
          type="submit"
          className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-base font-medium text-primary-foreground shadow-[0_10px_30px_-15px_var(--primary)] transition-all hover:translate-y-[-1px] hover:shadow-[0_14px_36px_-15px_var(--primary)]"
        >
          <Calculator className="h-4 w-4 transition-transform group-hover:rotate-[-6deg]" />
          Beregn vin til festen
        </button>
      </form>

      <div className="rounded-2xl border border-border bg-secondary/40 p-6 sm:p-8">
        {result ? (
          <div className="animate-fade-in space-y-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
                Til din {type.toLowerCase()} skal du bruge
              </p>
              <h3 className="mt-2 text-3xl font-bold text-foreground">
                {result.totalBottles} flasker
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {guests} gæster · {hours} timer · {budget.toLowerCase()} niveau
              </p>
            </div>

            <div className="space-y-3">
              <ResultRow icon={<Sparkles className="h-5 w-5" />} label="Bobler (velkomst)" bottles={result.bobler} />
              <ResultRow icon={<GlassWater className="h-5 w-5" />} label="Hvidvin (forret)" bottles={result.hvidvin} />
              <ResultRow icon={<Wine className="h-5 w-5" />} label="Rødvin (hovedret)" bottles={result.rødvin} />
              {result.dessertvin > 0 && (
                <ResultRow
                  icon={<GlassWaterIcon className="h-5 w-5" />}
                  label="Dessertvin / Natbar"
                  bottles={result.dessertvin}
                />
              )}
            </div>

            <div className="flex items-center justify-between rounded-xl bg-card px-4 py-3 text-sm">
              <span className="text-muted-foreground">Estimeret budget</span>
              <span className="font-semibold text-foreground">
                ca. {result.estimatedSpend.toLocaleString("da-DK")} kr.
              </span>
            </div>

            <p className="pt-1 text-xs text-muted-foreground">
              Tip: Køb hellere én flaske ekstra – overskydende vin holder sig.
            </p>
          </div>
        ) : (
          <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-card text-primary shadow-sm">
              <Wine className="h-6 w-6" />
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Udfyld formularen og tryk <span className="font-medium text-foreground">Beregn</span>.
              Resultatet vises her.
            </p>
          </div>
        )}
      </div>
    </div>

    {result && (
      <section className="animate-fade-in space-y-6">
        <div className="border-b border-border pb-4">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
            Vores 3 bedste {budget.toLowerCase()} valg
            {country !== "Alle" && ` fra ${country}`}
            {district && ` (${district})`}
          </p>
          <h3 className="mt-1 text-2xl font-semibold text-foreground sm:text-3xl">
            Klar til at handle ind?
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Anbefalede vine til {type.toLowerCase()} – håndplukket til dit budget
            {country !== "Alle" && ` og prioriteret fra ${country}`}.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {bestPicksForBudget(budget, country).map((w, i) => (
            <WineCard
              key={w.name}
              wine={w}
              badge={`${budget} valg${country !== "Alle" ? ` · ${country}` : ""}`}
              variant={i === 2 ? "alternative" : "default"}
            />
          ))}
        </div>
      </section>
    )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-foreground">{label}</span>
      {children}
    </label>
  );
}

function ResultRow({
  icon,
  label,
  bottles,
}: {
  icon: React.ReactNode;
  label: string;
  bottles: number;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3.5">
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-primary">
          {icon}
        </span>
        <span className="font-medium text-foreground">{label}</span>
      </div>
      <div className="text-right">
        <span className="text-2xl font-semibold text-primary">{bottles}</span>
        <span className="ml-1 text-sm text-muted-foreground">
          {bottles === 1 ? "flaske" : "flasker"}
        </span>
      </div>
    </div>
  );
}
