import { useHydrated } from "@/components/ui/use-hydrated";
import { motion } from "motion/react";
import { useReducedMotion } from "@/features/cinematic-motion/use-reduced-motion";
import { interfaceEase } from "@/features/cinematic-motion/animated-value";
import { useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  CalendarRange,
  Compass,
  Film,
  Orbit,
  Telescope,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { landingCopy } from "@/data/landing-copy";
import {
  attractions,
  visitInformation,
  type TicketProductId,
} from "@/data/offer";
import {
  childAgeOptions,
  recommendVisit,
  visitInterests,
  visitTimeOptions,
  type VisitInterest,
  type VisitPlan,
} from "@/features/visit-planner/visit-planner";

const interestChoices = [
  { id: "space", Icon: Telescope },
  { id: "robots", Icon: Orbit },
  { id: "film", Icon: Film },
] as const;

export function Planner({
  onChooseProduct,
}: {
  onChooseProduct: (product: TicketProductId) => void;
}) {
  const copy = landingCopy.planner;
  const hydrated = useHydrated();
  const [time, setTime] = useState("");
  const [age, setAge] = useState("");
  const [interests, setInterests] = useState<VisitInterest[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const firstInterest = useRef<HTMLInputElement>(null);
  const child = childAgeOptions.find((option) => option.value === age);
  const needsInterest = submitted && interests.length === 0;
  const plan =
    submitted && time && child && interests.length > 0
      ? recommendVisit({
          availableMinutes: Number(time),
          youngestAge: child.minimum,
          interests,
        })
      : null;
  const noPlan = submitted && time && child && !needsInterest && !plan;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (interests.length === 0) firstInterest.current?.focus();
  }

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
            description={copy.body}
          />
          <p className="section-aside">
            <Compass size={20} aria-hidden="true" /> {copy.agesUnverified}
          </p>
        </div>
        <form className="control-panel" onSubmit={submit}>
          <div className="panel-title">
            <CalendarRange size={22} aria-hidden="true" />
            <h3>Twój plan wizyty</h3>
          </div>
          <div className="two-fields">
            <label className="field">
              {copy.timeLabel}
              <select
                disabled={!hydrated}
                value={time}
                onChange={(event) => setTime(event.target.value)}
                required
              >
                <option value="" disabled>
                  Wybierz czas
                </option>
                {visitTimeOptions.map(({ value, label }) => (
                  <option value={value} key={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              {copy.agesLabel}
              <select
                disabled={!hydrated}
                value={age}
                onChange={(event) => setAge(event.target.value)}
                required
              >
                <option value="" disabled>
                  Wybierz wiek
                </option>
                {childAgeOptions.map(({ value, label }) => (
                  <option value={value} key={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <fieldset
            className="interests"
            disabled={!hydrated}
            aria-describedby={
              needsInterest ? "planner-interest-error" : undefined
            }
          >
            <legend>{copy.interestsLabel}</legend>
            <div className="interest-options">
              {interestChoices.map(({ id, Icon }, index) => (
                <label key={id}>
                  <input
                    ref={index === 0 ? firstInterest : undefined}
                    type="checkbox"
                    name="interest"
                    value={id}
                    checked={interests.includes(id)}
                    onChange={(event) => {
                      const checked = event.currentTarget.checked;
                      setInterests((current) =>
                        checked
                          ? [...current, id]
                          : current.filter((value) => value !== id),
                      );
                    }}
                  />
                  <span>
                    <Icon size={16} aria-hidden="true" />
                    {visitInterests[id]}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="planner-submit">
            <button
              type="submit"
              className="action action--primary"
              disabled={!hydrated}
            >
              {copy.action}
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
          <p className="sr-only" role="status" aria-atomic="true">
            {plan
              ? `Proponowany plan: ${plan.productName}. Około ${plan.durationMinutes} minut${plan.durationIsAttractionsOnly ? " na atrakcje" : ""}.`
              : needsInterest
                ? "Wybierz co najmniej jedno zainteresowanie."
                : noPlan
                  ? copy.emptyState
                  : ""}
          </p>
          {needsInterest && (
            <p className="form-note form-feedback" id="planner-interest-error">
              Wybierz co najmniej jedno zainteresowanie.
            </p>
          )}
          {noPlan && (
            <p className="form-note form-feedback">{copy.emptyState}</p>
          )}
          {plan && (
            <PlannerResult plan={plan} onChooseProduct={onChooseProduct} />
          )}
        </form>
      </div>
    </section>
  );
}

function PlannerResult({
  plan,
  onChooseProduct,
}: {
  plan: VisitPlan;
  onChooseProduct: (product: TicketProductId) => void;
}) {
  const reduced = useReducedMotion();
  const names = (ids: VisitPlan["needsAgeConfirmation"]) =>
    ids.map((id) => attractions[id].name).join(", ");
  return (
    <motion.section
      className="planner-result"
      aria-labelledby="planner-result-title"
      initial={reduced === false ? { y: 7, opacity: 0.87 } : false}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: reduced === false ? 0.23 : 0,
        ease: interfaceEase,
      }}
    >
      <p className="eyebrow">Proponowany plan</p>
      <h4 id="planner-result-title">{plan.productName}</h4>
      <p className="form-note">
        Ten wybór pasuje do dostępnego czasu i zainteresowań:{" "}
        {plan.matchingInterests
          .map((id) => visitInterests[id].toLowerCase())
          .join(", ")}
        .
      </p>
      <p className="plan-duration">
        {plan.durationIsAttractionsOnly
          ? `Około ${plan.durationMinutes} min na same atrakcje. Czas całego pakietu wymaga potwierdzenia.`
          : `Orientacyjny czas: ${plan.durationMinutes} min.`}
      </p>
      <ol
        className="plan-timeline"
        aria-label="Orientacyjna kolejność atrakcji"
      >
        {plan.steps.map(({ id, label, durationMinutes }, index) => (
          <li key={id}>
            <span className="plan-index" aria-hidden="true">
              {index + 1}
            </span>
            <span>{label}</span>
            <small>
              {id === "filmworld" ? "" : "ok. "}
              {durationMinutes} min
            </small>
          </li>
        ))}
      </ol>
      <p className="form-note">
        Sprawdź dostępne wejścia i kolejność w kasie. Przyjedź{" "}
        {visitInformation.arrivalBeforeMinutes} min przed godziną na bilecie.
      </p>
      {plan.needsAgeConfirmation.length > 0 && (
        <p className="form-note form-feedback">
          Przed zakupem potwierdź wiek uczestników dla:{" "}
          {names(plan.needsAgeConfirmation)}.
        </p>
      )}
      {plan.needsCompanion.length > 0 && (
        <p className="form-note">
          Najmłodsze dziecko musi być z opiekunem w:{" "}
          {names(plan.needsCompanion)}.
        </p>
      )}
      {plan.hasTemporaryExhibition && (
        <p className="form-note">
          Mars Colonization to wystawa czasowa. Sprawdź dostępność na dzień
          wizyty.
        </p>
      )}
      <a
        className="action action--outline"
        href="#ekspedycja"
        onClick={() => {
          onChooseProduct(plan.productId);
          document.getElementById("ekspedycja")?.focus({ preventScroll: true });
        }}
      >
        Przenieś pakiet do kalkulatora{" "}
        <ArrowRight size={17} aria-hidden="true" />
      </a>
    </motion.section>
  );
}
