import Image from "next/image";
import { Clock3 } from "lucide-react";
import { landingCopy } from "@/data/landing-copy";
import { attractions } from "@/data/offer";
import { ActionLink } from "@/components/ui/action-link";
import { SectionHeading } from "@/components/ui/section-heading";

const missions = [
  { id: "cinema", name: "Odkrywcy Wszechświata", art: "cinema-360" },
  { id: "mars", name: "Operacja Marsa", art: "mars-colonization" },
  { id: "filmworld", name: "Magia wielkiego ekranu", art: "filmworld" },
] as const;

export function Missions() {
  return (
    <section
      className="missions"
      id="misje"
      aria-labelledby="missions-title"
      tabIndex={-1}
    >
      <div className="container missions-intro">
        <SectionHeading
          id="missions-title"
          label="Misje szkoleniowe"
          title="Trzy światy. Jedna przygoda."
        />
      </div>
      <div className="mission-route" aria-hidden="true">
        <div className="mission-route-progress" />
      </div>
      {missions.map(({ id, name, art }) => {
        const mission = landingCopy.missions[id];
        const info = attractions[id];
        return (
          <article className={`mission mission--${id}`} key={id}>
            <div className="container mission-inner">
              <figure className="mission-scene">
                <Image
                  unoptimized
                  src={`/images/missions/${art}-concept.webp`}
                  alt=""
                  fill
                  sizes="(max-width: 700px) 100vw, 600px"
                />
                <figcaption className="art-credit">Wizualizacja AI</figcaption>
              </figure>
              <div className="mission-body">
                <div className="mission-label">
                  <Image
                    unoptimized
                    src={`/images/missions/emblems/${art}.webp`}
                    className="mission-emblem"
                    alt=""
                    width={48}
                    height={48}
                  />
                  <p className="eyebrow">{mission.title}</p>
                </div>
                <h3>{name}</h3>
                <p className="mission-description">{mission.body}</p>
                <p className="mission-facts">
                  <Clock3 size={15} aria-hidden="true" />
                  <span>
                    {id !== "filmworld" && "ok. "}
                    {info.durationMinutes} min
                  </span>
                  {info.age.status === "confirmed" && (
                    <span>Od {info.age.minimumAge} lat</span>
                  )}
                  {id === "mars" && <span>Wiek: sprawdź w kasie</span>}
                </p>
                <ActionLink
                  href={mission.link.href}
                  variant="inline"
                  arrow="external"
                >
                  {mission.link.label}
                </ActionLink>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
