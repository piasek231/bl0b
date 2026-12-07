# Wydajność Clouds w bibliotece Steam

Pomiar z 6 grudnia 2026 r. na Intel Core i5-12600KF (16 procesorów logicznych) i GeForce RTX 3060 Ti. Steam 1794536281, ekran 165 Hz, widok Home 1010 × 1032 px. Okno było widoczne, bez celowego przewijania. Akceleracja widoków internetowych w Steam pozostała wyłączona.

## Jak czytać wyniki

- CPU to przyrost czasu procesora dla `steam.exe` i `steamwebhelper.exe` względem czasu rzeczywistego i 16 wątków. 100% oznacza cały procesor.
- GPU to suma liczników Windows GPU Engine 3D dla tych samych procesów. Kompozytor pulpitu Windows jest oddzielnym procesem. Zerowy odczyt dla Steam nie oznacza zerowego obciążenia całej karty.
- RAM to suma zestawów roboczych procesów w MiB. Może uwzględniać strony współdzielone wielokrotnie. Pamięć zmieniała się podczas ładowania i zwalniania zasobów.
- Tempo UI mierzyłem przez `requestAnimationFrame` w 12-sekundowych przedziałach. P95 podaje odstęp, którego nie przekroczyło 95% kolejnych wywołań. To tempo pracy interfejsu, nie liczba klatek gry ani gwarancja wyświetlenia każdej klatki. DXGI nie zarejestrowało prezentacji Steam przy renderowaniu programowym.
- Dla domyślnego wyglądu działał wyłącznie licznik bez reguł CSS motywu. Dodatkowo zmierzyłem zużycie zasobów w trybie domyślnym Millennium bez żadnego skryptu pomiarowego w oknie. W obu przypadkach miernik systemowy zbierał próbki co około sekundę.

## Porównanie w drugiej serii

| Próba | CPU % | GPU 3D % | RAM MiB | Tempo UI kl./s | P95 ms | Próbki systemowe |
|---|---:|---:|---:|---:|---:|---:|
| Steam 1 | 1,21 | 0,00 | 1140 | 164,78 | 6,1 | 11 |
| Steam 2 | 1,11 | 0,00 | 1062 | 165,03 | 6,1 | 11 |
| Clouds po zmianie A | 3,58 | 0,00 | 1310 | 164,28 | 6,1 | 11 |
| Clouds przed zmianą | 7,37 | 0,00 | 1203 | 108,81 | 12,2 | 11 |
| Clouds po zmianie B | 3,40 | 0,00 | 1202 | 164,70 | 6,1 | 10 |
| Clouds po instalacji 1 | 2,93 | 0,00 | 1262 | 164,52 | 6,1 | 11 |
| Clouds po instalacji 2 | 3,27 | 0,00 | 1208 | 165,06 | 6,1 | 11 |

W jednej sesji włączyłem kolejno nową, starą i znów nową krzywą animacji. W tej próbie średnie CPU spadło z 7,37% do 3,49%, a tempo UI wzrosło ze 108,81 do 164,49 kl./s. Pozycje tła są próbkowane 30 razy na sekundę na oryginalnej krzywej `ease-in-out`. Nie zmieniłem geometrii, palety, czasu cyklu ani przesunięć fazowych. Skrypt generuje trzy krzywe CSS raz przy ładowaniu. Nie uruchamia pętli JavaScript na każdą klatkę.

## Pierwsza seria i odrzucone warianty

| Próba | CPU % | GPU 3D % | RAM MiB | Tempo UI kl./s | P95 ms | Próbki systemowe |
|---|---:|---:|---:|---:|---:|---:|
| Steam 1 | 6,90 | 0,00 | 1176 | 165,03 | 6,1 | 11 |
| Steam 2 | 7,46 | 0,00 | 1128 | 164,53 | 6,1 | 11 |
| Clouds bez zmian | 13,28 | 0,00 | 1360 | 111,43 | 12,2 | 11 |
| Samo will-change | 13,30 | 0,00 | 1294 | 111,91 | 12,2 | 11 |
| Zatrzymane tło | 7,17 | 0,00 | 1189 | 165,07 | 6,1 | 11 |
| Clouds przed zmianą | 13,21 | 0,00 | 1342 | 109,52 | 12,2 | 11 |
| CSS 30 Hz | 9,16 | 0,00 | 1279 | 163,86 | 6,1 | 11 |
| CSS 45 Hz | 9,97 | 0,00 | 1234 | 164,90 | 6,1 | 11 |
| Zmiana opóźnienia przez JS | 24,08 | 0,00 | 1159 | 155,32 | 12,1 | 10 |

W pierwszej serii obciążenie bazowe Steam było wyższe. Zestawienie w ramach tego samego uruchomienia pokazuje spadek z 13,21% do 9,16% CPU. Dodatkowe warstwy SVG nie poprawiły tempa UI. Ręczne ustawianie czasu animacji przez JavaScript zwiększyło zużycie CPU. Wariant 45 Hz kosztował więcej niż 30 Hz przy zbliżonym tempie UI. Żadnej z tych alternatyw nie zostawiłem w motywie.

## Kontrola bez licznika w oknie

| Próba | CPU % | GPU 3D % | RAM MiB | Tempo UI kl./s | P95 ms | Próbki systemowe |
|---|---:|---:|---:|---:|---:|---:|
| Steam, pierwsza seria | 6,77 | 0,00 | 1114 | — | — | 19 |
| Clouds, druga seria | 2,91 | 0,00 | 1230 | — | — | 19 |

Pomiary kontrolne pochodzą z różnych serii i nie służą do obliczania zysku. Dla prób z licznikiem uwzględniłem pełne interwały systemowe wewnątrz pomiaru. Po zakończeniu drugiej próby domyślnego wyglądu restart przerwał zbieranie dodatkowych próbek poza oknem analizy. Obie 12-sekundowe próby były już zapisane.

Wszystkie testy projektu przeszły. Statyczny render kontrolny 1100 × 680 px z ograniczonym ruchem miał identyczny skrót SHA-256 przed zmianą i po niej. Ten test sprawdza wygląd statyczny. Płynność zależy od częstotliwości próbkowania tła. Wyników nie należy przenosić na gry, inne widoki, rozdzielczości ani sprzętową akcelerację Steam.
