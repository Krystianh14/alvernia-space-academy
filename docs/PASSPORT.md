# Paszport odkrywcy — M08
Kreator jest dostępny z sekcji Paszport odkrywcy przez przycisk „Stwórz paszport”.
## Przepływ

1. **Wybór portretu.** JPG, PNG i WebP do 12 MB oraz 32 MP, świadome włączenie kamery albo jeden z trzech autorskich awatarów. Suwaki ustawiają skalę oraz pozycję kadru. Portret można też przeciągać palcem lub myszą i zresetować kadr jednym przyciskiem. Kamera pokazuje obrys pomocniczy. Można zachować oryginalne tło, rozmyć otoczenie lub wybrać granatową kompozycję kosmiczną. Miękka maska pozostawia środek portretu ostry. Podgląd i PDF używają tego samego renderera Canvas. Można nałożyć hełm, zmienić zdjęcie lub usunąć portret.
2. **Personalizacja.** Imię lub pseudonim do 36 znaków, data ekspedycji i jeden z trzech motywów koloru nadruku. Wnętrze aktualizuje się na żywo.
3. **Podgląd paszportu.** Przełączanie między wnętrzem a okładkami. Miniatura otwiera powiększony podgląd także w personalizacji. W podglądzie można zmienić stronę arkusza i powiększyć go do 250%. Zamykanie podglądu nie zmienia danych. Przyciski etapów i Wstecz zachowują wybory do momentu resetu. Przejście do podglądu wymaga poprawnego imienia lub pseudonimu i daty.
4. **PDF i druk.** Pobierz PDF lub otwórz go w przeglądarce do wydruku. Wybierz ustawienia zgodne z instrukcją, odetnij pasy i złóż arkusz wzdłuż znacznika. Podpis złóż ręcznie.

## Zatwierdzony układ paszportu

- Granatowa okładka ze srebrzystym emblematem kopuł. Tył z hasłem „Ferie nie z tej planety”.
- Karta odkrywcy ma pionowy układ: portret, imię lub pseudonim, data ekspedycji i linia na odręczny podpis. Pole pakietu usunięto.
- Dziennik misji zawiera trzy stałe pola na fizyczne pieczątki, niezależnie od pakietu: FILMWORLD, Kino 360° i Kolonizacja Marsa. Średnica pola w pliku do druku wynosi 36 mm.
- Druk na jednej kartce A4, dwustronnie po długiej krawędzi, skala 100%. Po odcięciu górnego i dolnego pasa rozkładówka mierzy 210 × 148 mm. Po złożeniu powstaje czterostronicowy paszport 105 × 148 mm.

[PDF do druku](passport/Paszport_odkrywcy_A4.pdf) · [Okładki](passport/okladki.png) · [Wnętrze](passport/wnetrze.png)

## Implementacja i tryb stanowiska

PDF powstaje po kliknięciu „Przygotuj PDF”. Kreator ładuje publiczną kopię zatwierdzonego, wektorowego PDF oraz pełny krój IBM Plex Mono z tego samego hosta. Na drugiej stronie nanosi wyłącznie portret, imię i datę. Wskazówki PDF ustawiają dwustronność po długiej krawędzi i skalę bez dopasowania. Okno wydruku lub drukarka mogą wymagać ręcznego potwierdzenia tych ustawień. PNG z zatwierdzonymi rozkładówkami służą podglądowi w kreatorze, a wydruk korzysta z PDF.

Tryb stanowiska uruchomisz przez `/?passport=kiosk#paszport`. Przycisk „Stwórz kolejny paszport” resetuje etap, personalizację, portret i odnośnik Blob. Kamera wymaga HTTPS lub localhost i zwalnia strumień po zdjęciu, zamknięciu etapu oraz po ukryciu karty. Pobrane pliki, otwarte podglądy PDF i kolejkę wydruku obsługuje operator stanowiska.

## Prywatność
Przetwarzanie lokalne w pamięci, bez backendu, uploadu na serwer, localStorage, IndexedDB, identyfikatorów śledzących ani logowania danych. Nie wysyłać zdjęć do zewnętrznych usług. Kamera uruchamiana po świadomej akcji; jasna informacja, możliwość odmowy i upload/fallback; stop tracks po zakończeniu, revoke object URLs, wyczyścić stan. Wydruk/pobrany plik pozostaje pod kontrolą użytkownika; w kiosku trzeba także zarządzać plikami pobranymi i kolejką drukowania (poza samą aplikacją). Bez danych prawdziwych dzieci w demo/testach.
## Akceptacja
Poprawne kadrowanie, obsługa błędnego pliku i odmowy kamery, podgląd, PDF z polskimi znakami, wydruk próbny i miejsca na stemple; test sieci, resetu oraz mobilny. Pieczątki fizyczne i sprzęt kiosku to koncepcja biznesowa, nie potwierdzona usługa obiektu.

Font PDF: [IBM Plex Mono](https://github.com/google/fonts/tree/main/ofl/ibmplexmono), licencja OFL w katalogu publicznym obok kroju. Awatary są autorskimi ilustracjami wektorowymi.

## Weryfikacja

PDF pobrany z testu Chromium wyrenderowano w PDF.js i sprawdzono obie strony. Format obu stron to 210 × 297 mm. Odczyt tekstu potwierdził polskie znaki w testowym imieniu i prawidłową datę. Wyrenderowany plik zachował miejsce na podpis, znaczniki cięcia i składania oraz trzy istniejące pola stempli. Weryfikacja fizycznego wydruku na docelowej drukarce pozostaje otwarta. Kamera była testowana przy pomocy syntetycznego strumienia i odmowy uprawnień, a tryb mobilny przez emulację Chromium.
