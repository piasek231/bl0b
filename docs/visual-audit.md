# bl0b · audyt wizualny z 9 grudnia 2026

Testy wykonano na Windows, w angielskim interfejsie Steam z aktywnym czerwonym akcentem systemowym. Sprawdzono okno zmaksymalizowane, okna o szerokości 1233 i 1435 px oraz tryb pełnoekranowy 1920 × 1080. Poszczególnych ekranów nie powtarzano w każdej rozdzielczości.

## Zakres w działającym kliencie

| Obszar | Co sprawdzono |
| --- | --- |
| Biblioteka | Home, półki, Collections, Favorites, sortowanie, tworzenie kolekcji bez zapisu, menu gry, szczegóły Clair Obscur, pasek akcji i stan po zamknięciu gry |
| Pobieranie | Pusta kolejka, nagłówek, statystyki, skrót do ustawień |
| Ustawienia | Nawigacja obejmuje 19 pozycji. Sprawdzono m.in. bibliotekę, pobieranie, dysk, rodzinę, interfejs, sklep, dostępność, kontroler, nagrywanie, głos, muzykę, transmisje, chmurę, powiadomienia, Remote Play, ustawienia w grze oraz Friends & Chat. Konto i bezpieczeństwo sprawdzono przez drzewo dostępności. |
| Właściwości Clair Obscur | General, Updates, Installed Files, Game Versions & Betas, Controller, Game Recording, Privacy i Customization |
| Sklep i społeczność | Strona główna sklepu, wyszukiwarka, Community Home, Discussions, Workshop, Market i Broadcasts |
| Menu użytkownika | Activity, Profile, Friends, Groups, Content, Badges, Inventory, Steam Replay. Opcja stylowania profilu pozostała wyłączona. |
| Friends | Osobne okno, nagłówek, lista, statusy i okno znajomych w nakładce |
| Big Picture | Ekran główny, menu boczne i Power |
| Nakładka | Clair Obscur w menu gry, Game Overview, Friends, dolny pasek, Back to Game i potwierdzenie wyjścia. Po teście gra została zamknięta i Steam Cloud pokazał aktualny stan. |

## Decyzje i ograniczenia

- Na Rynku przy szerokości 1435 px potwierdzono usunięcie zielonych pasów po obu stronach nagłówka. Gradient pokrywa teraz również obszar poza kolumną treści.
- W Big Picture okno Power przejęło styl motywu. Osobny widok MainMenu nadal pokazuje natywny niebieski wskaźnik i szare zaznaczenie po restarcie. Test dopasowania nazwy okna nie potwierdza wczytania arkusza przez Millennium w tym widoku.

- Aktywne przyciski wykorzystują ciemne powierzchnie z poświatą. Małe wskaźniki postępu, przełączniki i zaznaczenie tekstu zachowują pełny kolor. Ceny, statusy, rzadkość przedmiotów oraz przyciski transakcji zachowują znaczenie nadane przez Steam.
- Dla ustawień wykorzystano maski ikon dopasowane do ścieżek zakładek. Nieznane pozycje zachowują natywną ikonę. Nie dodano cyklicznego przeszukiwania dokumentu.
- Testy automatyczne obejmują dostarczanie koloru aktywnego tekstu do stron Steam, wybór arkuszy, zgodność klas z lokalnym klientem, ikony oraz paletę domyślną. Wynik kontrastu dotyczy bazowych par kolorów. Nie gwarantuje czytelności każdej niestandardowej palety użytkownika.
- Bez zakupów, transakcji, wysyłania wiadomości, aktywacji produktów, zmian zabezpieczeń lub zapisu kolekcji. Nie otwierano prywatnych rozmów. Test nie obejmował każdej strony gry, okien zależnych od dodatkowego sprzętu, błędów sieci, logowania, wszystkich podokien nakładki ani aktywnego pobierania.
