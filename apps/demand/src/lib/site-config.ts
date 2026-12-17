// Single-sourced facts for the Daya Talenta Global demand site.
//
// English on-page. No em dash anywhere. "Dayalima" is one word.
// Narrative copy lives inline in each section component (ported verbatim from
// the locked design); only facts that repeat across sections live here, plus
// the WhatsApp deep link. Values marked PENDING must not be shown as final.

export const SITE = {
  domain: "www.dayatalentaglobal.com",
  legalName: "PT Daya Talenta Global",
  brandName: "Daya Talenta Global",
  tagline:
    "Helping global healthcare, hospitality, and wellness businesses access skilled Indonesian talent.",
  group: { name: "Dayalima Group", heritage: "26+ years" },
} as const;

export const OFFICE_ADDRESS = {
  streetAddress: "Taman E3.3 Unit B 3-3A Kawasan Mega Kuningan",
  addressLocality: "Jakarta",
  addressRegion: "DKI Jakarta",
  postalCode: "12950",
  addressCountry: "ID",
} as const;

export const CONTACT = {
  // WhatsApp Business line for all employer contact routes. Digits only for wa.me.
  // No email here on purpose: info@dayatalentaglobal.com has no live inbox yet,
  // and a dead channel costs more trust than a missing one.
  whatsappDigits: "6285110555561",
  whatsappDisplay: "0851 1055 5561",
  office: `${OFFICE_ADDRESS.streetAddress} ${OFFICE_ADDRESS.addressLocality} ${OFFICE_ADDRESS.postalCode}, Indonesia`,
} as const;

export function waLink(
  message = "Hello Daya Talenta Global, we are interested in hiring Indonesian talent.",
): string {
  return `https://wa.me/${CONTACT.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const CREDENTIALS = {
  p3miLicenseNo: "1810240237512001", // KNOWN
  mofaApprovalDisplay: "321",
} as const;
