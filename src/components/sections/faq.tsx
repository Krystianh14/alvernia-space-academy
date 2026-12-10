import { Plus } from "lucide-react";
import { ActionLink } from "@/components/ui/action-link";
import { landingCopy } from "@/data/landing-copy";

export function Faq() {
  const { items } = landingCopy.faq;
  return (
    <section className="faq" id="faq" aria-labelledby="faq-title" tabIndex={-1}>
      <h3 id="faq-title" className="eyebrow">
        Pytania rodziców
      </h3>
      <div className="faq-items">
        {items.map((item) => (
          <details key={item.question}>
            <summary>
              {item.question}
              <Plus size={20} aria-hidden="true" />
            </summary>
            <div className="faq-answer">
              <p>{item.answer}</p>
              {"link" in item && (
                <ActionLink
                  href={item.link.href}
                  variant="inline"
                  arrow="external"
                >
                  {item.link.label}
                </ActionLink>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
