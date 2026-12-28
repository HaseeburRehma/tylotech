"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, CircleCheck, Loader2, Phone } from "lucide-react";
import Select from "@/components/ui/Select";
import { BUDGET, MEISTER, PARTNER_TRADES, PL_LIMITS, TEAM, validatePartner, type PartnerLead, type PartnerTrade } from "@/lib/partnerLead";
import { formAttribution } from "@/lib/attribution";
import { trackMetaLead } from "@/lib/metaPixel";
import { CONTACT } from "@/lib/contact";
import { cn } from "@/lib/cn";

/* Qualifying partner form (Partner-LPs Dev-Brief, "01 · The form"): the trade is fixed by the
 * page, team / Meister / budget filter for real master businesses. Sends to /api/partner
 * (team e-mail + TyloHQ lead) and fires generate_lead + Meta Lead. Low-fit answers are
 * flagged on the server only; every applicant sees the same thank-you. */

const EMPTY: PartnerLead = { firma: "", name: "", stadt: "", site: "", team: "", meister: "", budget: "", phone: "", email: "", message: "", consent: false };
const opts = (list: readonly string[]) => list.map((v) => ({ value: v, label: v }));

// optional self-booking after submit; only a Calendly link is accepted
const CALENDLY = /^https:\/\/calendly\.com\/[\w/-]+$/.test(process.env.NEXT_PUBLIC_PARTNER_CALENDLY_URL ?? "") ? process.env.NEXT_PUBLIC_PARTNER_CALENDLY_URL! : "";

const field =
  "h-14 w-full rounded-[12px] border bg-white px-[17px] text-[16px] leading-6 tracking-[-0.16px] text-[#1a1917] outline-none transition-[border-color,box-shadow] placeholder:text-[#8f8a82] focus:border-[#b98f53] focus:shadow-[0_0_0_4px_rgba(209,170,113,0.18)]";
const ok = "border-[#e2e0dc] hover:border-[#cbc8c2]";
const bad = "border-[#c0392b] focus:border-[#c0392b] focus:shadow-[0_0_0_4px_rgba(192,57,43,0.12)]";
const labelCls = "mb-2 block text-[14px] font-medium leading-5 text-[#1a1917]";

type TextKey = "firma" | "name" | "stadt" | "site" | "email";

// two steps keep the hero card short: the qualifying questions first, then the contact
const STEP1: (keyof PartnerLead)[] = ["firma", "stadt", "site", "team", "meister", "budget"];

export default function PartnerForm({ trade }: { trade: PartnerTrade }) {
  const [v, setV] = useState<PartnerLead>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof PartnerLead, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const [booking, setBooking] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [fax, setFax] = useState("");
  const opened = useRef(0);
  useEffect(() => {
    opened.current = Date.now();
  }, []);

  const set = <K extends keyof PartnerLead>(k: K, val: PartnerLead[K]) => {
    setV((p) => ({ ...p, [k]: val }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const focusFirst = (keys: string[]) => document.getElementById(`pl-${keys[0]}`)?.focus();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const all = validatePartner(v);
    if (step === 1) {
      const errs = Object.fromEntries(Object.entries(all).filter(([k]) => STEP1.includes(k as keyof PartnerLead)));
      setErrors(errs);
      if (Object.keys(errs).length) return focusFirst(Object.keys(errs));
      setStep(2);
      // move focus into step 2 once it has rendered
      requestAnimationFrame(() => document.getElementById("pl-name")?.focus());
      return;
    }
    setErrors(all);
    if (Object.keys(all).length) {
      // a step-1 answer can only be wrong here if it was edited away; send the visitor back to it
      if (Object.keys(all).some((k) => STEP1.includes(k as keyof PartnerLead))) setStep(1);
      requestAnimationFrame(() => focusFirst(Object.keys(all)));
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/partner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, trade, fax, elapsed: Date.now() - opened.current, attribution: formAttribution() }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("done");
      const gewerk = PARTNER_TRADES[trade].gewerk;
      const w = window as Window & { dataLayer?: unknown[] };
      (w.dataLayer ??= []).push({ event: "generate_lead", lead_source: `partner_${trade}`, language: "de", gewerk });
      trackMetaLead(`partner_${trade}`, { phone: v.phone, email: v.email, name: v.name }, { gewerk });
    } catch {
      setState("failed");
    }
  }

  if (state === "done") {
    return (
      <div className="flex min-h-[420px] flex-col items-start justify-center gap-4" role="status">
        <span className="grid size-14 place-items-center rounded-full bg-[#e7f4ed]">
          <CircleCheck className="size-7 text-[#1e7a52]" strokeWidth={1.8} aria-hidden />
        </span>
        <h3 className="t-h4 text-[#1a1917]">Danke, {v.name.split(" ")[0]}. Wir prüfen {v.stadt}.</h3>
        <p className="t-body-m text-[#5c5954]">
          Wir schauen, ob {PARTNER_TRADES[trade].gewerk} in {v.stadt} noch frei ist, und melden uns für ein kurzes Erstgespräch unter {v.phone}.
        </p>
        {CALENDLY &&
          (booking ? (
            <iframe src={`${CALENDLY}?hide_gdpr_banner=1`} title="Erstgespräch buchen" className="mt-2 h-[640px] w-full rounded-[12px] border border-[#eeedea]" />
          ) : (
            <button
              type="button"
              onClick={() => setBooking(true)}
              className="mt-2 inline-flex h-12 items-center gap-2 rounded-full border-[1.5px] border-[#1a1917] px-[22px] t-button text-[#1a1917] transition-colors hover:bg-[#1a1917] hover:text-white"
            >
              <CalendarDays className="size-[18px]" strokeWidth={1.8} aria-hidden />
              Termin für das Erstgespräch selbst wählen
            </button>
          ))}
      </div>
    );
  }

  const err = (k: keyof PartnerLead) =>
    errors[k] ? (
      <p id={`pl-${k}-err`} className="mt-1.5 text-[13px] leading-5 text-[#c0392b]">
        {errors[k]}
      </p>
    ) : null;

  const text = (k: TextKey, lbl: string, extra: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label htmlFor={`pl-${k}`} className={labelCls}>
        {lbl}
      </label>
      <input
        id={`pl-${k}`}
        value={v[k]}
        onChange={(e) => set(k, e.target.value)}
        maxLength={PL_LIMITS[k]}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `pl-${k}-err` : undefined}
        className={cn(field, errors[k] ? bad : ok)}
        {...extra}
      />
      {err(k)}
    </div>
  );

  const select = (k: "team" | "meister" | "budget", lbl: string, list: readonly string[]) => (
    <div>
      <label htmlFor={`pl-${k}`} className={labelCls}>
        {lbl}
      </label>
      <Select
        id={`pl-${k}`}
        value={v[k]}
        onChange={(val) => set(k, val)}
        options={opts(list)}
        placeholder="Bitte wählen"
        invalid={!!errors[k]}
        describedBy={errors[k] ? `pl-${k}-err` : undefined}
        className={cn(field, "flex items-center justify-between text-left", errors[k] ? bad : ok)}
        placeholderClassName="text-[#8f8a82]"
      />
      {err(k)}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      <div className="flex flex-col gap-2.5" aria-live="polite">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="whitespace-nowrap font-mono text-[12px] font-medium uppercase leading-4 tracking-[0.4px] text-[#7d7973]">Schritt {step} von 2</span>
          <span className="whitespace-nowrap t-label-m text-[#1a1917]">{step === 1 ? "Dein Betrieb" : "Deine Kontaktdaten"}</span>
        </div>
        <span aria-hidden className="flex gap-1.5">
          {[1, 2].map((n) => (
            <span key={n} className={cn("h-1 flex-1 rounded-full transition-colors duration-300", n <= step ? "bg-[#c79a53]" : "bg-[#eeedea]")} />
          ))}
        </span>
      </div>

      {step === 1 ? (
        <div key="s1" className="pl-step grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
          {text("firma", "Betrieb / Firmenname", { autoComplete: "organization", placeholder: "Dein Betrieb" })}
          {text("stadt", "Stadt / PLZ", { autoComplete: "address-level2", placeholder: "z. B. Düsseldorf" })}
          <div className="sm:col-span-2">{text("site", "Website", { inputMode: "url", autoComplete: "url", placeholder: "www.dein-betrieb.de" })}</div>
          {select("team", "Teamgröße", TEAM)}
          {select("meister", "Meisterbetrieb?", MEISTER)}
          <div className="sm:col-span-2">{select("budget", "Monatliches Werbebudget", BUDGET)}</div>
        </div>
      ) : (
      <div key="s2" className="pl-step flex flex-col gap-5">
      {text("name", "Name Ansprechpartner", { autoComplete: "name", placeholder: "Vor- und Nachname" })}
      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <div>
          <label htmlFor="pl-phone" className={labelCls}>
            Telefon
          </label>
          <div className="relative">
            <Phone className="pointer-events-none absolute left-[17px] top-1/2 size-5 -translate-y-1/2 text-[#1a1917]" strokeWidth={1.7} aria-hidden />
            <input
              id="pl-phone"
              type="tel"
              value={v.phone}
              onChange={(e) => set("phone", e.target.value)}
              maxLength={PL_LIMITS.phone}
              autoComplete="tel"
              placeholder="0211 1234567"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "pl-phone-err" : undefined}
              className={cn(field, "pl-[48px]", errors.phone ? bad : ok)}
            />
          </div>
          {err("phone")}
        </div>
        {text("email", "E-Mail", { type: "email", inputMode: "email", autoComplete: "email", placeholder: "name@dein-betrieb.de" })}
      </div>

      <div>
        <label htmlFor="pl-message" className={labelCls}>
          Nachricht (optional)
        </label>
        <textarea
          id="pl-message"
          value={v.message}
          onChange={(e) => set("message", e.target.value)}
          maxLength={PL_LIMITS.message}
          rows={3}
          placeholder="z. B. Einzugsgebiet, Auslastung, wann wir dich am besten erreichen"
          className={cn(field, ok, "h-auto min-h-[96px] resize-y py-3.5")}
        />
      </div>

      {/* honeypot: hidden from people, bots fill it */}
      <input type="text" name="fax" value={fax} onChange={(e) => setFax(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px opacity-0" />

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-[14px] leading-[22px] text-[#5c5954]">
          <input
            id="pl-consent"
            type="checkbox"
            checked={v.consent}
            onChange={(e) => set("consent", e.target.checked)}
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "pl-consent-err" : undefined}
            className={cn("mt-0.5 size-5 shrink-0 cursor-pointer rounded-[5px] accent-[#002e3d]", errors.consent && "outline outline-2 outline-[#c0392b]")}
          />
          <span>
            Ich bin einverstanden, dass TyloTech mich zu meiner Anfrage kontaktiert. Mehr dazu in der{" "}
            <a href="/datenschutz" target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-[#1a1917]">
              Datenschutzerklärung
            </a>
            .
          </span>
        </label>
        {err("consent")}
      </div>
      </div>
      )}

      <button
        type="submit"
        disabled={state === "sending"}
        className="group relative inline-flex h-[58px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-3 t-button sm:px-6 text-white shadow-[0_10px_24px_-8px_rgba(0,46,61,0.55),inset_0_1.5px_1.5px_rgba(255,255,255,0.18),inset_0_-1.5px_1.5px_rgba(0,0,0,0.25)] transition-[filter,translate] duration-200 [background:linear-gradient(180deg,#2d5261_0%,#0f3442_55%,#06222c_100%)] hover:brightness-110 active:translate-y-px disabled:cursor-wait disabled:opacity-80"
      >
        {state === "sending" ? <Loader2 className="size-5 animate-spin" aria-hidden /> : null}
        {state === "sending" ? (
          "Wird gesendet …"
        ) : step === 1 ? (
          "Weiter zu Schritt 2"
        ) : (
          // phones get the short label so it stays on one line at full size
          <>
            <span className="sm:hidden">Standort-Prüfung sichern</span>
            <span className="max-sm:hidden">Kostenlose Standort-Prüfung sichern</span>
          </>
        )}
        {state !== "sending" && <ArrowRight className={cn("size-[18px] flex-none transition-transform duration-200 group-hover:translate-x-0.5", step === 2 && "max-sm:hidden")} strokeWidth={2} aria-hidden />}
      </button>

      {step === 2 && state !== "sending" && (
        <button type="button" onClick={() => setStep(1)} className="-mt-1 inline-flex items-center justify-center gap-1.5 self-center text-[14px] font-medium leading-5 text-[#5c5954] transition-colors hover:text-[#1a1917]">
          <ArrowLeft className="size-4" strokeWidth={1.8} aria-hidden />
          Zurück zu Schritt 1
        </button>
      )}

      {state === "failed" ? (
        <p className="text-center text-[13px] leading-5 text-[#c0392b]" role="alert">
          Das hat gerade nicht geklappt. Ruf uns direkt an:{" "}
          <a href={CONTACT.phoneHref} className="font-medium underline">
            {CONTACT.phone}
          </a>
        </p>
      ) : (
        <p className="text-center text-[13px] leading-5 text-[#7d7973]">Kostenlos und unverbindlich. Keine Weitergabe deiner Daten.</p>
      )}
    </form>
  );
}
