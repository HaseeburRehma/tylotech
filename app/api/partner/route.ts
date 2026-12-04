import { CONTACT } from "@/lib/contact";
import { BUDGET, MEISTER, PARTNER_TRADES, PL_LIMITS, TEAM, isPartnerTrade, lowFitReasons, validatePartner, type PartnerLead, type PartnerPayload } from "@/lib/partnerLead";
import { MailError, sendMail, sender, transport } from "@/lib/mail/send";
import { partnerTeamNotification } from "@/lib/mail/templates";
import { cleanAttribution, sendToTyloHQ, tylohqConfigured } from "@/lib/tylohq";

/* Partner campaign enquiry (/partner/*) → team e-mail + TyloHQ lead, tagged with trade + city.
 * Low-fit answers (nur ich / kein Meister / < 500 €) are stored like any other lead but
 * flagged "nicht priorisiert"; the applicant always gets the same answer.
 *
 *   PARTNER_TO   recipient, defaults to ANALYSE_TO / CONTACT_TO / info@tylotech.de
 *   SITE_URL     public origin for logo/links in e-mails (defaults to the request origin) */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_BODY = 10_000;
const hits = new Map<string, number[]>(); // best-effort per instance

function rateLimited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

const line = (v: unknown, n: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, n) : "");
const pick = (list: readonly string[], v: unknown) => (typeof v === "string" && list.includes(v) ? v : "");

export async function POST(request: Request) {
  const raw = await request.text().catch(() => "");
  if (raw.length > MAX_BODY) return Response.json({ ok: false, reason: "too-large" }, { status: 413 });

  let body: Partial<PartnerPayload>;
  try {
    body = JSON.parse(raw);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
  } catch {
    return Response.json({ ok: false, reason: "bad-request" }, { status: 400 });
  }

  // bots: filled honeypot or instant submit → pretend success, send nothing
  if (line(body.fax, 200) || typeof body.elapsed !== "number" || body.elapsed < 3000) {
    return Response.json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return Response.json({ ok: false, reason: "rate-limited" }, { status: 429 });

  // the trade comes from the page, never from a choice in the form
  if (!isPartnerTrade(body.trade)) return Response.json({ ok: false, reason: "bad-request" }, { status: 400 });
  const gewerk = PARTNER_TRADES[body.trade].gewerk;

  const l: PartnerLead = {
    firma: line(body.firma, PL_LIMITS.firma),
    name: line(body.name, PL_LIMITS.name),
    stadt: line(body.stadt, PL_LIMITS.stadt),
    site: line(body.site, PL_LIMITS.site),
    team: pick(TEAM, body.team),
    meister: pick(MEISTER, body.meister),
    budget: pick(BUDGET, body.budget),
    phone: line(body.phone, PL_LIMITS.phone),
    email: line(body.email, PL_LIMITS.email),
    // keep line breaks, only trim and cap
    message: typeof body.message === "string" ? body.message.trim().slice(0, PL_LIMITS.message) : "",
    consent: body.consent === true,
  };
  const errors = validatePartner(l);
  if (Object.keys(errors).length) return Response.json({ ok: false, reason: "invalid", errors }, { status: 422 });

  if (!transport() && !tylohqConfigured()) return Response.json({ ok: false, reason: "not-configured" }, { status: 503 });

  const lowFit = lowFitReasons(l);
  const flag = lowFit.length ? `Nicht priorisiert (${lowFit.join(", ")})` : "Priorisiert";
  const origin = (process.env.SITE_URL || new URL(request.url).origin).replace(/\/$/, "");
  const source = `${new URL(origin).host}/partner/${body.trade}`;
  const to = process.env.PARTNER_TO || process.env.ANALYSE_TO || process.env.CONTACT_TO || CONTACT.email;
  const attribution = cleanAttribution(body.attribution);

  let code: string | undefined;
  const [mailed, stored] = await Promise.all([
    transport()
      ? sendMail({ to, ...partnerTeamNotification({ ...l, gewerk, lowFit }, origin, source) }).then(
          () => true,
          (err) => {
            code = err instanceof MailError ? err.code : "unknown";
            console.error("partner: send failed", code, err instanceof Error ? err.message : err, "from:", sender());
            return false;
          },
        )
      : Promise.resolve(false),
    sendToTyloHQ(
      // the form name shows in TyloHQ's lead list, so the flag is visible there at a glance
      `${lowFit.length ? "Nicht priorisiert · " : ""}Partner ${gewerk}`,
      [
        { label: "Name", value: l.name },
        { label: "E-Mail", value: l.email },
        { label: "Telefon", value: l.phone },
        { label: "Priorität", value: flag },
        { label: "Gewerk", value: gewerk },
        { label: "Stadt / PLZ", value: l.stadt },
        { label: "Betrieb", value: l.firma },
        { label: "Website", value: l.site },
        { label: "Teamgröße", value: l.team },
        { label: "Meisterbetrieb", value: l.meister },
        { label: "Monatliches Werbebudget", value: l.budget },
        { label: "Nachricht", value: l.message },
      ],
      // without a campaign in the ad link, file it under the trade so it routes to the right campaign
      { ...attribution, utm_campaign: attribution.utm_campaign || `partner-${body.trade}` },
    ),
  ]);
  // only a short code (e.g. "EAUTH 535") — no message text, nothing secret
  if (!mailed && !stored) return Response.json({ ok: false, reason: "send-failed", code }, { status: 502 });

  return Response.json({ ok: true });
}

export function GET() {
  return Response.json({ ok: false }, { status: 405 });
}
