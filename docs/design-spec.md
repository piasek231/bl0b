Aktualne wydanie opisuje [Bubble Gold 1.3](clouds.md). Poniżej znajduje się archiwum wersji 0.x.

# Soft Blue · specyfikacja interfejsu 0.9.0

## Ruch i reakcje

W obu paletach włączone są domyślnie Enable animations, Animated icons, Spring effects, Page transitions, Loading shimmer i Glow effects. Opcje 3D card tilt oraz Reduced motion są domyślnie wyłączone. Systemowe ograniczenie animacji ma pierwszeństwo. Kolory zaznaczenia i podświetleń korzystają z bieżącej palety.

Przyciski unoszą się po najechaniu i zmniejszają po naciśnięciu. Karty pojawiają się w krótkiej sekwencji. Przy zmianie gry poprzednia grafika zanika, jeśli jest dostępna i mieści się w widoku. Połysk ładowania dotyczy oczekujących grafik. Animacja zamknięcia wymaga, aby Steam zachował element na czas przejścia.

## Pasek tytułu

Na pasku tytułu kolejno występują View News, Add a Game, Manage Downloads, Notifications oraz Friends & Chat. Trzy przeniesione akcje mają podpowiedzi przy najechaniu i obsłudze klawiaturą. Niebieska strzałka wypełnia się od dołu zgodnie z postępem Steam. Zielona oznacza zakończenie całej kolejki. Po wyczyszczeniu kolejki ikona wraca do neutralnego koloru.

Panel menu ma promień 8 px dopasowany do okna Windows. Tło okna korzysta z koloru panelu. Strony z menu użytkownika dzielą paletę RootColors z biblioteką. Profil zachowuje własne grafiki, a Steam Replay zachowuje oprawę danego roku.

W kolekcjach Steam ustala wielkość i położenie okładek. Motyw nadaje kartom i podglądom zaokrąglenia, cień oraz kolory bieżącej palety. Przycisk recenzji używa tego samego akcentu co główna akcja gry.

## Kontrast i stany interakcji

Tekst podstawowy i pomocniczy korzysta z par kolorów przypisanych do tła, nawigacji, panelu i karty. Przycisk akcji używa pary Accent i Text on accent, a zaznaczenie pary Selection i Text on selection. W edytorze Colors zmieniaj oba pola pary razem i sprawdzaj czytelność przy najechaniu oraz po otwarciu menu. Dla zwykłego tekstu przyjmujemy minimum 4,5∶1.

Przyciski akcji i zaznaczenia mają delikatne przyciemnienie do 6%. Jasny refleks pozostaje na neutralnych kartach. W bibliotece zaznaczenie gry utrzymuje się po przeniesieniu kursora do menu. Karty aktualności w Big Picture mają podpis na osobnym panelu i dolną linię fokusu. Opis nad przyciemnioną grafiką zachowuje jasny tekst.

Soft Blue to nazwa robocza. Oba tryby zachowują układ i interakcje Steam. Obowiązują tylko [Dark Blue](../references/dark-blue.png) i [Light Blue](../references/light-blue.png). Grafiki służą do porównań i nie wchodzą do instalacji.

## Kierunek wizualny

Nawigacja i stopka tworzą spokojną ramę dla biblioteki. Aktywna zakładka ma kształt kapsuły i lekki połysk. W docelowym widoku lista gier znajduje się po lewej, grafika gry, pasek akcji i aktywność w środku, a znajomi po prawej. Zaokrąglenia paneli są większe niż kart. Cień i cienka jasna krawędź rozdzielają powierzchnie. Bez maskotek, filtrów na grafikach, ciężkich konturów i dodatkowych ozdób. Zachowujemy oryginalne kolory okładek i awatarów.

Wspólne parametry w `styles/tokens.css` obejmują odstęp 8 px, promienie 18 i 28 px, kapsułę 999 px, wagę 700, systemowy Segoe UI z fallbackiem sans-serif, cień, gradient, hover i obrys fokusu. Nie dostarczamy plików fontów.

## Układ strony gry

Baner i pasek akcji zajmują całą dostępną szerokość szczegółów. Pasek zachodzi na baner o 16 px. Poniżej Steam rozmieszcza aktywność oraz boczną kolumnę z Friends Who Play, Achievements i Notes. Tło widoku jest przezroczyste, a poszczególne karty zachowują własne tła. Nie zmieniamy wysokości wierszy wirtualizowanej listy gier. Zawartość, grafiki, pozycje menu i dane znajomych pochodzą z klienta.

## Palety

| Rola | Dark Blue | Light Blue |
|---|---|---|
| background | #171D23 | #F1F7FC |
| chrome | #11171C | #DEEDF8 |
| panel | #202A32 | #E8F2FA |
| surface | #2B3740 | #FAFDFF |
| text | #EEF1F2 | #102F4A |
| muted | #AFBDC7 | #47677E |
| border | #43515B | #BDD3E3 |
| accent | #386C8B | #146FA8 |
| on-accent | #FFFFFF | #FFFFFF |
| selection | #416D87 | #9ED8FC |
| on-selection | #FFFFFF | #082C49 |

Przyciemnione akcenty poprawiają czytelność białego tekstu. Jasny wybór używa granatowego napisu. Własne kolory użytkownika w przyszłym edytorze pozostaną dowolne.

## Okna społecznościowe i dialogi

- Lista znajomych ma wspólne z biblioteką tło panelu, zaokrąglone nagłówki i etykiety gier. Zachowaj wysokości wierszy, awatary, paski obecności i liczniki Steam. Tło paska tytułu należy do kontenera, ponieważ osobna warstwa przycisków okna przykrywałaby nazwę profilu.
- Karta aktywnego czatu korzysta z pary selection i on-selection. Historia używa background, a pasek edycji panel. Pole wiadomości i grupy przycisków używają surface. Oznaczenia błędów, aktywności głosowej i nowych wiadomości pozostają natywne.
- Menu gry i osobne menu kontaktów współdzielą `styles/components/menus.css`. Zaokrąglenia pozycji mają 9 px, kontenera 14 px, a zaznaczenie używa kolorów z biblioteki. W dialogach wyróżnij przycisk główny przez accent i on-accent. Zachowaj natywne sterowanie oknem i obsługę klawiatury.
- Wszystkie te widoki korzystają z istniejących 11 ról każdej palety. Własny kolor Panels obejmuje też tło menu, dialogu oraz pasek edycji wiadomości.

## Sklep, społeczność i profile

Arkusz `entry/web.css` łączy wspólne reguły zaznaczania i fokusu z trzema modułami w `styles/views/`. Wszystkie używają ról biblioteki. Karty mają promień 18 px, duże panele 28 px, a wybór zakładki korzysta z pary selection i on-selection. Pola Panels obu palet odpowiadają między innymi za opis w karuzeli, skróty społeczności i boczną kolumnę profilu.

- `store.css` stylizuje wyszukiwanie, karuzelę, rekomendacje, wybrane sekcje promocji, wyniki, filtry i panele gry. Steam nadal obsługuje banery, multimedia, ceny i przyciski zakupu.
- `community.css` obejmuje skróty, wyszukiwarki, sortowanie, zakładki i karty. Na stronie gry nagłówek i siatka mają osobne kontenery. Zakładki są powiązane z obecnością `#AppHubCards` w dokumencie. Steam ustala pozycje i doładowuje wpisy.
- `profile.css` obejmuje nagłówek, poziom, odznaki, gabloty, aktywność, osiągnięcia, boczny panel i komentarze. Zachowujemy grafiki, awatary i indywidualne tła.

## Pobieranie, ustawienia i właściwości gier

- `downloads.css` wyróżnia wykres i statystyki wspólnym panelem o promieniu 28 px. Zakończone pozycje korzystają z powierzchni kart biblioteki. Kolory serii danych i przycisku uruchamiania pozostają natywne.
- `settings.css` obejmuje dwukolumnowy układ PagedSettingsDialog. Boczna nawigacja korzysta z roli panel, aktywna karta z selection i on-selection, a wiersze ustawień z surface. Akcent wypełnia przełącznik zgodnie z pozycją ustawioną przez Steam. Sekcja harmonogramu aktualizacji ma osobny kontener.
- `properties.css` dodaje reguły AppProperties dla danych instalacji, opisów, przycisków i pól. Wspólne style okna, zakładek i przełączników pochodzą z `settings.css`.

## Kontrakt

- Zachowaj klucz `Conditions["Dark mode"]`, kartę General i wyłącznie wartości tekstowe `yes` (domyślny Dark Blue) oraz `no` (Light Blue). Millennium zapisuje wybór pod identyfikatorem katalogu `soft-blue`.
- `colors/presets.css` definiuje stałe `--sb-preset-{dark,light}-*`. Millennium odczytuje 22 pola RootColors z `colors/custom.css` i zapisuje edycje jako `--sb-custom-{dark,light}-*`. Każde pole ma nazwę wariantu i opis zastosowania.
- Tylko `Use custom colors = yes` ładuje `colors/active.css`. Arkusz przypisuje każdej zmiennej `--sb-active-*` odpowiadającą jej wartość `--sb-custom-*`. Domyślne `no` pomija ten arkusz.
- Wybrany przez Dark mode plik `options/dark.css` lub `options/light.css` importuje presety i tokeny. Definiuje role semantyczne, np. `--sb-text: var(--sb-active-dark-text, var(--sb-preset-dark-text))`. Przy wyłączonej personalizacji lub braku wartości RootColors przeglądarka używa presetu. Komponenty czytają role przez `var()`. Kolejność wstrzykiwania arkuszy nie rozstrzyga konfliktu deklaracji.
- Zasoby pozostają lokalne. Przed dodaniem nowych plików do `assets/` należy dołączyć ich licencje.

## Big Picture i nakładka

W Big Picture grafiki gier pozostają widoczne pod paskami nawigacji. Tytuł ostatniej gry ma własne tło. Aktywna zakładka używa pary `--sb-selection` i `--sb-on-selection`, a fokus kafelka korzysta z `--sb-accent`. Steam nadal steruje kolejnością fokusu, powiększeniem i skrótami.

W nakładce kolor tła i chromu miesza się z przezroczystością. Karty zegara i powrotu do gry oraz pasek narzędzi używają powierzchni biblioteki. Panel Game Overview rozdziela sekcje czasu gry, osiągnięć i poradników. Reguły okien pomijają stan PinnedView. Nie ustawiaj tła na całym dokumencie ani na warstwie gry. Obie powierzchnie dziedziczą te same role RootColors co biblioteka.


