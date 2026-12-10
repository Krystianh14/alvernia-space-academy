# Ferie nie z tej planety — Alvernia Space Academy

Autorska koncepcja sezonowej kampanii Alvernia Planet, przygotowywana w ramach zadania rekrutacyjnego (wariant B: landing page w Next.js). Nie jest oficjalną ofertą ani systemem rezerwacji obiektu.

## Cele
- Filmowy, oryginalny i responsywny landing page dla rodzin z dziećmi.
- Trzy misje inspirowane Kino 360°, Mars Colonization i FILMWORLD.
- Planer wizyty i kalkulator orientacyjnych kosztów, prowadzący do oficjalnej sprzedaży.
- Personalizowany paszport odkrywcy z fotografią, wydrukiem i miejscami na fizyczne pieczątki; dane przetwarzane lokalnie, bez wysyłania na serwer.
- Dopracowane animacje, dostępność, wydajność i testy.

## Stack
Next.js App Router, TypeScript, Tailwind CSS, Motion, GSAP, Lucide, Vitest, Playwright; planowane wdrożenie Vercel.

## Stan
Koncepcja oraz [projekt wizualny Figma V1](https://www.figma.com/design/OD5U8O5Q7ZwZCK7Jd2wxpk/Ferie-nie-z-tej-planety?node-id=2-129&t=3Cu2LSh87SngEpBf-0) zatwierdzone wraz z uzgodnionymi zmianami wyboru ekspedycji, które zostaną wykonane bezpośrednio w Next.js. Dynamiczne odliczanie dni w Hero zaplanowano na etap implementacji. M03-01: szkielet aplikacji i środowisko zweryfikowane lokalnie przez autora na Node 26.15.0, npm 11.21.3, Next.js 16.5.1 i TypeScript 6.0.3. Potwierdzono npm ci, lint, typecheck, format:check, build i uruchomienie produkcyjne (potwierdzenie autora). Lockfile zapisany; trzy zestawy skilli zainstalowane, próba współpracy zaliczona na poziomie planowania, ograniczenia wykonawcze Gstack opisano w docs/SETUP.md. Kreator paszportu M08 działa lokalnie i eksportuje spersonalizowany PDF na zatwierdzonym arkuszu A4.

## Uruchomienie lokalne (M03-01)
Wymagany Node.js 26 LTS i npm, Git oraz VS Code. Instalacja z zapisanego lockfile:

```bash
npm ci
npm run dev
```

Otwórz http://localhost:3000. Następnie zatrzymaj serwer i uruchom:

```bash
npm run format
npm run lint
npm run typecheck
npm run format:check
npm run build
npm run start
```

Sprawdź stronę produkcyjną lokalnie. Po świadomej aktualizacji zależności zapisuj package.json i package-lock.json razem. Nie publikuj bez zgody. Szczegóły integracji narzędzi: [M03-01](docs/SETUP.md).

## Testy (M03-02)

Po `npm ci` uruchom:

```bash
npm test
npm run test:coverage
npx playwright install chromium
npm run test:e2e
```

Tryb obserwowania zmian uruchomisz poleceniem `npm run test:watch`. Raport HTML pokrycia jest dostępny w `coverage/index.html`. Playwright uruchamia serwer na `127.0.0.1:3100` i sprawdza stronę w Chromium na desktopie oraz przy mobilnej szerokości 320 px. GitHub Actions uruchamia E2E po produkcyjnym buildzie.

## Planer wizyty i bilety (M06)

Wybierz czas, wiek najmłodszego dziecka i zainteresowania, aby zobaczyć orientacyjny plan. Pakiet z planu można przenieść do kalkulatora. Kalkulator pokazuje sumę, gdy dla każdej wybranej taryfy są dane, oraz kieruje do oficjalnej kasy. Zasady wyceny i ograniczenia opisuje [rejestr oferty](docs/OFFER.md).

## Dokumentacja
- [Roadmapa](docs/ROADMAP.md)
- [Wymagania](docs/REQUIREMENTS.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Oferta i źródła](docs/OFFER.md)
- [Rejestr grafiki](docs/ASSETS.md)
- [Architektura](docs/ARCHITECTURE.md)
- [Animacje i weryfikacja M07](docs/MOTION.md)
- [Kryteria akceptacji](docs/ACCEPTANCE_CRITERIA.md)
- [Paszport](docs/PASSPORT.md)
- [Decyzje](docs/DECISIONS.md)
- [Zasady pracy Codexa](AGENTS.md)
- [Zadania](https://github.com/Krystianh14/alvernia-space-academy/issues)

Repozytorium prywatne. Publikacja po akceptacji autora, sprawdzeniu praw do materiałów oraz weryfikacji oferty. Termin kampanii 18.01–28.02.2027 jest propozycją, nie potwierdzonym wydarzeniem.

## Zdjęcia Alvernia Planet

Na potrzeby zadania rekrutacyjnego wykorzystaliśmy fotografie obiektu i atrakcji z oficjalnej strony [Alvernia Planet](https://alverniaplanet.com/). Poniższe fotografie są osadzone bezpośrednio ze strony organizatora. Zimowa wizualizacja kampanii i emblematy misji powstały osobno na potrzeby projektu.

- [Kopuły Alvernia Planet](https://alverniaplanet.com/galeria/Ogolne/webp/kopuly_7.webp)
- [Wnętrze Kina 360°](https://alverniaplanet.com/galeria/K360/K360_2-1600.webp)
- [Robot z wystawy Mars Colonization](https://alverniaplanet.com/mars-colonization/roboty/robot-720.webp)
- [Kopuła z blue screenem na trasie FILMWORLD](https://alverniaplanet.com/galeria/Sciezka_filmowa/webp/K10_ozdoby.webp)
- [Wjazd i parking](https://alverniaplanet.com/jak-dojechac/dojazd-wjazd.webp)

<details>
<summary>Podgląd pięciu fotografii</summary>

<img src="https://alverniaplanet.com/galeria/Ogolne/webp/kopuly_7.webp" alt="Kopuły Alvernia Planet" width="320" />

<img src="https://alverniaplanet.com/galeria/K360/K360_2-1600.webp" alt="Wnętrze Kina 360°" width="320" />

<img src="https://alverniaplanet.com/mars-colonization/roboty/robot-720.webp" alt="Robot z wystawy Mars Colonization" width="320" />

<img src="https://alverniaplanet.com/galeria/Sciezka_filmowa/webp/K10_ozdoby.webp" alt="Kopuła z blue screenem na trasie FILMWORLD" width="320" />

<img src="https://alverniaplanet.com/jak-dojechac/dojazd-wjazd.webp" alt="Wjazd i parking" width="320" />

</details>
