# M07 — Ruch, responsywność i dostępność

Zakres [#11](https://github.com/Krystianh14/alvernia-space-academy/issues/11) i [#12](https://github.com/Krystianh14/alvernia-space-academy/issues/12). Punktem odniesienia jest zaakceptowane M06 (`0fdf2c8`). Zestawiono widoki z [Figmą 1440 px](https://www.figma.com/design/OD5U8O5Q7ZwZCK7Jd2wxpk/Ferie-nie-z-tej-planety?node-id=2-4) i [Figmą 390 px](https://www.figma.com/design/OD5U8O5Q7ZwZCK7Jd2wxpk/Ferie-nie-z-tej-planety?node-id=2-319). Zachowano grafiki, hierarchię i kolejność wdrożonych sekcji oraz zaakceptowane w M06 formularze i odliczanie.

## Choreografia

| Miejsce | Zachowanie | Implementacja |
| --- | --- | --- |
| Hero | Zbliżenie kadru i wejście etykiety, tytułu, opisu i CTA z zakładką czasową. Tekst pozostaje widoczny i klikalny. Obraz, punkty światła i horyzont mają oddzielną prędkość przy scrollu. | GSAP i ScrollTrigger, CSS dla statycznych warstw |
| Odliczanie | Krótka zmiana pozycji i krycia aktualnej liczby po zmianie dnia. Wartość pozostaje czytelna, a blok przy zerze znika jak w M06. | Motion |
| Wprowadzenie i nagłówki sekcji | Niewielkie przesunięcie nagłówka i opisu po wejściu w pole widzenia, raz na sekcję. | GSAP |
| Misje | Linia trasy rośnie wraz z przewijaniem i przechodzi od błękitu przez bursztyn do fioletu. Kadry delikatnie oddalają się, a opisy wchodzą zgodnie z kierunkiem kompozycji. | GSAP, ScrollTrigger |
| Paszport i rodzina | Kadr paszportu zyskuje głębię przez niezależny ruch ramy i ilustracji. Lista korzyści wchodzi kolejno w krótkich odstępach. | GSAP |
| Nawigacja, CTA, pola i panele | Szybkie otwieranie menu, widoczny focus pól, subtelne reakcje na nacisk. Panele rozwijają się natywnie i pozostają od razu dostępne. | Motion dla menu, CSS dla stanów i paneli |
| Planer i kalkulator | Wejście wyniku, krótkie podświetlenie po przeniesieniu pakietu, aktualizacja licznika i kwoty w 155 ms. Nowe kliknięcie anuluje poprzednią animację liczby. | Motion |
| Zakończenie | Powolne oddalenie kadru i subtelna poświata po wejściu sekcji w pole widzenia. | GSAP |

Animacje sekcji używają pozycji i krycia, z osobnymi elementami dla każdej warstwy. Na mobile są trzy statyczne punkty światła, na desktopie sześć. Ruch dekoracji jest powiązany z przewijaniem, a pozostałe animacje sekcji uruchamiają się przy pierwszym wejściu w pole widzenia. CSS odpowiada za prosty feedback na wejściach. Zmiana preferencji systemowej i odmontowanie usuwają aktywne sekwencje i nasłuchy. Główna treść i odnośniki są dostępne także bez JavaScriptu.

Przegląd Emila objął decyzję o animowaniu, czasy i następstwo elementów, usuwanie pracy z renderu Reacta, zmianę układu i przerywanie animacji. W szczególności pominięto pętle atmosferyczne, animowanie wysokości paneli i animowanie narzędzi wejścia zależnie od pozycji scrolla. UI/UX Pro Max zweryfikował kolejność fokusu, obsługę klawiaturą i dotykiem oraz reduced motion. Gstack posłużył do ustalenia testów akceptacyjnych i przeglądu zmian.

## Responsywność i dostępność

| Silnik (Windows, Playwright) | Szerokości przeglądu wszystkich sekcji | Ścieżki interaktywne |
| --- | --- | --- |
| Chromium | 320, 390, 768, 1024, 1440, 1920 px | 390 i 1440 px, pełna regresja E2E |
| Firefox | 320, 390, 768, 1024, 1440, 1920 px | 390 i 1440 px |
| WebKit | 320, 390, 768, 1024, 1440, 1920 px | 390 i 1440 px |

Sprawdzono szerokość dokumentu i sekcji, kadry i ładowanie obrazów, wyrównanie pól kalkulatora, menu, plan i transfer pakietu, szybkie zmiany licznika, FAQ i panele taryf. Przy 390 px testowano dotyk przez emulację Playwright. Sprawdzono obsługę Escape, powrót fokusu do przycisku menu, Enter w panelach oraz zmianę preferencji ruchu już na otwartej stronie. Formularze czekają na podłączenie obsługi Reacta, by pierwsza zmiana po wejściu przez kotwicę nie została utracona. Pola i CTA działają w trakcie animacji.

Kolory tekstu na tle Midnight Blue mają kontrast od 8,45:1 dla złota do 14,51:1 dla jasnego tekstu. Ciemny tekst na złotym CTA ma 10,54:1. To kontrola kluczowych par kolorów, a nie pełny audyt WCAG ani test na fizycznych urządzeniach.

- [Zrzut pełnej strony desktop 1440 px](screenshots/m07-desktop-1440.jpg)
- [Zrzut pełnej strony mobile 390 px](screenshots/m07-mobile-390.jpg)

## Profilowanie Chromium

Trzy przebiegi dla każdego produkcyjnego buildu na tym samym komputerze. Emulacja telefonu 390 × 844 z dotykiem, spowolnienie CPU 4× w Chrome DevTools Protocol i świeży kontekst dla każdego przebiegu. Przewijanie całej strony w 6,2 s i obserwacja na końcu. Tabela podaje medianę trzech pomiarów, a p95 dotyczy odstępów między wywołaniami requestAnimationFrame w każdym przebiegu.

| Metryka | M06 | M07 |
| --- | ---: | ---: |
| p95 odstępów w czasie przewijania | 16,8 ms | 16,8 ms |
| Najdłuższy odstęp w pojedynczym przebiegu (mediana z trzech) | 50,0 ms | 66,7 ms |
| Czas skryptów podczas próby | 221 ms | 657 ms |
| Operacje layoutu podczas próby | 1 | 70 |
| LCP | 832 ms | 1072 ms |
| CLS | 0,024 | 0,024 |

M07 utrzymało p95 i CLS w tym scenariuszu, kosztem dodatkowej pracy wątku głównego i dłuższych pojedynczych przerw. Są to lokalne pomiary laboratoryjne. Odstępy requestAnimationFrame nie są gwarancją liczby klatek wyświetlanych na urządzeniu.

## Przegląd i testy

Przegląd objął odmontowanie i zmianę preferencji podczas aktywnej sekwencji, wejście przez kotwicę, sterowanie klawiaturą i dotykiem oraz szybkie zmiany stanu. Gstack Browse otworzył kalkulator przez kotwicę, odczytał kontrolki i nie wykazał błędów konsoli. Playwright w Chromium: 23 zaliczone, jedno celowe pominięcie testu mobilnego w projekcie desktopowym. Vitest: 24 zaliczone. Typecheck, format i build przeszły.

## Aktualizacja M09

Wejście Hero wykonuje CSS. GSAP ładuje się dopiero przy przewijaniu lub otwarciu linku do sekcji, aby odciążyć pierwsze renderowanie. Zobacz [audyt M09](FINAL_AUDIT.md).
