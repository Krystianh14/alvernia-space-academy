# M03-01 — środowisko lokalne
Gałąź: feature/M03-01-project-setup. Kod startowy, nie docelowy landing page.

## Weryfikacja
1. Sprawdź node --version (linia 26 LTS, najnowsza poprawka bezpieczeństwa) i npm --version.
2. npm install — wygeneruj package-lock.json i zachowaj go w repozytorium. Sprawdź peer dependencies oraz npm audit; nie używaj --force ani --legacy-peer-deps jako obejścia.
3. npm run format (pierwsza normalizacja), npm run lint, npm run typecheck, npm run format:check, npm run build.
4. npm run dev lub npm run start po buildzie; sprawdź http://localhost:3000 i konsolę.
5. Zapisz wyniki, dodaj lockfile, zaktualizuj checklistę i PR. Testy automatyczne oraz CI w #5.

## Narzędzia Codexa
W poprzednim projekcie użytkownika przygotowano wspólny plik instrukcji w lokalnym katalogu projektu. Odnajdź go i przeczytaj; nie zapisuj prywatnej ścieżki w repozytorium. Poprzednio potwierdzono lokalną wyszukiwarkę UI/UX Pro Max, nie pełną instalację wszystkich trzech repozytoriów. Zweryfikuj obecny stan, instrukcje i licencje przed instalacją lub kopiowaniem. Nie uruchamiaj niezweryfikowanych skryptów.
- UI/UX Pro Max: projekt i audyt interfejsu — https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- Emil Kowalski Skills: motion i mikrointerakcje — https://github.com/emilkowalski/skills
- gstack: plan, review i QA — https://github.com/garrytan/gstack
### Plan pełnej instalacji (zatwierdzony)
1. Sprawdź bieżące środowisko Codex, system, istniejące skille i poprzedni wspólny zestaw instrukcji. Sprawdź oficjalne README/instalatory trzech repozytoriów, ich licencje, zależności i obsługę Codexa; sklonuj źródła do oddzielnego katalogu narzędzi w razie potrzeby.
2. Zainstaluj komplet skilli i zasobów zgodnych z Codexem z UI/UX Pro Max, Emil Kowalski Skills i gstack według ich oficjalnych metod. Nie instaluj elementów przeznaczonych wyłącznie dla innych agentów. Nie uruchamiaj niesprawdzonych skryptów, nie nadpisuj konfiguracji ani nie instaluj globalnych zależności bez uzasadnienia.
3. Uruchom nową sesję Codexa, jeśli wymaga tego mechanizm odkrywania skilli. Sprawdź rzeczywiste wykrycie wszystkich oczekiwanych skilli; zinwentaryzuj nazwy, wersje/commity i ewentualne braki. Sprawdź kolizje nazw.
4. Przeprowadź próbę na bezpiecznym zadaniu projektowym (plan dostępnego przycisku CTA, rekomendacja UI i animacji, review bez zmiany kodu produkcyjnego). Zweryfikuj udział każdego zestawu na podstawie rzeczywiście załadowanych skilli i wyników, nie samych deklaracji.
5. Udokumentuj wyniki i ewentualne ograniczenia; nie commituj prywatnych ścieżek, konfiguracji lub sekretów. Narzędzia instalujemy lokalnie, poza zależnościami aplikacji. Jeśli pełna zgodna instalacja nie jest możliwa, pozostaw #4 otwarte i opisz problem.

Koordynacja narzędzi jest w AGENTS.md. Nie uznawaj instalacji za wykonaną na podstawie samych linków, instrukcji lub sklonowanych repozytoriów.

## Stan weryfikacji
Autor potwierdził lokalne npm install, uruchomienie strony, lint, typecheck, format i build Next.js 16.5.1 na Node 26.11.1; lockfile znajduje się w repozytorium. Zaktualizowano deklarowany runtime do 26.x, w tym metadane engines w lockfile (bez zmiany rozwiązanych wersji). Instalacja najnowszej poprawki Node 26, aktualizacja pakietów, ponowne testy, smoke test i integracja skilli pozostają otwarte. Nie uznawać #4 za ukończone.

## Aktualizacja zależności
- Node.js 26 LTS, aktualna poprawka bezpieczeństwa (26.15.0 wg wydania z 09.12.2026), Vercel wspiera 26.x. Źródła: https://nodejs.org/en/blog/release/v26.15.0/ oraz https://vercel.com/changelog/node-js-26-lts-is-now-generally-available-on-vercel.
- Po synchronizacji gałęzi i aktualizacji lokalnego Node uruchom npm outdated, npm update, npm install -D @types/node@26 typescript@~6.0.0, npm ls --depth=0, npm audit. Są to kroki do wykonania i sprawdzenia lokalnie, nie wykonane aktualizacje.
- Nie wymuszaj majorów. W bieżącym lockfile eslint-config-next 16.5.1 i typescript-eslint 8.75.0 deklarują TypeScript <6.1.0; eslint-plugin-react 7.37.5, eslint-plugin-import 2.32.0 i eslint-plugin-jsx-a11y 6.10.2 nie deklarują ESLint 10. TypeScript 7 i ESLint 10 pozostają poza zakresem, dopóki rzeczywiste zależności ich nie wspierają. Po npm update sprawdź ponownie peer dependencies; jeśli aktualizacja TS 6 wymaga migracji, wykonaj ją i zweryfikuj przed zatwierdzeniem.
- Bez --force, --legacy-peer-deps i npm audit fix --force. Po aktualizacji npm ci, format, lint, typecheck, format:check, build i smoke test; commit package.json i package-lock.json razem. Nie deklaruj pomyślnych testów bez wykonania.
