import { useMemo, useState } from "react";
import {
  Beef,
  Drumstick,
  Fish,
  CookingPot,
  Ham,
  Salad,
  Flame,
  IceCreamCone,
  Grape,
  Wine,
  Search,
  ChevronDown,
  X,
} from "lucide-react";
import {
  dishCategories,
  allDishes,
  getWinesForDish,
  countries,
  countryLabels,
  districtsFor,
  districtFromRegion,
  type CategoryName,
  type Country,
} from "@/lib/wine-data";
import { WineCard } from "./WineCard";

const iconMap = {
  Beef,
  Drumstick,
  Fish,
  CookingPot,
  Ham,
  Salad,
  Flame,
  IceCreamCone,
  Cheese: Grape,
} as const;

export function FoodPairing() {
  const [query, setQuery] = useState("");
  const [openCategory, setOpenCategory] = useState<CategoryName | null>(null);
  const [selectedDish, setSelectedDish] = useState<string | null>(null);
  const [country, setCountry] = useState<Country>("Alle");
  const [district, setDistrict] = useState<string>("");

  const districts = useMemo(() => districtsFor(country), [country]);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allDishes
      .filter(({ dish }) => dish.toLowerCase().includes(q))
      .slice(0, 6);
  }, [query]);

  const baseWines = selectedDish ? getWinesForDish(selectedDish) : null;
  const filteredByCountry = baseWines && country !== "Alle"
    ? baseWines.filter((w) => w.country === country)
    : baseWines;
  const filteredByDistrict = filteredByCountry && district
    ? filteredByCountry.filter((w) => districtFromRegion(w.region) === district)
    : filteredByCountry;
  const wines = filteredByDistrict && filteredByDistrict.length > 0 ? filteredByDistrict : baseWines;
  const filterMissed = !!(baseWines && (country !== "Alle" || district) && (filteredByDistrict?.length ?? 0) === 0);

  function chooseDish(dish: string) {
    setSelectedDish(dish);
    setQuery("");
  }

  return (
    <div className="space-y-10">
      {/* Search */}
      <div className="relative">
        <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-sm focus-within:border-primary focus-within:shadow-[0_0_0_3px_color-mix(in_oklab,var(--primary)_18%,transparent)]">
          <Search className="h-5 w-5 text-primary" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Søg blandt 120+ retter (f.eks. Lasagne, Sushi Bake, Pulled Pork...)"
            className="w-full bg-transparent text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-muted-foreground hover:text-foreground"
              aria-label="Ryd søgning"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {suggestions.length > 0 && (
          <div className="absolute z-10 mt-2 w-full overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
            {suggestions.map(({ dish, category }) => (
              <button
                key={dish}
                onClick={() => chooseDish(dish)}
                className="flex w-full items-center justify-between gap-3 border-b border-border px-4 py-3 text-left text-sm transition-colors last:border-0 hover:bg-accent"
              >
                <span className="font-medium text-foreground">{dish}</span>
                <span className="text-xs uppercase tracking-wider text-muted-foreground">
                  {category}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Country + District cascade */}
      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="block">
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Land
          </span>
          <select
            value={country}
            onChange={(e) => {
              setCountry(e.target.value as Country);
              setDistrict("");
            }}
            className="input-base"
          >
            {countries.map((c) => (
              <option key={c} value={c}>{countryLabels[c]}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Distrikt
          </span>
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            disabled={country === "Alle" || districts.length === 0}
            className="input-base disabled:opacity-50"
          >
            <option value="">Alle distrikter</option>
            {districts.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </label>
        {(country !== "Alle" || district) && (
          <button
            onClick={() => { setCountry("Alle"); setDistrict(""); }}
            className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            Nulstil filter
          </button>
        )}
      </div>

      {/* Category grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {(Object.entries(dishCategories) as [CategoryName, (typeof dishCategories)[CategoryName]][]).map(
          ([cat, val]) => {
            const Icon = iconMap[val.icon as keyof typeof iconMap] ?? Wine;
            const active = openCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setOpenCategory(active ? null : cat)}
                className={[
                  "group flex flex-col items-center justify-center gap-3 rounded-2xl border p-5 text-center transition-all duration-200",
                  active
                    ? "border-primary bg-primary text-primary-foreground shadow-[0_10px_30px_-15px_var(--primary)]"
                    : "border-border bg-card text-foreground hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm",
                ].join(" ")}
              >
                <span
                  className={[
                    "grid h-12 w-12 place-items-center rounded-xl transition-colors",
                    active
                      ? "bg-primary-foreground/15 text-primary-foreground"
                      : "bg-accent text-primary",
                  ].join(" ")}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <span className="text-sm font-medium">{cat}</span>
              </button>
            );
          },
        )}
      </div>

      {/* Dish list for open category */}
      {openCategory && (
        <div className="animate-fade-in rounded-2xl border border-border bg-secondary/40 p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-semibold text-foreground">
              Vælg en ret under {openCategory}
            </h3>
            <button
              onClick={() => setOpenCategory(null)}
              className="text-muted-foreground hover:text-foreground"
              aria-label="Luk"
            >
              <ChevronDown className="h-5 w-5 rotate-180" />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {Object.keys(dishCategories[openCategory].dishes).map((dish) => {
              const active = selectedDish === dish;
              return (
                <button
                  key={dish}
                  onClick={() => chooseDish(dish)}
                  className={[
                    "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-accent",
                  ].join(" ")}
                >
                  {dish}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Result cards */}
      {wines && selectedDish && (
        <div key={selectedDish} className="animate-fade-in space-y-6">
          <div className="border-b border-border pb-4">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
              Anbefalinger
            </p>
            <h3 className="mt-1 text-2xl font-bold text-foreground sm:text-3xl">
              Her er de 3 bedste vine til{" "}
              <span className="text-primary">{selectedDish}</span>
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Håndplukket af vores sommelier – matchet på smag, fylde og pris.
              {country !== "Alle" && !filterMissed && (
                <> Filtreret efter <span className="font-medium text-foreground">{country}{district && ` / ${district}`}</span>.</>
              )}
            </p>
            {filterMissed && (
              <p className="mt-2 text-xs font-medium text-primary">
                Ingen direkte match med dit filter – viser i stedet de generelle anbefalinger.
              </p>
            )}
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {wines.map((w, i) => (
              <WineCard
                key={w.name}
                wine={w}
                badge={`${[98, 96, 94][i] ?? 92}% Match til ${selectedDish}`}
                variant={i === 2 ? "alternative" : "default"}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
