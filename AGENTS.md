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

npm, Node.js 26 LTS jako baza, Next.js App Router i feature-based. Motion + GSAP: wybierz właściwe narzędzie do danego efektu, nie dubluj animacji. Kod i nazwy techniczne EN, treści i dokumentacja PL. Pracuj na feature branches, otwieraj PR do main, nie scalaj przed review. Nie zamykaj #4 przed lockfile i zweryfikowanym buildem. Instrukcja lokalna: docs/SETUP.md.

## Pełna integracja narzędzi Codexa (zatwierdzona)

Zainstaluj lokalnie komplet skilli i wymaganych zasobów przeznaczonych dla Codexa z każdego z trzech repozytoriów. Stosuj oficjalne instrukcje dla aktualnej wersji, sprawdź licencje, skrypty i zależności przed wykonaniem. Nie kopiuj pełnych repozytoriów do aplikacji Next.js ani nie dodawaj ich jako produkcyjnych zależności. Nie nadpisuj istniejących konfiguracji bez sprawdzenia. W razie kolizji nazw skilli zachowaj oba źródła i udokumentuj rozstrzygnięcie.

- gstack: plan i kryteria akceptacji przed implementacją, review i QA po zmianach; nie zezwalaj automatycznie na merge, deploy lub operacje poza zakresem.
- UI/UX Pro Max: przed projektowaniem/implementacją UI i podczas audytu; zachowaj zaakceptowaną Figmę.
- Emil Kowalski Skills: przed implementacją animacji i mikrointerakcji, przy ich przeglądzie.
- Używaj odpowiednich skilli do konkretnego zadania, nie uruchamiaj wszystkich bez potrzeby. Weryfikuj wyniki samodzielnie; nie podawaj skilli jako użytych, jeśli nie zostały rzeczywiście załadowane.
- Zapisz wersje/commity, listę dostępnych skilli, sposób ich odkrycia przez Codexa i wyniki próbnego zadania (bez prywatnych ścieżek/sekretów). Braki lub niekompatybilność odnotuj i uzgodnij przed zamknięciem #4.

## Praktyczny workflow lokalny

Wersje, inwentaryzacja i wyniki: docs/SETUP.md. Wykorzystuj globalne skille, a wykonawcze narzędzia Gstack z checkoutu ~/gstack, jeśli globalny runtime nie zawiera helpera. Zachowuj Workspace i proś o zgodę na konkretną operację, gdy Python/Bun są niedostępne. Nie zmieniaj zabezpieczeń ani nie przyznawaj ogólnych uprawnień. Gdy pełny workflow nie działa, zgłoś ograniczenie i wykonaj jawny przegląd lub poproś o test w zwykłym terminalu. W PowerShell używaj npm.cmd, jeśli npm.ps1 blokuje polityka. Nie wymuszaj migracji ESLint 10 przy niekompatybilnych pluginach.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
