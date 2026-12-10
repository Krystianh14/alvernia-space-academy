# M03-01 — środowisko lokalne
Gałąź: feature/M03-01-project-setup. Kod startowy, nie docelowy landing page.

## Weryfikacja
1. Sprawdź node --version (rekomendowana linia 22 LTS) i npm --version.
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
Kod startowy przygotowany na GitHubie. W środowisku przygotowującym zmiany npm registry zwrócił EAI_AGAIN (DNS); instalacja, lockfile, lint, typecheck, build i uruchomienie pozostają niezweryfikowane. Nie uznawać #4 za ukończone.
