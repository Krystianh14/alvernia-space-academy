import { offerSources, officialBookingUrl } from "./offer";

export const landingCopy = {
  hero: {
    eyebrow: "Alvernia Space Academy",
    title: ["Ferie nie", "z tej planety"],
    body: "Pod kopułami w Nieporazie film otacza cię ze wszystkich stron, roboty czekają na Marsie, a za kulisami słychać, jak powstaje kino. Wybierz misję dla swojej załogi.",
    campaignLabel:
      "Autorska koncepcja kampanii • proponowany termin: 18 stycznia – 28 lutego 2027",
    primaryAction: "Wybierz ekspedycję",
    secondaryAction: "Poznaj misje",
    countdownLabel: "Do początku ferii pozostało",
    artCredit: "Wizualizacja koncepcyjna AI",
  },
  introduction: {
    title: "Zimowy dzień pod kopułami",
    body: "Jednego dnia można spojrzeć w górę i znaleźć się w środku filmu, zejść na marsjański grunt albo sprawdzić, co dzieje się po drugiej stronie kamery. Każda atrakcja ma swój bilet lub miejsce w pakiecie.",
  },
  missions: {
    cinema: {
      title: "Kino 360°",
      lead: "Spójrz w górę. Tam też jest film.",
      body: "W 48-metrowej kopule obraz biegnie nad głową i dookoła widowni. W repertuarze jest między innymi The Stellars, kosmiczna historia dla dzieci w wieku 3–8 lat i ich rodzin.",
      link: { label: "Sprawdź repertuar", href: offerSources.cinema },
    },
    mars: {
      title: "Mars Colonization",
      lead: "Roboty dotarły na Marsa pierwsze.",
      body: "Wejdź do scenografii marsjańskiej kolonii i spotkaj humanoidy AGIBOT. Twoja załoga dostaje zadanie: ustalić, czy w bazie da się zamieszkać. Organizator zapowiada pierwsze misje na 2 stycznia 2027.",
      link: { label: "Poznaj misję na Marsie", href: offerSources.mars },
    },
    filmworld: {
      title: "FILMWORLD",
      lead: "Sprawdź, co dzieje się poza kadrem.",
      body: "Z przewodnikiem przejdziesz sześć przystanków poświęconych filmowi. Zobacz, jak blue screen zmienia tło sceny i co do obrazu dopowiadają muzyka oraz dźwięk.",
      link: { label: "Zobacz trasę FILMWORLD", href: offerSources.filmworld },
    },
  },
  family: {
    title: "Każdy w załodze ma coś do odkrycia",
    benefits: [
      {
        title: "Seans dla młodszych odkrywców",
        body: "The Stellars to propozycja dla dzieci w wieku 3–8 lat. Kino 360° wpuszcza widzów od ukończenia 3 lat.",
      },
      {
        title: "Godzina albo całe popołudnie",
        body: "Wybierz pojedynczą atrakcję albo zestaw misji i zostaw sobie czas na przerwę pod kopułami.",
      },
      {
        title: "Coś do opowiedzenia w drodze powrotnej",
        body: "Który dźwięk zmienił scenę? Co przydałoby się ludziom na Marsie? Każda misja zostawia inne pytanie.",
      },
    ],
  },
  planner: {
    title: "Ułóż plan dla swojej załogi",
    body: "Podaj czas na wizytę, wiek najmłodszego uczestnika i to, co najbardziej was ciekawi. Zobaczysz propozycję atrakcji. Godzinę, kolejność i warunki udziału potwierdzisz u organizatora.",
    timeLabel: "Ile macie czasu?",
    agesLabel: "Wiek najmłodszego uczestnika",
    interestsLabel: "Co chcecie odkryć?",
    action: "Pokaż plan wizyty",
    emptyState:
      "Nie znaleźliśmy planu dla tych ustawień. Wydłuż wizytę, wybierz inne zainteresowania lub zapytaj organizatora o atrakcje dla wieku dziecka.",
    agesUnverified:
      "Przed wyborem pakietu sprawdź warunki udziału najmłodszych u organizatora.",
  },
  expedition: {
    title: "Wybierz ekspedycję",
    body: "Wybierz pakiet, planowany dzień i liczbę osób w odpowiednich taryfach. W kasie Alvernia Planet sprawdzisz aktualne terminy i ceny.",
    productLabel: "Pakiet",
    dateLabel: "Planowany dzień wizyty",
    participantsLabel: "Uczestnicy według taryfy",
    estimateLabel: "Koszt orientacyjny",
    estimateNote:
      "Szacunek opiera się na opublikowanych stawkach. Cena i dostępność na wybrany dzień wymagają potwierdzenia w kasie.",
    priceUnavailable:
      "Brakuje pełnych stawek dla tego wyboru. Sprawdź cenę w oficjalnej kasie.",
    action: {
      label: "Sprawdź terminy i ceny w kasie",
      href: officialBookingUrl,
    },
  },
  passport: {
    title: "Paszport odkrywcy",
    body: "Trzy misje, trzy miejsca na stemple. W planowanym paszporcie załoga będzie mogła dodać pseudonim i zdjęcie, a potem zachować pamiątkę do wydruku.",
    status: "Zapowiedź funkcji projektu",
    privacy:
      "Zdjęcie i pseudonim pozostaną w przeglądarce przy tworzeniu paszportu.",
    stampNote:
      "Wzór paszportu przewiduje miejsca na stemple. Projekt nie potwierdza punktów stemplowania na miejscu.",
  },
  practical: {
    title: "Przed startem",
    items: [
      {
        title: "Dojazd",
        body: "Kopuły znajdziesz przy A4, między Krakowem a Katowicami. Parking przy obiekcie jest w cenie biletu.",
        link: { label: "Sprawdź dojazd", href: offerSources.directions },
      },
      {
        title: "Godzina wejścia",
        body: "Przyjedź 15 minut przed godziną z biletu. Na Kino 360° i Mars Colonization sprawdź osobne godziny w kasie.",
        link: {
          label: "Zobacz godziny i plan wizyty",
          href: offerSources.visit,
        },
      },
      {
        title: "Dostępność",
        body: "Do dwóch atrakcji prowadzą schody. Przy ograniczonej mobilności zapytaj organizatora o krótszą trasę przed zakupem.",
        link: { label: "Sprawdź dostępność trasy", href: offerSources.faq },
      },
    ],
  },
  faq: {
    title: "Pytania przed startem",
    items: [
      {
        question: "Czy trzeba wybrać godzinę?",
        answer:
          "Dzień i godzinę wybierasz w kasie online. Przyjedź 15 minut wcześniej, bo godzina na bilecie oznacza start zwiedzania.",
      },
      {
        question: "Czy pakiet obejmuje wszystkie filmy w Kinie 360°?",
        answer:
          "Pakiet z Kinem 360° obejmuje jeden seans. Na kolejny film potrzebny jest osobny bilet.",
      },
      {
        question: "Czy możemy zmienić kolejność misji z pakietu?",
        answer:
          "Kolejność zwiedzania zależy od programu ustalonego przez obiekt. Potwierdź ją dla swojego biletu lub w recepcji.",
      },
      {
        question: "Czy dziecko poniżej 3 lat może wejść do Kina 360°?",
        answer:
          "Regulamin Kina 360° dopuszcza udział od ukończenia 3 lat. Ogólne uprawnienie do bezpłatnego wstępu obowiązuje z uwzględnieniem zasad danej atrakcji.",
      },
      {
        question: "Komu przysługuje ulga?",
        answer:
          "Uprawnienia obejmują m.in. uczniów poniżej 19 lat, studentów i doktorantów poniżej 26 lat, emerytów, rencistów, osoby z niepełnosprawnością oraz towarzyszących im opiekunów. Sprawdź pełną listę i wymagane dokumenty.",
        link: { label: "Przeczytaj regulamin (§7)", href: offerSources.terms },
      },
      {
        question: "Czy mogę już wyrobić paszport?",
        answer:
          "Paszport jest zapowiedzią funkcji w tym projekcie. Jego wersja demonstracyjna powstanie w osobnym etapie.",
      },
    ],
  },
  closing: {
    title: "Gotowi do startu?",
    body: "Wybierz misję, sprawdź repertuar i zarezerwuj wejście w kasie Alvernia Planet.",
    action: { label: "Przejdź do oficjalnej kasy", href: officialBookingUrl },
    footerNote:
      "Autorski projekt rekrutacyjny inspirowany Alvernia Planet. Sprzedaż biletów prowadzi Alvernia Planet w swojej kasie.",
  },
} as const;
