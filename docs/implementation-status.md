Aktualne wydanie opisuje [Bubble Gold 1.3](clouds.md). Poniżej znajduje się archiwum wersji 0.x.

# Soft Blue 0.9.0 · stan na 5 grudnia 2026

## Animacje w wersji 0.9.0

W Steam sprawdzono panel Motion w Light Blue oraz zapis sześciu włączonych opcji po powrocie do Dark Blue. W ciemnym wariancie sprawdzono menu Library, Home oraz zmianę widoku między CS2 i Far Cry 4. Pozostawiono Dark Blue i CS2.

Testy `node tests/motion.cjs`, `node tests/toolbar.cjs` i `node tests/palette.cjs` sprawdzają konfigurację, stany pobierania oraz przesyłanie kolorów i opcji do widoków internetowych. Nie przeprowadzono rzeczywistego transferu ani wymiany wiadomości. Nie oceniono wszystkich animacji klatka po klatce.

## Wcześniejsze testy wersji 0.8.3

## Pasek tytułu i synchronizacja palety

W głównym oknie Steam sprawdzono Activity, Profile, Friends, Groups, Content, Badges, Inventory i Steam Replay w obu wariantach. Po jednorazowym zarejestrowaniu nowego skryptu stron przełączanie palety działało bez dezaktywacji motywu. Sprawdzono menu dodawania gry, otwarcie listy znajomych i widok pustej kolejki z podpowiedzią. Postęp i zakończenie pobierania sprawdzono na danych testowych. Po testach przywrócono Light Blue i Home.

Testy skryptów uruchamiają polecenia `node tests/menus.cjs`, `node tests/toolbar.cjs` i `node tests/palette.cjs`.

## Wersja 0.8.2 · menu i strony użytkownika

W Steam sprawdzono zaokrąglone menu Library i użytkownika w Light Blue i Dark Blue. Glass Dusk stosuje przezroczyste tło i promień 12 px wewnątrz menu. Gilded Meridian stosuje pełne tło i proste rogi. Sama przezroczystość w tym kliencie odsłaniała czarne narożniki, dlatego Soft Blue zaokrągla także okno systemowe.

W Light Blue sprawdzono Activity, Profile, Friends, Groups, Content, Badges, Inventory i Steam Replay. Po zmianie na Dark Blue strony społeczności zachowały jasną paletę. Po testach ponownie włączono Soft Blue i przywrócono Light Blue oraz widok Clair Obscur.

## Wersja 0.8.1 · poprawki biblioteki i okien

W obu domyślnych paletach sprawdzono w Steam przycisk kolekcji obok Home, menu Library, widoki Collections i Favorites, podgląd okładki, osiągnięcia i My Review w Far Cry 4 oraz potwierdzenie „Hold Up!” w Millennium. W Light Blue sprawdzono też ostatnią zmianę liczników +8 i +42. Po testach przywrócono Light Blue i widok Favorites.

W wersji 0.8.1 menu otwierane w osobnych oknach miały prostą krawędź i zaokrąglone podświetlenia. Własne palety sprawdzono w testach konfiguracji bez zmiany wartości RootColors użytkownika.

## Etap 8 · audyt wizualny

Steam 1794536281 z Millennium 3.6.3 na Windows. Ocenę widoków w oknie 1435 × 852 i Big Picture 1920 × 1080 oparto na obrazie klienta, drzewie dostępności i klasach z lokalnych arkuszy Steam. Zachowano 10 reguł ładowania motywu.

| Obszar | Wynik kontroli |
| --- | --- |
| Biblioteka | W obu paletach sprawdzono Home, sortowanie, okładki, listę, CS2, Clair Obscur, aktywność, znajomych i pustą kolejkę pobierania. Poprawiono nagłówek What’s New, strzałki, daty i tytuły. |
| Strona gry | W obu trybach sprawdzono nazwy, opisy i procenty osiągnięć po usunięciu białego tekstu na jasnym tle. Usunięto ciężki cień wewnętrzny. Karta Featured korzysta z kolorów akcji i powierzchni. |
| Menu i okna | W Light Blue potwierdzono czytelny wiersz po otwarciu menu CS2 oraz sprawdzono listę znajomych i właściwości gry. Ostatnia korekta koloru pojemności Steam Cloud przeszła kontrolę selektora. |
| Strony | Sklep, społeczność i profil sprawdzono w obu paletach. W Light Blue poprzednie kolory WebKit ustąpiły po ponownej aktywacji motywu. Zachowano grafiki i tła właścicieli profili. |
| Big Picture | W Light Blue po poprawce sprawdzono lupę, nagłówek ostatnich aktualizacji, daty, tytuły wiadomości, nazwy gier, fokus i wyjście przez F1. Późniejszą zmianę nagłówków ofert i rekomendacji sprawdzono statycznie. |

### RootColors

W Millennium → Themes → Soft Blue → Configure → Colors zmieniono tylko Accent. W Dark Blue przyciski PLAY i INSTALL stały się fioletowe (`#38268B`), w Light Blue zielone (`#146F3F`). Obie wartości zapisano niezależnie. Po Reset i wyłączeniu Use custom colors sprawdzono domyślne przyciski w obu trybach. Przywrócono Dark mode, wyłączono własne kolory i pozostawiono stronę CS2. Wszystkie 22 pola odpowiadają wartościom początkowym.

### Testy i ograniczenia

Nowy test [contrast.ps1](../tests/contrast.ps1) liczy luminancję sRGB i kontroluje 10 par tekstu i tła na wariant przy progu 4,5∶1. Minimum wynosi 5,01∶1 w Light Blue i 5,58∶1 w Dark Blue. Test wykrywa także powrót białego gradientu na akcentach. Pomiary dotyczą bazowych kolorów. Obrazy, przezroczystości, wygładzanie i dowolne ustawienia użytkownika wymagają osobnej oceny.

Sprawdzono także check.ps1, library.ps1, windows.ps1 i web.ps1 oraz sumy SHA-256 wszystkich 39 plików instalacji. Testy statyczne obejmują również czat, ustawienia i nakładkę. W tym etapie nie powtórzono pełnej sesji w grze, prywatnej rozmowy ani wizualnego przeglądu każdej zakładki ustawień. Wyniki wcześniejszych prób opisano niżej. [Zgodność](compatibility.md) opisuje problem przeładowania po Big Picture i odświeżanie stron.

## Etap 7 · Big Picture i nakładka

Test na Windows w Steam 1794536281 z Millennium 3.6.3, w rozdzielczości 1920 × 1080. Weryfikacja wizualna i drzewo dostępności Steam uzupełniają porównanie klas CSS Modules z lokalnymi arkuszami. W grze drzewo dostępności pokazuje tylko okno, więc ocenę oparto na obrazie nakładki.

- **Big Picture w Light Blue** — ekran główny, Recent Games, pasek górny i dolny, zakładki, F1 i powrót przez Power → Exit Big Picture Mode. Po teście skorygowano kontrast podpisu karuzeli i ikony wyszukiwania.
- **Nakładka w Light Blue** — po fizycznym Shift+Tab w menu Clair Obscur: Expedition 33 widoczne były zegar, powrót do gry, pasek narzędzi, znajomi i Game Overview. Po teście zmieniono tła nagłówków, osiągnięć i poradników. Końcowych poprawek jasnego wariantu nie sprawdzono ponownie w grze.
- **Nakładka w Dark Blue** — po restarcie klienta i ponownym uruchomieniu tej samej gry potwierdzono zegar, pasek narzędzi, znajomych, czytelne nagłówki, czas gry, osiągnięcia i poradniki. Back to Game przywrócił menu bez widocznej nakładki. Wybrano Wyjdź → Zatwierdź. Steam ponownie wyświetlił PLAY.
- **Big Picture w Dark Blue** — potwierdzono zaokrąglenia kafelków, kompaktowy podpis gry, paski i zakładki. Strzałka w prawo zmieniła zaznaczenie z Expedition 33 na Far Cry 4 i odświeżyła czas gry. F1 → Power → Exit Big Picture Mode przywróciło okno Steam.
- **Zmiana palety** — przeładowanie UI z otwartą nakładką pozostawiło poprzednią klatkę i niewidoczne okno Steam. Po zamknięciu gry i restarcie klienta wróciła ciemna biblioteka. Nie ustalono źródła problemu.
- **RootColors** — testy statyczne obejmują obie palety z personalizacją i bez niej. Sprawdzono 22 wartości domyślne i zgodność SHA-256 wszystkich 37 plików instalacji. Testy wizualne wykonywano na presetach. Nie testowano fizycznego pada, VR ani przypinania okien.

## Etap 6 · pobieranie, ustawienia i właściwości

W angielskim kliencie Steam z Millennium 3.6.3 przełączono Dark mode w Configure → General i zaakceptowano przeładowanie interfejsu. Po poprawkach wykonano tę samą kontrolę w obu paletach.

| Widok | Sprawdzono w Light Blue i Dark Blue |
|---|---|
| Pobieranie | Statystyki sieci i dysku, pusta kolejka, jeden zakończony transfer, przycisk otwierający ustawienia |
| Ustawienia Steam | Downloads, Interface i Library, zmiana kart, opisy, przełączniki i zamknięte listy wyboru |
| Właściwości Far Cry 4 | Updates, Installed Files i General, rozmiar instalacji, przyciski i pole Launch Options |

W Light Blue włączono też Use custom colors z zapisanymi wartościami fabrycznymi. Nie zmieniano próbki na odróżniający się kolor. Testy lokalne objęły wszystkie cztery kombinacje przełączników. `tests/check.ps1`, `tests/library.ps1`, `tests/windows.ps1` i `tests/web.ps1` przeszły. Potwierdzono zgodność SHA-256 wszystkich 33 plików instalacji i 22 domyślnych wartości RootColors.

Nie uruchamiano transferu ani gry. Przebieg wykresu pod obciążeniem, pauza, zmiana kolejności, błędy oraz pozostałe karty wymagają oddzielnych prób. Selektor rozmiaru biblioteki zachowuje natywne ciemne tło. Nie zmieniono ustawień klienta ani gry. Po testach przywrócono widok CS2 z włączonym Dark mode i wyłączonym Use custom colors.

## Etap 5 · strony Steam

W angielskim kliencie Steam z Millennium 3.6.3 sprawdzono oba arkusze przy rozmiarze okna 1280 × 800. Tymczasowy wskaźnik CSS potwierdził w DOM obecność linku do wybranej palety i elementu style RootColors. Wskaźnik usunięto z instalacji.

| Widok | Light Blue | Dark Blue |
|---|---|---|
| Sklep | Wyszukiwarka, karuzela, tagi i cena | Te same sekcje, wyniki wyszukiwania, filtry i strona Portal 2 |
| Społeczność | Skróty, wyszukiwanie, zakładki i przewijane karty | Te same sekcje oraz centrum Portal 2 z dyskusjami i poradnikami |
| Profil użytkownika | Poziom, odznaka, boczna kolumna, gry i osiągnięcia | Te same sekcje, komentarze i pole odpowiedzi |

Przy pierwszej próbie WebKit wczytał Light Blue mimo ciemnej biblioteki. Ponowna aktywacja Soft Blue zsynchronizowała strony z biblioteką. [Procedura odświeżania](compatibility.md#odświeżanie-stron-w-050) opisuje oba kroki. Po testach przywrócono widok CS2 z Dark mode włączonym i Use custom colors wyłączonym.

Skrypty `tests/check.ps1`, `tests/library.ps1`, `tests/windows.ps1` i `tests/web.ps1` przeszły. Sprawdzono cztery kombinacje ustawień i porównano 30 plików instalacji przez SHA-256 oraz 22 wartości domyślne RootColors. Opcjonalny parametr `-SnapshotDir` testu webowego sprawdza obecność nazw klas w lokalnych kopiach publicznego HTML i CSS Steam. Nie sprawdza hierarchii elementów ani kontrastu.

Własnej próbki koloru nie sprawdzono wizualnie na stronach. Końcowe zmiany w sortowaniu, cenach i centrum gry wymagają ponownej oceny w Light Blue. Testy nie obejmowały profili prywatnych, wszystkich typów gablot, koszyka, płatności ani pełnych podstron rynku, warsztatu i dyskusji.

## Etap 4 · znajomi, czat, menu i dialogi

W działającym kliencie Steam z Millennium 3.6.3 sprawdzono osobne okna i menu osadzone w bibliotece. Testy wykonano w angielskiej wersji interfejsu.

| Widok | Dark Blue | Light Blue |
|---|---|---|
| Friends List | Profil, grupy, statusy i sekcja czatów | Te same elementy, przewijanie i podświetlenie |
| Czat prywatny | Karta, data, pole wpisywania i kontrolki | Karta, data, pole wpisywania i kontrolki |
| Menu kontekstowe | Kontakt i gra CS2 | Kontakt, podmenu Manage i gra CS2 |
| Dialog | Create a new chat | Add Nickname |

W **Configure → Colors → Light Blue - Panels** zmieniono próbkę z `#E8F2FA` na `#E8BEFA`. Po włączeniu **Use custom colors** kolor pojawił się na liście, w pasku edycji czatu, w menu kontaktu i jego podmenu oraz w dialogu Add Nickname. Użyto Reset, wyłączono personalizację i przywrócono Dark Blue na stronie CS2. Wszystkie 22 wartości odpowiadają fabrycznym. Nie wysłano wiadomości ani zaproszeń, nie utworzono grupy i nie zapisano pseudonimu.

Testowana rozmowa miała pustą historię. Treść wiadomości, załączniki, aktywne rozmowy grupowe i głosowe oraz pozostałe rodzaje dialogów wymagają osobnego sprawdzenia. W osobnych oknach na jasnym tle mogą być widoczne ciemne narożniki natywnej ramy. Test własnego koloru dotyczył roli Panels w jasnej palecie.

### Powtórzenie testów

Uruchom z katalogu projektu `tests/check.ps1`, `tests/library.ps1` i `tests/windows.ps1`. Dwa ostatnie skrypty korzystają z lokalnych arkuszy Steam w `D:\Steam\steamui\css`. Sprawdzono cztery kombinacje ustawień, importy, wybrane klasy CSS Modules i sześć modułów biblioteki. Porównano SHA-256 wszystkich 27 plików instalacji. Weryfikację wizualną powtórz w obu trybach po przeładowaniu interfejsu. Otwórz menu prawym przyciskiem zarówno na kontakcie, jak i na grze. Formularze zamknij przez Cancel.

## Etap 3 · edytor kolorów

W Steam otwórz **Millennium → Themes → Soft Blue → strzałka → Configure**. Lista u góry panelu przełącza karty General i Colors.

1. W **Colors** kliknij próbkę z prefiksem Dark Blue albo Light Blue. Każdy wariant ma 11 pól. Na początek zmień **Navigation and footer**, żeby zobaczyć efekt na obu paskach. Przy zmianie tła dobierz też czytelny kolor tekstu.
2. W **General** włącz **Use custom colors**. Domyślnie opcja jest wyłączona. Początkowe kolory własne są identyczne z fabrycznymi.
3. **Dark mode** wybiera wariant niezależnie od źródła kolorów. Włącz go dla Dark Blue lub wyłącz dla Light Blue.
4. Wróć strzałką w lewym górnym rogu. Jeśli Millennium zaproponuje przeładowanie interfejsu, wybierz **Let's do it!**.

Wyłącz **Use custom colors**, aby wrócić do obu fabrycznych palet i zachować swoje zmiany. **Reset** obok zmienionej próbki przywraca wartość fabryczną tylko tego pola. Jeśli po aktualizacji lista jest pusta, zobacz [instrukcję aktualizacji](compatibility.md#aktualizacja-do-030).

### Weryfikacja w Steam

W Millennium 3.6.3 wprowadzono przez natywny próbnik dwie wartości Navigation and footer. Po włączeniu własnych kolorów oba paski w Light Blue były turkusowe (`#84EDF8`). Po włączeniu Dark mode oba zmieniły się na zielone (`#115E1C`). Po wyłączeniu Use custom colors wrócił grafit, a Millennium zachował obie próbki. Reset ciemnej próbki pozostawił jasną bez zmian. Następnie zresetowano jasną i sprawdzono stronę CS2 w Dark Blue.

Sprawdzono zgodność wszystkich 22 zapisanych wartości z domyślnymi i sumy SHA-256 wszystkich 26 plików instalacji. Testy `tests/check.ps1` i `tests/library.ps1` przeszły dla czterech kombinacji ustawień i sześciu modułów biblioteki. Próba wizualna własnych kolorów obejmowała jedną rolę na wariant w głównym oknie Steam. Nie sprawdzano osobno każdego pola i okien webowych.

## Etap 2 · biblioteka

W działającym Steam z Millennium 3.6.3 sprawdzono Dark Blue i Light Blue w oknie 1280 × 800. W obu wariantach otwarto CS2 z listy gier, oceniono zaznaczenie, baner i logo, akcje, linki, aktywność oraz sekcję Friends Who Play. Po przewinięciu sprawdzono przyklejony pasek, aktualizację z miniaturą, awatary i kartę osiągnięć. Przywrócono Dark Blue i początek strony CS2.

Arkusz entry/main.css importuje sześć nowych modułów w styles/views. Plik shell.css odpowiada za ramę, games.css za listę, details.css za układ i grafikę, actions.css za przyciski i linki, activity.css za wpisy, a social.css za znajomych i osiągnięcia. Test tests/library.ps1 sprawdza importy, bilans klamer i długie nazwy klas względem zainstalowanego pakietu CSS Steam. Uruchamiaj z katalogu projektu na opisanej instalacji Windows.

Różnice względem grafik obejmują dwurzędowy nagłówek Steam, systemową typografię, liczbę widocznych statystyk i linków oraz dynamiczną zawartość. W badanym oknie część linków mieści się pod wielokropkiem, a osiągnięcia są w prawej kolumnie poniżej znajomych. Bez testu w innych rozmiarach, językach i na stronach innych gier. Nie uruchamiano instalacji gry ani wysyłania wpisów.

## Archiwum etapu 1 · wersja 0.1.0

### Wynik w kliencie

Millennium v3.6.3 wykrył i aktywował Soft Blue. Wykonano dwa cykle Dark Blue → Light Blue → Dark Blue. W pierwszym sprawdzono rzeczywisty DOM. W drugim zweryfikowano czystą instalację po poprawce kontrastu etykiet Add a Game, Downloads i Friends & Chat. Pozostawiono aktywny Dark Blue.

1. W Steam → Millennium → Themes przy Soft Blue wybierz strzałkę → Configure → General.
2. Przełącz Dark mode. Włączony oznacza Dark Blue, wyłączony Light Blue. Przy pierwszej aktywacji ustawienie było włączone.
3. Wróć strzałką w lewym górnym rogu edytora i w monicie o przeładowanie Steam UI wybierz „Let's do it!”. Do tego czasu poprzedni arkusz może pozostać aktywny.
4. Otwórz Library i stronę gry. Sprawdź tło nawigacji, kapsułę aktywnej karty i stopkę. Ponownie otwórz konfigurację i sprawdź zapisany stan.

### Dowody z DOM

W pierwszym cyklu tymczasowo dołączono [test CSS](../tests/dom-probe.css) na końcu zainstalowanego entry/main.css. Selektory :has() sprawdzały rzeczywiste elementy i adresy linków arkuszy w dokumencie Steam pod steamloopback.host/index.html. Wynik był widoczny na ekranie i w drzewie dostępności. Nie wymagało to zdalnego debugowania.

| Widok biblioteki i strony CS2 | Widoczne znaczniki |
|---|---|
| Dark mode = yes | main nav tab footer libA dark entry |
| Dark mode = no | main nav tab footer libA light entry |

Potwierdzono MillenniumWindow_MainSteamWindow, SuperNavBar, aktywny przycisk SuperNav, BottomBar i kontener biblioteki `_3xRRJfD2xy95i9NhJxLTp0`. Nie pojawiły się znaczniki duplicate ani both, które wykrywają drugi link main.css w tym samym rodzicu i obecność obu wariantów naraz. Drugi kandydat libB nie wystąpił w tych widokach, więc usunięto go z reguł motywu. Diagnostykę usunięto z instalacji. Pozostała wyłącznie w tests.

### Kontrole lokalne

Z katalogu projektu uruchom w PowerShell `& .\tests\check.ps1`, jeżeli lokalna polityka pozwala wykonywać skrypty. Sprawdzono parsowanie manifestu, oba wybory, po dziewięć przypadków routingu, lokalne importy, brak podwójnych deklaracji i 11 ról każdej palety. Porównano SHA-256 wszystkich 19 plików instalacji z projektem.

### Granice etapu 1

- Wersja 0.1.0 obejmowała palety i wybrane elementy ramy. Układ biblioteki opisuje aktualna [specyfikacja](design-spec.md).
- W odrębnych dokumentach znajomych, popupów, sklepu i społeczności sprawdzono jedynie reguły routingu lokalnie. Nie potwierdzono ich stylów w działającym kliencie. Sekcja znajomych na stronie gry należy do biblioteki.
- W etapie 1 nie było edytora RootColors. Od wersji 0.8.2 motyw używa JavaScriptu do zaokrąglania menu. Przed publikacją wymagane są ostateczna nazwa, autor, właściciel i nazwa repozytorium GitHub, obrazy header_image i splash_image oraz weryfikacja praw do materiałów. Niczego nie opublikowano.

[Zgodność, instalacja i cofnięcie zmian](compatibility.md)


