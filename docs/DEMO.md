# Demonstracja Alvernia Space Academy

**Czas:** około 4 minut. Uruchom lokalnie produkcyjny build. Do demonstracji użyj awatara i fikcyjnego pseudonimu. W kalkulatorze wybierz termin z proponowanego okresu 18.01–28.02.2027.

| Czas | Co pokazać | Co powiedzieć |
| --- | --- | --- |
| 0:00–0:35 | Hero, odliczanie i trzy misje | Rodzina szybko orientuje się, czego może doświadczyć i gdzie zacząć. To koncepcja kampanii, a nie serwis organizatora. |
| 0:35–1:20 | Planer. 60 minut, wiek 3–7 lat, zainteresowanie kosmosem. Przenieś rekomendację do kalkulatora. | Rekomendacja uwzględnia ograniczenia i skraca drogę od pomysłu do wyboru pakietu. |
| 1:20–2:05 | Kalkulator. Wybierz dzień, dodaj dorosłego i dziecko, pokaż rozbicie kwoty i link do kasy. | Użytkownik zna orientacyjny koszt przed przejściem do sprzedaży. Brak danych lub potwierdzenia terminu jest widoczny. |
| 2:05–3:20 | Paszport. Wybierz awatar, kadr i tło, wpisz pseudonim, otwórz duży podgląd, przygotuj PDF i zresetuj kreator. | Paszport zamienia wizytę w misję z pamiątką. Obraz i dane są przetwarzane lokalnie. Pokaż pola na stemple i instrukcję druku. |
| 3:20–4:00 | Wąski widok, klawiatura i raport audytu | Statyczny HTML, obrazy responsywne i biblioteki ładowane na żądanie wspierają wydajność. Reduced motion i natywne kontrolki ułatwiają użycie. |

## Uzasadnienie technologii

Next.js generuje statyczny landing z lokalnymi zasobami, a React utrzymuje stan interakcji. Czyste funkcje TypeScript umożliwiają testowanie reguł planera i kwot. GSAP odpowiada za przewijanie, Motion za zmiany stanu, Canvas i pdf-lib za paszport bez backendu. Vitest sprawdza reguły, Playwright ścieżki użytkownika, a Lighthouse i axe-core wspierają audyt.

Na zakończenie pokaż [wyniki pomiarów i ograniczenia](FINAL_AUDIT.md). Fizyczne stemple i stanowisko są propozycją kampanii. Fizyczny wydruk na docelowej drukarce wymaga praktycznej weryfikacji.
