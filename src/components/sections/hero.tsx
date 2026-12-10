import { ActionLink } from "@/components/ui/action-link";
import { CampaignCountdown } from "@/features/countdown/campaign-countdown";
import { landingCopy } from "@/data/landing-copy";
import { HeroScene } from "./hero-scene";

export function Hero() {
  const hero = landingCopy.hero;

  return (
    <section className="hero" id="start" aria-labelledby="hero-title">
      <HeroScene />
      <div className="container hero-inner">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title">
            {hero.title[0]} <span>{hero.title[1]}</span>
          </h1>
          <p className="hero-copy">{hero.body}</p>
          <div className="button-row">
            <ActionLink href="#ekspedycja">{hero.primaryAction}</ActionLink>
            <ActionLink href="#misje" variant="outline" arrow="down">
              {hero.secondaryAction}
            </ActionLink>
          </div>
          <CampaignCountdown label={hero.countdownLabel} />
        </div>
        <span className="hero-credit art-credit">{hero.artCredit}</span>
      </div>
    </section>
  );
}
