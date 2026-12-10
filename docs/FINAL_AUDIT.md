# M09 — audyt końcowy

Punkt odniesienia to zatwierdzony M08 (`b704631`). Audyt dotyczy prototypu. Mierzone były lokalne produkcyjne buildy Next.js, bez podłączania publicznego wdrożenia.

## Lighthouse przed i po

Lighthouse 13.8.0, Chromium z Playwright, Windows, Node.js 26.15.0. Świeży profil na każdy przebieg, standardowe profile Lighthouse mobile i desktop. Tabela porównuje po jednym przebiegu dla każdego profilu na buildzie bazowym i końcowym. Dodatkowy przebieg pośredni dał Performance 58/70 (mobile/desktop), co pokazuje wrażliwość wyniku lokalnego na przebieg pomiaru. Bez pomiarów terenowych.

| Profil i build | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile, M08 | 58 | 100 | 96 | 63 | 3,46 s | 0,00005 | 4 997 ms |
| Mobile, M09 | 64 | 100 | 100 | 66 | 2,69 s | 0,02018 | 3 822 ms |
| Desktop, M08 | 75 | 100 | 96 | 63 | 0,90 s | 0,01086 | 545 ms |
| Desktop, M09 | 70 | 100 | 100 | 66 | 0,92 s | 0,01086 | 812 ms |

Cel 95+ osiągnięto w Accessibility i Best Practices. Performance pozostaje poniżej celu. W końcowej próbie mobilnej LCP i TBT spadły, a CLS wzrósł do 0,02018, poniżej progu 0,1. W pomiarze desktopowym TBT wzrósł mimo mniejszego transferu i zerowych błędów konsoli. Najdłuższe zadanie pozostaje bez przypisania do zasobu w Lighthouse. W trakcie pojedynczych prób nie można przypisać całej różnicy konkretnej bibliotece. SEO celowo pozostaje poniżej celu z powodu `noindex`, którego wymaga status prototypu. Prototyp nie ma domeny produkcyjnej ani sitemap.

| Przesłane dane | Mobile M08 → M09 | Desktop M08 → M09 |
| --- | ---: | ---: |
| Wszystkie zasoby | 847 → 570 KiB | 960 → 618 KiB |
| JavaScript | 251 → 199 KiB | 251 → 199 KiB |
| Obrazy | 464 → 232 KiB | 577 → 279 KiB |

Hero wybiera jeden z dwóch kadrów WebP (76 i 138 KiB w źródle) przez `picture` i pobiera go z wysokim priorytetem. Obrazy poza Hero korzystają z wariantów Next Image i leniwego ładowania. Wejście Hero wykonuje CSS, a GSAP ze ScrollTrigger jest pobierany przy przewijaniu lub otwarciu linku do sekcji. Motion pozostaje w interakcjach. Kreator ładuje się po wybraniu przycisku lub w trybie stanowiska, a pdf-lib, font i arkusz dopiero przy eksporcie. Favicon i grafika Open Graph ze stosowanego kadru są zasobami statycznymi. Linki do kasy nie wykonują wcześniejszych żądań zakupu ani nie przesyłają zawartości formularzy.

## SEO, dostępność i prywatność

- Zweryfikowano język `pl`, pojedynczy H1, poziomy H2–H3, tytuł, opis, etykiety, alternatywy obrazów i grafikę Open Graph. Lokalnie metadata korzysta z adresu deweloperskiego. Vercel dostarczy faktyczny adres przez `VERCEL_URL`. Reguły robots pozwalają pobrać stronę, aby robot mógł zobaczyć dyrektywę `noindex`.
- Audyt klawiatury obejmuje menu mobilne, walidację, otwieranie modala, cykl fokusu, Escape i powrót do miniatury. W modalu uzupełniono zawijanie fokusu w obu kierunkach. Reduced motion zachowuje dostęp do treści i funkcji. axe-core nie wykazał naruszeń objętych regułami WCAG A/AA na stronie i w modalu przy 320 i 1440 px. Kroki kontrolne nie zgłosiły błędów konsoli, odpowiedzi HTTP 4xx/5xx ani poziomego przewijania. Dotychczasową kontrolę Firefox i WebKit dokumentuje [raport M07](MOTION.md).
- `npm audit` zgłosił 0 podatności dla zablokowanych wersji. Przeszukano 127 śledzonych plików pod kątem typowych kluczy API, tokenów i bloków kluczy prywatnych. Skan sygnaturowy nie wykazał dopasowań w drzewie śledzonych plików. Historia commitów jest poza zakresem skanu.
- Zdjęcia są dekodowane lokalnie. Odrzucane są nieobsługiwane typy, pliki ponad 12 MB i zdjęcia ponad 32 MP. Większe zaakceptowane zdjęcia są zmniejszane w pamięci. Sprawdzono zwalnianie kamery po zdjęciu, wyjściu i ukryciu karty, odwołanie adresów Blob oraz reset. Pobrany PDF i kolejka wydruku pozostają pod kontrolą użytkownika.

## Przegląd kodu i regresja

Skupiony przegląd objął granice modułów, obsługę błędu dekodowania, przerwanie animacji, reset i cykl życia kamery oraz URL Blob. Podsumowanie Gstack oceniło dopasowane hunki. Pliki poza jego regułami zostały sprawdzone bezpośrednio. Workflow uruchamia pełny zestaw przy pull requeście i po pushu na main. Lokalnie uruchomiono build i scenariusze związane ze zmienionym kodem.

## Publikacja i warunki otwarte

Build i uruchomienie produkcyjne działają lokalnie na Node.js 26.15.0. App Router, statyczne trasy i standardowy build pasują do presetu Next.js na Vercel. Node.js 26.x jest wspierany. Publikacja i smoke test po wdrożeniu wymagają zgody autora. [Vercel — dostępność Node.js 26](https://vercel.com/changelog/node-js-26-lts-is-now-generally-available-on-vercel)

Przed publikacją pozostają potwierdzenie praw do oficjalnych fotografii oraz aktualności oferty, warunków wieku i dostępności terminów. Kampania, stanowisko paszportowe i fizyczne pieczątki są koncepcją. Fizyczny wydruk i złożenie paszportu pozostają niezweryfikowane.
