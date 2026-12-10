# Paszport odkrywcy — M08
Realizacja po ukończeniu podstawowego landing page i interakcji. Wcześniej tylko sekcja promująca.
## Przepływ
1. Uczestnik wybiera zdjęcie z pliku, aparat lub jeden z trzech awatarów (astronauta, robot, łazik marsjański).
2. Kadrowanie i opcjonalna nakładka astronauty (PNG/SVG/Canvas, bez konieczności AI).
3. Imię/pseudonim, motyw, podgląd.
4. Lokalnie wygenerowany PDF i druk. Układ zgodny z zatwierdzonym wzorem poniżej.
5. Opcjonalny tryb kiosku na miejscu: tablet/komputer, kamera, drukarka; reset po zakończeniu.
## Zatwierdzony układ paszportu

- Granatowa okładka ze srebrzystym emblematem kopuł. Tył z hasłem „Ferie nie z tej planety”.
- Karta odkrywcy ma pionowy układ: portret, imię lub pseudonim, data ekspedycji i linia na odręczny podpis. Pole pakietu usunięto.
- Dziennik misji zawiera trzy stałe pola na fizyczne pieczątki, niezależnie od pakietu: FILMWORLD, Kino 360° i Kolonizacja Marsa. Średnica pola w pliku do druku wynosi 36 mm.
- Druk na jednej kartce A4, dwustronnie po długiej krawędzi, skala 100%. Po odcięciu górnego i dolnego pasa rozkładówka mierzy 210 × 148 mm. Po złożeniu powstaje czterostronicowy paszport 105 × 148 mm.

[PDF do druku](passport/Paszport_odkrywcy_A4.pdf) · [Okładki](passport/okladki.png) · [Wnętrze](passport/wnetrze.png)

## Prywatność
Przetwarzanie lokalne w pamięci, bez backendu, uploadu na serwer, localStorage, IndexedDB, identyfikatorów śledzących ani logowania danych. Nie wysyłać zdjęć do zewnętrznych usług. Kamera uruchamiana po świadomej akcji; jasna informacja, możliwość odmowy i upload/fallback; stop tracks po zakończeniu, revoke object URLs, wyczyścić stan. Wydruk/pobrany plik pozostaje pod kontrolą użytkownika; w kiosku trzeba także zarządzać plikami pobranymi i kolejką drukowania (poza samą aplikacją). Bez danych prawdziwych dzieci w demo/testach.
## Akceptacja
Poprawne kadrowanie, obsługa błędnego pliku i odmowy kamery, podgląd, PDF z polskimi znakami, wydruk próbny i miejsca na stemple; test sieci, resetu oraz mobilny. Pieczątki fizyczne i sprzęt kiosku to koncepcja biznesowa, nie potwierdzona usługa obiektu.
