# Alvernia Space Academy

**Ferie nie z tej planety** to polski landing page autorskiej kampanii rodzinnej inspirowanej Alvernia Planet. Prowadzi od poznania atrakcji przez zaplanowanie wizyty do oficjalnej kasy. Paszport odkrywcy daje rodzinie pamiątkę, którą może przygotować i wydrukować samodzielnie.

## Co działa

- Trzy misje z informacjami o atrakcjach oraz odliczanie według strefy Europe/Warsaw.
- Planer rodziny, który dobiera propozycję do czasu, wieku i zainteresowań oraz przekazuje rekomendowany pakiet do kalkulatora.
- Kalkulator korzystający ze stawek dla wybranych taryf i dni, z informacją o brakujących danych i przejściem do oficjalnej kasy.
- Kreator paszportu z awatarami, zdjęciem lub kamerą, kadrowaniem, podglądem i dwustronicowym PDF A4.

## Architektura i decyzje

Next.js App Router, React i TypeScript strict. Treści i oferta są w `src/data`, a logika planera, kalkulatora, paszportu i animacji w `src/features`. Strona ma statyczny HTML. Małe komponenty klienckie obsługują interakcje. GSAP ładuje choreografię przy przewijaniu, Motion obsługuje przejścia, a CSS wykonuje wejście Hero. Kreator ładuje się po otwarciu, a pdf-lib i zasoby arkusza po wybraniu eksportu.

Dane paszportu pozostają w pamięci przeglądarki. Aplikacja nie wysyła zdjęć ani pseudonimów i nie zapisuje ich w pamięci trwałej przeglądarki. Kamera wymaga gestu użytkownika i działa w bezpiecznym kontekście. Reset usuwa stan aplikacji i uchwyt PDF. Pobrany plik oraz kolejka wydruku pozostają pod kontrolą użytkownika lub operatora.

## Uruchomienie i testy

Wymagany Node.js 26.x zgodny z `.nvmrc` i npm. Po instalacji uruchom stronę lokalnie na porcie 3000.

```bash
npm ci
npm run dev
```

Produkcyjny serwer i testy:

```bash
npm run build
npm run start
npm test
npx playwright install chromium
npm run test:e2e
```

Playwright uruchamia własny serwer lokalny na porcie 3100. Pełny zestaw CI obejmuje lint, typecheck, format, Vitest, build i E2E w Chromium. Wyniki Lighthouse i metodologia są w [audycie M09](docs/FINAL_AUDIT.md).

## Lighthouse

| Profil | Performance | Accessibility | Best Practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Mobile | 64 | 100 | 100 | 66 |
| Desktop | 70 | 100 | 100 | 66 |

Wyniki lokalnego buildu produkcyjnego. Słabszy wynik SEO wynika z blokady indeksowania prototypu. [Porównanie z buildem M08 i ograniczenia pomiaru](docs/FINAL_AUDIT.md).

## Status i ograniczenia

M01–M08 wdrożono w zakresie prototypu. Termin kampanii jest autorską koncepcją, a ceny są orientacyjne. Dostępność i ostateczne warunki potwierdza oficjalna kasa. Prawa do oficjalnych fotografii wymagają potwierdzenia przed ich publicznym wykorzystaniem. Stanowisko paszportowe i fizyczne pieczątki są elementami proponowanej kampanii. Fizyczny wydruk i złożenie paszportu na docelowej drukarce pozostają niezweryfikowane.

Aplikacja ma `noindex`. Publikacja produkcyjna wymaga akceptacji autora. Szczegóły w [roadmapie](docs/ROADMAP.md), [rejestrze oferty](docs/OFFER.md), [rejestrze materiałów](docs/ASSETS.md) i [dokumentacji paszportu](docs/PASSPORT.md).

## Widoki i prezentacja

- [Landing page desktop, 1440 px](docs/screenshots/m07-desktop-1440.jpg)
- [Landing page mobile, 390 px](docs/screenshots/m07-mobile-390.jpg)
- [Scenariusz demonstracji rekrutacyjnej](docs/DEMO.md)
