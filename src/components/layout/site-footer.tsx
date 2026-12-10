import { ArrowUp, Orbit } from "lucide-react";
import { landingCopy } from "@/data/landing-copy";
import { offerSources } from "@/data/offer";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <a className="brand" href="#start">
            <Orbit aria-hidden="true" size={28} strokeWidth={1.4} />
            <span>{landingCopy.hero.eyebrow}</span>
          </a>
          <p>{landingCopy.closing.footerNote}</p>
        </div>
        <nav aria-label="Linki w stopce">
          <a href={offerSources.home}>Alvernia Planet</a>
          <a href={offerSources.terms}>Regulamin obiektu</a>
          <a href="#start">
            Na górę <ArrowUp size={15} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
