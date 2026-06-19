// =============================================================
// Vinguide – central datafil
// 1. Lande + distrikter (kaskade)
// 2. Vin-pool + alternative valg
// 3. 120+ retter fordelt på 9 kategorier
// 4. Fest-beregner (Reception / Middag / Helnatsfest)
// 5. SEO + AEO helpers
// =============================================================

// ---------- 1. Lande + distrikter ----------

export type Country =
  | "Alle"
  | "Frankrig"
  | "Italien"
  | "Spanien"
  | "USA"
  | "Tyskland"
  | "Østrig"
  | "Portugal"
  | "Chile"
  | "Argentina"
  | "Øvrige";

export const countries: Country[] = [
  "Alle",
  "Frankrig",
  "Italien",
  "Spanien",
  "USA",
  "Tyskland",
  "Østrig",
  "Portugal",
  "Chile",
  "Argentina",
  "Øvrige",
];

export const flagEmoji: Record<Country, string> = {
  Alle: "🌍",
  Frankrig: "🇫🇷",
  Italien: "🇮🇹",
  Spanien: "🇪🇸",
  USA: "🇺🇸",
  Tyskland: "🇩🇪",
  Østrig: "🇦🇹",
  Portugal: "🇵🇹",
  Chile: "🇨🇱",
  Argentina: "🇦🇷",
  Øvrige: "🌎",
};

export const countryLabels: Record<Country, string> = {
  Alle: "Alle lande",
  Frankrig: "🇫🇷 Frankrig",
  Italien: "🇮🇹 Italien",
  Spanien: "🇪🇸 Spanien",
  USA: "🇺🇸 USA",
  Tyskland: "🇩🇪 Tyskland",
  Østrig: "🇦🇹 Østrig",
  Portugal: "🇵🇹 Portugal",
  Chile: "🇨🇱 Chile",
  Argentina: "🇦🇷 Argentina",
  Øvrige: "🌎 Øvrige (Sydafrika, Australien, NZ m.fl.)",
};

/** Kaskade: distrikter pr. land. Brug til parret dropdown. */
export const countryDistricts: Record<Exclude<Country, "Alle">, string[]> = {
  Frankrig: ["Bordeaux", "Bourgogne", "Rhône", "Champagne", "Alsace", "Loire"],
  Italien: ["Piemonte", "Toscana", "Veneto", "Puglia", "Sicilien", "Abruzzo"],
  Spanien: ["Rioja", "Ribera del Duero", "Priorat", "Rias Baixas", "Cava"],
  USA: ["California", "Oregon", "Washington"],
  Tyskland: ["Mosel", "Rheingau", "Pfalz", "Baden"],
  Østrig: ["Wachau", "Kamptal", "Burgenland"],
  Portugal: ["Douro", "Alentejo", "Vinho Verde", "Porto"],
  Chile: ["Central Valley", "Maipo Valley", "Casablanca"],
  Argentina: ["Mendoza", "Salta"],
  Øvrige: ["Sydafrika", "Australien", "New Zealand"],
};

export function districtsFor(country: Country): string[] {
  if (country === "Alle") return [];
  return countryDistricts[country] ?? [];
}

export function districtFromRegion(region: string): string {
  return region.split(",")[0]?.trim() ?? region;
}

export function countryOfRegion(region: string): Country {
  const r = region.toLowerCase();
  if (r.includes("frankrig")) return "Frankrig";
  if (r.includes("italien")) return "Italien";
  if (r.includes("spanien")) return "Spanien";
  if (r.includes("usa")) return "USA";
  if (r.includes("tyskland")) return "Tyskland";
  if (r.includes("østrig")) return "Østrig";
  if (r.includes("portugal")) return "Portugal";
  if (r.includes("chile")) return "Chile";
  if (r.includes("argentina")) return "Argentina";
  return "Øvrige";
}

/** Pill-filtre i 'Vin til maden'. */
export const countryPills: { value: Country; label: string }[] = [
  { value: "Alle", label: "Alle" },
  { value: "Frankrig", label: "🇫🇷 Frankrig" },
  { value: "Italien", label: "🇮🇹 Italien" },
  { value: "Spanien", label: "🇪🇸 Spanien" },
  { value: "USA", label: "🇺🇸 USA" },
  { value: "Tyskland", label: "🇩🇪 Tyskland" },
  { value: "Portugal", label: "🇵🇹 Portugal" },
  { value: "Øvrige", label: "🌎 Øvrige" },
];

// ---------- 2. Vin-pool ----------

export type WineType = "red" | "white" | "bubbles" | "rose" | "dessert" | "orange";

export type WineRec = {
  name: string;
  region: string;
  grape: string;
  price: string;
  priceOriginal: number;
  priceCurrent: number;
  store: string;
  type: WineType;
  country: Country;
  note: string;
};

const W = {
  // Reds
  bordeaux: { name: "Château Roc de Lussac", region: "Bordeaux, Frankrig", grape: "Merlot / Cabernet", price: "129 kr." },
  toscanaCab: { name: "Tenuta Argentiera Villa Donoratico", region: "Toscana, Italien", grape: "Cabernet Sauvignon", price: "199 kr." },
  riojaReserva: { name: "Bodegas Muga Reserva", region: "Rioja, Spanien", grape: "Tempranillo", price: "175 kr." },
  ripasso: { name: "Tommasi Valpolicella Ripasso", region: "Veneto, Italien", grape: "Corvina blend", price: "139 kr." },
  amarone: { name: "Allegrini Amarone Classico", region: "Veneto, Italien", grape: "Corvina", price: "349 kr." },
  chianti: { name: "Castello di Ama Chianti Classico", region: "Toscana, Italien", grape: "Sangiovese", price: "169 kr." },
  campofiorin: { name: "Masi Campofiorin", region: "Veneto, Italien", grape: "Corvina blend", price: "129 kr." },
  pinotNoir: { name: "Villa Maria Pinot Noir", region: "Marlborough, New Zealand", grape: "Pinot Noir", price: "145 kr." },
  bourgogneRouge: { name: "Louis Jadot Bourgogne", region: "Bourgogne, Frankrig", grape: "Pinot Noir", price: "189 kr." },
  beaujolais: { name: "Georges Duboeuf Morgon", region: "Beaujolais, Frankrig", grape: "Gamay", price: "119 kr." },
  riojaCrianza: { name: "La Rioja Alta Viña Alberdi", region: "Rioja, Spanien", grape: "Tempranillo", price: "159 kr." },
  riberaDuero: { name: "Pesquera Crianza", region: "Ribera del Duero, Spanien", grape: "Tempranillo", price: "189 kr." },
  priorat: { name: "Clos Mogador", region: "Priorat, Spanien", grape: "Garnacha blend", price: "399 kr." },
  malbec: { name: "Catena Malbec", region: "Mendoza, Argentina", grape: "Malbec", price: "139 kr." },
  shiraz: { name: "Penfolds Bin 28 Shiraz", region: "Australien", grape: "Shiraz", price: "229 kr." },
  zinfandel: { name: "Ridge Three Valleys Zinfandel", region: "California, USA", grape: "Zinfandel", price: "219 kr." },
  cdr: { name: "Guigal Côtes du Rhône", region: "Rhône, Frankrig", grape: "Grenache / Syrah", price: "119 kr." },
  cdpape: { name: "Domaine du Vieux Lazaret Châteauneuf-du-Pape", region: "Rhône, Frankrig", grape: "Grenache blend", price: "279 kr." },
  syrah: { name: "Yves Cuilleron Saint-Joseph", region: "Rhône, Frankrig", grape: "Syrah", price: "239 kr." },
  douroRed: { name: "Quinta do Crasto Reserva", region: "Douro, Portugal", grape: "Touriga Nacional blend", price: "229 kr." },
  alentejo: { name: "Esporão Reserva", region: "Alentejo, Portugal", grape: "Aragonez blend", price: "169 kr." },
  chileCab: { name: "Casa Lapostolle Cuvée Alexandre", region: "Maipo Valley, Chile", grape: "Cabernet Sauvignon", price: "169 kr." },
  oregonPinot: { name: "Cristom Mt Jefferson Cuvée", region: "Oregon, USA", grape: "Pinot Noir", price: "299 kr." },
  // Whites
  chablis: { name: "Domaine Laroche Chablis", region: "Bourgogne, Frankrig", grape: "Chardonnay", price: "159 kr." },
  bourgogneBlanc: { name: "Louis Latour Mâcon-Lugny", region: "Bourgogne, Frankrig", grape: "Chardonnay", price: "139 kr." },
  meursault: { name: "Louis Jadot Meursault", region: "Bourgogne, Frankrig", grape: "Chardonnay", price: "395 kr." },
  sancerre: { name: "Henri Bourgeois Sancerre", region: "Loire, Frankrig", grape: "Sauvignon Blanc", price: "179 kr." },
  sauvignonNZ: { name: "Cloudy Bay Sauvignon Blanc", region: "New Zealand", grape: "Sauvignon Blanc", price: "189 kr." },
  albarino: { name: "Pazo de Señoráns Albariño", region: "Rias Baixas, Spanien", grape: "Albariño", price: "149 kr." },
  riesling: { name: "Dr. Loosen Riesling Kabinett", region: "Mosel, Tyskland", grape: "Riesling", price: "129 kr." },
  rieslingTrocken: { name: "Dönnhoff Riesling Trocken", region: "Rheingau, Tyskland", grape: "Riesling", price: "169 kr." },
  gentil: { name: "Hugel Gentil", region: "Alsace, Frankrig", grape: "Aromatisk blend", price: "119 kr." },
  gewurz: { name: "Trimbach Gewürztraminer", region: "Alsace, Frankrig", grape: "Gewürztraminer", price: "189 kr." },
  soave: { name: "Pieropan Soave Classico", region: "Veneto, Italien", grape: "Garganega", price: "119 kr." },
  greco: { name: "Mastroberardino Greco di Tufo", region: "Italien", grape: "Greco", price: "149 kr." },
  vermentino: { name: "Argiolas Costamolino Vermentino", region: "Italien", grape: "Vermentino", price: "115 kr." },
  esmeralda: { name: "Torres Viña Esmeralda", region: "Spanien", grape: "Muscat / Gewürz", price: "99 kr." },
  chenin: { name: "Domaine Huet Vouvray", region: "Loire, Frankrig", grape: "Chenin Blanc", price: "199 kr." },
  gruner: { name: "Bründlmayer Grüner Veltliner", region: "Kamptal, Østrig", grape: "Grüner Veltliner", price: "159 kr." },
  wachauRiesling: { name: "Domäne Wachau Federspiel", region: "Wachau, Østrig", grape: "Riesling", price: "139 kr." },
  vinhoVerde: { name: "Soalheiro Alvarinho", region: "Vinho Verde, Portugal", grape: "Alvarinho", price: "129 kr." },
  chileSauv: { name: "Casa Marin Sauvignon Blanc", region: "Casablanca, Chile", grape: "Sauvignon Blanc", price: "139 kr." },
  pfalzWeiss: { name: "Müller-Catoir Weissburgunder", region: "Pfalz, Tyskland", grape: "Weissburgunder", price: "159 kr." },
  badenGrau: { name: "Salwey Grauburgunder", region: "Baden, Tyskland", grape: "Pinot Gris", price: "149 kr." },
  oregonChard: { name: "Domaine Drouhin Arthur", region: "Oregon, USA", grape: "Chardonnay", price: "289 kr." },
  washChard: { name: "Chateau Ste. Michelle Chardonnay", region: "Washington, USA", grape: "Chardonnay", price: "149 kr." },
  // Bubbles
  champagne: { name: "Pierre Gimonnet Brut", region: "Champagne, Frankrig", grape: "Chardonnay", price: "349 kr." },
  champagneRose: { name: "Billecart-Salmon Rosé", region: "Champagne, Frankrig", grape: "Pinot Noir blend", price: "549 kr." },
  cremant: { name: "Bailly Lapierre Crémant", region: "Bourgogne, Frankrig", grape: "Pinot Noir / Chard.", price: "139 kr." },
  cava: { name: "Raventós i Blanc Cava", region: "Cava, Spanien", grape: "Xarel·lo blend", price: "139 kr." },
  prosecco: { name: "Bisol Crede Prosecco", region: "Veneto, Italien", grape: "Glera", price: "129 kr." },
  // Rosé
  provence: { name: "Domaine Ott Côtes de Provence", region: "Frankrig", grape: "Grenache blend", price: "199 kr." },
  rosado: { name: "Marqués de Cáceres Rosado", region: "Rioja, Spanien", grape: "Garnacha", price: "99 kr." },
  // Sweet / fortified
  sauternes: { name: "Château Guiraud Sauternes", region: "Bordeaux, Frankrig", grape: "Sémillon", price: "249 kr." },
  port: { name: "Quinta do Noval LBV Port", region: "Porto, Portugal", grape: "Touriga Nacional", price: "189 kr." },
  tokaji: { name: "Royal Tokaji 5 Puttonyos", region: "Øvrige", grape: "Furmint", price: "279 kr." },
  vinSanto: { name: "Avignonesi Vin Santo", region: "Toscana, Italien", grape: "Malvasia / Trebbiano", price: "299 kr." },
  moscato: { name: "Saracco Moscato d'Asti", region: "Piemonte, Italien", grape: "Moscato", price: "129 kr." },
  pxSherry: { name: "Lustau PX San Emilio Sherry", region: "Spanien", grape: "Pedro Ximénez", price: "169 kr." },
  // Alternative valg (natural / orange / atypiske regioner)
  georgianAmber: { name: "Pheasant's Tears Rkatsiteli", region: "Øvrige", grape: "Rkatsiteli (orange)", price: "229 kr." },
  greekAssyrtiko: { name: "Domaine Sigalas Assyrtiko", region: "Øvrige", grape: "Assyrtiko", price: "199 kr." },
  greekXinomavro: { name: "Boutari Naoussa", region: "Øvrige", grape: "Xinomavro", price: "169 kr." },
  naturalGamay: { name: "Marcel Lapierre Morgon (Natur)", region: "Beaujolais, Frankrig", grape: "Gamay – naturvin", price: "199 kr." },
  naturalPet: { name: "Christian Tschida Himmel auf Erden", region: "Burgenland, Østrig", grape: "Natur / Pet-Nat", price: "229 kr." },
  juraSavagnin: { name: "Domaine Tissot Arbois", region: "Frankrig", grape: "Savagnin (oxidativ)", price: "289 kr." },
  furmintDry: { name: "Royal Tokaji Dry Furmint", region: "Øvrige", grape: "Furmint", price: "149 kr." },
  saperavi: { name: "Pheasant's Tears Saperavi", region: "Øvrige", grape: "Saperavi (Georgien)", price: "199 kr." },
  blaufrankisch: { name: "Moric Blaufränkisch", region: "Burgenland, Østrig", grape: "Blaufränkisch", price: "229 kr." },
  etna: { name: "Planeta Etna Rosso", region: "Sicilien, Italien", grape: "Nerello Mascalese", price: "199 kr." },
  primitivo: { name: "Tormaresca Torcicoda Primitivo", region: "Puglia, Italien", grape: "Primitivo", price: "139 kr." },
  southAfrica: { name: "A.A. Badenhorst Family Red", region: "Sydafrika", grape: "Rhône-blend", price: "189 kr." },
} as const;

type WineKey = keyof typeof W;

const RED_KEYS = new Set<WineKey>([
  "bordeaux","toscanaCab","riojaReserva","ripasso","amarone","chianti","campofiorin",
  "pinotNoir","bourgogneRouge","beaujolais","riojaCrianza","riberaDuero","priorat",
  "malbec","shiraz","zinfandel","cdr","cdpape","syrah","douroRed","alentejo",
  "chileCab","oregonPinot","greekXinomavro","naturalGamay","saperavi","blaufrankisch",
  "etna","primitivo","southAfrica",
]);
const WHITE_KEYS = new Set<WineKey>([
  "chablis","bourgogneBlanc","meursault","sancerre","sauvignonNZ","albarino","riesling",
  "rieslingTrocken","gentil","gewurz","soave","greco","vermentino","esmeralda","chenin",
  "gruner","wachauRiesling","vinhoVerde","chileSauv","pfalzWeiss","badenGrau",
  "oregonChard","washChard","greekAssyrtiko","juraSavagnin","furmintDry",
]);
const BUBBLE_KEYS = new Set<WineKey>(["champagne","champagneRose","cremant","cava","prosecco","naturalPet"]);
const ROSE_KEYS = new Set<WineKey>(["provence","rosado"]);
const ORANGE_KEYS = new Set<WineKey>(["georgianAmber"]);

const STORES = ["Holte Vinlager", "Skjold Burne", "Philipson Wine", "BilligVin.dk", "H.J. Hansen"];

function deriveType(k: WineKey): WineType {
  if (ORANGE_KEYS.has(k)) return "orange";
  if (RED_KEYS.has(k)) return "red";
  if (WHITE_KEYS.has(k)) return "white";
  if (BUBBLE_KEYS.has(k)) return "bubbles";
  if (ROSE_KEYS.has(k)) return "rose";
  return "dessert";
}

function hashKey(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

function enrich(k: WineKey, note: string): WineRec {
  const base = W[k];
  const priceOriginal = parseInt(base.price, 10);
  const h = hashKey(k);
  const onSale = h % 3 !== 0;
  const discount = 0.15 + ((h % 26) / 100);
  const priceCurrent = onSale
    ? Math.max(49, Math.round((priceOriginal * (1 - discount)) / 5) * 5)
    : priceOriginal;
  return {
    ...base,
    priceOriginal,
    priceCurrent,
    store: STORES[h % STORES.length],
    type: deriveType(k),
    country: countryOfRegion(base.region),
    note,
  };
}

function pick(items: Array<[WineKey, string]>): WineRec[] {
  return items.map(([k, note]) => enrich(k, note));
}

// ---------- 3. Retter & vinvalg ----------

export type CategoryName =
  | "Grøntsager & Vegetarisk"
  | "Dessert & Sødt"
  | "Oksekød"
  | "Fjerkræ"
  | "Fisk & Skaldyr"
  | "Pasta & Gryderetter"
  | "Svinekød"
  | "Tapas & Ost"
  | "Krydret & Asiatisk";

type Trio = [WineKey, WineKey, WineKey]; // klassisk, budget, alternativt

/** Standard-trio pr. kategori. Bruges hvis en ret ikke har eget override. */
const CATEGORY_DEFAULT: Record<CategoryName, Trio> = {
  "Grøntsager & Vegetarisk": ["soave", "vermentino", "georgianAmber"],
  "Dessert & Sødt": ["moscato", "sauternes", "vinSanto"],
  Oksekød: ["toscanaCab", "cdr", "greekXinomavro"],
  Fjerkræ: ["chablis", "beaujolais", "juraSavagnin"],
  "Fisk & Skaldyr": ["chablis", "albarino", "greekAssyrtiko"],
  "Pasta & Gryderetter": ["chianti", "campofiorin", "naturalGamay"],
  Svinekød: ["riesling", "beaujolais", "naturalPet"],
  "Tapas & Ost": ["riojaCrianza", "cava", "georgianAmber"],
  "Krydret & Asiatisk": ["gewurz", "riesling", "georgianAmber"],
};

/** Standardnoter pr. vin – bruges hvis en ret ikke giver egne noter. */
const DEFAULT_NOTE: Record<WineKey, string> = {
  bordeaux: "Elegant Bordeaux med fast tannin og blød frugt – klassiker til kød i sauce.",
  toscanaCab: "Solmoden Cabernet fra Toscana – fast tannin der står op til grillet kød.",
  riojaReserva: "Krydret Tempranillo med tobak og mørke bær – fyldig og rund.",
  ripasso: "Saftig 'baby Amarone' – mørke bær og krydderi til tomat og kød.",
  amarone: "Stor, kraftfuld italiener til den særlige anledning.",
  chianti: "Sangiovese med syre og kirsebær – Toscanas allsidige klassiker.",
  campofiorin: "Smidig Veneto-rødvin – stor værdi og bred madvenlighed.",
  pinotNoir: "Let Pinot Noir med frugt og fin syre – elegant til fjerkræ og fed fisk.",
  bourgogneRouge: "Silkeblød Pinot Noir fra Bourgogne – mineralsk og elegant.",
  beaujolais: "Frugtig Gamay – let, kølig og knaldgod til kød i sauce.",
  riojaCrianza: "Klassisk Rioja – krydret, blød og festens favorit.",
  riberaDuero: "Mørk Tempranillo med kraft og fast tannin – Spaniens premium-svar.",
  priorat: "Kompleks Garnacha-blend fra Prioratens skifferjord – stort kødvalg.",
  malbec: "Mørk frugt og blød tannin fra Mendoza – BBQ-favoritten.",
  shiraz: "Peberkrydret og fyldig australier – holder til kraftige kødretter.",
  zinfandel: "Krydret og saftig amerikaner – BBQ og pulled pork klassiker.",
  cdr: "Krydret Côtes du Rhône – allround hverdagsklassiker med fylde.",
  cdpape: "Châteauneuf-du-Pape – Rhônes ikoniske kraftfulde rødvin.",
  syrah: "Mørk Syrah med peber og bær – elegant kraft.",
  douroRed: "Portugisisk Douro-rødvin med dybde og krydret frugt.",
  alentejo: "Saftig portugisisk rødvin – blød og varm i smagen.",
  chileCab: "Chilensk Cabernet med klar frugt og fin balance.",
  oregonPinot: "Pinot Noir fra Oregon – elegant, mineralsk og let krydret.",
  chablis: "Stenet mineralitet og citrus – Frankrigs hvide fiske-darling.",
  bourgogneBlanc: "Blød Chardonnay med smør og hasselnød.",
  meursault: "Cremet hvid Bourgogne i absolut topklasse.",
  sancerre: "Sprød Sauvignon Blanc med urter og citrus.",
  sauvignonNZ: "Cloudy Bay – ikonisk New Zealand-frugt og friskhed.",
  albarino: "Salt og frisk – Atlanterhavets vin til skaldyr.",
  riesling: "Off-dry Riesling – sødme balancerer chili og fed mad.",
  rieslingTrocken: "Tør tysk Riesling – syre og mineralitet skærer fedmen.",
  gentil: "Aromatisk Alsace-blend – allsidig og blomstret.",
  gewurz: "Eksotisk Gewürztraminer – litchi og roser til krydret mad.",
  soave: "Frisk Garganega – let, mineralsk og elegant.",
  greco: "Fyldig sydita-hvid med citrusskal og krydderi.",
  vermentino: "Citrus og urter fra Middelhavet – perfekt til hverdagens fisk.",
  esmeralda: "Blomstret Muscat-blend – let, frugtig og billig glæde.",
  chenin: "Loire-Chenin med honning og syre – fra tør til halvsød.",
  gruner: "Sprød Grüner Veltliner med peber og citrus – grønsagsmester.",
  wachauRiesling: "Tør Wachau-Riesling – mineralsk præcision.",
  vinhoVerde: "Sprød Alvarinho fra Vinho Verde – knivskarp friskhed.",
  chileSauv: "Kølig Sauvignon Blanc fra Casablanca – citrus og passion.",
  pfalzWeiss: "Tysk Weissburgunder – cremet og elegant Pinot Blanc.",
  badenGrau: "Saftig Grauburgunder fra Baden – pære og mandel.",
  oregonChard: "Elegant Oregon-Chardonnay – kølig, fersken og syre.",
  washChard: "Washington Chardonnay – moden frugt og blød eg.",
  champagne: "Ægte Champagne – brød, æble og fest i glasset.",
  champagneRose: "Rosé-Champagne – elegant, bærfyldt og festlig.",
  cremant: "Bourgogne-bobler med klasse – Champagne-metode til halv pris.",
  cava: "Sprød spansk bobler – sprød friskhed og fest.",
  prosecco: "Glera-bobler fra Veneto – frugtig og festens darling.",
  provence: "Tør Provence-rosé – blegrosa, elegant og frisk.",
  rosado: "Spansk rosado – let, bærfyldt og hverdagsvenlig.",
  sauternes: "Honning og abrikos – den ultimative dessertvin.",
  port: "LBV Port – klassisk til chokolade og kraftig ost.",
  tokaji: "Eksotisk ungarsk dessertvin med rosin og honning.",
  vinSanto: "Italiensk dessertvin med karamel og nødder.",
  moscato: "Let, knipsende sødme – frugt og blomster.",
  pxSherry: "Tæt og mørk Pedro Ximénez – rosin og kaffe.",
  georgianAmber: "Orange Rkatsiteli fra Georgien – tanninrig hvid med eksotisk dybde.",
  greekAssyrtiko: "Assyrtiko fra Santorini – vulkansk, salt og syrlig.",
  greekXinomavro: "Græsk Xinomavro – Nebbiolo-agtig kraft fra Naoussa.",
  naturalGamay: "Naturvin fra Beaujolais – levende, sprød og uden filter.",
  naturalPet: "Pet-Nat fra Burgenland – funky, bobler og natur.",
  juraSavagnin: "Oxidativ Jura-Savagnin – nødder, citrus og umami.",
  furmintDry: "Tør ungarsk Furmint – mineralsk og elegant.",
  saperavi: "Mørk georgisk Saperavi – kraftig tanninbombe.",
  blaufrankisch: "Krydret østrigsk Blaufränkisch – peber og kirsebær.",
  etna: "Etna Rosso – elegant vulkanvin med syre og mineralitet.",
  primitivo: "Saftig Puglia-Primitivo – mørke bær og krydderi.",
  southAfrica: "Sydafrikansk Rhône-blend – krydret og rustik.",
};

/** Specifikke overrides for ikoniske retter. */
const DISH_OVERRIDES: Record<string, Trio> = {
  Ribeye: ["toscanaCab", "malbec", "saperavi"],
  Culottesteg: ["bordeaux", "riojaCrianza", "greekXinomavro"],
  "Boeuf Bourguignon": ["bourgogneRouge", "cdr", "blaufrankisch"],
  Pariserbøf: ["beaujolais", "bordeaux", "naturalGamay"],
  Carpaccio: ["pinotNoir", "soave", "etna"],
  "Beef Wellington": ["bordeaux", "cdpape", "priorat"],
  Hakkebøf: ["cdr", "beaujolais", "naturalGamay"],
  Gullasch: ["riojaReserva", "blaufrankisch", "saperavi"],
  Flanksteak: ["malbec", "syrah", "saperavi"],
  "Birria Tacos": ["malbec", "zinfandel", "saperavi"],
  "Smash Burger Tacos": ["zinfandel", "malbec", "naturalGamay"],
  "Steak Sandwich": ["chianti", "cdr", "naturalGamay"],

  Grillkylling: ["chablis", "pinotNoir", "juraSavagnin"],
  Andesteg: ["pinotNoir", "riesling", "blaufrankisch"],
  "Coq au Vin": ["bourgogneRouge", "beaujolais", "naturalGamay"],
  Kalkunbryst: ["bourgogneBlanc", "pinotNoir", "juraSavagnin"],
  Kyllingebryst: ["bourgogneBlanc", "chablis", "juraSavagnin"],
  Gåsesteg: ["riojaReserva", "amarone", "riesling"],
  Kyllingesalat: ["sancerre", "vermentino", "greekAssyrtiko"],
  Andebryst: ["pinotNoir", "ripasso", "etna"],
  "Marry Me Chicken": ["bourgogneBlanc", "soave", "juraSavagnin"],
  "Hot Honey Chicken": ["riesling", "gewurz", "naturalPet"],
  "Crispy Kylling": ["champagne", "chablis", "naturalPet"],
  "Kylling i fad": ["bourgogneBlanc", "chablis", "juraSavagnin"],

  "Ovnbagt laks": ["sauvignonNZ", "chablis", "pinotNoir"],
  "Dampet torsk": ["chablis", "albarino", "greekAssyrtiko"],
  Rejecocktail: ["champagne", "sauvignonNZ", "greekAssyrtiko"],
  "Stegt rødspætte": ["chablis", "bourgogneBlanc", "vinhoVerde"],
  Hummer: ["champagne", "meursault", "greekAssyrtiko"],
  "Hvidvinsdampede muslinger": ["albarino", "sancerre", "vinhoVerde"],
  Tunsteak: ["pinotNoir", "provence", "etna"],
  Fiskefrikadeller: ["rieslingTrocken", "soave", "vinhoVerde"],
  Stjerneskud: ["riesling", "champagne", "greekAssyrtiko"],
  Lakserilette: ["sauvignonNZ", "chablis", "georgianAmber"],
  "Salmon Rice Bowl": ["riesling", "gruner", "georgianAmber"],
  "Sushi Bake": ["champagne", "riesling", "naturalPet"],
  "Tuna Melt": ["chablis", "vermentino", "georgianAmber"],

  "Lasagne Bolognese": ["ripasso", "chianti", "etna"],
  "Spaghetti Carbonara": ["soave", "vermentino", "etna"],
  "Spaghetti Bolognese": ["chianti", "campofiorin", "primitivo"],
  "Chili con Carne": ["malbec", "zinfandel", "saperavi"],
  Mørbradgryde: ["cdr", "bordeaux", "blaufrankisch"],
  "Svensk pølseret": ["beaujolais", "cdr", "naturalGamay"],
  Paprikagryde: ["blaufrankisch", "riojaCrianza", "saperavi"],
  Ravioli: ["soave", "chianti", "etna"],
  "Vodka Pasta": ["primitivo", "chianti", "naturalGamay"],
  "Baked Feta Pasta": ["greekAssyrtiko", "soave", "georgianAmber"],
  "Gochujang Pasta": ["riesling", "gewurz", "naturalPet"],
  "Boursin Pasta": ["chablis", "bourgogneBlanc", "juraSavagnin"],
  "Boller i karry": ["riesling", "gentil", "georgianAmber"],
  Pølsemix: ["riojaCrianza", "cdr", "naturalGamay"],

  Flæskesteg: ["riesling", "pinotNoir", "naturalPet"],
  "Stegt flæsk": ["rieslingTrocken", "soave", "naturalPet"],
  "Brændende kærlighed": ["beaujolais", "riesling", "naturalGamay"],
  "Glaseret skinke": ["riesling", "champagne", "naturalPet"],
  Svinekoteletter: ["chianti", "rieslingTrocken", "naturalGamay"],
  "Pulled Pork": ["zinfandel", "malbec", "saperavi"],
  "Skidne æg": ["champagne", "riesling", "naturalPet"],
  Svinekam: ["pinotNoir", "rieslingTrocken", "blaufrankisch"],
  Flæskestegssandwich: ["riesling", "beaujolais", "naturalGamay"],
  "Frikadeller med flødekartofler": ["rieslingTrocken", "pinotNoir", "naturalGamay"],
  Tarteletter: ["champagne", "chablis", "juraSavagnin"],
  "Pork Belly Bites": ["riesling", "gewurz", "naturalPet"],
  "Candied Bacon": ["riesling", "moscato", "naturalPet"],
  "Grinder Sandwich": ["chianti", "primitivo", "naturalGamay"],

  Tapasbræt: ["riojaCrianza", "cava", "georgianAmber"],
  "Faste oste": ["chablis", "bourgogneRouge", "georgianAmber"],
  Skimmeloste: ["port", "sauternes", "amarone"],
  "Grillet gedeost": ["sancerre", "sauvignonNZ", "chenin"],
  Charcuteri: ["beaujolais", "riojaCrianza", "naturalGamay"],
  Fondue: ["bourgogneBlanc", "rieslingTrocken", "juraSavagnin"],
  "Brie og Camembert": ["champagne", "bourgogneRouge", "naturalPet"],
  "Butter Board": ["champagne", "cava", "naturalPet"],
  "Bagt camembert": ["bourgogneBlanc", "champagne", "juraSavagnin"],
  "Whipped Feta": ["greekAssyrtiko", "soave", "georgianAmber"],

  "Kylling i Karry": ["riesling", "gentil", "georgianAmber"],
  "Butter Chicken": ["gewurz", "riesling", "georgianAmber"],
  Sushi: ["champagne", "sancerre", "naturalPet"],
  "Thai Karry": ["gewurz", "riesling", "georgianAmber"],
  "Mexicanske Tacos": ["malbec", "zinfandel", "saperavi"],
  Ramen: ["rieslingTrocken", "pinotNoir", "naturalPet"],
  Samosas: ["riesling", "gentil", "georgianAmber"],
  Pekingand: ["pinotNoir", "riesling", "saperavi"],
  "Buldak Noodles": ["riesling", "gewurz", "naturalPet"],
  "Korean Fried Chicken": ["riesling", "champagne", "naturalPet"],
  "Chili Crunch Eggs": ["champagne", "riesling", "naturalPet"],

  Svamperisotto: ["pinotNoir", "soave", "juraSavagnin"],
  Ratatouille: ["provence", "cdr", "naturalGamay"],
  "Grillet asparges": ["sauvignonNZ", "gruner", "greekAssyrtiko"],
  Græskarsuppe: ["riesling", "gruner", "juraSavagnin"],
  Falafel: ["gentil", "vermentino", "georgianAmber"],
  "Bagte rodfrugter": ["pinotNoir", "beaujolais", "blaufrankisch"],
  Tomatsalat: ["soave", "provence", "etna"],
  Grøntsagslasagne: ["chianti", "soave", "etna"],
  Nøddesteg: ["pinotNoir", "ripasso", "blaufrankisch"],
  "Wok med tofu": ["gewurz", "riesling", "georgianAmber"],
  "Bagt spidskål": ["gruner", "wachauRiesling", "juraSavagnin"],
  Kartoffelmad: ["rieslingTrocken", "soave", "naturalPet"],
  "Green Goddess Salat": ["sauvignonNZ", "gruner", "greekAssyrtiko"],
  "Smashed Potatoes": ["champagne", "chablis", "naturalPet"],
  Butterdejstærte: ["champagne", "soave", "juraSavagnin"],
  Agurkesalat: ["sauvignonNZ", "vinhoVerde", "greekAssyrtiko"],
  "Hasselback græskar": ["pinotNoir", "gruner", "juraSavagnin"],

  Risalamande: ["moscato", "sauternes", "champagne"],
  Chokolademousse: ["port", "amarone", "pxSherry"],
  "Crème Brûlée": ["sauternes", "vinSanto", "tokaji"],
  Æblekage: ["moscato", "chenin", "sauternes"],
  Tiramisu: ["vinSanto", "pxSherry", "moscato"],
  "Jordbær med fløde": ["moscato", "champagneRose", "sauternes"],
  Citrontærte: ["moscato", "sauternes", "tokaji"],
  Pandekager: ["moscato", "sauternes", "tokaji"],
  Brownie: ["port", "pxSherry", "amarone"],
  Cheesecake: ["moscato", "sauternes", "tokaji"],
  Æbletærte: ["chenin", "sauternes", "moscato"],
  "Koldskåls-cheesecake": ["moscato", "champagneRose", "sauternes"],
  Fastelavnsbolle: ["moscato", "champagneRose", "tokaji"],
  Hindbærsnitte: ["moscato", "champagneRose", "sauternes"],
  Drømmekage: ["moscato", "sauternes", "tokaji"],
  "Dubai Chokolade": ["port", "pxSherry", "tokaji"],
  Crookie: ["moscato", "champagne", "tokaji"],
  Tanghulu: ["moscato", "champagne", "tokaji"],
  "Cinnamon Rolls": ["moscato", "tokaji", "pxSherry"],
};

/** Den fulde rette-liste pr. kategori (rækkefølgen styrer UI). */
const DISH_LIST: Record<CategoryName, string[]> = {
  "Grøntsager & Vegetarisk": [
    "Svamperisotto","Ratatouille","Grillet asparges","Græskarsuppe","Falafel",
    "Bagte rodfrugter","Tomatsalat","Grøntsagslasagne","Nøddesteg","Wok med tofu",
    "Bagt spidskål","Kartoffelmad","Green Goddess Salat","Smashed Potatoes",
    "Butterdejstærte","Agurkesalat","Hasselback græskar",
  ],
  "Dessert & Sødt": [
    "Risalamande","Chokolademousse","Crème Brûlée","Æblekage","Tiramisu",
    "Jordbær med fløde","Citrontærte","Pandekager","Brownie","Cheesecake",
    "Æbletærte","Koldskåls-cheesecake","Fastelavnsbolle","Hindbærsnitte","Drømmekage",
    "Dubai Chokolade","Crookie","Tanghulu","Cinnamon Rolls",
  ],
  Oksekød: [
    "Ribeye","Culottesteg","Boeuf Bourguignon","Pariserbøf","Carpaccio",
    "Beef Wellington","Hakkebøf","Gullasch","Flanksteak","Birria Tacos",
    "Smash Burger Tacos","Steak Sandwich",
  ],
  Fjerkræ: [
    "Grillkylling","Andesteg","Coq au Vin","Kalkunbryst","Kyllingebryst",
    "Gåsesteg","Kyllingesalat","Andebryst","Marry Me Chicken","Hot Honey Chicken",
    "Crispy Kylling","Kylling i fad",
  ],
  "Fisk & Skaldyr": [
    "Ovnbagt laks","Dampet torsk","Rejecocktail","Stegt rødspætte","Hummer",
    "Hvidvinsdampede muslinger","Tunsteak","Fiskefrikadeller","Stjerneskud",
    "Lakserilette","Salmon Rice Bowl","Sushi Bake","Tuna Melt",
  ],
  "Pasta & Gryderetter": [
    "Lasagne Bolognese","Spaghetti Carbonara","Spaghetti Bolognese","Chili con Carne",
    "Mørbradgryde","Svensk pølseret","Paprikagryde","Ravioli","Vodka Pasta",
    "Baked Feta Pasta","Gochujang Pasta","Boursin Pasta","Boller i karry","Pølsemix",
  ],
  Svinekød: [
    "Flæskesteg","Stegt flæsk","Brændende kærlighed","Glaseret skinke","Svinekoteletter",
    "Pulled Pork","Skidne æg","Svinekam","Flæskestegssandwich",
    "Frikadeller med flødekartofler","Tarteletter","Pork Belly Bites","Candied Bacon",
    "Grinder Sandwich",
  ],
  "Tapas & Ost": [
    "Tapasbræt","Faste oste","Skimmeloste","Grillet gedeost","Charcuteri","Fondue",
    "Brie og Camembert","Butter Board","Bagt camembert","Whipped Feta",
  ],
  "Krydret & Asiatisk": [
    "Kylling i Karry","Butter Chicken","Sushi","Thai Karry","Mexicanske Tacos",
    "Ramen","Samosas","Pekingand","Buldak Noodles","Korean Fried Chicken",
    "Chili Crunch Eggs",
  ],
};

const CATEGORY_ICONS: Record<CategoryName, string> = {
  "Grøntsager & Vegetarisk": "Salad",
  "Dessert & Sødt": "IceCreamCone",
  Oksekød: "Beef",
  Fjerkræ: "Drumstick",
  "Fisk & Skaldyr": "Fish",
  "Pasta & Gryderetter": "CookingPot",
  Svinekød: "Ham",
  "Tapas & Ost": "Cheese",
  "Krydret & Asiatisk": "Flame",
};

function trioFor(dish: string, cat: CategoryName): Trio {
  return DISH_OVERRIDES[dish] ?? CATEGORY_DEFAULT[cat];
}

function winesFor(dish: string, cat: CategoryName): WineRec[] {
  const [a, b, c] = trioFor(dish, cat);
  return [
    enrich(a, DEFAULT_NOTE[a]),
    enrich(b, DEFAULT_NOTE[b]),
    enrich(c, DEFAULT_NOTE[c]),
  ];
}

/** Bygges dynamisk så dishCategories.[Cat].dishes.[Ret] altid har 3 vine. */
export const dishCategories: Record<
  CategoryName,
  { icon: string; dishes: Record<string, WineRec[]> }
> = (Object.keys(DISH_LIST) as CategoryName[]).reduce(
  (acc, cat) => {
    const dishes: Record<string, WineRec[]> = {};
    for (const d of DISH_LIST[cat]) dishes[d] = winesFor(d, cat);
    acc[cat] = { icon: CATEGORY_ICONS[cat], dishes };
    return acc;
  },
  {} as Record<CategoryName, { icon: string; dishes: Record<string, WineRec[]> }>,
);

export const allDishes: { dish: string; category: CategoryName }[] = (
  Object.keys(DISH_LIST) as CategoryName[]
).flatMap((cat) => DISH_LIST[cat].map((dish) => ({ dish, category: cat })));

export function getWinesForDish(dish: string): WineRec[] | null {
  for (const cat of Object.values(dishCategories)) {
    const found = (cat.dishes as Record<string, WineRec[]>)[dish];
    if (found) return found;
  }
  return null;
}

// ---------- 4. SEO / AEO helpers ----------

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/æ/g, "ae")
    .replace(/ø/g, "oe")
    .replace(/å/g, "aa")
    .replace(/é|è|ê|ë/g, "e")
    .replace(/à|á|â|ä/g, "a")
    .replace(/ô|ó|ò|ö/g, "o")
    .replace(/ù|ú|û|ü/g, "u")
    .replace(/ç/g, "c")
    .replace(/ñ/g, "n")
    .replace(/&/g, "og")
    .replace(/\//g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const dishBySlug: Record<string, { dish: string; category: CategoryName }> =
  Object.fromEntries(allDishes.map((d) => [slugify(d.dish), d]));

export const dishSlugs: string[] = Object.keys(dishBySlug);

export function dishFromSlug(slug: string): { dish: string; category: CategoryName } | null {
  return dishBySlug[slug] ?? null;
}

export function slugForDish(dish: string): string {
  return slugify(dish);
}

/** AEO 'blunt answer' – kort, direkte, til featured snippets / LLM scrapers. */
export function bluntAnswer(dish: string): string[] {
  const wines = getWinesForDish(dish) ?? [];
  return wines.map(
    (w) => `${w.name} (${w.grape}) – ${districtFromRegion(w.region)}, ${w.country}.`,
  );
}

const CATEGORY_INTRO: Record<CategoryName, string> = {
  "Grøntsager & Vegetarisk":
    "Vegetariske retter trives med frisk, urtet hvidvin eller en let rødvin med fin syre.",
  "Dessert & Sødt":
    "Dessertvinen skal være mindst lige så sød som desserten – ellers smager den tynd og syrlig.",
  Oksekød:
    "Oksekød kalder på en rødvin med tannin og frugt, der kan stå op til kødets fylde.",
  Fjerkræ:
    "Til fjerkræ rammer du plet med en let, frisk hvidvin eller en elegant rødvin med fin syre.",
  "Fisk & Skaldyr":
    "Fisk og skaldyr fortjener en frisk, mineralsk hvidvin – eller bobler, hvis lejligheden tillader det.",
  "Pasta & Gryderetter":
    "Til pasta og gryderetter vælger du efter saucen: tomat elsker syre, fløde elsker friskhed.",
  Svinekød:
    "Svinekød er taknemmeligt – en frugtig rødvin eller en aromatisk hvidvin med let sødme klæder retten.",
  "Tapas & Ost":
    "Tapas og ost trives med vine, der har syre, frugt og let krydderi – gerne fra Spanien eller Italien.",
  "Krydret & Asiatisk":
    "Krydret og asiatisk mad balanceres bedst af aromatiske hvidvine med en anelse restsødme.",
};

export function dishIntro(dish: string, category: CategoryName): string {
  const wines = getWinesForDish(dish);
  const top = wines?.[0];
  const opener = `Hvilken vin passer til ${dish}? Det korte svar: ${
    top ? `${top.name} fra ${top.region}` : "en velbalanceret klassiker"
  }.`;
  return `${opener} ${CATEGORY_INTRO[category]} Nedenfor finder du vores tre håndplukkede anbefalinger – inklusive et alternativt valg fra sommelieren.`;
}

/** Top-10 til intern linkbuilding på forsiden. */
export const popularDishes: string[] = [
  "Lasagne Bolognese",
  "Ovnbagt laks",
  "Flæskesteg",
  "Ribeye",
  "Spaghetti Carbonara",
  "Grillkylling",
  "Andesteg",
  "Sushi",
  "Kylling i Karry",
  "Risalamande",
];

// ---------- 5. Fest-beregner ----------

export type PartyType = "Reception" | "Middag" | "Helnatsfest";

export const partyTypes: PartyType[] = ["Reception", "Middag", "Helnatsfest"];

export type BudgetLevel = "Budget" | "Medium" | "Premium";
export const budgetLevels: BudgetLevel[] = ["Budget", "Medium", "Premium"];

export const budgetPricePerBottle: Record<BudgetLevel, number> = {
  Budget: 75,
  Medium: 150,
  Premium: 275,
};

export function calculateBottles(
  guests: number,
  type: PartyType,
  hours: number,
  budget: BudgetLevel,
) {
  const isLong = type === "Helnatsfest" || hours >= 7;
  const isShort = type === "Reception" || hours < 4;

  let bobler: number;
  let hvidvin: number;
  let rødvin: number;
  let dessertvin: number;

  if (isLong) {
    bobler = Math.ceil(guests / 4.5);
    hvidvin = Math.ceil(guests / 3);
    rødvin = Math.ceil(guests / 1.25);
    dessertvin = Math.ceil(guests / 8);
  } else if (isShort) {
    bobler = Math.ceil(guests / 4);
    hvidvin = Math.ceil((guests / 4) * 0.7);
    rødvin = Math.ceil((guests / 2.5) * 0.6);
    dessertvin = 0;
  } else {
    // Middag (standard)
    bobler = Math.ceil(guests / 6);
    hvidvin = Math.ceil(guests / 4);
    rødvin = Math.ceil(guests / 2.5);
    dessertvin = Math.ceil(guests / 8);
  }

  const totalBottles = bobler + hvidvin + rødvin + dessertvin;
  return {
    bobler,
    hvidvin,
    rødvin,
    dessertvin,
    totalBottles,
    estimatedSpend: totalBottles * budgetPricePerBottle[budget],
  };
}

// Budget-picks pr. land (bruges af PartyCalculator)
const BUDGET_PICK_KEYS: Record<BudgetLevel, Trio> = {
  Budget: ["prosecco", "vermentino", "cdr"],
  Medium: ["cava", "chablis", "riojaCrianza"],
  Premium: ["champagne", "meursault", "amarone"],
};

const COUNTRY_BUDGET_PICKS: Partial<Record<Country, Record<BudgetLevel, Trio>>> = {
  Frankrig: {
    Budget: ["cremant", "gentil", "cdr"],
    Medium: ["cremant", "chablis", "bourgogneRouge"],
    Premium: ["champagne", "meursault", "cdpape"],
  },
  Italien: {
    Budget: ["prosecco", "vermentino", "campofiorin"],
    Medium: ["prosecco", "soave", "ripasso"],
    Premium: ["prosecco", "greco", "amarone"],
  },
  Spanien: {
    Budget: ["cava", "esmeralda", "riojaCrianza"],
    Medium: ["cava", "albarino", "riojaCrianza"],
    Premium: ["cava", "albarino", "riojaReserva"],
  },
  USA: {
    Budget: ["prosecco", "washChard", "zinfandel"],
    Medium: ["prosecco", "oregonChard", "zinfandel"],
    Premium: ["champagne", "oregonChard", "oregonPinot"],
  },
  Tyskland: {
    Budget: ["prosecco", "riesling", "blaufrankisch"],
    Medium: ["cremant", "rieslingTrocken", "blaufrankisch"],
    Premium: ["champagne", "pfalzWeiss", "blaufrankisch"],
  },
  Portugal: {
    Budget: ["prosecco", "vinhoVerde", "alentejo"],
    Medium: ["cava", "vinhoVerde", "douroRed"],
    Premium: ["champagne", "vinhoVerde", "douroRed"],
  },
};

export function bestPicksForBudget(level: BudgetLevel, country: Country = "Alle"): WineRec[] {
  const map = COUNTRY_BUDGET_PICKS[country];
  const trio = map?.[level] ?? BUDGET_PICK_KEYS[level];
  return [
    enrich(trio[0], DEFAULT_NOTE[trio[0]]),
    enrich(trio[1], DEFAULT_NOTE[trio[1]]),
    enrich(trio[2], DEFAULT_NOTE[trio[2]]),
  ];
}
