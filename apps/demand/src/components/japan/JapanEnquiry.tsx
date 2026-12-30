"use client";

import { useRef, useState, type FormEvent } from "react";
import { inquiryConsent } from "@/lib/inquiry-copy";
import { PRIVACY_POLICY_URL } from "@/lib/consent";
import { localizedPath } from "@/lib/locales";
import type { JapanLocale } from "@/lib/japan-locales";
import type { InquiryPayload, InquiryResponse } from "@/lib/inquiry";
import { waLink } from "@/lib/site-config";
import { japanEnquiryCopy } from "./japan-enquiry-copy";
import styles from "./japan-market.module.css";

const fields = [
  { name: "company", type: "text", required: true, maxLength: 160, autoComplete: "organization" },
  { name: "name", type: "text", required: true, maxLength: 120, autoComplete: "name" },
  { name: "email", type: "email", required: true, maxLength: 160, autoComplete: "email" },
  { name: "sector" },
  { name: "roles", type: "text", required: false, maxLength: 200 },
  { name: "quantity", type: "number", required: false },
  { name: "timeline", type: "date", required: false },
] as const;

// Keep the values understood by the existing inquiry endpoint and reporting.
const sectors = ["Manufacturing & Skilled Production", "Caregiving", "Logistics", "Other"] as const;
const japaneseConsent = "Daya Talenta Globalが、お問い合わせへの対応のために上記の情報を保存・処理し、必要に応じてWhatsAppで社内担当者と共有すること、およびメールまたはWhatsAppで連絡することに同意します。取り扱いにはプライバシーポリシーおよびインドネシア個人データ保護法（2022年法律第27号）が適用されます。";

export function JapanEnquiry({ locale, preview, email }: {
  locale: JapanLocale;
  preview: boolean;
  email?: string;
}) {
  const copy = japanEnquiryCopy[locale];
  const [state, setState] = useState<"idle" | "sending" | "received" | "failed" | "simulated">("idle");
  const attempt = useRef<{ fingerprint: string; id: string } | null>(null);
  const sending = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current || state === "received") return;
    const form = new FormData(event.currentTarget);
    const read = (key: string) => String(form.get(key) ?? "").trim();
    if (!read("company") || !read("name") || !read("email") || !read("sector") || !form.has("consent")) {
      setState("failed");
      return;
    }

    if (preview) {
      setState("simulated");
      return;
    }

    const payload: InquiryPayload = {
      company: read("company"),
      country: "Japan",
      sector: read("sector"),
      name: read("name"),
      email: read("email"),
      roles: read("roles"),
      quantity: read("quantity"),
      timeline: read("timeline"),
      consent: true,
      website: read("website"),
    };
    const fingerprint = JSON.stringify(payload);
    if (attempt.current?.fingerprint !== fingerprint) {
      attempt.current = { fingerprint, id: crypto.randomUUID() };
    }

    sending.current = true;
    setState("sending");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, submissionId: attempt.current.id }),
        signal: controller.signal,
      });
      const result = (await response.json()) as InquiryResponse;
      // The API's conflict response identifies a previously stored submission
      // for the same id, which can happen after a response timeout.
      const stored = result.stored === true || response.status === 409;
      setState(stored ? "received" : "failed");
      if (stored) {
        const analytics = window as Window & { dataLayer?: Array<{ event: string }> };
        (analytics.dataLayer ??= []).push({ event: "dtg_inquiry_stored" });
      }
    } catch {
      setState("failed");
    } finally {
      window.clearTimeout(timeout);
      sending.current = false;
    }
  }

  const status = { idle: "", sending: "", received: copy.received, failed: copy.failed, simulated: copy.simulated }[state];
  return (
    <section id="contact" className={styles.enquiry} aria-labelledby="japan-enquiry-title">
      <div className={styles.enquiryInner}>
        <div className={styles.enquiryIntro}>
          <h2 id="japan-enquiry-title">{copy.title}</h2>
          <p>{copy.intro}</p>
          <div className={styles.secondaryChannels}>
            {email ? <a href={`mailto:${email}`}>{copy.email}</a> : preview && <p>{copy.emailPending}</p>}
            <a href={waLink()} target="_blank" rel="noopener noreferrer">{copy.whatsapp}</a>
          </div>
        </div>
        <form className={styles.form} onSubmit={submit}>
          {preview && <p className={styles.reviewNote}>{copy.preview}</p>}
          <fieldset className={styles.fields} disabled={state === "sending" || state === "received"}>
            {fields.map((field, index) => (
              <label key={field.name} className={styles.field}>
                <span>{copy.fields[index]}{"required" in field && !field.required ? <small> · {copy.optional}</small> : " *"}</span>
                {field.name === "sector" ? (
                  <select name={field.name} required defaultValue="">
                    <option value="" disabled>{copy.choose}</option>
                    {sectors.map((sector, i) => <option key={sector} value={sector}>{copy.sector[i]}</option>)}
                  </select>
                ) : (
                  <input {...field} min={field.name === "quantity" ? 1 : undefined} />
                )}
              </label>
            ))}
            <label className={styles.consent}>
              <input name="consent" type="checkbox" required />
              <span>{locale === "ja" ? japaneseConsent : inquiryConsent[locale]}{" "}
                <a href={localizedPath(locale === "ja" ? "en" : locale, PRIVACY_POLICY_URL)} target="_blank" rel="noopener noreferrer">{copy.consentLink}</a>
              </span>
            </label>
            <div className={styles.honeypot} aria-hidden="true">
              <input name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <button className={styles.primary} type="submit">{state === "sending" ? copy.sending : copy.send}</button>
          </fieldset>
          <p className={state === "failed" ? styles.failure : styles.status} role={state === "failed" ? "alert" : "status"}>{status}</p>
        </form>
      </div>
    </section>
  );
}
