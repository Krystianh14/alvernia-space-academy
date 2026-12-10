import Image from "next/image";
import { ActionLink } from "@/components/ui/action-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { landingCopy } from "@/data/landing-copy";

export function Closing() {
  const { body, action } = landingCopy.closing;
  return (
    <section className="section closing" aria-labelledby="closing-title">
      <div className="closing-light" aria-hidden="true" />
      <div className="container narrative-split closing-inner">
        <div>
          <SectionHeading
            id="closing-title"
            title="Gotowi na przygodę nie z tej planety?"
            description={body}
          />
          <ActionLink href={action.href} arrow="external">
            {action.label}
          </ActionLink>
        </div>
        <figure className="narrative-art">
          <Image
            src="/images/closing/winter-orbit.webp"
            alt=""
            fill
            sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1280px) 46vw, 600px"
          />
          <figcaption className="art-credit">
            {landingCopy.hero.artCredit}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
