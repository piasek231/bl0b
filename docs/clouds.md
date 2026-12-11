# bl0b 1.4

W Millennium wybierz **Themes → bl0b → Configure → General**. Domyślny motyw ma grafitowe tło i fioletowy akcent `#8858E1`. Wersja 1.4 obsługuje tylko ciemną paletę. Identyfikator folderu `soft-blue` pozostał bez zmian.

## Biblioteka

Przyciski Play i Library oraz wybrana gra mają ciemne tło i podświetloną krawędź. Po najechaniu poświata rozszerza się, a przy nacisku przesuwa się do środka. Włącz skrypty motywu w Millennium, aby zobaczyć pełny kontur bloba i skróty na banerze. Skróty zachowują oryginalne odnośniki Steam. Przy szerokości obszaru gry poniżej 440 px wraca układ tekstowy.

## Jak zmienić kolory

- **Colors → bl0b - Active text** ustawia tekst i ikony na ciemnych przyciskach oraz zaznaczonych grach. Domyślna biel działa też z akcentem Windows. Ustawienia **Text on accent** i **Text on selection** dotyczą pozostałych elementów z pełnym kolorowym tłem.

- Włącz **Use custom colors** i w zakładce **Colors** ustaw **bl0b - Accent**. Jeden kolor steruje przyciskami, zaznaczeniem, podświetleniem centralnego bloba oraz gradientami na górze nawigacji i u dołu biblioteki. Przy ciemnym akcencie wybierz jasny **Text on accent**.
- **Separate selection color** pozwala przy włączonych własnych kolorach oddzielnie ustawić **Selection** oraz **Text on selection**.
- **Use Windows accent** ma pierwszeństwo dla akcentu i zaznaczenia. Millennium udostępnia kolor Windows przez `--SystemAccentColor`. Jeżeli w samym Millennium ustawiono globalny kolor, przywróć tam domyślny akcent systemowy. Pozostałe własne kolory działają nadal.
- Wyłączenie własnej palety i akcentu systemowego przywraca domyślny fiolet bez usuwania zapisanych ustawień. Klucze RootColors z Clouds pozostają bez zmian.

W **Millennium → Themes → bl0b → Configure → Colors** możesz zachować pięć lokalnych profili. Wybierz wolne miejsce, wpisz nazwę i kliknij **Save**. **Load** przywraca 12 próbek oraz ustawienia **Use custom colors**, **Separate selection color** i **Use Windows accent**. Profil z włączonym akcentem Windows używa aktualnego koloru systemowego. Millennium może poprosić o przeładowanie Steam po zmianie przełączników.

**Rename** zmienia nazwę wybranego profilu. **Overwrite** i **Delete** wymagają drugiego kliknięcia. Usunięcie profilu pozostawia bieżące kolory w edytorze. Profile są przechowywane lokalnie w danych przeglądarki klienta Steam.
- Po zmianie ustawień zaakceptuj przeładowanie interfejsu, jeśli Millennium o nie poprosi.

## Animacja

Tło i animacja startowa korzystają ze wspólnej tekstury `assets/vortex.png` oraz akcentu RootColors lub Windows. Dwie fale deformują kontur wraz z odbiciami światła. Środek pozostaje na miejscu. Animacja ma limit 30 klatek na sekundę i zatrzymuje się po ukryciu dokumentu lub zmniejszeniu warstwy do zera. Poniższe historyczne pomiary dotyczą poprzednich animacji.

Na Home, w kolekcjach i w szczegółach gry blob pozostaje na środku okna. W ciągu 16 sekund obraca się, rozciąga i pochyla. Cienie i gradienty pozostają statyczne. Skrypt motywu jednorazowo wyznacza krzywą ruchu dla 30 zmian na sekundę. Bez skryptów lub obsługi CSS `linear()` działa standardowe łagodzenie ruchu.

**Disable background animations** zatrzymuje tło niezależnie od przycisków. **Page transitions** steruje pojawianiem się bloba. Wyłączenie **Enable animations**, włączenie **Reduced motion** lub systemowe ograniczenie ruchu zatrzymuje też animację startową.

## Pomiar bl0b 1.4 w Steam

8 grudnia 2026, Far Cry 4, okno 1010 × 1032, widoczna karta. Średnia z 14 interwałów dla steam.exe i steamwebhelper.exe wyniosła 1,98% CPU, 0,38% GPU 3D i 1128 MiB sumy zestawów roboczych. Przez 12 sekund zaobserwowano 164,9 wywołania requestAnimationFrame na sekundę. To nie jest pomiar prezentowanych klatek. Rozmiar okna i widok różnią się od poprzedniego testu.

## Archiwalny pomiar Bubble Gold 1.3 w Steam

6 grudnia 2026, Home 1920 × 1032, 16 wątków, wyłączona akceleracja widoków internetowych. Średnie CPU wszystkich procesów Steam i steamwebhelper z 17 interwałów po około sekundzie spadło z 33,82% do 8,06% po zastąpieniu animacji narożników transformacjami i poprawieniu częstotliwości ruchu. W ciągu 12 sekund liczba wywołań requestAnimationFrame na sekundę wzrosła z 66,1 do 164,5. To pomiar pracy interfejsu, nie klatek prezentowanych na ekranie. [Wcześniejsze pomiary Clouds](performance.md) dotyczą innego rozmiaru okna.

## Zmiany w wersji 1.2

- **Motion → Startup animation** jest domyślnie włączone. Przy pierwszym otwarciu głównego okna w sesji blob w kolorze akcentu rośnie i pęka, odsłaniając interfejs. Efekt trwa 1,35 s. Przełączanie zakładek go nie powtarza. Możesz wyłączyć go niezależnie od ruchu tła.
- Półki i widoki kategorii mają przezroczyste tło. Nagłówki nie mają poziomej linii. Sortowanie znajduje się po prawej stronie tytułu. Gdy kategoria ma mniej niż 420 px miejsca, sortowanie przechodzi do kolejnego wiersza.
- Twój awatar w nagłówku Friends ma kwadratowe narożniki. Pozostałe awatary zachowują dotychczasowy kształt.

## Instalacja

Skopiuj `skin.json` oraz katalogi `assets`, `entry`, `styles`, `colors`, `options` do folderu motywu. Zastępując starsze wydanie, zachowaj jego kopię i usuń z instalacji nieużywany plik `options/light.css`. Poprzednie specyfikacje dotyczą wersji 0.x.

## Ustawienia wersji 1.1

- **Motion → Disable background animations** zatrzymuje ruch, pojawianie się i przejścia kolorów tła. Przyciski i karty zachowują swoje efekty. Domyślnie opcja jest wyłączona.
- **General → Style user profiles** nakłada paletę Bubble Gold na nagłówek, gabloty i treść profili Steam Community. Domyślnie opcja jest wyłączona, aby zachować wygląd wybrany przez właściciela profilu. Aktywność, ekwipunek i pozostałe zakładki zachowują style motywu.
- Zaokrąglone suwaki pasków przewijania oraz ikony News i Notifications korzystają z bieżącego akcentu.

