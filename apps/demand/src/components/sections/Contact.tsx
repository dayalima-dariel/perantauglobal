"use client";

import { useRef, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { isLocale, localizedPath } from "@/lib/locales";
import type { JapanLocale } from "@/lib/japan-locales";
import { japanCopy } from "@/lib/japan-copy";
import { japaneseConsent, japaneseInquiry } from "@/lib/japan-inquiry-copy";
import { inquiryCopy, inquiryConsent } from "@/lib/inquiry-copy";
import { CONTACT, waLink } from "@/lib/site-config";
import { FeatureIcon } from "@/components/corporate/FeatureIcon";
import {
  INQUIRY_CONSENT_REQUIRED_MSG,
  PRIVACY_POLICY_URL,
} from "@/lib/consent";

import {
  COUNTRIES,
  SECTORS,
  QUANTITIES,
  TIMELINES,
  timelineLabel,
  type InquiryPayload,
  type InquiryResponse,
} from "@/lib/inquiry";

type Field =
  | "company" | "country" | "sector" | "roles" | "quantity" | "timeline"
  | "name" | "email" | "mapsLink" | "social" | "notes";
const EMPTY: Record<Field, string> = {
  company: "", country: "", sector: "", roles: "", quantity: "", timeline: "",
  name: "", email: "", mapsLink: "", social: "", notes: "",
};

const link = waLink();

export function Contact({ japanLocale }: { japanLocale?: JapanLocale } = {}) {
  const segment = usePathname().split("/")[1];
  const locale = isLocale(segment) ? segment : "en";
  const japan = japanLocale ? japanCopy[japanLocale] : undefined;
  const dictionary = japanLocale === "ja" ? japaneseInquiry : inquiryCopy[locale];
  const translate = (message: string) => dictionary?.[message] ?? message;
  const initialForm = japan ? { ...EMPTY, country: "Japan" } : EMPTY;
  const countryOptions = japan ? ["Japan"] : COUNTRIES;
  const sectorOptions = japan ? ["Manufacturing & Skilled Production", "Caregiving", "Other"] : SECTORS;
  const roleExample = japanLocale === "ja" ? "例：製造オペレーター、介護職員"
    : japanLocale === "id" ? "Contoh operator produksi, staf perawatan lansia"
      : japan ? "e.g. production operator, care worker" : translate("e.g. registered nurses, baristas");
  const workLocation = japanLocale === "ja" ? "日本国内の勤務地"
    : japanLocale === "id" ? "Lokasi kerja di Jepang"
      : japan ? "Work location in Japan" : translate("Company location");
  const ref = useRef<HTMLElement>(null);
  const submissionId = useRef<string>(null);
  const [form, setForm] = useState<Record<Field, string>>(initialForm);
  const [audience, setAudience] = useState<"employer" | "candidate">("employer");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  // Whether /api/inquiry confirmed the lead is stored. Drives which success
  // copy shows: "recorded" only when it is true, never on hope.
  const [saved, setSaved] = useState(false);
  // PDP UU 27/2022: affirmative consent, default UNCHECKED. Gates the handoff.
  const [agree, setAgree] = useState(false);
  const [consentError, setConsentError] = useState(false);

  const onField = (name: Field, value: string) => {
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const submitForm = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submissionId.current) return;
    // Honeypot is an uncontrolled hidden input; read it before any await while
    // e.currentTarget is still the live form element.
    const honeypot = String(new FormData(e.currentTarget).get("website") || "");
    const errs: Partial<Record<Field, string>> = {};
    if (!form.company.trim()) errs.company = translate("Enter your company");
    if (!form.country) errs.country = translate("Select a country");
    if (!form.sector) errs.sector = translate("Select a sector");
    if (!form.name.trim()) errs.name = translate("Enter your name");
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errs.email = translate("Enter a valid email");
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      const first = Object.keys(errs)[0];
      ref.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    // PDP: nothing leaves the page until the box is ticked.
    if (!agree) {
      setConsentError(true);
      ref.current?.querySelector<HTMLElement>('[name="consent"]')?.focus();
      return;
    }
    setConsentError(false);
    setErrors({});
    const id = crypto.randomUUID();
    submissionId.current = id;

    // WhatsApp stays the BD conversation channel: open it with the details
    // prefilled, synchronously in the click gesture (popup blockers reject a
    // window.open that happens after an await).
    const lines = [
      "Hello Daya Talenta Global, we would like to hire Indonesian talent.",
      "",
      `Company: ${form.company}`,
      `Country: ${form.country}`,
      `Sector: ${form.sector}`,
      form.roles.trim() ? `Roles needed: ${form.roles.trim()}` : "",
      form.quantity ? `Number of hires: ${form.quantity}` : "",
      form.timeline ? `Timeline: ${timelineLabel(form.timeline)}` : "",
      form.mapsLink.trim() ? `Location: ${form.mapsLink.trim()}` : "",
      form.social.trim() ? `Website or social: ${form.social.trim()}` : "",
      form.notes.trim() ? `Notes: ${form.notes.trim()}` : "",
      `Contact: ${form.name} (${form.email})`,
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    // Store the lead server-side so it survives a visitor who never presses
    // send in WhatsApp. keepalive lets the request finish even if they leave.
    setSending(true);
    let stored = false;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const payload: InquiryPayload = { ...form, consent: agree, website: honeypot, submissionId: id };
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true,
        signal: controller.signal,
      });
      if (res.ok) {
        const result: InquiryResponse = await res.json();
        stored = result?.stored === true;
      }
    } catch {
      // WhatsApp already opened. Without confirmation, show the fallback copy.
    } finally {
      clearTimeout(timer);
    }
    setSaved(stored);
    setSending(false);
    setSubmitted(true);

    if (stored) {
      const analytics = window as Window & { dataLayer?: Array<{ event: string }> };
      (analytics.dataLayer ??= []).push({ event: "dtg_inquiry_stored" });
    }
  };

  const reset = () => {
    submissionId.current = null;
    setForm(initialForm);
    setErrors({});
    setSubmitted(false);
    setSaved(false);
    // A fresh inquiry needs a fresh tick - carrying the old one over would make
    // the consent apply to data the visitor has not entered yet.
    setAgree(false);
    setConsentError(false);
  };

  const cls = (k: Field) => `fld${errors[k] ? " ferr" : ""}`;

  return (
    <section ref={ref} id="contact" className="dtg-inquiry" data-localized-inquiry aria-labelledby="dtg-inquiry-title">
      <div className="dtg-inquiry-shell">
        <div className="dtg-inquiry-intro">
          <FeatureIcon name="briefcase" />
          <p className="dtg-inquiry-kicker">{translate("EMPLOYER INQUIRY")}</p>
          <h2 id="dtg-inquiry-title">{japan?.contactTitle ?? translate("Tell us who you need to hire.")}</h2>
          <p className="dtg-inquiry-lede">{japan?.contactIntro ?? translate("Share the country, roles, number of hires, and target start date.")}</p>
          <a className="wa-btn" href={link} target="_blank" rel="noopener noreferrer">
            WhatsApp Business · {CONTACT.whatsappDisplay}
          </a>
        </div>

        <div className="dtg-inquiry-card">
          <div className="contact-audience-choice" role="group" aria-label={translate("Choose your enquiry route")}>
            <button type="button" aria-pressed={audience === "employer"} className={audience === "employer" ? "is-selected" : ""} onClick={() => setAudience("employer")}>
              <FeatureIcon name="briefcase" />
              <span>{translate("I am an employer or authorised intermediary")}</span>
            </button>
            <button type="button" aria-pressed={audience === "candidate"} className={audience === "candidate" ? "is-selected" : ""} onClick={() => setAudience("candidate")}>
              <FeatureIcon name="person" />
              <span>{translate("I am looking for work abroad")}</span>
            </button>
          </div>
          {audience === "candidate" ? (
            <div className="contact-candidate-route"><FeatureIcon name="globe" /><p className="lbl">{translate("CANDIDATE ROUTE")}</p><h3>{translate("Your application journey is managed by Perantau Global.")}</h3><p>{translate("Visit Perantau Global to explore career information, opportunities, applications, and candidate preparation.")}</p><a className="corp-button" href="https://www.perantauglobal.com/" target="_blank" rel="noopener noreferrer">{translate("Explore Perantau Global")} </a></div>
          ) : !submitted ? (
            <form className="dtg-inquiry-form" onSubmit={submitForm} noValidate>
              <div className="dtg-inquiry-form-heading"><h3>{translate("Hiring details")}</h3><p>{translate("Fields marked with * are required.")}</p></div>
              {/* Honeypot: visually hidden, out of the tab order. Humans never
                  see or fill it; bots that do get a fake success server-side. */}
              <div aria-hidden="true" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>
                <label htmlFor="f-website">Website</label>
                <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
              </div>
              <div className="g-form">
                <div>
                  <label className="lbl" htmlFor="f-company">{translate("Company")} *</label>
                  <input id="f-company" aria-label={translate("Company")} name="company" type="text" autoComplete="organization" placeholder={translate("Your company")} value={form.company} onChange={(e) => onField("company", e.target.value)} className={cls("company")} aria-invalid={!!errors.company} aria-describedby={errors.company ? "e-company" : undefined} />
                  {errors.company && <div id="e-company" role="alert" className="errmsg">{errors.company}</div>}
                </div>
                <div>
                  <label className="lbl" htmlFor="f-country">{translate("Country")} *</label>
                  <select id="f-country" aria-label={translate("Country")} name="country" autoComplete="country-name" value={form.country} onChange={(e) => onField("country", e.target.value)} className={`${cls("country")} sel`} aria-invalid={!!errors.country} aria-describedby={errors.country ? "e-country" : undefined}>
                    <option value="">{translate("Select")}</option>
                    {countryOptions.map((c) => <option key={c} value={c}>{translate(c)}</option>)}
                  </select>
                  {errors.country && <div id="e-country" role="alert" className="errmsg">{errors.country}</div>}
                </div>
                <div>
                  <label className="lbl" htmlFor="f-sector">{translate("Sector")} *</label>
                  <select id="f-sector" aria-label={translate("Sector")} name="sector" value={form.sector} onChange={(e) => onField("sector", e.target.value)} className={`${cls("sector")} sel`} aria-invalid={!!errors.sector} aria-describedby={errors.sector ? "e-sector" : undefined}>
                    <option value="">{translate("Select")}</option>
                    {sectorOptions.map((s) => <option key={s} value={s}>{translate(s)}</option>)}
                  </select>
                  {errors.sector && <div id="e-sector" role="alert" className="errmsg">{errors.sector}</div>}
                </div>
                <div>
                  <label className="lbl" htmlFor="f-roles">{translate("Roles needed")}</label>
                  <input id="f-roles" aria-label={translate("Roles needed")} name="roles" type="text" placeholder={roleExample} value={form.roles} onChange={(e) => onField("roles", e.target.value)} className="fld" />
                </div>
                <div>
                  <label className="lbl" htmlFor="f-quantity">{translate("Number of hires")}</label>
                  <select id="f-quantity" aria-label={translate("Number of hires")} name="quantity" value={form.quantity} onChange={(e) => onField("quantity", e.target.value)} className="fld sel">
                    <option value="">{translate("Select")}</option>
                    {QUANTITIES.map((q) => <option key={q.value} value={q.value}>{translate(q.label)}</option>)}
                  </select>
                </div>
                <div>
                  <label className="lbl" htmlFor="f-timeline">{translate("When do you need them")}</label>
                  <select id="f-timeline" aria-label={translate("When do you need them")} name="timeline" value={form.timeline} onChange={(e) => onField("timeline", e.target.value)} className="fld sel">
                    <option value="">{translate("Select")}</option>
                    {TIMELINES.map((t) => <option key={t.value} value={t.value}>{translate(t.label)}</option>)}
                  </select>
                </div>
                <div>
                  <label className="lbl" htmlFor="f-name">{translate("Your name")} *</label>
                  <input id="f-name" aria-label={translate("Your name")} name="name" type="text" autoComplete="name" placeholder={translate("Full name")} value={form.name} onChange={(e) => onField("name", e.target.value)} className={cls("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
                  {errors.name && <div id="e-name" role="alert" className="errmsg">{errors.name}</div>}
                </div>
                <div>
                  <label className="lbl" htmlFor="f-email">{translate("Work email")} *</label>
                  <input id="f-email" aria-label={translate("Work email")} name="email" type="email" dir="ltr" autoComplete="email" placeholder="name@company.com" value={form.email} onChange={(e) => onField("email", e.target.value)} className={cls("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} />
                  {errors.email && <div id="e-email" role="alert" className="errmsg">{errors.email}</div>}
                </div>
              </div>

              {/* Optional block. These carry a stated reason: asking a Gulf
                  employer for their location and socials reads as intrusive
                  without one, and unexplained fields get skipped. */}
              <div className="dtg-inquiry-optional">
                <h3>{translate("Company information (optional)")}</h3>
                <p className="dtg-inquiry-optional-note">
                  {translate("Share a location or website to help us identify your company.")}
                </p>
                <div className="g-form2">
                  <div>
                    <label className="lbl" htmlFor="f-maps">{workLocation}</label>
                    <input id="f-maps" aria-label={workLocation} name="mapsLink" type="text" placeholder={translate("Google Maps link or address")} value={form.mapsLink} onChange={(e) => onField("mapsLink", e.target.value)} className="fld" />
                  </div>
                  <div>
                    <label className="lbl" htmlFor="f-social">{translate("Website or social media")}</label>
                    <input id="f-social" aria-label={translate("Website or social media")} name="social" type="text" placeholder={translate("yourcompany.com or @yourcompany")} value={form.social} onChange={(e) => onField("social", e.target.value)} className="fld" />
                  </div>
                </div>
                <div style={{ marginTop: 16 }}>
                  <label className="lbl" htmlFor="f-notes">{translate("Anything else we should know")}</label>
                  <textarea id="f-notes" aria-label={translate("Anything else we should know")} name="notes" rows={3} placeholder={translate("Shift patterns, language needs, certifications, accommodation, or anything specific to the role")} value={form.notes} onChange={(e) => onField("notes", e.target.value)} className="fld fld-ta" />
                </div>
              </div>

              {/* PDP UU 27/2022: affirmative consent, default unchecked. The
                  span text is the SoT string verbatim; the translated consent retains the same scope and version. */}
              <div className="dtg-inquiry-consent">
                <label>
                  <input
                    type="checkbox"
                    name="consent"
                    checked={agree}
                    onChange={(e) => {
                      setAgree(e.target.checked);
                      if (e.target.checked) setConsentError(false);
                    }}
                    aria-required
                    aria-invalid={consentError}
                    aria-describedby={consentError ? "dtg-consent-error" : undefined}
                  />
                  <span className="consent-label">
                    {japanLocale === "ja" ? japaneseConsent : inquiryConsent[locale]}
                  </span>
                </label>
                <p className="dtg-inquiry-policy">
                  {japanLocale !== "ja" && <>{translate("Read our")}{" "}</>}
                  <a
                    href={localizedPath(locale, PRIVACY_POLICY_URL)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dtg-inquiry-policy-link"
                  >
                    {translate("Privacy Policy")}
                  </a>
                  {japanLocale !== "ja" && "."}
                </p>
                {consentError && (
                  <p className="errmsg dtg-inquiry-policy" role="alert" id="dtg-consent-error">
                    {japanLocale === "ja" ? "送信前に同意欄をご確認ください。" : translate(INQUIRY_CONSENT_REQUIRED_MSG)}
                  </p>
                )}
              </div>

              <div className="dtg-inquiry-actions">
                <button type="submit" disabled={sending} className="btn-terra">{sending ? translate("Sending...") : (japan?.submit ?? translate("Send Inquiry"))}</button>
                <span className="form-help">{translate("We record your inquiry for our BD team and open WhatsApp with your details prefilled.")}</span>
              </div>
            </form>
          ) : (
            <div className="dtg-inquiry-success" role="status">
              <FeatureIcon name="check" />
              {/* Two honest variants: "received" only when /api/inquiry confirmed
                  the row; otherwise WhatsApp is still the only path, say so. */}
              <h3>{saved ? translate("Inquiry received.") : translate("Almost there. Send us your message.")}</h3>
              <p>
                {saved
                  ? translate("Your inquiry is recorded with our Business Development team. We also opened WhatsApp with the same details prefilled; sending that message is the fastest way to begin the conversation.")
                  : translate("We opened WhatsApp with your details prefilled. Send that message to begin the conversation. If WhatsApp did not open, tap below.")}
              </p>
              <a href={link} target="_blank" rel="noopener noreferrer" className="wa-btn">
                {translate("Open WhatsApp")}
              </a>
              <button className="corp-button corp-button-light" type="button" onClick={reset}>{translate("Start another inquiry")}</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
