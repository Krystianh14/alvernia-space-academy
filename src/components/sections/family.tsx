import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { landingCopy } from "@/data/landing-copy";

export function Family() {
  return (
    <section className="section family" aria-labelledby="family-title">
      <div className="container narrative-split">
        <figure className="narrative-art">
          <Image
            src="/images/family/under-one-dome.webp"
            alt=""
            fill
            sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1280px) 46vw, 600px"
          />
          <figcaption className="art-credit">
            {landingCopy.hero.artCredit}
          </figcaption>
        </figure>
        <div>
          <SectionHeading
            id="family-title"
            label="Dla rodziców"
            title="Razem pod jedną kopułą"
          />
          <ul className="family-benefits">
            {landingCopy.family.benefits.map(({ title, body }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
