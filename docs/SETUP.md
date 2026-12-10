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
Jeśli narzędzia są dostępne, podaj ich ścieżki, wersje i sposób użycia w Codexie. Jeśli nie, odnotuj brak i uzgodnij sposób integracji. Nie commituj prywatnych konfiguracji ani sekretów.

## Stan weryfikacji
Kod startowy przygotowany na GitHubie. W środowisku przygotowującym zmiany npm registry zwrócił EAI_AGAIN (DNS); instalacja, lockfile, lint, typecheck, build i uruchomienie pozostają niezweryfikowane. Nie uznawać #4 za ukończone.
