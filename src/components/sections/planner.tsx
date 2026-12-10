import { CalendarRange, Compass, Film, Orbit, Telescope } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { landingCopy } from "@/data/landing-copy";

const interests = [
  { name: "Kosmos", Icon: Telescope },
  { name: "Roboty", Icon: Orbit },
  { name: "Film", Icon: Film },
];

export function Planner() {
  const copy = landingCopy.planner;
  return (
    <section
      className="section planner"
      id="planer"
      aria-labelledby="planner-title"
      tabIndex={-1}
    >
      <div className="container feature-split">
        <div>
          <SectionHeading
            id="planner-title"
            label="Planer rodzinnej wizyty"
            title={copy.title}
            description="Zacznij od czasu na wizytę, wieku dzieci i zainteresowań załogi."
          />
          <p className="section-aside">
            <Compass size={20} aria-hidden="true" /> {copy.agesUnverified}
          </p>
        </div>
        <div className="control-panel">
          <div className="panel-title">
            <CalendarRange size={22} aria-hidden="true" />
            <h3>Twój plan wizyty</h3>
          </div>
          <div className="two-fields">
            <label className="field">
              {copy.timeLabel}
              <select defaultValue="">
                <option value="" disabled>
                  Wybierz czas
                </option>
                <option value="60">Do 1 godziny</option>
                <option value="120">Do 2 godzin</option>
                <option value="180">Około 3 godzin</option>
              </select>
            </label>
            <label className="field">
              {copy.agesLabel}
              <select defaultValue="">
                <option value="" disabled>
                  Wiek najmłodszego dziecka
                </option>
                <option value="under-3">Poniżej 3 lat</option>
                <option value="3-7">3–7 lat</option>
                <option value="8-12">8–12 lat</option>
                <option value="13+">13 lat i więcej</option>
                <option value="adults">Sami dorośli</option>
              </select>
            </label>
          </div>
          <fieldset className="interests">
            <legend>{copy.interestsLabel}</legend>
            <div className="interest-options">
              {interests.map(({ name, Icon }) => (
                <label key={name}>
                  <input type="checkbox" name="interest" value={name} />
                  <span>
                    <Icon size={16} aria-hidden="true" />
                    {name}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <p className="form-note">
            To podgląd formularza. Propozycje tras pojawią się w kolejnym
            etapie.
          </p>
        </div>
      </div>
    </section>
  );
}
