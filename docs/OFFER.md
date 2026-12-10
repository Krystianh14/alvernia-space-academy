# M04 — oferta i źródła

Stan weryfikacji: 10.12.2026. Data 18.01–28.02.2027 jest terminem **autorskiej koncepcji**. Stawki z kart ofertowych służą wyłącznie jako wartości orientacyjne. Model zawiera także stawki z kasy, w tym wybrane wpisy przypisane do konkretnych dni. Kampanijna dostępność i końcowa cena wymagają potwierdzenia. FAQ operatora podaje, że rozkład wejść indywidualnych trafia do sprzedaży z miesięcznym wyprzedzeniem.

## Produkty indywidualne

| Produkt w kasie | Skład | Czas | Zweryfikowana informacja cenowa |
| --- | --- | --- | --- |
| Kino 360° | 1 seans | ok. 30 min, Explore trwa 27 min | 49 zł normalny, 39 zł ulgowy — karta atrakcji |
| FILMWORLD | 1 trasa z przewodnikiem | 75 min | 79 zł normalny, 69 zł ulgowy — karta atrakcji |
| FILMWORLD + Kino 360° | trasa i 1 seans | 75 min + ok. 30 min samych atrakcji; czas całego pakietu niepotwierdzony | Taryfa normalna, ulgowa i bezpłatna z kasy |
| Roboty na Marsie i Kino 360° | Mars Colonization i 1 seans | ok. 120 min | Kasa podaje stawki według rodzaju biletu, z rozróżnieniem na pon.–czw. i pt.–niedz. |
| Roboty na Marsie, Kino 360° i FILMWORLD | trzy atrakcje, w tym 1 seans | ok. 180 min | Kasa podaje stawki według rodzaju biletu, z rozróżnieniem na pon.–czw. i pt.–niedz. |

Źródła: [oficjalna kasa](https://bilety.alverniaplanet.com/rezerwacja/wydarzenie.html?d=3), [strona główna](https://alverniaplanet.com/), [Kino 360°](https://alverniaplanet.com/atrakcje/kino-360), [FILMWORLD](https://alverniaplanet.com/atrakcje/filmworld), [Mars Colonization](https://alverniaplanet.com/mars-colonization).

Kasa pokazuje też dwie wersje **FLEX** bez wybranej daty: Mars i Kino 360° za 159/149 zł oraz wszystkie trzy atrakcje za 219/179 zł (normalny/ulgowy). Termin trzeba później zarezerwować online. Strona Mars opisuje samą misję (ok. 60 min), a w sprawdzonej ofercie indywidualnej dostęp do niej opisano w pakietach; samodzielny bilet na misję jest niepotwierdzony. Informacja o pierwszych misjach 2.01.2027 dotyczy zapowiedzi operatora. Data końca wystawy i sprzedaż w całym okresie kampanii wymagają potwierdzenia. [Mars Colonization](https://alverniaplanet.com/mars-colonization), [kasa FLEX](https://bilety.alverniaplanet.com/bony/vouchery-serie.html?d=3).

## Wiek i wizyty rodzinne

- Kino 360° od ukończenia 3 lat; uczestnicy poniżej 13 lat z opiekunem (§16 ust. 6–8). Oznaczenia repertuaru (np. TIME 8+) są opisem odbiorców poszczególnych filmów. Projekcja może zawierać intensywne światło i dźwięk.
- FILMWORLD: karta nie podaje minimalnego wieku; zgodnie z zasadami zwiedzania studia osoby niepełnoletnie uczestniczą pod opieką. Mars Colonization: karta z robotami nie podaje minimum. §21 ust. 15 określa wiek „od 4. roku życia” dla opisanego tam **Projektu Mars** (plan filmowy z nagrywaniem); obowiązywanie tej reguły dla misji z humanoidami wymaga potwierdzenia.
- Ulga dotyczy m.in. dzieci i młodzieży szkolnej poniżej 19 lat, studentów i doktorantów poniżej 26 lat, emerytów, rencistów, osób z niepełnosprawnością i jednego towarzyszącego opiekuna/asystenta. Wstęp bezpłatny przysługuje dzieciom poniżej 3 lat i opiekunowi/asystentowi osoby z niepełnosprawnością poniżej 16 lat. Weryfikacja uprawnień jest możliwa przy wejściu. Ograniczenia udziału nadal obowiązują, w tym minimum wieku w Kinie 360°.

Źródła: [regulamin §7, §14, §16 i §21](https://alverniaplanet.com/stopka/regulamin.pdf), [FAQ](https://alverniaplanet.com/faq), [repertuar](https://alverniaplanet.com/atrakcje/kino-360).

## Godziny, kolejność i sprzedaż

- Najwcześniejsze wejście klientów indywidualnych na FILMWORLD i pakiet wszystkich atrakcji: od 15:00 pon.–pt., od 10:15 sob.–niedz. Kino 360° i Mars mają własne godziny w kasie. Godzina zamknięcia zwiedzania i harmonogram świąteczny są niepotwierdzone. Bistro: 9:00–17:00 w dni robocze, 11:00–18:00 w weekend.
- Przyjazd 15 min przed biletem, wejście od parkingu. Parking jest w cenie biletu. Do dwóch atrakcji prowadzą schody.
- Kasa opisuje kolejność oddzielnie dla produktów: Kino → Mars, Mars → Kino → FILMWORLD oraz FILMWORLD → Kino. Ogólna strona wizyty prezentuje FILMWORLD → Kino → Mars, a FAQ wymaga kolejności ustalonej przez obiekt. Opis produktu może służyć jako orientacyjny przebieg; właściwą kolejność i godzinę ustala organizator.
- Oficjalne przejście: [alverniaplanet.com/rezerwuj](https://alverniaplanet.com/rezerwuj) → [kasa indywidualna](https://bilety.alverniaplanet.com/rezerwacja/wydarzenie.html?d=3).

Źródła: [plan wizyty](https://alverniaplanet.com/wizyta), [FAQ](https://alverniaplanet.com/faq), [dojazd](https://alverniaplanet.com/jak-dojechac), [karty produktów](https://bilety.alverniaplanet.com/rezerwacja/wydarzenie.html?d=3).

## Kontrakt dla M06

- [Typowane dane](../src/data/offer.ts) przechowują ceny w groszach. `reference-only` dopuszcza wyłącznie szacunek zgodny z potwierdzoną taryfą i zakresem dnia; taryfa `unspecified`, niepełny zestaw stawek albo `not-verified` oznaczają komunikat o braku wyceny i link do kasy. Porównuj dni według kalendarza Europe/Warsaw. FLEX ma odrębną tabelę.
- Pakiet obejmujący kino ma już jeden seans, więc nie doliczaj go ponownie. Czas pakietu ma pierwszeństwo przed sumą czasów atrakcji. Przy braku czasu pakietu można opisać sam czas atrakcji bez deklarowania godziny zakończenia.
- Uprawnienia z regulaminu i dostępne taryfy produktu to osobne decyzje. Bezpłatny wstęp nie znosi ograniczeń udziału. Brak potwierdzenia wieku oznacza wskazanie do sprawdzenia u organizatora, bez zgadywania minimum.
- Link wyjściowy do kasy jest stały. Data, liczba uczestników i dane paszportu pozostają w aplikacji.

## Zachowanie wdrożone w M06

Planer wykorzystuje wyłącznie zestawy występujące w kasie. Preferuje pakiet pokrywający więcej zaznaczonych zainteresowań, a przy remisie wybiera mniej atrakcji i mniej niepotwierdzonych warunków wieku. Oś czasu używa kolejności z karty produktu oraz orientacyjnych czasów. Przy nieznanym czasie pakietu pokazuje przybliżony czas samych atrakcji. Godzinę i kolejność wejść potwierdza organizator. Zalecenie przyjazdu 15 min wcześniej jest osobne względem czasu programu.

Kalkulator używa dat kalendarzowych z proponowanego okresu 18.01–28.02.2027. Sumuje wydatki w groszach według taryf normalnych, ulgowych, bezpłatnych i specjalnych, a w interfejsie pokazuje kwoty PLN. Każdego uczestnika przypisuje się do jednej grupy. Formularz pokazuje taryfy dostępne dla wybranego pakietu i dnia. Zmiana pakietu lub daty usuwa osoby z taryfy, która przestała być dostępna, i informuje o tym w formularzu.

[offer.ts](../src/data/offer.ts) jest jedynym źródłem stawek używanych w kalkulatorze. Dla FILMWORLD + Kino 360° model zawiera wspólne stawki normalną i ulgową oraz osobną taryfę dziecięcą. Dla pakietów z Marsem model zawiera odrębne stawki dla dziecka 4–18 lat, studenta, seniora i osób z niepełnosprawnością oraz stawki rodzinne i grupowe. Kalkulator uwzględnia zakres pon.–czw. albo pt.–niedz. i stosuje wpisy z datą weryfikacji wyłącznie w tym dniu.

Bilet Rodzina 2 + 2 jest jedną jednostką sprzedaży dla czterech uczestników. W kalkulatorze taryfa grupowa zaczyna się od 15 osób i jest liczona od osoby. Publiczny [plan wizyty](https://alverniaplanet.com/wizyta) podaje odrębne warunki dla rezerwacji grup zorganizowanych (30–50 osób). Warunki rezerwacji i dostępność taryfy należy potwierdzić w kasie.

Nazwa 0–3 lat odpowiada taryfie z kasy. W pakiecie z Kinem 360° może ona dotyczyć tylko dziecka, które ma ukończone 3 lata, i tylko gdy model zawiera odpowiednią stawkę. Przy samym FILMWORLD kalkulator stosuje regulaminowy bezpłatny wstęp dla dzieci poniżej 3 lat. Uprawnienia opiekunów i asystentów opisano w panelu informacyjnym.

Podsumowanie zawiera wyłącznie wybrane bilety. Brak stawki dla wybranej pozycji wyklucza podanie pełnej sumy. FLEX pozostaje odrębnym produktem. Ostateczną cenę, warunki udziału i dostępność potwierdza kasa.

Przeniesienie planu ustawia tylko pakiet i kieruje do formularza biletowego. Wybory są przechowywane w pamięci bieżącej strony. Przycisk do kasy otwiera stały adres, bez przekazywania wyborów z formularzy.
