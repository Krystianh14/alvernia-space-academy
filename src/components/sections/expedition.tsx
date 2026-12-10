import { ActionLink } from "@/components/ui/action-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { landingCopy } from "@/data/landing-copy";
import { ExpeditionFields } from "./expedition-fields";

export function Expedition() {
  const copy = landingCopy.expedition;
  return (
    <section
      className="section expedition"
      id="ekspedycja"
      aria-labelledby="expedition-title"
      tabIndex={-1}
    >
      <div className="container">
        <SectionHeading
          id="expedition-title"
          label="Bilety i pakiety"
          title="Wybierz swoją ekspedycję."
        />
        <div className="expedition-grid">
          <div className="expedition-controls">
            <ExpeditionFields />
          </div>
          <div className="expedition-summary">
            <p className="eyebrow">{copy.estimateLabel}</p>
            <h3>Sprawdź cenę w kasie</h3>
            <p className="section-description">{copy.body}</p>
            <p className="form-note">
              Wycena będzie dostępna w kolejnym etapie projektu.
            </p>
            <ActionLink href={copy.action.href} arrow="external">
              {copy.action.label}
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
