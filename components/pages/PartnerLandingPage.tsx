import Footer from "@/components/Footer";
import TrustStrip from "@/components/sections/TrustStrip";
import FAQ from "@/components/sections/FAQ";
import { LandingHeader } from "@/components/software/LandingChrome";
import Hero from "@/components/lp/handwerk/Hero";
import { CaseNouh, CaseRohr } from "@/components/lp/handwerk/Cases";
import Methode from "@/components/lp/handwerk/Methode";
import { Abschluss, Gewerke, Gruender, Stimmen, Vergleich } from "@/components/lp/handwerk/Sections";
import { FORM } from "@/components/lp/handwerk/ui";
import CaseStack from "@/components/lp/partner/CaseStack";
import { LpCopyProvider, type LpCopy, type TradeTile } from "@/components/lp/handwerk/copy";
import { PARTNER_TRADES, type PartnerTrade } from "@/lib/partnerLead";

/* Partner campaign pages (/partner/badsanierung, /photovoltaik, /waermepumpe): the
 * /handwerk-anfragen page with one trade, the trade's hero line and the qualifying form.
 * Everything else (cases, TyloHQ, comparison, founder, FAQ) is the same as the base page;
 * there is no trade-specific case yet, so both base cases stay in their order (stacked on scroll). */

const SHK: TradeTile = {
  label: "Sanitär-, Heizungs- & SHK-Betriebe",
  src: "/branchen/handwerk/tile-1.webp",
  text: "Badsanierung, Heizungstausch, Wärmepumpe. Anfragen von Hausbesitzern, die wirklich bauen wollen, nicht nur vergleichen.",
};
const SOLAR: TradeTile = {
  label: "Solar- & Energietechnik",
  src: "/branchen/handwerk/tile-7.webp",
  text: "PV-Anlagen und Speicher für Eigenheimbesitzer, auf Wunsch kombiniert mit Wärmepumpe.",
};

const TILES: Record<PartnerTrade, TradeTile[]> = {
  badsanierung: [SHK],
  photovoltaik: [SOLAR],
  waermepumpe: [SHK, SOLAR],
};

const faq = (word: string) => [
  {
    q: "Wie läuft die kostenlose Standort-Prüfung ab?",
    a: `Du trägst deinen Betrieb und deine Stadt ein. Wir prüfen, ob die Region für ${word} noch frei ist, und melden uns für ein kurzes, unverbindliches Erstgespräch. Kostenlos und ohne Verpflichtung.`,
  },
  {
    q: "Was kostet mich das?",
    a: "Die Prüfung ist kostenlos. Für die Zusammenarbeit gilt: Wir partizipieren an deinem Erfolg und verdienen erst richtig, wenn du verdienst. Die Details besprechen wir am Telefon, passend zu deinem Betrieb.",
  },
  {
    q: "Warum nur ein Betrieb pro Gewerk und Stadt?",
    a: "Weil wir an deinem Erfolg beteiligt sind, können wir nicht gleichzeitig für deinen Mitbewerber arbeiten. Ein Platz pro Gewerk und Stadt. Ist er vergeben, ist die Stadt für dieses Gewerk geschlossen.",
  },
  {
    q: "Woher kommen die Anfragen?",
    a: "Aus unserer bewährten Methode, einem Mix aus Online-Marketing, und unserer eigenen Software TyloHQ, die jede Anfrage erfasst und in Echtzeit in deine App liefert. Keine gekauften Leads, keine geteilten Nummern.",
  },
  {
    q: "Wie schnell geht es los?",
    a: "Nach dem Gespräch richten wir dein System in der Regel innerhalb weniger Wochen ein. Die ersten Anfragen kommen, sobald das System in deiner Stadt läuft.",
  },
];

export default function PartnerLandingPage({ trade }: { trade: PartnerTrade }) {
  const t = PARTNER_TRADES[trade];
  const copy: LpCopy = {
    trade,
    cta: "Kostenlose Standort-Prüfung sichern",
    formEyebrow: "Kostenlose Standort-Prüfung",
    heroPill: "Für Meisterbetriebe mit eigenem Team",
    heroLead: `Mehr Aufträge für deinen ${t.business},`,
    tradeSlider: false,
    tradeTiles: TILES[trade],
    tradeTitle: { lead: `Für deinen ${t.business} `, accent: "bauen wir", tail: " das System." },
    tradeText: `Ein Gewerk, eine Region, ein Betrieb: Wir suchen pro Stadt genau einen ${t.word} mit eigenem Team.`,
  };

  return (
    <LpCopyProvider value={copy}>
      <LandingHeader cta={{ href: FORM, label: "Standort prüfen" }} note="Nur ein Betrieb pro Gewerk und Stadt" />
      <main>
        <Hero />
        <CaseStack first={<CaseRohr />} second={<CaseNouh />} />
        <Methode />
        <Vergleich />
        <Gruender />
        <Gewerke />
        <Stimmen />
        <TrustStrip tone="branche" />
        <FAQ
          items={faq(t.gewerk)}
          tone="branche"
          title={{ lead: "Noch Fragen?", accent: "Kurz beantwortet." }}
          hint={{
            text: "Dann lass uns deine Region einfach kostenlos prüfen. Die Prüfung verpflichtet dich zu nichts, und du weißt danach genau, ob dein Platz noch frei ist.",
            cta: "Region kostenlos prüfen",
            href: FORM,
          }}
          className="scroll-mt-20 bg-white py-14 sm:py-24 lg:py-28"
        />
        <Abschluss />
      </main>
      <Footer />
    </LpCopyProvider>
  );
}
