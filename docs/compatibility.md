Aktualne wydanie opisuje [Bubble Gold 1.3](clouds.md). Poniżej znajduje się archiwum wersji 0.x.

# Zgodność Soft Blue 0.9.0

## Animacje

W Millennium otwórz Themes → Soft Blue → Configure → Motion. Po aktualizacji starszej instalacji panel może wymagać jednego przeładowania interfejsu. Jeśli nowe opcje nie mają zapisanych wartości i wszystkie wyglądają na wyłączone, włącz pierwszych sześć i zatwierdź przeładowanie.

Przejścia zaznaczenia, refleks na okładkach i przechylenie 3D wymagają włączonych skryptów motywu. Na stronach internetowych Steam zakres synchronizacji zależy od dostępności kanału komunikacji z głównym oknem i zasad ładowania skryptów strony. Przy zmianie palety Millennium odtwarza interfejs. Nie ma ciągłego przejścia między starym a nowym oknem.

## Menu

Zaokrąglenie okna wymaga obsługi przez Windows i włączonej opcji Allow JavaScript insertions w Millennium. Skrypt `entry/menus.js` zmienia parametry tworzenia okien `contextmenu_` w kliencie desktopowym. Bez skryptu rogi wypełnia kolor panelu. Po aktualizacji Steam sprawdź menu Library i użytkownika nad jasnym oraz ciemnym tłem i uruchom `node tests/menus.cjs`.

Po zmianie Dark mode zaakceptuj przeładowanie interfejsu Millennium. Od 0.8.3 główne okno Steam przekazuje jedenaście kolorów do stron społeczności i sklepu. Wymaga to włączonej opcji Allow JavaScript insertions. Przy aktualizacji ze starszej wersji Millennium musi jednorazowo zarejestrować nowy skrypt stron. Przy kolejnych zmianach palety wystarczy sam przełącznik.

Po aktualizacji Steam sprawdź osobno wpisy Activity i boczny panel Achievements. Liczniki dodatkowych osiągnięć korzystają z siatki o rozmiarze określonym przez `--icon-size`. Potwierdzenia Millennium wymagają załadowania stylów dialogów również w głównym oknie.

## Zmiana palety po Big Picture

W testowanej wersji po wyjściu z Big Picture okno Steam może mieć adres `/routes/library/home`. Przeładowanie interfejsu przez Millennium w tym stanie wywołało systemowe okno zapisu pliku „home”. Anuluj zapis. Gdy nie działa żaden program ze Steam i kolejka pobierania jest pusta, zamknij klienta przez Steam → Exit i uruchom go ponownie. Można też wcześniej anulować samą propozycję przeładowania po zapisaniu opcji i ponownie uruchomić klienta. Nie przeładowuj interfejsu z otwartą nakładką.

W razie problemów po aktualizacji klienta sprawdź dostępność MainWindowBrowserManager i komunikacji BrowserView. Starsza procedura odświeżania WebKit pozostaje rozwiązaniem awaryjnym dla instalacji bez skryptów.

## Środowisko testowe z 3 grudnia 2026

Windows x64 10.0.26300, Steam.exe 11.23.65.88, PACKAGE_CL 1794536281, steamui CLSTAMP 11229305. Wersję Millennium v3.6.3 potwierdzono w millennium.dll i wsock32.dll. Instalacja Steam znajduje się w `D:\Steam`. Loader wykrył motyw w `D:\Steam\millennium\themes\soft-blue`. Na innym komputerze lokalizację sprawdź przez Millennium → Themes → Browse local files.

## Ładowanie

[Przewodnik konfiguracji](https://docs.steambrew.app/themes/basics/config) ostrzega przed mieszaniem reguł domyślnych z własnymi. [ThemeTemplate](https://github.com/SteamClientHomebrew/ThemeTemplate/blob/main/skin.json) zawiera jednocześnie UseDefaultPatches i Steam-WebKit. Soft Blue stosuje wyłącznie własne Patches oraz odpowiadające im zakresy Conditions. Nie kopiuje kodu szablonu.

| Dopasowanie | Plik | Zakres |
|---|---|---|
| Steam lub Steam Games List | entry/main.css | Biblioteka, pobieranie, osadzone menu gier, pola i przyciski |
| .friendsui-container | entry/friends.css | Lista znajomych i czat, w tym ChatPopup |
| .ContextMenuPopupBody, .ModalDialogPopup, .FullModalOverlay, tytuły zakończone Menu lub Supernav | entry/popup.css | Ustawienia Steam, właściwości gier, dialogi, menu i kontrolki |
| HTTPS store.steampowered.com i steamcommunity.com | entry/web.css | Sklep, społeczność, centra gier i profile |

W [patcherze 3.6.3](https://github.com/SteamClientHomebrew/Millennium/blob/v3.6.3/src/typescript/frontend/patcher/index.ts) kolejność dla okien to Conditions → Patches → RootColors. [Dispatch](https://github.com/SteamClientHomebrew/Millennium/blob/v3.6.3/src/typescript/frontend/patcher/Dispatch.ts) dopasowuje tytuł wyrażeniem regularnym, a klasy html/body przez wyszukiwanie podciągu z kropką. Dlatego klasy dialogu mają osobne wpisy. Kolejny link z identycznym href jest pomijany. [WebKit](https://github.com/SteamClientHomebrew/Millennium/blob/v3.6.3/src/bindings/webkit.cc) rejestruje adresy z Conditions i Patches i usuwa powtórzenia par wzorzec–ścieżka. Nie dodawaj drugiego globalnego arkusza WebKit.

## Instalacja i cofnięcie

Do nowego katalogu soft-blue skopiuj skin.json i katalogi assets, entry, colors, options oraz styles. Zachowaj nazwy i układ. Nie instaluj tests, docs ani references. W Steam → Millennium → Themes wybierz Soft Blue → Use i zaakceptuj przeładowanie UI. W tej wersji [ChangeActiveTheme](https://github.com/SteamClientHomebrew/Millennium/blob/v3.6.3/src/typescript/frontend/settings/themes/ThemeComponent.tsx) używa RestartJSContext. Aby wrócić do poprzedniego ustawienia na tym komputerze, wybierz Disable i przeładuj UI. Następnie można przenieść wyłącznie katalog soft-blue poza themes.

## Aktualizacja do 0.7.0

Skopiuj razem `skin.json`, `entry/game.css`, `entry/popup.css` i arkusze `bigpicture.css`, `overlay.css`, `overlay-panels.css` z `styles/views/`. Przełącz paletę w Millennium przed uruchomieniem gry. Podczas testu przeładowanie interfejsu przy widocznej nakładce pozostawiło poprzedni obraz. Zakończ grę przed przeładowaniem UI.

Millennium dopasowuje Big Picture po klasie `.GamepadMode` lub tytule `Steam Big Picture Mode`. Tytuł `SP Overlay: PID/BrowserID/BrowserType` zawiera trzy liczby. Panel gry może być oddzielnym oknem `.ModalDialogPopup`. Te same trasy muszą występować w obu wariantach Dark mode i w aktywnym Use custom colors.

## Aktualizacja do 0.6.0

Zaktualizuj manifest, `entry/main.css`, `entry/popup.css` i trzy nowe arkusze w `styles/views/` z tego samego wydania. Przeładuj interfejs Millennium. Steam potrafi zachować poprzedni dokument po zamknięciu i otwarciu ustawień. Nie dodawaj reguły dla tytułu konkretnej gry. Okna właściwości korzystają ze wspólnego arkusza dialogów.

## Odświeżanie stron w 0.5.0

Po zmianie **Dark mode** lub **Use custom colors** zastosuj ustawienia i ponownie otwórz stronę. Jeżeli wciąż ma poprzednią paletę, w **Millennium → Themes → Soft Blue** wybierz **Disable**, zaakceptuj przeładowanie interfejsu, a następnie wybierz **Use** i ponownie przeładuj interfejs. Otwórz stronę ponownie. W Millennium 3.6.3 potwierdzono w ten sposób przejście z jasnych stron do ciemnych przy włączonym Dark mode. Do tej procedury służy komunikat Millennium dotyczący motywu. Oddzielny przycisk Restart Steam w powiadomieniu o aktualizacji klienta nie jest potrzebny.

## Aktualizacja do 0.3.0

Zachowaj nazwę katalogu `soft-blue` i zaktualizuj cały zestaw plików motywu. Jeśli po aktualizacji widać oba przełączniki, ale karta Colors jest pusta, w Millennium → Themes wybierz przy Soft Blue **Disable**, zaakceptuj przeładowanie interfejsu, następnie wybierz **Use** i ponownie przeładuj interfejs. W testowanej instalacji 3.6.3 dopiero ponowna aktywacja zarejestrowała 22 pola. Nie trzeba ręcznie edytować konfiguracji Millennium.

[Obsługa palet i wynik testu](implementation-status.md#etap-3--edytor-kolorów)

## Po aktualizacji Steam

Powtórz test z [raportu](implementation-status.md). Klasy CSS Modules mogą zmienić nazwy. Porównaj je z lokalnym pakietem steamui i potwierdź dopasowanie w działającym dokumencie. Przetestuj osobne menu kontaktów i osadzone menu gry. Sprawdź też klasy z pakietu sp.css. Strony webowe wymagają oddzielnego testu. W Big Picture sprawdź ekran główny, fokus i powrót do pulpitu. W grze sprawdź Shift+Tab, Game Overview, znajomych i powrót do gry.

Dalsze źródła obejmują [start](https://docs.steambrew.app/themes/introduction/quick-start), [strukturę](https://docs.steambrew.app/themes/basics/structure), [własny routing](https://docs.steambrew.app/themes/intermediate/custom-structure), [Conditions](https://docs.steambrew.app/themes/intermediate/user), [RootColors](https://docs.steambrew.app/themes/intermediate/colors) i [wytyczne publikacji](https://docs.steambrew.app/themes/introduction/guidelines).


