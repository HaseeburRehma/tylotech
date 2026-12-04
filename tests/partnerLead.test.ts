import assert from "node:assert/strict";
import { test } from "node:test";
import { PARTNER_TRADES, isPartnerTrade, lowFitReasons, validatePartner, type PartnerLead } from "../lib/partnerLead.ts";

const good: PartnerLead = {
  firma: "test 1 Bad GmbH",
  name: "test 1",
  stadt: "Düsseldorf",
  site: "www.example.de",
  team: "6–15",
  meister: "Ja, Meisterbetrieb",
  budget: "1.500–3.000 €",
  phone: "0211 1234567",
  email: "test1@example.de",
  message: "",
  consent: true,
};

test("trades: exactly the three campaign pages, nothing from the prototype", () => {
  assert.deepEqual(Object.keys(PARTNER_TRADES), ["badsanierung", "photovoltaik", "waermepumpe"]);
  assert.equal(isPartnerTrade("photovoltaik"), true);
  assert.equal(isPartnerTrade("dachdecker"), false);
  assert.equal(isPartnerTrade("toString"), false);
  assert.equal(isPartnerTrade("__proto__"), false);
  assert.equal(isPartnerTrade(undefined), false);
});

test("validation: a complete master business passes", () => {
  assert.deepEqual(validatePartner(good), {});
});

test("validation: every required field is required, message is optional", () => {
  const empty = { ...good, firma: "", name: "", stadt: "", site: "", team: "", meister: "", budget: "", phone: "", email: "", consent: false };
  assert.deepEqual(Object.keys(validatePartner(empty)).sort(), ["budget", "consent", "email", "firma", "meister", "name", "phone", "site", "stadt", "team"]);
});

test("validation: select answers must be one of the offered options", () => {
  const e = validatePartner({ ...good, team: "500", meister: "vielleicht", budget: "10 €" });
  assert.ok(e.team && e.meister && e.budget);
});

test("validation: website and e-mail must look real", () => {
  assert.ok(validatePartner({ ...good, site: "keine" }).site);
  assert.ok(validatePartner({ ...good, site: "javascript:alert(1)" }).site);
  assert.equal(validatePartner({ ...good, site: "https://bad-mueller.de/kontakt" }).site, undefined);
  assert.ok(validatePartner({ ...good, email: "test@" }).email);
});

test("soft qualification: low-fit answers are flagged, never blocked", () => {
  assert.deepEqual(lowFitReasons(good), []);
  assert.deepEqual(lowFitReasons({ ...good, team: "nur ich" }), ["Ein-Mann-Betrieb"]);
  assert.deepEqual(lowFitReasons({ ...good, meister: "Nein" }), ["kein Meisterbetrieb"]);
  assert.deepEqual(lowFitReasons({ ...good, budget: "< 500 €" }), ["Budget unter 500 €"]);
  assert.deepEqual(lowFitReasons({ ...good, meister: "in Gründung" }), []);
  // a low-fit lead still validates, so it is still sent
  assert.deepEqual(validatePartner({ ...good, team: "nur ich", meister: "Nein", budget: "< 500 €" }), {});
});
