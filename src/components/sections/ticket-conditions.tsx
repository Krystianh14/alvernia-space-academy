import {
  attractions,
  offerSources,
  ticketRules,
  type TicketProduct,
} from "@/data/offer";

export function TicketConditions({ product }: { product?: TicketProduct }) {
  const includesCinema = product?.includes.includes("cinema");
  const includesMars = product?.includes.includes("mars");
  const includesFilmworld = product?.includes.includes("filmworld");
  const cinemaAge = attractions.cinema.age;
  return (
    <div className="ticket-conditions">
      <details className="ticket-eligibility">
        <summary>Uprawnienia do ulg i bezpłatnego wstępu</summary>
        <p className="form-note">
          Każdą osobę przypisz tylko do jednej grupy. Na jedną osobę z
          niepełnosprawnością przypada maksymalnie jeden towarzyszący opiekun
          lub asystent.
        </p>
        <dl>
          {ticketRules.eligibility.map((rule) => (
            <div key={rule.id}>
              <dt>
                {rule.label}
                {"underAge" in rule && rule.tier === "reduced"
                  ? ` (poniżej ${rule.underAge} lat)`
                  : ""}
              </dt>
              <dd>{rule.proof}</dd>
            </div>
          ))}
        </dl>
        <p className="form-note">
          {ticketRules.freeEntryNote}{" "}
          <a href={offerSources[ticketRules.source]}>Regulamin obiektu</a>
        </p>
      </details>
      <details className="ticket-eligibility">
        <summary>Ważne informacje o wizycie</summary>
        {includesCinema && cinemaAge.status === "confirmed" && (
          <p className="form-note">
            Pakiet zawiera jeden seans Kina 360°. Udział od ukończenia{" "}
            {cinemaAge.minimumAge} lat. Osoby poniżej{" "}
            {attractions.cinema.companionRequiredUnder} lat wchodzą z opiekunem.
          </p>
        )}
        {includesMars && (
          <p className="form-note">
            Przed zakupem potwierdź dostępność wystawy Mars Colonization i
            zasady udziału dzieci.
          </p>
        )}
        {includesFilmworld && (
          <p className="form-note">
            Organizator nie podaje minimalnego wieku dla FILMWORLD. Osoby
            niepełnoletnie zwiedzają z opiekunem.
          </p>
        )}
        {product?.pricing.status === "reference-only" &&
          product.pricing.rates.some((rate) => rate.group === "child-0-3") && (
            <p className="form-note">
              Przy pakiecie z Kinem 360° opcja 0–3 lat dotyczy wyłącznie dzieci
              po ukończeniu 3 lat. Przy FILMWORLD bezpłatny wstęp z regulaminu
              dotyczy dzieci poniżej 3 lat.
            </p>
          )}
        <p className="form-note">
          Warunki udziału potwierdź u organizatora, a aktualną dostępność i ceny
          w oficjalnej kasie.
        </p>
      </details>
    </div>
  );
}
