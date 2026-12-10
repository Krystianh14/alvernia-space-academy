<div align="center">

<img src="public/images/hero/academy-winter-desktop.webp" alt="Koncepcyjna zimowa wizualizacja Alvernia Space Academy" width="100%" />

# Alvernia Space Academy

### Ferie nie z tej planety

**Autorska koncepcja kampanii rodzinnej · interaktywny landing page · zadanie rekrutacyjne**

[**Zobacz działającą stronę →**](https://alvernia-space-academy.vercel.app/) · [Projekt Figma](https://www.figma.com/design/OD5U8O5Q7ZwZCK7Jd2wxpk/Ferie-nie-z-tej-planety?node-id=2-129) · [Raport audytu](docs/FINAL_AUDIT.md)

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · GSAP · Motion · Vercel

</div>

---

## O projekcie

Alvernia Space Academy to koncepcja sezonowej kampanii promującej rodzinne wizyty w Alvernia Planet. Projekt powstał w oparciu o rzeczywistą ofertę obiektu: atrakcje, pakiety, dostępne informacje o cenach biletów i zasadach zwiedzania.

Zamiast tradycyjnej strony informacyjnej zaprojektowano doświadczenie kosmicznej ekspedycji. Rodzina może poznać trzy misje, zaplanować wizytę, oszacować koszt biletów i przygotować własny paszport odkrywcy — jeszcze przed wyjazdem.

**Cel biznesowy:** ułatwić wybór atrakcji i przejście do oficjalnej sprzedaży, a dzięki personalizowanej pamiątce zwiększyć atrakcyjność wizyty dla dzieci.

> Projekt rekrutacyjny, nie oficjalna strona ani oferta Alvernia Planet. Termin kampanii 18.01–28.02.2027 jest propozycją, a ceny mają charakter orientacyjny. Grafiki koncepcyjne zostały wygenerowane z wykorzystaniem AI.

## Najważniejsze funkcjonalności

| Funkcja | Co oferuje użytkownikowi |
| --- | --- |
| **Trzy misje** | Kino 360°, Mars Colonization i FILMWORLD w filmowej, spójnej narracji. |
| **Planer wizyty** | Rekomendacja atrakcji na podstawie czasu, wieku najmłodszego uczestnika i zainteresowań. |
| **Kalkulator biletów** | Wybór pakietu, terminu i kategorii uczestników; stawki zależne od dnia, bilety rodzinne i grupowe, rozbicie kosztów i przejście do oficjalnej kasy. |
| **Paszport odkrywcy** | Własny portret, personalizacja, powiększony podgląd, eksport PDF i instrukcja wydruku. |
| **Animacje filmowe** | Parallax, animowana trasa misji, przejścia sekcji i mikrointerakcje z obsługą reduced motion. |
| **Responsywność** | Układ dostosowany do telefonów, tabletów i komputerów oraz obsługa klawiatury. |

[Zobacz widok desktopowy](docs/screenshots/m07-desktop-1440.jpg) · [Widok mobilny](docs/screenshots/m07-mobile-390.jpg) · [Podgląd kalkulatora](docs/screenshots/m06-tickets-desktop-1440.png)

_Zrzuty przedstawiają udokumentowane etapy M06–M07, przed końcowym audytem M09._

## Paszport odkrywcy — od cyfrowego projektu do fizycznej pamiątki

<div align="center">
<img src="docs/passport/okladki.png" alt="Zatwierdzony wzór okładek paszportu odkrywcy" width="46%" />
<img src="docs/passport/wnetrze.png" alt="Zatwierdzony wzór wnętrza z kartą odkrywcy i polami na pieczątki" width="46%" />
</div>

Kreator prowadzi przez cztery etapy: wybór portretu, personalizację, podgląd oraz przygotowanie dokumentu do druku.

- Zdjęcie z pliku, aparat lub jeden z trzech autorskich awatarów.
- Przesuwanie i skalowanie portretu, opcjonalny hełm astronauty oraz maskowanie i rozmycie otoczenia.
- Imię lub pseudonim, data ekspedycji i motyw kolorystyczny.
- Podgląd na żywo oraz powiększenie okładek i wnętrza.
- Dwustronicowy PDF A4 do druku dwustronnego i złożenia do formatu 105 × 148 mm.
- Trzy pola na fizyczne pieczątki, odpowiadające trzem misjom.

**Privacy by design:** zdjęcia i dane uczestników są przetwarzane lokalnie w pamięci przeglądarki — bez backendu użytkowników, wysyłania zdjęć ani trwałego zapisu danych. Kamera jest uruchamiana na żądanie, a reset zwalnia zasoby aplikacji.

Kreator może działać również w proponowanym [trybie stanowiska](https://alvernia-space-academy.vercel.app/?passport=kiosk#paszport). Fizyczne stanowisko i pieczątki są elementami koncepcji kampanii.

[Specyfikacja paszportu](docs/PASSPORT.md) · [Zatwierdzony szablon PDF](docs/passport/Paszport_odkrywcy_A4.pdf)

## Stack technologiczny

| Obszar | Technologie |
| --- | --- |
| Frontend | Next.js App Router, React, TypeScript (strict) |
| UI i projekt | Tailwind CSS, Lucide, Figma |
| Animacje | GSAP / ScrollTrigger, Motion, CSS |
| Personalizacja i dokumenty | Canvas, MediaDevices API, pdf-lib, fontkit |
| Testy | Vitest, Testing Library, Playwright |
| Jakość | ESLint, Prettier, Lighthouse, axe-core |
| Wersjonowanie i wdrożenie | Git, GitHub Actions, Vercel |

## Architektura i decyzje techniczne

Projekt wykorzystuje architekturę feature-based. Statyczna treść jest oddzielona od interaktywnych komponentów klienckich, a logika biznesowa od warstwy prezentacji.

```text
src/
├── app/                 # Routing, layout, metadata i strona główna
├── components/          # Sekcje, layout i współdzielone UI
├── data/                # Oferta, ceny, źródła i treści
└── features/
    ├── cinematic-motion/ # Animacje filmowe
    ├── countdown/       # Odliczanie do kampanii
    ├── visit-planner/   # Reguły rekomendacji
    ├── ticket-calculator/ # Wycena i walidacja
    └── passport/        # Portret, kamera, podgląd, PDF
public/                  # Zasoby statyczne
tests/                   # Scenariusze E2E
docs/                    # Dokumentacja i raporty
.github/workflows/       # Automatyczna weryfikacja CI
```

- **Jedno źródło cen:** typowany model oferty, obliczenia w groszach i jawna obsługa brakujących taryf.
- **Testowalne reguły:** czyste funkcje planera i kalkulatora niezależne od UI.
- **Lazy loading:** kreator paszportu, generowanie PDF i choreografia GSAP ładowane wtedy, gdy są potrzebne.
- **Dostępność:** obsługa klawiatury, fokusu, komunikatów formularzy i preferencji ograniczonego ruchu.
- **Bez własnego systemu sprzedaży:** przekierowanie do oficjalnej kasy bez przekazywania danych z formularzy.

[Więcej o architekturze](docs/ARCHITECTURE.md) · [Źródła i zasady wyceny](docs/OFFER.md)

## Jakość i wydajność

Końcowy audyt objął produkcyjny build, testy funkcjonalne, dostępność, bezpieczeństwo zależności oraz optymalizację zasobów.

| Lighthouse | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 64 | 70 |
| Accessibility | **100** | **100** |
| Best Practices | **100** | **100** |
| SEO | 66 | 66 |

Wyniki dotyczą lokalnego buildu produkcyjnego, nie pomiarów terenowych. Cel Performance 95+ nie został osiągnięty; SEO ogranicza celowe `noindex` prototypu.

| Optymalizacja transferu | Przed → po | Redukcja |
| --- | ---: | ---: |
| Mobile | 847 → 570 KiB | 33% |
| Desktop | 960 → 618 KiB | 36% |
| JavaScript | 251 → 199 KiB | 21% |

W przeprowadzonym audycie axe-core nie wykryto naruszeń objętych sprawdzanymi regułami WCAG A/AA, a npm audit zgłosił 0 podatności dla zablokowanych wersji zależności. Nie jest to gwarancja pełnej zgodności ani bezpieczeństwa.

[Raport końcowy z metodologią i ograniczeniami](docs/FINAL_AUDIT.md) · [Wyniki CI na main](https://github.com/Krystianh14/alvernia-space-academy/actions/runs/48612645149)

## Uruchomienie lokalne

Wymagania: Git, Node.js 26.x (zgodnie z `.nvmrc`) i npm oraz dostęp do prywatnego repozytorium.

```bash
git clone https://github.com/Krystianh14/alvernia-space-academy.git
cd alvernia-space-academy
npm ci
npm run dev
```

Otwórz [http://localhost:3000](http://localhost:3000). Kamera działa w bezpiecznym kontekście HTTPS lub na localhost. Projekt nie wymaga kluczy API ani konfiguracji backendu.

### Build i testy

```bash
npm run lint
npm run typecheck
npm run format:check
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Aby uruchomić build produkcyjny: `npm run start`. Playwright korzysta z osobnego serwera na porcie 3100. GitHub Actions automatyzuje kontrole jakości, testy i build.

## Dokumentacja

| Dokument | Zawartość |
| --- | --- |
| [Roadmapa](docs/ROADMAP.md) | Etapy od koncepcji do wdrożenia |
| [Design system](docs/DESIGN_SYSTEM.md) | Typografia, kolorystyka i zasady UI |
| [Architektura](docs/ARCHITECTURE.md) | Moduły i decyzje techniczne |
| [Oferta](docs/OFFER.md) | Ceny, źródła, ograniczenia i zasady kalkulacji |
| [Materiały](docs/ASSETS.md) | Rejestr grafik i źródeł |
| [Paszport](docs/PASSPORT.md) | Personalizacja, prywatność i format druku |
| [Animacje](docs/MOTION.md) | Choreografia i kontrola responsywności |
| [Audyt](docs/FINAL_AUDIT.md) | Pomiary, optymalizacja i jakość |
| [Demo](docs/DEMO.md) | Scenariusz prezentacji na około 4 minuty |

## Status i dalsze kroki

Zakres prototypu rekrutacyjnego M01–M09 został zaakceptowany i wdrożony na Vercel. CI na main zakończyło się sukcesem. Prace były prowadzone etapami z wykorzystaniem GitHub Issues, feature branches, pull requestów, testów oraz narzędzi wspomagających projektowanie i programowanie, w tym AI.

Przed uruchomieniem rzeczywistej kampanii należałoby potwierdzić aktualną ofertę, dostępność i ograniczenia wiekowe, uzyskać prawa do oficjalnych fotografii oraz wykonać fizyczny wydruk i złożenie paszportu na docelowej drukarce. Cyfrowy PDF został zweryfikowany; niezależny smoke test wdrożonej strony nie jest udokumentowany. Prototyp pozostaje poza indeksowaniem wyszukiwarek.

---

<div align="center">

**Krystian Haberka** · Projekt rekrutacyjny · 2026

[Zobacz Alvernia Space Academy →](https://alvernia-space-academy.vercel.app/)

</div>
