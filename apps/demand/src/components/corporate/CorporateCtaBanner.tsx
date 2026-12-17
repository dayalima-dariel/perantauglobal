import Link from "@/components/corporate/LocalizedSiteLink";
import type { ReactNode } from "react";
import { waLink } from "@/lib/site-config";

type CorporateCtaBannerProps = {
  label?: string;
  title: ReactNode;
  description: string;
  href?: string;
  cta?: string;
  id?: string;
};

export function CorporateCtaBanner({
  label,
  title,
  description,
  href = waLink("Hello DTG, I would like to discuss an employer workforce need."),
  cta = "Discuss Your Workforce Needs",
  id,
}: CorporateCtaBannerProps) {
  const external = href.startsWith("https://");
  return (
    <section className="dtg-cta-frame" id={id}>
      <div className="dtg-cta-panel">
        {label && <p className="dtg-cta-label">{label}</p>}
        <h2>{title}</h2>
        <p className="dtg-cta-copy">{description}</p>
        {external ? (
          <a className="corp-button corp-button-light" href={href} target="_blank" rel="noreferrer">{cta}</a>
        ) : (
          <Link className="corp-button corp-button-light" href={href}>{cta}</Link>
        )}
      </div>
    </section>
  );
}
