# M04 — oferta i źródła

Stan weryfikacji: 10.12.2026. Data 18.01–28.02.2027 jest terminem **autorskiej koncepcji**. Stawki z kart ofertowych służą wyłącznie jako wartości orientacyjne. W tym sprawdzeniu nie potwierdzono stawek i wolnych miejsc dla konkretnego dnia kampanii. FAQ operatora podaje, że rozkład wejść indywidualnych trafia do sprzedaży z miesięcznym wyprzedzeniem.

## Produkty indywidualne

| Produkt w kasie | Skład | Czas | Zweryfikowana informacja cenowa |
| --- | --- | --- | --- |
| Kino 360° | 1 seans | ok. 30 min, Explore trwa 27 min | 49 zł normalny, 39 zł ulgowy — karta atrakcji |
| FILMWORLD | 1 trasa z przewodnikiem | 75 min | 79 zł normalny, 69 zł ulgowy — karta atrakcji |
| FILMWORLD + Kino 360° | trasa i 1 seans | 75 min + ok. 30 min samych atrakcji; czas całego pakietu niepotwierdzony | brak zweryfikowanej ceny pakietu |
| Roboty na Marsie i Kino 360° | Mars Colonization i 1 seans | ok. 120 min | strona główna podaje 139 zł/os. pon.–czw. i 159 zł/os. pt.–niedz.; nie opisuje taryfy dla tych kwot |
| Roboty na Marsie, Kino 360° i FILMWORLD | trzy atrakcje, w tym 1 seans | ok. 180 min | brak zweryfikowanej ceny biletu na datę |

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

Kalkulator używa dat kalendarzowych z proponowanego okresu 18.01–28.02.2027. Sumuje wydatki w groszach według taryf normalnej, ulgowej i bezpłatnej, a w interfejsie pokazuje kwoty PLN. Każdego uczestnika przypisuje się do jednej grupy. Jeśli uczestnik nie spełnia znanego minimum wieku, licznik tej grupy jest pomijany. Zmiana pakietu usuwa wcześniej dodane osoby z wykluczonej grupy i informuje o tym w formularzu.

Jeśli wybranej kombinacji brakuje taryfy, kalkulator nie podaje sumy. Dla pakietu Mars + Kino 360° pokazuje 139 zł/os. pon.–czw. albo 159 zł/os. pt.–niedz. jako stawkę o nieokreślonej taryfie. FLEX pozostaje odrębnym produktem. Data pomaga zaplanować wizytę, a ostateczna cena, warunki udziału i dostępność pozostają w kasie.

Przeniesienie planu ustawia tylko pakiet i kieruje do formularza biletowego. Wybory są przechowywane w pamięci bieżącej strony. Przycisk do kasy otwiera stały adres, bez przekazywania wyborów z formularzy.
