# Paszport odkrywcy — M08
Realizacja po ukończeniu podstawowego landing page i interakcji. Wcześniej tylko sekcja promująca.
## Przepływ
1. Rodzic/dziecko wybiera upload, kamerę lub opcjonalny awatar.
2. Kadrowanie i opcjonalna nakładka astronauty (PNG/SVG/Canvas, bez konieczności AI).
3. Imię/pseudonim, motyw, podgląd.
4. Lokalnie wygenerowany PDF i druk. Format A4 składany w książeczkę jako propozycja do testu; miejsca na trzy fizyczne pieczątki, okładka, zdjęcie, misje, pamiątkowa strona.
5. Opcjonalny tryb kiosku na miejscu: tablet/komputer, kamera, drukarka; reset po zakończeniu.
## Prywatność
Przetwarzanie lokalne w pamięci, bez backendu, uploadu na serwer, localStorage, IndexedDB, identyfikatorów śledzących ani logowania danych. Nie wysyłać zdjęć do zewnętrznych usług. Kamera uruchamiana po świadomej akcji; jasna informacja, możliwość odmowy i upload/fallback; stop tracks po zakończeniu, revoke object URLs, wyczyścić stan. Wydruk/pobrany plik pozostaje pod kontrolą użytkownika; w kiosku trzeba także zarządzać plikami pobranymi i kolejką drukowania (poza samą aplikacją). Bez danych prawdziwych dzieci w demo/testach.
## Akceptacja
Poprawne kadrowanie, obsługa błędnego pliku i odmowy kamery, podgląd, PDF z polskimi znakami, wydruk próbny i miejsca na stemple; test sieci, resetu oraz mobilny. Pieczątki fizyczne i sprzęt kiosku to koncepcja biznesowa, nie potwierdzona usługa obiektu.
