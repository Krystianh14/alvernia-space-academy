# M04 — rejestr grafiki

Wersja odniesienia: [zatwierdzona Figma V1](https://www.figma.com/design/OD5U8O5Q7ZwZCK7Jd2wxpk/Ferie-nie-z-tej-planety?node-id=2-129), [system wizualny](DESIGN_SYSTEM.md) i [checklista sekcji](ROADMAP.md). Bezpośredni odczyt kadru był niedostępny z powodu limitu konektora Figma. Poniższe przypisanie wynika z zaakceptowanego zakresu w repozytorium i briefu. Proporcje są formatem eksportu, a ostateczne kadrowanie należy porównać z Figmą przy implementacji.

## Materiały według sekcji

Ścieżki są względne do `public/images/`. Katalogi oczekujące na pliki tworzymy podczas pozyskania materiału. Atrybut `alt=""` jest zamierzony dla czystej dekoracji obok równoważnego nagłówka lub etykiety.

| Sekcja | Plik i kadr | Alt lub podpis | Źródło i stan |
| --- | --- | --- | --- |
| Hero | `hero/academy-winter-desktop.webp` 1600 × 900 (16:9), `hero/academy-winter-mobile.webp` 720 × 900 (4:5) | Tło dekoracyjne, alt pusty. Widoczny podpis „Wizualizacja koncepcyjna AI” w Hero. | ImageGen, 10.12.2026. Wizualizacja astronauty i kopuł według kompozycji Figma V1; kadr mobilny wycięty z tej samej ilustracji. Gotowe WebP. |
| Wprowadzenie / korzyści dla rodzin | `venue/alvernia-domes.webp` 1440 × 960 (3:2) | Po wyborze ujęcia: „Kopuły Alvernia Planet w Nieporazie”. | Do pozyskania: panorama obiektu z [galerii oficjalnej, dział Ogólne](https://alverniaplanet.com/galeria/ogolne). Kandydat: [Kopuły, kadr panoramiczny](https://alverniaplanet.com/galeria/Ogolne/webp/kopuly_7.webp). |
| Misja Kino 360° | `missions/cinema-360.webp` 1200 × 900 (4:3) | „Wnętrze kopuły projekcyjnej Kina 360° w Alvernia Planet”. | Do pozyskania: [zdjęcie główne w karcie Kina 360°](https://alverniaplanet.com/atrakcje/kino-360), plik `K360_2-1600.webp`. Poprosić o prawa do zdjęcia i widocznej projekcji. |
| Misja Mars Colonization | `missions/mars-colonization.webp` 1200 × 900 (4:3) | „Biały robot humanoidalny z ekranem w miejscu twarzy”, jeśli tak wygląda wybrany kadr. | Do pozyskania: [portret robota w sekcji AGIBOT](https://alverniaplanet.com/mars-colonization/roboty/robot-720.webp) jako referencja kadru. Poprosić o zdjęcie z faktycznej ekspozycji w wyższej rozdzielczości i potwierdzenie praw od operatora, w tym do materiału partnera. |
| Misja FILMWORLD | `missions/filmworld.webp` 1200 × 900 (4:3) | „Kopuła z blue screenem na trasie FILMWORLD”. | Do pozyskania: kadr piątego przystanku z [oficjalnego opisu trasy](https://alverniaplanet.com/atrakcje/filmworld), plik `K10_ozdoby.webp`. |
| Misje / etykiety w planerze i paszporcie | `missions/emblems/cinema-360.webp`, `missions/emblems/mars-colonization.webp`, `missions/emblems/filmworld.webp`, 320 × 320 (1:1) | Alt pusty obok nazwy misji. Jeśli emblemat jest jedyną etykietą akcji, użyć pełnej nazwy misji jako jej nazwy dostępnej. | ImageGen, 10.12.2026, trzy gotowe pliki koncepcyjne WebP z przezroczystością. |
| Paszport odkrywcy | `passport/explorer-passport-preview.webp` 900 × 900 (1:1) | „Granatowa książeczka z symbolem orbity i trzema pustymi miejscami na stemple”. Dodać podpis „Wizualizacja koncepcyjna AI”. | ImageGen, 10.12.2026, gotowy WebP. Mockup promocyjny i przykładowy układ. |
| Informacje praktyczne / dojazd | `visit/alvernia-entrance.webp` 1200 × 800 (3:2) | „Wjazd na parking Alvernia Planet przy głównym wejściu”, po sprawdzeniu kadru. | Do pozyskania: zdjęcie „Wjazd i parking” z [oficjalnej strony dojazdu](https://alverniaplanet.com/jak-dojechac), plik `dojazd-wjazd.webp`. |
| Nawigacja, planer, wybór ekspedycji, FAQ i stopka | Bez dodatkowych zdjęć; ikony z Lucide we wdrożeniu. | Ikony obok tekstu mają charakter dekoracyjny. Adres i dojazd pozostają dostępne jako tekst i link. | Istniejąca zależność projektu. |

Powyższe alty dla oczekujących zdjęć zatwierdzić po wyborze pliku. Zgody na żadne z wymienionych zdjęć nie potwierdzono. Przed dodaniem każdego zdjęcia zapisać tutaj autora, dysponenta praw, datę i warunki zgody, dopuszczalne kadrowanie, kredyt i źródłowy plik. Do odbioru zdjęcia zgłosić organizatorowi konkretne kadry. Przy zdjęciach z rozpoznawalnymi gośćmi potrzebna jest weryfikacja uprawnień do ich wizerunku.

## Prompty zapisane do ponownego użycia

- **Hero, 16:9; kadr 4:5 z prawej.** „Filmowy szeroki plan: fikcyjna stacja szkoleniowa z trzema metalowymi kopułami obserwatorium, zimowy las, śnieg o zmierzchu, subtelne zimne odcienie oraz złote światło wnętrza. Budynki po prawej, ciemna spokojna lewa połowa pod nagłówek HTML. Bez ludzi, tekstu, logotypów i odwzorowania konkretnego budynku.”
- **Paszport, 1:1.** „Filmowy mockup granatowej książeczki odkrywcy na grafitowym stole; złota abstrakcyjna orbita na okładce, odsłonięte trzy puste pola na stemple, popołudniowe światło boczne. Motyw pośrodku, bez liter, zdjęć osób, herbów oraz oznaczeń państwowych.”
- **Emblemat, 1:1 z przezroczystością.** „Płaski okrągły emblemat na granatowym polu, dwa cienkie złote okręgi, jeden złoty symbol czytelny w 48 px, szeroki margines i pełna przezroczystość poza okręgiem. Bez tekstu i znaków towarowych.” Motywy: kopuła i promienie dla Kina, planeta z orbitą dla Marsa, klaps i klatka filmowa dla FILMWORLD.

## Kontrola przed użyciem

Wyszukiwarka UI/UX Pro Max wskazała opisowe alty dla zdjęć informacyjnych, właściwe rozmiary obrazów i responsywne skalowanie. Przy M05 podać wymiary lub utrzymać proporcje w CSS, ustawić `sizes` dla obrazów responsywnych i opóźniać ładowanie zdjęć niżej na stronie. Hero używa jednego wariantu na viewport. Sprawdzić czytelność nagłówka oraz kadry przy 320, 390 i 1440 px. Zdjęcia misji i dojazdu wymagają osobnego sprawdzenia po pozyskaniu. Do czasu zgody można wdrożyć sekcje z własną grafiką dekoracyjną, podanymi treściami i emblematami.

## Ilustracje tymczasowe użyte w M05

Przy implementacji porównano kompozycję z planszami Figmy bezpośrednio w Chrome. Hero korzysta z istniejących kadrów M04. Wersja desktop zachowuje naprzemienne kadry misji i wspólny blok informacji praktycznych z FAQ. Planer dodano po sekcji rodzinnej, przed wyborem ekspedycji.

Do czasu uzyskania zgód na materiały fotograficzne strona używa autorskich wizualizacji wygenerowanych w ImageGen 10.12.2026. Wszystkie są skompresowane do WebP 900 × 540 i mają widoczny podpis o pochodzeniu. Stan: pliki gotowe do demonstracji. Zachowano listę zdjęć oczekujących z M04.

| Sekcja | Plik | Motyw |
| --- | --- | --- |
| Kino 360° | `missions/cinema-360-concept.webp` | Fikcyjna kopuła projekcyjna z niebieską spiralą galaktyki |
| Mars Colonization | `missions/mars-colonization-concept.webp` | Fikcyjna astronautka w pustynnym marsjańskim krajobrazie |
| FILMWORLD | `missions/filmworld-concept.webp` | Fikcyjny plan zdjęciowy z kamerą w fioletowym świetle |
| Korzyści dla rodzin | `family/under-one-dome.webp` | Fikcyjna rodzina oglądająca projekcję |
| Końcowe CTA | `closing/winter-orbit.webp` | Sylwetki na śniegu pod rozświetlonym sierpem |

Kadry pełnią funkcję dekoracyjną obok tekstowych nagłówków i opisów. Ich puste alty zapobiegają powtarzaniu treści podczas nawigacji czytnikiem.
