# Rejestr decyzji
- Zatwierdzone: wariant B, Next.js; Ferie nie z tej planety; PL; filmowy premium + Space Academy; animacje WOW; realne zdjęcia + AI; rzeczywiste atrakcje i ceny po weryfikacji; kalkulator + oficjalna sprzedaż.
- Zatwierdzone: paszport ze zdjęciem lub kamerą, lokalnie, PDF/druk, pieczątki; kreator na końcu.
- Zatwierdzone w pracach nad Figmą: dropdown pakietu, prosty kalendarz, liczniki uczestników według rzeczywistych grup taryfowych/ulgowych i wyrównanie odstępów.
- Robocze: termin wydarzenia, paleta, fonty, format książeczki A4, szczegóły rang i nakładek; nie są oficjalną ofertą.
- Decyzja organizacyjna: prywatne repozytorium; dziewięć etapów; Issues grupują checklisty. Brak ustalonego deadline'u.
- Otwarte: oficjalne źródła pakietów/ulg i godziny, prawa do zdjęć, docelowa drukarka, terminy i zgoda na publikację.
- Akceptacja autora: [Figma V1](https://www.figma.com/design/OD5U8O5Q7ZwZCK7Jd2wxpk/Ferie-nie-z-tej-planety?node-id=2-129&t=3Cu2LSh87SngEpBf-0) — zaakceptowana wizualnie wraz z uzgodnionymi zmianami wyboru ekspedycji. Zmiany zostaną wykonane w Next.js, nie w Figmie. Responsywność pozostaje do weryfikacji.
- Zatwierdzone: odliczanie dni do ferii w Hero, aktualizowane automatycznie; gdy wynosi 0 lub mniej, cały blok znika. Robocza data rozpoczęcia 18.01.2027, strefa Europe/Warsaw.

## M03-01 — zatwierdzone decyzje techniczne
- npm i package-lock.json; architektura modułowa feature-based.
- Next.js App Router, TypeScript strict, Tailwind CSS, Motion i GSAP od początku, Lucide; ESLint i Prettier.
- Brak backendu użytkowników i bazy danych; dane paszportu pozostają lokalne.
- Feature branches + Pull Requests; bez gałęzi develop.
- Codex i lokalne VS Code; Vercel po zgodzie na publikację.
- Kod EN, treści strony PL, dokumentacja PL.
- Node.js 26 LTS (26.x) jako zatwierdzona baza środowiska; najnowsze stabilne wersje zgodne z peer dependencies, aktualizacje i testy lokalne. Zastępuje wcześniejszy wybór Node 22. Vitest, Playwright i CI w #5.

- Zatwierdzono pełną lokalną instalację wszystkich funkcjonalności trzech zestawów kompatybilnych z Codexem; nie dodajemy ich jako zależności produkcyjnych. Weryfikacja wykrycia i próba współpracy są wymagane przed zamknięciem #4.
- Polityka aktualizacji: najnowsze stabilne kompatybilne wersje, nie wersje beta/canary i nie wymuszać konfliktów. Aktualny lockfile pozostaje punktem wyjścia, a nowe wersje potwierdzamy testami.

- Praktyczny workflow skilli: globalne instrukcje, Gstack wykonawczo z ~/gstack, konkretne zatwierdzenia w Workspace, bez wyłączania sandboxa. Próba CTA zaliczona na poziomie planu; pełna automatyzacja i rewizja UI/UX niepotwierdzone. Zob. docs/SETUP.md.
- ESLint 9.39.5 pozostaje tymczasowo z uwagi na peer dependencies; migracja do wspieranej wersji po uzyskaniu kompatybilności, nie wymuszać instalacji.
