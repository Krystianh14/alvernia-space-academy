# Architektura — propozycja
Next.js App Router / TypeScript / Tailwind / Motion / Lucide; Vitest, Playwright, Vercel. Wersje ustalić podczas bootstrapu i utrwalić lockfile.
## Moduły
- src/app: routing, layout, metadata i strona główna.
- src/components: layout, UI, sekcje.
- src/features/visit-planner: reguły i UI planera.
- src/features/ticket-calculator: czysta funkcja wyceny, formularz, walidacja.
- src/features/passport: lokalne zdjęcie, kamera, crop, render, PDF/druk.
- src/data: jawna konfiguracja atrakcji i cen z datą weryfikacji oraz URL źródła; oddzielić dane demonstracyjne.
- public: zoptymalizowane grafiki, ikony; nie przechowywać zdjęć użytkowników.
- tests: E2E, testy jednostkowe przy modułach.
## Granice
Server components dla statycznej treści, client components tylko dla interakcji. Czyste funkcje kalkulatora i planera testowalne bez UI. Brak backendu użytkowników; brak danych osobowych w URL, storage, logach i telemetry. Kamera wymaga HTTPS/localhost i obsługi odmowy. PDF generowany po stronie klienta; biblioteki ciężkie ładować na żądanie.
## CI
Po inicjalizacji: install z lockfile, lint, typecheck, unit, build, E2E. Nie dodawać sekretów do repozytorium. Dokumentować uruchomienie lokalne i wdrożenie.
