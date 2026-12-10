# Roadmap — Ferie nie z tej planety

Stan początkowy: 10.12.2026. Zadania poniżej są checklistą zakresu; GitHub Issues grupują powiązane prace. Statusy aktualizujemy po weryfikacji. Nie ustalamy sztucznego terminu oddania.

## M01 — Analiza i koncepcja (zakończona)
- [x] Analiza zadania rekrutacyjnego i wybór wariantu B.
- [x] Wybór technologii.
- [x] Koncepcja wydarzenia i trzy misje.
- [x] Grupa docelowa i cele biznesowe.
- [x] Zakres funkcjonalności, paszport na końcu.
- [x] Zatwierdzenie kierunku artystycznego.

## M02 — UI/UX (zakończona: akceptacja koncepcji)
- [x] Wstępny design system.
- [x] Wstępny wireframe.
- [x] Pierwszy projekt Figma.
- [x] Zaakceptować Hero i nawigację V1 (decyzja autora; dynamiczne odliczanie w M05).
- [x] Zaakceptować pozostałe sekcje V1 wraz z uzgodnionymi zmianami wyboru ekspedycji.
- [x] Zatwierdzić sposób poprawienia wyboru ekspedycji: dropdown pakietu, prosty kalendarz, liczniki uczestników według rzeczywistych grup taryfowych/ulgowych, równe odstępy.
- [x] Uzgodnić realizację i weryfikację desktop, tablet i mobile w M07 (nie oznacza wykonania widoków).
- [x] Zatwierdzić projekt wizualny V1 i zapisać [link do Figmy](https://www.figma.com/design/OD5U8O5Q7ZwZCK7Jd2wxpk/Ferie-nie-z-tej-planety?node-id=2-129&t=3Cu2LSh87SngEpBf-0).
- [x] Zatwierdzić uzgodnione zmiany wyboru ekspedycji; implementacja w #10, kontrola wizualna w #12. Plik Figma pozostaje bez zmian.

## M03 — Środowisko (wdrożone w prototypie)
- [x] Repozytorium i dokumentacja startowa.
- [x] Zatwierdzić decyzje techniczne M03-01.
- [x] Next.js App Router + TS, instalacja i build potwierdzone.
- [x] Tailwind, Motion, GSAP i Lucide — zależności zainstalowane.
- [x] UI/UX Pro Max: 7 skilli i działająca wyszukiwarka.
- [x] Emil Kowalski Skills: 22 skille.
- [x] Gstack full global, działające narzędzia z checkoutu; ograniczenia opisane w SETUP.md.
- [x] Wykrycie i próbne zadanie trzech zestawów; koordynacja w AGENTS.md. Ograniczenia pełnej weryfikacji i wykonawczego QA opisane w SETUP.md.
- [x] Pierwsza lokalna instalacja i commit package-lock.json; potwierdzony build na Node 26.11.1.
- [x] Zatwierdzony standard Node.js 26 LTS (26.x) i aktualizacja deklaracji runtime.
- [x] Node 26.15.0, npm 11.21.3, TS 6.0.3 i zaktualizowany lockfile.
- [x] Lokalny lint, typecheck, format, build i smoke test (potwierdzenie autora).
- [x] Udokumentować ograniczenia Gstack i tymczasowe odroczenie ESLint 10.
- [x] Przegląd kodu i dokumentacji PR #19; status scalenia potwierdza [Pull Request #19](https://github.com/Krystianh14/alvernia-space-academy/pull/19).
- [x] Vitest, Playwright i konfiguracja CI (#5), zweryfikowane lokalnie.
- [x] Zweryfikować GitHub Actions dla #5: instalacja Chromium na Ubuntu 24.04 oraz udane przebiegi dla [push](https://github.com/Krystianh14/alvernia-space-academy/actions/runs/48559785987) i [pull requesta](https://github.com/Krystianh14/alvernia-space-academy/actions/runs/48559799719).

## M04 — Materiały i treści (wdrożone w prototypie)
- [ ] Pozyskać zdjęcia obiektu i atrakcji z prawem do użycia.
- [x] Przygotować i oznaczyć wizualizacje AI Hero i paszportu.
- [x] Przygotować trzy emblematy misji.
- [x] Spisać pakiety, opublikowane ceny, ulgi i zasady wstępu. Udokumentować luki w [rejestrze oferty](OFFER.md).
- [x] Ustalić czasy, publiczne zasady wieku, kolejność z kasy i informacje praktyczne.
- [ ] Potwierdzić w kasie stawki na datę i warunki udziału dzieci w misji z robotami.
- [x] Przygotować [polskie treści](../src/data/landing-copy.ts) do implementacji.
- [ ] Porównać teksty i kadry z Figmą podczas implementacji.
- [x] Zoptymalizować wygenerowane grafiki i zapisać [rejestr źródeł i altów](ASSETS.md).
- [ ] Po uzyskaniu zgód zoptymalizować zdjęcia rzeczywiste i sprawdzić ich alty.

## M05 — Landing page (wdrożone w prototypie)
- [x] Tokeny design systemu i komponenty bazowe.
- [x] Nawigacja desktop/mobile.
- [x] Hero.
- [x] Dynamiczne odliczanie w Europe/Warsaw z testem ukrycia bloku o północy.
- [x] Wprowadzenie.
- [x] Trzy misje, z tymczasowymi kompozycjami AI.
- [x] Sekcja promująca paszport (bez kreatora).
- [x] Korzyści dla rodzin.
- [x] Informacje praktyczne.
- [x] FAQ.
- [x] Końcowe CTA i stopka.
- [x] Warstwa wizualna planera i wyboru ekspedycji. Logika planu i wyceny w M06.
- [x] Porównanie kompozycji w Figmie i zrzuty Chromium [desktop 1440](screenshots/m05-desktop-1440.jpg) / [mobile 390](screenshots/m05-mobile-390.jpg). Brak poziomego overflow na 320, 390, 768 i 1440 px.

## M06 — Interaktywność (wdrożone w prototypie)
- [x] Planer rodzinnej wizyty.
- [x] Dropdown pakietów.
- [x] Kalendarz dnia wizyty.
- [x] Liczniki uczestników według potwierdzonych grup taryfowych/ulgowych.
- [x] Logika cen zależna od danych i dnia.
- [x] Walidacja, stany błędów i brak danych.
- [x] Przekierowanie do oficjalnej kasy, bez płatności własnych.

## M07 — Motion i responsywność (wdrożone w prototypie)
- [x] Filmowe wejście Hero.
- [x] Parallax i cząsteczki.
- [x] Animowana trasa misji.
- [x] Przejścia kolorystyczne sekcji.
- [x] Mikrointerakcje.
- [x] prefers-reduced-motion.
- [x] Weryfikacja przy 320, 390, 768, 1024, 1440 i 1920 px, łącznie z trzema silnikami, dotykiem, wyrównaniem formularzy oraz pomiarem płynności.
- [Raport, zrzuty i wyniki M07](MOTION.md).

## M08 — Paszport odkrywcy (wdrożone w prototypie)
- [x] Projekt dokumentu i układu druku.
- [x] Projekt kreatora.
- [x] Upload zdjęcia.
- [x] Kamera, zgody przeglądarki i fallback.
- [x] Kadrowanie i nakładki.
- [x] Pseudonim i motyw.
- [x] Podgląd na żywo.
- [x] PDF i druk.
- [x] Pola na fizyczne pieczątki.
- [x] Tryb stanowiska: reset i zwolnienie kamery.
- [x] Test prywatności i błędów.
- [ ] Fizyczny wydruk próbny i złożenie na docelowej drukarce.
- [Specyfikacja i weryfikacja M08](PASSPORT.md).

## M09 — QA i wydanie

- [x] Skupiony przegląd kodu, prywatności, zależności i zwalniania zasobów.
- [x] Pomiar Lighthouse mobile i desktop przed zmianami i po nich. Wyniki i odstępstwa w [raporcie audytu](FINAL_AUDIT.md).
- [x] SEO prototypu, Open Graph, favicon i reguły indeksowania.
- [x] README i [scenariusz prezentacji](DEMO.md).
- [ ] Pełna regresja na ostatnim PR M09.
- [ ] Potwierdzenie praw do oficjalnych fotografii oraz aktualności szczegółów oferty przed publikacją.
- [ ] Fizyczny wydruk i złożenie paszportu na docelowej drukarce.
- [ ] Zgoda autora, wdrożenie Vercel i smoke test po wdrożeniu.

## Workflow
Backlog → Ready → In progress → Review → Done. Maksymalnie 1–2 zadania aktywne. Gałęzie feature/Mxx-nazwa, conventional commits; PR z checklistą, testami i screenami. Po ukończeniu aktualizować roadmapę i Issues. Milestone'y M01–M09 są logiczne, nie oznaczają natywnych obiektów GitHub Milestones.
