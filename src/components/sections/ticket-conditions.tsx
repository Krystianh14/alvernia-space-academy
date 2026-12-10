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
      <p className="form-note">
        Ulgi wymagają dokumentu. Bezpłatny wstęp zależy od uprawnień i zasad
        atrakcji.
      </p>
      <details className="ticket-eligibility">
        <summary>Pokaż ważne informacje</summary>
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
        <p className="form-note">
          Warunki udziału potwierdź u organizatora, a aktualną dostępność i ceny
          w oficjalnej kasie.
        </p>
      </details>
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
    </div>
  );
}
