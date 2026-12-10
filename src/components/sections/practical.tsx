import { Accessibility, Clock3, MapPin } from "lucide-react";
import { ActionLink } from "@/components/ui/action-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { landingCopy } from "@/data/landing-copy";
import { visitInformation } from "@/data/offer";
import { Faq } from "./faq";

const icons = [MapPin, Clock3, Accessibility];

export function Practical() {
  return (
    <section
      className="section practical"
      id="informacje"
      aria-labelledby="practical-title"
      tabIndex={-1}
    >
      <div className="container">
        <SectionHeading
          id="practical-title"
          label="Przed wyjazdem"
          title="Informacje praktyczne."
        />
        <div className="practical-grid">
          <div className="practical-items">
            {landingCopy.practical.items.map(({ title, body, link }, index) => {
              const Icon = icons[index];
              return (
                <article key={title}>
                  <h3>
                    <Icon size={20} aria-hidden="true" />
                    {index === 0 ? "Nieporaz" : title}
                  </h3>
                  {index === 0 && (
                    <p className="address">{visitInformation.address}</p>
                  )}
                  <p>{body}</p>
                  <ActionLink
                    href={link.href}
                    variant="inline"
                    arrow="external"
                  >
                    {link.label}
                  </ActionLink>
                </article>
              );
            })}
          </div>
          <Faq />
        </div>
      </div>
    </section>
  );
}
