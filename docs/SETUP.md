# M03-01 — środowisko lokalne

Kod startowy, nie docelowy landing page. Stan weryfikacji: 10.12.2026.

## Uruchomienie

Node.js 26.x LTS, npm, Git, VS Code. Zweryfikowane wersje: Node 26.15.0, npm 11.21.3, Next.js 16.5.1, TypeScript 6.0.3, @types/node 26.6.11. Lockfile jest w repozytorium.

```bash
npm ci
npm run dev
# po zatrzymaniu serwera:
npm run lint
npm run typecheck
npm run format:check
npm run build
npm run start
```

Otwórz http://localhost:3000 i sprawdź konsolę przeglądarki. W PowerShell z AllSigned używaj npm.cmd zamiast npm.ps1. Nie zmieniaj polityki zabezpieczeń. Formatowanie: npm run format. Aktualizacje: npm outdated, npm update, sprawdzenie peer dependencies i npm audit; nie używać --force, --legacy-peer-deps ani npm audit fix --force.

## Wyniki weryfikacji

Autor potwierdził npm ci (377 audytowanych pakietów, 0 wykrytych podatności), format, lint, typecheck, format:check i produkcyjny build po aktualizacji. Końcowe uporządkowanie drzewa roboczego i smoke test potwierdził w rozmowie; bez niezależnego pomiaru w tym środowisku. Nieśledzony plik o nietypowej nazwie przeniesiono poza repozytorium według instrukcji. Git na Windows: ustawienie core.autocrlf input lokalnie, bez zmiany globalnej. CI oraz automatyczne testy w #5.

## Narzędzia Codexa — lokalna instalacja

| Zestaw | Wersja / rewizja | Wynik |
|---|---|---|
| UI/UX Pro Max | CLI 2.15.0; Python 3.12.10 | 7 skilli w ~/.agents/skills; wyszukiwarka działa także po zatwierdzeniu polecenia w Codexie |
| Emil Kowalski Skills | 5feb47473c2b4f0b160c7d82f5361e0669e6864f (raport lokalnego locka) | 22 skille, wszystkie z SKILL.md |
| Gstack | 1.110.1.0; HEAD beea6d41d9c3f5e0e3c0c3be8487d89be72acfaa wg raportu; Bun 1.4.5 | full global, 12 katalogów wejściowych w ~/.codex/skills; 51 odnośników wg instalatora |
| find-skills | vercel-labs/skills | dodatkowy skill, nie należy do zestawu Emila |

Codex CLI w zwykłym terminalu: 0.175.0. Raport rozszerzenia wskazał 0.176.0-alpha.10. Nie zakładać, że wersje są identyczne.

Źródła i metody instalacji: [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (uipro init --ai codex --global), [Emil](https://github.com/emilkowalski/skills) (npx skills@latest add emilkowalski/skills --skill '*' --agent codex --global), [Gstack](https://github.com/garrytan/gstack) (checkout ~/gstack, ./setup --host codex). Przed ponowną instalacją sprawdzić aktualne oficjalne instrukcje, licencje i skrypty; nie nadpisywać istniejących skilli. Narzędzia nie są zależnościami produkcyjnymi.

## Wykryte skille i test współpracy

UI/UX: banner-design, brand, design, design-system, slides, ui-styling, ui-ux-pro-max.
Emil: animate, animate-expo, animation-performance, animation-vocabulary, apple-design, ask-emil, ask-sonner, break-ui, choreograph, emil-design-eng, find-animation-opportunities, fix-layout-shift, gestures, improve-animations, interrupt-ui, learn-taste, mobile-native, pick-ui-library, prototype, remove-animations, review-animations, write-swift.
Gstack: gstack, gstack-autoplan, gstack-careful, gstack-freeze, gstack-office-hours, gstack-plan-ceo-review, gstack-plan-eng-review, gstack-qa, gstack-review, gstack-ship, gstack-unfreeze, gstack-upgrade.

Próba planistyczna CTA: Codex odczytał i zastosował Gstack plan-eng-review i review, ui-ux-pro-max, Emil animate i review-animations. Zaproponował semantyczny link, stabilny obszar interakcji, widoczny focus, reduced motion i testy responsywności. To plan i ręczny przegląd, nie implementacja ani pełne wykonawcze QA. Nie zmieniono zatwierdzonej Figmy. Brak kolizji między zestawami wg raportu. W Gstack występują powtórzone nazwy office-hours i gstack-upgrade; preferować jawnie globalne katalogi wejściowe ~/.codex/skills/gstack-office-hours oraz ~/.codex/skills/gstack-upgrade, sprawdzić instrukcje przed użyciem. Pełne porównanie zasobów upstream i rewizja UI/UX niepotwierdzone.

## Uprawnienia i ograniczenia

- Zachować Workspace (Ask for approval). Python, Bun i Codex z AppData nie były dostępne w sandboxie bez zatwierdzenia. Po jednorazowym zatwierdzeniu konkretnych poleceń wszystkie trzy uruchomiły się, wyszukiwarka UI/UX zwróciła wyniki. Nie zmieniać ACL, nie wyłączać sandboxa ani nie przyznawać szerokiej zgody na Python/Bash.
- Gstack: globalne skille do instrukcji, narzędzia wykonawcze z checkoutu ~/gstack (np. ~/gstack/bin/gstack-doctor, ~/gstack/bin/gstack-codex-probe). Globalna ścieżka nie zawierała scripts/resolve-codex-generation-model.ts; w checkout plik istnieje i probe działa. Nie kopiować plików w ciemno. W sandboxie używać konkretnych zatwierdzonych operacji albo poprosić autora o uruchomienie w zwykłym terminalu.
- W zwykłym terminalu live doctor: 13 OK, 0 warn, 0 fail, 2 opcje nieskonfigurowane (Claude Code i artifacts sync, niewymagane). Powtórzenie z katalogu aplikacji: 13 OK, 0 warn, 0 fail, wynik modelu z cache. W sesji Codexa z zatwierdzeniami globalny doctor miał 11 OK i 1 fail (brak helpera). Pełny wykonawczy workflow globalnego runtime niepotwierdzony; dodatkowy wpis project unregistered dotyczy checkoutu i nie został naprawiony.
- ESLint 9.39.5 jest niewspierany, ale przechodzi lint. Tymczasowo zachowujemy zgodność: eslint-plugin-react 7.37.5, eslint-plugin-import 2.32.0 i eslint-plugin-jsx-a11y 6.10.2 nie deklarują ESLint 10. Monitorować kompatybilność podczas przyszłych aktualizacji, nie wymuszać majorów. Jest to dług techniczny, nie stwierdzenie pełnego wsparcia bezpieczeństwa.
- W razie problemu zgłoś konkretny blocker i zastosuj udokumentowane obejście. Nie deklaruj automatyzacji ani zaliczonych testów, których nie wykonano.

[Issue #4](https://github.com/Krystianh14/alvernia-space-academy/issues/4) · [PR #19](https://github.com/Krystianh14/alvernia-space-academy/pull/19).
