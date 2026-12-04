"use client";

import { createContext, useContext } from "react";
import type { PartnerTrade } from "@/lib/partnerLead";

/* The few lines that differ between /handwerk-anfragen and the single-trade partner pages
 * (/partner/*). Defaults are the /handwerk-anfragen copy, so that page needs no provider. */

export type TradeTile = { label: string; src: string; text: string };

export type LpCopy = {
  /** set on a partner page: the hero shows the qualifying partner form for this trade */
  trade: PartnerTrade | null;
  /** every gold CTA that jumps to the form */
  cta: string;
  /** eyebrow on the form card and on the closing panel */
  formEyebrow: string;
  heroPill: string;
  /** first line of the hero h1 (the serif line "durch unser eigenes System." stays) */
  heroLead: string;
  /** the endless all-trades slider under the hero */
  tradeSlider: boolean;
  /** null: all trades + "Außerdem für" chips; otherwise only these tiles */
  tradeTiles: TradeTile[] | null;
  tradeTitle: { lead: string; accent: string; tail: string };
  tradeText: string;
};

export const HANDWERK_COPY: LpCopy = {
  trade: null,
  cta: "Kostenlose Konkurrenz-Analyse sichern",
  formEyebrow: "Kostenlose Konkurrenz-Analyse",
  heroPill: "Eigenes System für Handwerksbetriebe in NRW",
  heroLead: "Mehr Aufträge für dein Handwerk,",
  tradeSlider: true,
  tradeTiles: null,
  tradeTitle: { lead: "Für diese Gewerke ", accent: "bauen wir", tail: " das System." },
  tradeText: "Sechs Gewerke, in denen unser System bereits läuft. Dazu weitere Betriebe, für die wir es gerade aufbauen.",
};

const Ctx = createContext<LpCopy>(HANDWERK_COPY);

export const LpCopyProvider = Ctx.Provider;
export const useLpCopy = () => useContext(Ctx);
