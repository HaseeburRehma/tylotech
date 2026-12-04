/* Partner campaign landing pages (/partner/badsanierung, /photovoltaik, /waermepumpe).
 * One trade per page; the qualifying form is shared by the page and app/api/partner,
 * so both check the same rules. Brief: "TyloTech Partner-LPs Dev-Brief". */

export const PARTNER_TRADES = {
  badsanierung: {
    gewerk: "Badsanierung",
    /** hero line: "Mehr Aufträge für deinen … durch unser eigenes System." */
    business: "Badsanierungs-Betrieb",
    word: "Badsanierer",
    seoTitle: "Für Badsanierer: Anfragen ohne Fixkosten | TyloTech",
  },
  photovoltaik: {
    gewerk: "Photovoltaik",
    business: "Solar-Betrieb",
    word: "Solar-Betrieb",
    seoTitle: "Für Solarbetriebe: Anfragen ohne Fixkosten | TyloTech",
  },
  waermepumpe: {
    gewerk: "Wärmepumpe",
    business: "Wärmepumpen-Betrieb",
    word: "Wärmepumpen-Installateur",
    seoTitle: "Für Wärmepumpen-Betriebe: Anfragen ohne Fixkosten | TyloTech",
  },
} as const;

export type PartnerTrade = keyof typeof PARTNER_TRADES;
export const isPartnerTrade = (v: unknown): v is PartnerTrade => typeof v === "string" && Object.hasOwn(PARTNER_TRADES, v);

export const TEAM = ["nur ich", "2–5", "6–15", "15+"] as const;
export const MEISTER = ["Ja, Meisterbetrieb", "Nein", "in Gründung"] as const;
export const BUDGET = ["< 500 €", "500–1.500 €", "1.500–3.000 €", "3.000 €+"] as const;

export const PL_LIMITS = { firma: 120, name: 100, stadt: 80, site: 200, phone: 40, email: 160, message: 1000 };

export type PartnerLead = {
  firma: string;
  name: string;
  stadt: string;
  site: string;
  team: string;
  meister: string;
  budget: string;
  phone: string;
  email: string;
  /** optional free text */
  message: string;
  consent: boolean;
};

export type PartnerPayload = PartnerLead & {
  trade?: string;
  /** honeypot, must stay empty */
  fax?: string;
  /** ms between opening the page and sending */
  elapsed?: number;
  attribution?: unknown;
};

const oneOf = (list: readonly string[], v: string) => list.includes(v);

export function validatePartner(l: PartnerLead) {
  const e: Partial<Record<keyof PartnerLead, string>> = {};
  if (l.firma.trim().length < 2) e.firma = "Wie heißt dein Betrieb?";
  if (l.name.trim().length < 2) e.name = "Wer ist dein Ansprechpartner?";
  if (l.stadt.trim().length < 2) e.stadt = "In welcher Stadt oder PLZ arbeitest du?";
  if (!/^(https?:\/\/)?[a-z0-9äöüß-]+(\.[a-z0-9äöüß-]+)+(\/\S*)?$/i.test(l.site.trim())) e.site = "Bitte gib eure Website an, z. B. www.dein-betrieb.de.";
  if (!oneOf(TEAM, l.team)) e.team = "Wie groß ist dein Team?";
  if (!oneOf(MEISTER, l.meister)) e.meister = "Bitte wähle aus.";
  if (!oneOf(BUDGET, l.budget)) e.budget = "Bitte wähle dein monatliches Werbebudget.";
  if (l.phone.replace(/\D/g, "").length < 6) e.phone = "Unter welcher Nummer erreichen wir dich?";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(l.email.trim())) e.email = "Bitte prüfe deine E-Mail-Adresse.";
  if (!l.consent) e.consent = "Bitte bestätige, dass wir dich kontaktieren dürfen.";
  return e;
}

/** Soft qualification: low-fit answers are accepted but flagged "nicht priorisiert" for sales.
 *  Never shown to the applicant. */
export function lowFitReasons(l: Pick<PartnerLead, "team" | "meister" | "budget">) {
  const r: string[] = [];
  if (l.team === "nur ich") r.push("Ein-Mann-Betrieb");
  if (l.meister === "Nein") r.push("kein Meisterbetrieb");
  if (l.budget === "< 500 €") r.push("Budget unter 500 €");
  return r;
}
