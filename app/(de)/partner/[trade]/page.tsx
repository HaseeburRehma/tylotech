import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PartnerLandingPage from "@/components/pages/PartnerLandingPage";
import { PARTNER_TRADES, isPartnerTrade } from "@/lib/partnerLead";

/* Partner campaign ad landing pages, one per trade. German only and kept out of search
   results (same as /handwerk-anfragen). */

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(PARTNER_TRADES).map((trade) => ({ trade }));

type Props = { params: Promise<{ trade: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { trade } = await params;
  if (!isPartnerTrade(trade)) return {};
  const t = PARTNER_TRADES[trade];
  const description = `Für ${t.gewerk}-Meisterbetriebe mit eigenem Team: keine Einrichtungsgebühr, kein Retainer, keine Bindung. Exklusive Anfragen per App, nur ein Betrieb pro Gewerk und Stadt.`;
  return {
    title: { absolute: t.seoTitle },
    description,
    alternates: { canonical: `/partner/${trade}` },
    robots: { index: false, follow: true },
    openGraph: { title: t.seoTitle, description, images: [trade === "photovoltaik" ? "/branchen/handwerk/tile-7.webp" : "/branchen/handwerk/tile-1.webp"] },
  };
}

export default async function Page({ params }: Props) {
  const { trade } = await params;
  if (!isPartnerTrade(trade)) notFound();
  return <PartnerLandingPage trade={trade} />;
}
