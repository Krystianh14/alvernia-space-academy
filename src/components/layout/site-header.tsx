import { Orbit } from "lucide-react";
import { landingCopy } from "@/data/landing-copy";
import { ActionLink } from "@/components/ui/action-link";
import { MobileMenu } from "./mobile-menu";

const links = [
  { href: "#misje", label: "Misje" },
  { href: "#planer", label: "Planer" },
  { href: "#paszport", label: "Paszport" },
  { href: "#informacje", label: "Informacje" },
  { href: "#faq", label: "FAQ" },
];

export function SiteHeader() {
  const { primaryAction, eyebrow } = landingCopy.hero;

  return (
    <header className="site-header">
      <a className="skip-link" href="#tresc">
        Przejdź do treści
      </a>
      <div className="container site-header-inner">
        <a className="brand" href="#start">
          <Orbit aria-hidden="true" size={29} strokeWidth={1.4} />
          <span>{eyebrow}</span>
        </a>
        <nav className="desktop-nav" aria-label="Nawigacja główna">
          {links.map(({ href, label }) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="desktop-book">
          <ActionLink href="#ekspedycja">{primaryAction}</ActionLink>
        </div>
        <div className="mobile-book">
          <ActionLink href="#ekspedycja">Bilety</ActionLink>
        </div>
        <MobileMenu links={links} action={primaryAction} />
      </div>
    </header>
  );
}
