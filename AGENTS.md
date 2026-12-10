# Instrukcje dla agentów i Codexa
## Cel
Wykonuj zadanie rekrutacyjne etapami. Czytaj README, docs/ROADMAP.md, docs/REQUIREMENTS.md i aktualne issue. Nie zmieniaj zatwierdzonego projektu Figma bez uzgodnienia. Nie zaczynaj kreatora paszportu przed ukończeniem reszty landing page.
## Narzędzia
Przewidziane: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill (UX/UI), https://github.com/emilkowalski/skills (motion), https://github.com/garrytan/gstack (plan/review/QA). Przed użyciem sprawdź ich rzeczywistą dostępność, instrukcje i licencję; nie zakładaj instalacji. Wykorzystaj istniejący wspólny zestaw użytkownika, jeśli dostępny; nie instaluj automatycznie niezweryfikowanych skryptów.
## Zasady
- Jeden logiczny issue na gałąź; conventional commits, małe zmiany, aktualizacja roadmapy po testach.
- Zachowaj TypeScript strict, komponenty semantyczne, testowalną logikę, responsywność i reduced motion.
- Sprawdzaj ceny, wiek, czas i linki w oficjalnych źródłach; nie wymyślaj danych i rabatów.
- Nie wysyłaj danych paszportu, zdjęć ani pseudonimów poza przeglądarkę. Nie dodawaj zbędnej analityki.
- Nie publikuj bez zgody; nie modyfikuj obcych repozytoriów ani nie commituj sekretów.
- Po zmianie uruchom dostępne lint/typecheck/test/build, podaj wyniki i ograniczenia. Nie oznaczaj niewykonanych testów jako zaliczonych.

## Zatwierdzony workflow M03
npm, Node.js 22 LTS jako baza, Next.js App Router i feature-based. Motion + GSAP: wybierz właściwe narzędzie do danego efektu, nie dubluj animacji. Kod i nazwy techniczne EN, treści i dokumentacja PL. Pracuj na feature branches, otwieraj PR do main, nie scalaj przed review. Nie zamykaj #4 przed lockfile i zweryfikowanym buildem. Instrukcja lokalna: docs/SETUP.md.
