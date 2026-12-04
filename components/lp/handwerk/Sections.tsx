"use client";

import { useRef } from "react";
import {
  ArrowRight,
  Check,
  CircleDot,
  Fan,
  Frame,
  Grid2x2,
  Hammer,
  Layers,
  LayoutPanelTop,
  Lock,
  MapPin,
  Minus,
  Palette,
  Quote,
  Search,
  Star,
  Thermometer,
  User,
  Wrench,
} from "lucide-react";
import Container from "@/components/ui/Container";
import { GoldButton } from "@/components/branche/ui";
import { CONTACT } from "@/lib/contact";
import { gsap, useLazyGSAP } from "@/lib/gsap";
import { FORM, GoogleG, Pill, SnapSlider, Stars } from "./ui";
import { useLpCopy, type TradeTile } from "./copy";

const head = (st: (t: string, s?: string) => object) => gsap.from(".lp-head > *", { y: 26, opacity: 0, duration: 0.85, ease: "power3.out", stagger: 0.1, scrollTrigger: st(".lp-head") });
const st = (trigger: string, start = "top 82%") => ({ trigger, start, toggleActions: "play none none none" });

/* ---------- 05 · Vergleich ---------- */

const WAYS = [
  {
    tag: "Leadportale",
    title: "Geteilte Anfragen, Preiskampf.",
    points: ["Dieselbe Anfrage geht an fünf Betriebe gleichzeitig", "Wer am schnellsten den Preis senkt, bekommt den Zuschlag", "Keine Bindung, kein Interesse am Abschluss", "Du zahlst pro Lead, egal ob er etwas wird", "Kein eigenes System, keine eigenen Daten"],
    end: "Du kaufst Kontakte, keine Kunden.",
  },
  {
    tag: "Agenturen",
    title: "Du zahlst monatlich und hoffst.",
    points: ["Feste Monatsgebühr, egal was dabei herauskommt", "Reichweite und Reports als Ziel, nicht der Abschluss", "Gemietete Reichweite statt eigenem System", "Wechselnde Ansprechpartner im Ticket-Team", "Der Vertrag läuft, auch wenn nichts läuft"],
    end: "Du zahlst für Aktivität, nicht für Aufträge.",
  },
];
const OURS = ["Eigene Methode plus eigene Software TyloHQ", "Anfragen landen in Echtzeit in deiner App", "Nur ein Betrieb pro Gewerk und Stadt", "Wir partizipieren an deinem Erfolg", "Ein fester Ansprechpartner, der den Abschluss will"];

/** Leadportale / Agenturen column; TyloTech sits between the two (Figma order). */
function WayCard({ w }: { w: (typeof WAYS)[number] }) {
  return (
    <div className="lpv-card flex h-full flex-col rounded-[24px] border border-[#eeedea] bg-[#f6f5f3] p-6 sm:p-[30px]">
      <p className="eyebrow text-[#7d7973]">{w.tag}</p>
      <h3 className="mt-2.5 t-h5 text-[#1a1917] sm:text-[22px] sm:leading-[28px]">{w.title}</h3>
      <ul className="mt-6 flex flex-col gap-3.5">
        {w.points.map((p) => (
          <li key={p} className="t-body-s flex items-start gap-3 text-[#5c5954]">
            <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-[#eae8e4]">
              <Minus className="size-3 text-[#7d7973]" strokeWidth={2.2} aria-hidden />
            </span>
            {p}
          </li>
        ))}
      </ul>
      <p className="t-body-s mt-6 text-[#7d7973]">{w.end}</p>
    </div>
  );
}

export function Vergleich() {
  const root = useRef<HTMLElement>(null);
  useLazyGSAP(
    () => {
      head(st);
      gsap.from(".lpv-card", { y: 44, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.12, scrollTrigger: st(".lpv-grid") });
      gsap.from(".lpv-ours li", { x: 18, opacity: 0, duration: 0.55, ease: "power3.out", stagger: 0.07, delay: 0.3, scrollTrigger: st(".lpv-grid") });
    },
    { scope: root },
  );

  return (
    <section id="vergleich" ref={root} className="scroll-mt-20 bg-white py-14 sm:py-24 lg:py-28">
      <Container>
        <div className="lp-head flex max-w-[820px] flex-col items-start gap-[18px]">
          <Pill icon={CircleDot}>Drei Wege zu neuen Aufträgen</Pill>
          <h2 className="t-h2 text-[#1a1917]">
            Leadportale, Agenturen oder ein Partner, <span className="t-serif text-[#94713f]">der mitverdient.</span>
          </h2>
          <p className="t-body-l text-[#5c5954]">Nur einer der drei Wege hat ein eigenes Interesse daran, dass du wirklich abschließt. Deshalb nehmen wir nur einen Betrieb pro Gewerk und Stadt.</p>
        </div>

        <div className="lpv-grid mt-10 sm:mt-14">
          <SnapSlider label="Drei Wege zu neuen Aufträgen" className="lg:grid-cols-3 lg:items-stretch lg:gap-6">
            {[
              <WayCard key={WAYS[0].tag} w={WAYS[0]} />,
              <div
                key="tylo"
                className="lpv-card lpv-ours relative flex h-full flex-col rounded-[24px] border border-[#d1aa71] bg-[linear-gradient(180deg,#fbf6ee_0%,#f6e9d3_100%)] p-6 shadow-[0_24px_60px_-24px_rgba(168,127,69,0.45)] sm:p-[30px]"
              >
                <p className="eyebrow text-[#94713f]">TyloTech</p>
                <h3 className="mt-2.5 t-h5 text-[#1a1917] sm:text-[22px] sm:leading-[28px]">Ein eigenes System, das mitverdient.</h3>
                <ul className="mt-6 flex flex-col gap-2.5">
                  {OURS.map((p) => (
                    <li key={p} className="t-body-s flex items-start gap-3 rounded-[12px] bg-white px-4 py-3.5 text-[#1a1917] shadow-[0_1px_2px_rgba(8,34,44,0.05)]">
                      <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-[#fbf6ee]">
                        <Check className="size-3 text-[#b98f53]" strokeWidth={2.6} aria-hidden />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 font-[family-name:var(--font-instrument)] text-[20px] italic leading-[26px] text-[#94713f]">Wir gewinnen nur, wenn du gewinnst.</p>
              </div>,
              <WayCard key={WAYS[1].tag} w={WAYS[1]} />,
            ]}
          </SnapSlider>
        </div>
      </Container>
    </section>
  );
}

/* ---------- 06 · Gründer ---------- */

export function Gruender() {
  const { cta } = useLpCopy();
  const root = useRef<HTMLElement>(null);
  useLazyGSAP(
    () => {
      gsap.from(".lpg-photo", { y: 40, opacity: 0, scale: 0.97, duration: 1, ease: "power3.out", scrollTrigger: st(".lpg-photo", "top 85%") });
      gsap.from(".lpg-photo img", { scale: 1.12, duration: 1.6, ease: "power2.out", scrollTrigger: st(".lpg-photo", "top 85%") });
      gsap.from(".lpg-name", { y: 16, opacity: 0, duration: 0.7, ease: "power3.out", delay: 0.6, scrollTrigger: st(".lpg-photo", "top 85%") });
      gsap.from(".lpg-text > *", { y: 22, opacity: 0, duration: 0.75, ease: "power3.out", stagger: 0.08, scrollTrigger: st(".lpg-text") });
    },
    { scope: root },
  );

  return (
    <section id="gruender" ref={root} className="scroll-mt-20 bg-[#f6f5f3] py-14 sm:py-24 lg:py-28">
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[520px_1fr] lg:gap-24">
        <div className="lpg-photo relative mx-auto aspect-[520/600] w-full max-w-[520px] overflow-hidden rounded-[32px] border border-[#eeedea] bg-[#0f1b22] shadow-[0_1px_2px_rgba(8,34,44,0.04),0_2px_6px_rgba(8,34,44,0.06)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/lp/handwerk/ilias-gruender.webp" alt="Ilias El Aradi, Gründer von TyloTech" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_11%]" />
          <div className="lpg-name absolute bottom-6 left-6 rounded-[16px] border border-[rgba(8,34,44,0.08)] bg-white/[0.88] py-3.5 pl-5 pr-6 shadow-[0_8px_24px_rgba(8,34,44,0.08),inset_0_0_0_0.6px_rgba(255,255,255,0.55)] backdrop-blur-md">
            <p className="t-label-l text-[#1a1917]">Ilias El Aradi</p>
            <p className="t-body-s text-[#5c5954]">Gründer, TyloTech</p>
          </div>
        </div>

        <div className="lpg-text flex flex-col items-start gap-6">
          <Pill icon={User}>Der Gründer</Pill>
          <h2 className="t-h2 text-[#1a1917]">
            Ich bin Ilias. Und ich stehe hinter jedem System, <span className="t-serif text-[#94713f]">das wir bauen.</span>
          </h2>
          <p className="t-body-l text-[#5c5954]">
            Kein Callcenter, kein Vertriebsteam dazwischen. Ich habe TyloTech gegründet, um Handwerksbetrieben in NRW ein System zu geben, das Anfragen planbar macht: eine Methode, die wir selbst entwickelt haben, und eine Software, die uns gehört. Weil wir am Erfolg beteiligt sind, arbeite ich nur mit Betrieben, bei denen ich sicher bin, dass es trägt.
          </p>
          <ul className="flex flex-col gap-3">
            {["Gründer von TyloTech, Entwickler der Methode und von TyloHQ", "Am Erfolg beteiligt: wir verdienen nur, wenn du Aufträge gewinnst", "Ein Betrieb pro Gewerk und Stadt, persönlich betreut"].map((t) => (
              <li key={t} className="t-body-m flex items-start gap-3 text-[#1a1917]">
                <span className="mt-px grid size-6 shrink-0 place-items-center rounded-full bg-[#e7f4ed]">
                  <Check className="size-[13px] text-[#1e7a52]" strokeWidth={2.4} aria-hidden />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <GoldButton href={FORM} className="mt-2 w-full sm:w-auto">
            {cta}
          </GoldButton>
        </div>
      </Container>
    </section>
  );
}

/* ---------- 07 · Gewerke ---------- */

const GEWERKE = [
  { label: "Sanitär-, Heizungs- & SHK-Betriebe", src: "/branchen/handwerk/tile-1.webp", text: "Badsanierung, Heizungstausch, Wärmepumpe. Anfragen von Hausbesitzern, die wirklich bauen wollen, nicht nur vergleichen." },
  { label: "Elektrobetriebe", src: "/branchen/handwerk/tile-2.webp", text: "Zählerschrank, Wallbox, PV-Anschluss. Planbare Projektanfragen statt Notdienst-Zufall." },
  { label: "Dachdecker", src: "/branchen/handwerk/tile-3.webp", text: "Neueindeckung, Dämmung, Reparatur. Projekte mit Volumen aus deinem Einzugsgebiet." },
  { label: "Solar- & Energietechnik", src: "/branchen/handwerk/tile-7.webp", text: "PV-Anlagen und Speicher für Eigenheimbesitzer, auf Wunsch kombiniert mit Wärmepumpe." },
  { label: "GaLaBau", src: "/branchen/handwerk/tile-5.webp", text: "Gartenneuanlage, Pflaster, Terrasse. Anfragen aus deiner Stadt, exklusiv für deinen Betrieb." },
  { label: "Rohrreinigung & Schlüsseldienst", src: "/branchen/handwerk/tile-6.webp", text: "Verstopfung, Kanal-TV, Notdienst. Wer zuerst gefunden wird, bekommt den Auftrag." },
];
const MORE = [
  { icon: Thermometer, label: "Wärmepumpe" },
  { icon: Palette, label: "Maler und Lackierer" },
  { icon: Grid2x2, label: "Fliesenleger" },
  { icon: Frame, label: "Fensterbau" },
  { icon: Fan, label: "Klimatechnik" },
  { icon: Layers, label: "Gerüstbau" },
  { icon: LayoutPanelTop, label: "Trockenbau" },
  { icon: Hammer, label: "Schreiner und Tischler" },
];
function TradeCard({ g }: { g: TradeTile }) {
  return (
    <article className="lpw-card group h-full overflow-hidden rounded-[22px] border border-[#eeedea] bg-white shadow-[0_1px_2px_rgba(8,34,44,0.04)] transition-shadow duration-300 hover:shadow-[0_24px_50px_-28px_rgba(8,34,44,0.35)]">
      <div className="relative h-[210px] overflow-hidden rounded-[18px] sm:h-[258px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={g.src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,14,13,0)_45%,rgba(15,14,13,0.75)_100%)]" />
        <h3 className="absolute inset-x-5 bottom-[18px] font-display text-[17px] font-medium leading-[23px] tracking-[-0.3px] text-white">{g.label}</h3>
      </div>
      <p className="t-body-s px-5 pb-6 pt-5 text-[#5c5954]">{g.text}</p>
    </article>
  );
}

const CITIES = ["Düsseldorf", "Köln", "Essen", "Dortmund", "Duisburg", "Bochum", "Wuppertal", "Mönchengladbach", "Neuss", "Krefeld", "Oberhausen", "Solingen", "Leverkusen"];

export function Gewerke() {
  const { tradeTiles, tradeTitle, tradeText } = useLpCopy();
  const root = useRef<HTMLElement>(null);
  useLazyGSAP(
    () => {
      head(st);
      gsap.from(".lpw-card", { y: 40, opacity: 0, duration: 0.85, ease: "power3.out", stagger: 0.08, scrollTrigger: st(".lpw-grid") });
      gsap.from(".lpw-card img", { scale: 1.12, duration: 1.5, ease: "power2.out", stagger: 0.08, scrollTrigger: st(".lpw-grid") });
      gsap.from(".lpw-chip", { y: 14, opacity: 0, scale: 0.94, duration: 0.5, ease: "back.out(1.6)", stagger: 0.05, scrollTrigger: st(".lpw-more", "top 88%") });
      gsap.from(".lpw-exclusive", { y: 36, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: st(".lpw-more", "top 88%") });
    },
    { scope: root },
  );

  return (
    <section id="gewerke" ref={root} className="scroll-mt-20 bg-white py-14 sm:py-24 lg:py-28">
      <Container>
        <div className="lp-head flex max-w-[640px] flex-col items-start gap-[18px]">
          <Pill icon={Wrench}>Für welche Betriebe</Pill>
          <h2 className="t-h2 text-[#1a1917]">
            {tradeTitle.lead}
            <span className="t-serif text-[#94713f]">{tradeTitle.accent}</span>
            {tradeTitle.tail}
          </h2>
          <p className="t-body-l text-[#5c5954]">{tradeText}</p>
        </div>

        {!tradeTiles && (
          <div className="lpw-grid mt-10 sm:mt-14">
            <SnapSlider label="Gewerke" className="lg:grid-cols-3 lg:gap-8">
              {GEWERKE.map((g) => (
                <TradeCard key={g.label} g={g} />
              ))}
            </SnapSlider>
          </div>
        )}

        <div className="lpw-more mt-12 grid grid-cols-1 gap-10 sm:mt-14 lg:grid-cols-[1fr_400px] lg:gap-16">
          {tradeTiles ? (
            /* single-trade page: only this trade's tile(s), next to the exclusivity card */
            <div className={`lpw-grid grid grid-cols-1 gap-6 ${tradeTiles.length > 1 ? "sm:grid-cols-2" : ""}`}>
              {tradeTiles.map((g) => (
                <TradeCard key={g.label} g={g} />
              ))}
            </div>
          ) : (
          <div>
            <p className="eyebrow text-[#7d7973]">Außerdem für</p>
            <ul className="mt-5 flex flex-wrap gap-3">
              {MORE.map((m) => (
                <li key={m.label} className="lpw-chip flex items-center gap-2.5 rounded-full border border-[#e2e0dc] bg-white py-2 pl-2 pr-5 shadow-[0_1px_2px_rgba(8,34,44,0.04)]">
                  <span className="grid size-[34px] place-items-center rounded-full bg-[#fbf6ee]">
                    <m.icon className="size-4 text-[#b98f53]" strokeWidth={1.8} aria-hidden />
                  </span>
                  <span className="t-label-m text-[#1a1917]">{m.label}</span>
                </li>
              ))}
            </ul>
          </div>
          )}

          <div className="lpw-exclusive rounded-[22px] border border-[#d1aa71] bg-[#fbf6ee] p-6 sm:p-7">
            <span className="grid size-11 place-items-center rounded-[12px] bg-white shadow-[0_1px_2px_rgba(8,34,44,0.06)]">
              <MapPin className="size-5 text-[#b98f53]" strokeWidth={1.8} aria-hidden />
            </span>
            <h3 className="mt-6 t-h5 text-[#1a1917] sm:text-[22px] sm:leading-[28px]">Ein Betrieb pro Gewerk und Stadt.</h3>
            <p className="t-body-s mt-3 text-[#5c5954]">
              Weil wir an deinem Erfolg beteiligt sind, arbeiten wir nie für zwei Betriebe desselben Gewerks in einer Stadt. Ist dein Platz vergeben, ist er vergeben.
            </p>
            <p className="mt-5 font-mono text-[11px] uppercase leading-[16px] tracking-[0.4px] text-[#7d7973]">NRW: {CITIES.join(" · ")}</p>
            {/* another trade's region; left out on the single-trade partner pages */}
            {!tradeTiles && (
              <p className="mt-5 flex items-start gap-2 text-[13px] font-medium leading-[18px] text-[#8a2a1e]">
                <Lock className="mt-0.5 size-3.5 shrink-0" strokeWidth={2} aria-hidden />
                Rohrreinigung in Düsseldorf und Neuss ist bereits vergeben.
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------- 08 · Stimmen ---------- */

/* the other published reviews from the home page, shown only in the partner pages' marquee */
const googleReview = (key: string, text: string) => (
  <figure key={key} className="lps-card flex h-full flex-col gap-4 rounded-[18px] border border-[#e2e0dc] bg-white px-7 py-[26px]">
    <div className="flex items-center justify-between">
      <Stars />
      <GoogleG size={20} />
    </div>
    <blockquote className="t-body-m text-[#5c5954]">{text}</blockquote>
    <figcaption className="mt-auto flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/lp/handwerk/avatar-google.webp" alt="" loading="lazy" className="size-[38px] rounded-full border border-[#eeedea] object-cover" />
      <span>
        <span className="block t-label-m text-[#1a1917]">Google-Rezension</span>
        <span className="block t-body-xs text-[#7d7973]">verifiziert, 5 von 5</span>
      </span>
    </figcaption>
  </figure>
);
const MORE_REVIEWS = [
  <figure key="fa" className="lps-card flex h-full flex-col gap-[22px] rounded-[20px] border border-[#e2e0dc] bg-white px-7 py-[30px] sm:px-8">
    <Quote className="size-[26px] text-[#c79a53]" fill="currentColor" strokeWidth={0} aria-hidden />
    <blockquote className="t-body-l text-[#1a1917]">Ich empfehle jedem Unternehmen, das Struktur und Wachstum braucht, sich an TyloTech zu wenden.</blockquote>
    <div className="mt-auto h-px bg-[#eeedea]" />
    <figcaption className="flex items-center gap-3.5">
      <span aria-hidden className="flex size-12 items-center justify-center rounded-full border border-[#eeedea] bg-[#f6f5f3] t-label-m text-[#94713f]">FA</span>
      <span>
        <span className="block t-label-l text-[#1a1917]">Fahrschule Abgefahrn</span>
        <span className="block t-body-s text-[#7d7973]">Fahrschule, Düsseldorf</span>
      </span>
    </figcaption>
  </figure>,
  googleReview("g2", "Endlich eine Agentur, die Ergebnisse liefert statt Ausreden. Klare Kommunikation, schnelle Umsetzung, alles nachvollziehbar."),
  googleReview("g3", "Top Betreuung von Anfang an. Man merkt, dass hier mitgedacht wird und nicht nur abgerechnet."),
];

export function Stimmen() {
  const { trade } = useLpCopy();
  const root = useRef<HTMLElement>(null);
  useLazyGSAP(
    () => {
      head(st);
      if (trade) {
        gsap.from(".lps-grid", { y: 40, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: st(".lps-grid") });
        return;
      }
      gsap.from(".lps-card", { y: 40, opacity: 0, duration: 0.85, ease: "power3.out", stagger: 0.12, scrollTrigger: st(".lps-grid") });
    },
    { scope: root },
  );
  const reviews = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.mapsQuery)}`;
  const cards = [
    <div key="g" className="lps-card flex h-full flex-col items-start gap-[18px] rounded-[20px] border border-[#e2e0dc] bg-white p-7 sm:p-8">
      <div className="flex items-center gap-2.5">
        <GoogleG />
        <span className="text-[14px] font-medium leading-5 text-[#5c5954]">Google-Bewertungen</span>
      </div>
      <div className="flex items-center gap-3.5">
        <span className="font-display text-[52px] font-semibold leading-[56px] tracking-[-1.8px] text-[#1a1917]">5,0</span>
        <span className="flex flex-col gap-1">
          <Stars />
          <span className="text-[13px] leading-[18px] text-[#7d7973]">aus 31 Bewertungen</span>
        </span>
      </div>
      <p className="t-body-s text-[#5c5954]">Wir bitten nach jedem abgeschlossenen Projekt um eine ehrliche Bewertung, auch dann, wenn nicht alles glattgelaufen ist.</p>
      <a
        href={reviews}
        target="_blank"
        rel="noopener"
        className="group mt-auto inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full border-[1.5px] border-[#1a1917] bg-white px-5 t-button sm:px-[22px] text-[#1a1917] transition-colors hover:bg-[#f6f5f3]"
      >
        Alle Bewertungen ansehen
        <ArrowRight className="size-[18px] transition-transform group-hover:translate-x-0.5" aria-hidden />
      </a>
    </div>,
    <figure key="e" className="lps-card flex h-full flex-col gap-[22px] rounded-[20px] border border-[#e2e0dc] bg-white px-7 py-[30px] sm:px-8">
      <Quote className="size-[26px] text-[#c79a53]" fill="currentColor" strokeWidth={0} aria-hidden />
      <blockquote className="t-body-l text-[#1a1917]">TyloTech ist das Gegenteil der trägen Servicewüste Deutschland.</blockquote>
      <div className="h-px bg-[#eeedea]" />
      <figcaption className="flex items-center gap-3.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/lp/handwerk/avatar-enes.webp" alt="" loading="lazy" className="size-12 rounded-full border border-[#eeedea] object-cover object-top" />
        <span>
          <span className="block t-label-l text-[#1a1917]">Enes Seker</span>
          <span className="block t-body-s text-[#7d7973]">Crusty Slices, Köln</span>
        </span>
      </figcaption>
    </figure>,
    <figure key="r" className="lps-card flex h-full flex-col gap-4 rounded-[18px] border border-[#e2e0dc] bg-white px-7 py-[26px]">
      <div className="flex items-center justify-between">
        <Stars />
        <GoogleG size={20} />
      </div>
      <blockquote className="t-body-m text-[#5c5954]">Ich bin persönlich immer sehr skeptisch, aber hier wurde ich positiv überrascht. Er reagiert auf Nachrichten und Anliegen zeitnah.</blockquote>
      <figcaption className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/lp/handwerk/avatar-google.webp" alt="" loading="lazy" className="size-[38px] rounded-full border border-[#eeedea] object-cover" />
        <span>
          <span className="block t-label-m text-[#1a1917]">Google-Rezension</span>
          <span className="block t-body-xs text-[#7d7973]">verifiziert, 5 von 5</span>
        </span>
      </figcaption>
    </figure>,
  ];

  return (
    <section id="stimmen" ref={root} className="scroll-mt-20 bg-[#f6f5f3] py-14 sm:py-24 lg:py-28">
      <Container>
        <div className="lp-head flex max-w-[770px] flex-col items-start gap-[18px]">
          <Pill icon={Star}>Was Kunden sagen</Pill>
          <h2 className="t-h2 text-[#1a1917]">
            Was Kunden <span className="t-serif text-[#94713f]">sagen.</span>
          </h2>
          <p className="t-body-l text-[#5c5954]">Was Betriebe über uns sagen.</p>
        </div>

        <div className="lps-grid mt-10 sm:mt-14">
          {trade ? (
            // partner pages: all published reviews, scrolling endlessly (two copies, pauses on hover)
            <div className="lps-marquee -mx-5 overflow-hidden sm:mx-0 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
              <div className="lps-track flex w-max items-stretch">
                {[0, 1].map((n) => (
                  <div key={n} aria-hidden={n === 1 || undefined} className="flex flex-none items-stretch gap-5 pr-5 sm:gap-6 sm:pr-6">
                    {[...cards, ...MORE_REVIEWS].map((c) => (
                      <div key={c.key} className="w-[300px] flex-none sm:w-[360px]">
                        {c}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <SnapSlider label="Kundenstimmen" className="lg:grid-cols-3 lg:gap-6">
              {cards}
            </SnapSlider>
          )}
        </div>
      </Container>
    </section>
  );
}

/* ---------- 10 · Abschluss-CTA ---------- */

const AGENDA = ["Wer in deiner Stadt gerade vorne liegt", "Was dich das jeden Monat kostet", "Ob dein Platz noch frei ist"];

export function Abschluss() {
  const { formEyebrow } = useLpCopy();
  const root = useRef<HTMLElement>(null);
  useLazyGSAP(
    () => {
      const t = st(".lpa-panel", "top 85%");
      gsap.from(".lpa-panel", { y: 50, opacity: 0, scale: 0.97, duration: 1, ease: "power3.out", scrollTrigger: st(".lpa-panel", "top 88%") });
      gsap.from(".lpa-in > *", { y: 22, opacity: 0, duration: 0.75, ease: "power3.out", stagger: 0.1, delay: 0.2, scrollTrigger: t });
      gsap.from(".lpa-photo img", { scale: 1.1, opacity: 0, duration: 1.4, ease: "power2.out", delay: 0.1, scrollTrigger: t });
      gsap.from(".lpa-agenda", { y: 30, opacity: 0, duration: 0.9, ease: "power3.out", delay: 0.5, scrollTrigger: t });
      gsap.from(".lpa-agenda li", { x: 14, opacity: 0, duration: 0.6, ease: "power3.out", stagger: 0.1, delay: 0.75, scrollTrigger: t });
    },
    { scope: root },
  );

  return (
    <section id="kontakt" ref={root} className="bg-white py-14 sm:py-24">
      <Container>
        <div className="lpa-panel relative flex flex-col overflow-hidden rounded-[28px] border border-[rgba(209,170,113,0.28)] shadow-[0_28px_70px_rgba(4,22,29,0.3),inset_0_1.5px_2px_rgba(255,255,255,0.14)] [background:radial-gradient(ellipse_582px_255px_at_175px_102px,rgba(29,115,145,0.28),rgba(29,115,145,0.05)_60%,transparent),linear-gradient(149deg,#0a4157_12%,#012e3e_43%,#00151e_80%)] sm:rounded-[36px] lg:min-h-[560px] lg:flex-row">
          <div className="lpa-in relative z-10 flex flex-1 flex-col items-start justify-center gap-[26px] px-6 pb-4 pt-12 sm:px-12 sm:pt-16 lg:py-20 lg:pl-20 lg:pr-10">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/[0.22] bg-white/[0.12] py-2 pl-2.5 pr-4 text-[14px] font-medium leading-[18px] tracking-[-0.2px] text-white/[0.92] backdrop-blur-md">
              <Search className="size-[15px] text-[#d8b682]" strokeWidth={1.8} aria-hidden />
              {formEyebrow}
            </p>
            <h2 className="t-h1 [--fs-d:54] [--lh-d:60] [--ls-d:-1.8] text-white">
              Wer gewinnt gerade <span className="t-serif text-white">die Aufträge</span> in deiner Stadt?
            </h2>
            <p className="t-body-l text-white/[0.94]">Ich schaue mir deinen Markt persönlich an und sage dir ehrlich, ob unser System für deinen Betrieb trägt. Kostenlos und unverbindlich.</p>
            <a
              href={FORM}
              className="group inline-flex h-[60px] items-center gap-3.5 rounded-full py-2 pl-2 pr-[30px] text-[#04161d] shadow-[0_10px_28px_rgba(168,127,69,0.2),0_4px_14px_rgba(168,127,69,0.32),inset_0_1.5px_1.5px_rgba(255,255,255,0.45),inset_0_-1.5px_1.5px_rgba(109,83,48,0.25)] transition-[filter,translate] duration-200 [background:linear-gradient(90deg,#efdcbc_0%,#d8b681_45%,#b4894d_100%)] hover:brightness-105 active:translate-y-px"
            >
              <span className="grid size-11 place-items-center rounded-full bg-[linear-gradient(180deg,#17485b,#04161d)] text-white transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="size-[19px]" strokeWidth={2} aria-hidden />
              </span>
              <span className="font-display text-[18px] font-medium leading-6 tracking-[-0.3px]">
                Jetzt <span className="font-[family-name:var(--font-instrument)] text-[19px] font-normal italic">kostenlos</span> prüfen
              </span>
            </a>
          </div>

          {/* founder photo fading in from the left, agenda card on glass */}
          <div className="lpa-photo relative h-[460px] w-full shrink-0 overflow-hidden sm:h-[520px] lg:h-auto lg:w-[540px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/lp/handwerk/ilias-cta.webp"
              alt="Ilias El Aradi, Gründer von TyloTech"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-[50%_45%] [mask-image:linear-gradient(180deg,transparent_0%,#000_22%)] lg:[mask-image:linear-gradient(90deg,transparent_2%,#000_23%)]"
            />
            <div className="lpa-agenda absolute bottom-5 left-5 right-5 rounded-[20px] border border-white/[0.22] bg-[rgba(4,22,29,0.42)] p-[22px] shadow-[inset_0_0_0_0.6px_rgba(255,255,255,0.22)] backdrop-blur-xl sm:left-auto sm:w-[320px] lg:bottom-7 lg:right-7">
              <p className="t-label-m text-white/[0.72]">Im Gespräch klären wir</p>
              <ul className="mt-4 flex flex-col gap-3">
                {AGENDA.map((a, i) => (
                  <li key={a} className="flex items-center gap-3">
                    <span className="grid size-[30px] shrink-0 place-items-center rounded-full border border-[rgba(209,170,113,0.45)] bg-[rgba(209,170,113,0.16)] font-mono text-[14px] font-medium leading-[18px] text-[#d1aa71]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="t-body-m text-white/[0.94]">{a}</span>
                  </li>
                ))}
              </ul>
              <div className="my-4 h-px bg-white/[0.16]" />
              <p className="font-[family-name:var(--font-instrument)] text-[21px] italic leading-[30px] text-white">Ilias El Aradi</p>
              <p className="t-body-s text-white/70">Gründer, TyloTech</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
