# MyTube: kontekst projektu

Prywatna strona w stylu YouTube, ale bez tego, co uzależnia. Służy do oglądania dłuższych filmów i słuchania podcastów. To mały projekt poboczny: zmiany mają być szybkie i proste.

## Zasady, których się trzymamy
- Zero Shortsów: film do 3 minut odpada po uruchomieniu.
- Zero autoodtwarzania, nieskończonego przewijania i rekomendacji. Po filmie nic nie włącza się samo.
- Strona główna pokazuje 12 filmów na dziś. Zestaw zmienia się raz na dobę, nie po odświeżeniu.
- Wygląd „Ile masz czasu”, celowo inny niż YouTube. Wybór ma być szybki i bez czytania: najpierw czas (kwadrans, do godziny, do dwóch godzin, cały wieczór), potem najwyżej 3 filmy naraz. Na kafelku miniatura, czas i kilka słów po polsku, pełny opis dopiero po kliknięciu „O czym to jest”. Menu u góry, na telefonie pod nazwą MyTube i przesuwane palcem (bez paska na dole), krój Archivo. Zawsze ciemny wygląd, także gdy telefon lub komputer ma jasny (tło `#0d0f12`). Kolory neutralne plus niebieski `#065fd4`. Bez czerwonego i bordowego. Własna nazwa i własne logo (kot), bez logo YouTube.
- Teksty po polsku, krótko i zwyczajnie.
- Za darmo: Netlify Free (strona ustawiona jako Private), jedna mała funkcja do kopii notatek, bez płatnych usług.

## Pliki
- `index.html`: cała strona (wygląd i działanie), bez bibliotek i budowania.
- `filmy.js`: kanały i filmy. Nowe rzeczy dodaje się tylko tutaj.
- `manifest.webmanifest` i `ikona-*.png`: nazwa i ikona po dodaniu strony do ekranu głównego telefonu. Ikona to zdjęcie kota, `ikona-192.png` jest też logo u góry i w karcie przeglądarki. `ikona-maska-512.png` ma szerszy kadr, bo Android przycina brzegi. Adresy ikon w `index.html` i manifeście prowadzą do publicznego repozytorium (`raw.githubusercontent.com`), bo telefon pobiera ikonę bez logowania, a strona na Netlify jest prywatna. Nie zamieniaj ich na ścieżki względne ani `data:` (Safari ich nie pokazuje).
- `netlify/functions/notatki.mjs`: kopia notatek na koncie Netlify (Blobs). `package.json` jest tylko dla niej.
- `CLAUDE.md`: ten opis.

## Jak dodać film
W `filmy.js` dopisz linię w `FILMY`: `{id, k albo a, t, tytul, z, czas, w, d, o, skad}`. `t` musi być jednym z `TEMATY`. Na stronie nie ma przycisku do dodawania filmów, Kamil go nie chce. Filmy dodane dawniej zostają w zakładce „Dodane”, widocznej tylko wtedy, gdy coś w niej jest. Przed dodaniem sprawdź na YouTube, czy film istnieje, czy da się go osadzać, jaką ma długość i datę. `z` to kilka słów po polsku (do 45 znaków), o czym to jest. `o` to 2-3 zdania o tym, o czym jest cały film, tylko na podstawie sprawdzonego źródła. `skad` (kto poleca) wpisuj tylko z prawdziwym linkiem do polecenia.

## Jak dodać projekt albo film do projektu
Zakładka „Projekty” zbiera filmy do tego, do konkretnego przygotowania. Tematy przychodzą jako hasła do wyszukania, filmy trzeba znaleźć i sprawdzić. W `filmy.js`: nowy projekt to linia w `PROJEKTY` `{id, n, hasla}`, a film to zwykła linia w `FILMY` z `p` (id projektu), `h` (lista tematów z `hasla`) i `j` (`pl` albo `en`), bez `t`. Na jeden temat 2-6 filmów, najlepszy pierwszy. Przy cenach i prowizjach liczy się data. Filmy z projektów nie wchodzą do „Na dziś”, ale widać je w szukaniu.

## Jak dodać kanał
W `filmy.js` dopisz linię w `KANALY`. Potrzebny jest identyfikator `UC...` (24 znaki). Najnowsze i popularne odcinki strona pobiera sama. Kanał można też dodać na stronie, w zakładce „Kanały”, ale tylko w jednej przeglądarce.

## Co warto wiedzieć technicznie
- Film gra przez oficjalny odtwarzacz (IFrame API) z `youtube-nocookie.com`. Z pliku na dysku YouTube zwraca błąd 153, dlatego strona musi stać pod adresem https.
- Listy odcinków: playlisty `UULF` + identyfikator kanału bez `UC` (najnowsze długie) i `UULP` (popularne długie). To nieoficjalna sztuczka YouTube, sprawdzona 30.12.2026 na wszystkich 16 kanałach. Gdy przestanie działać, strona pokazuje filmy zapisane w `filmy.js`.
- Tytuły odcinków: `youtube.com/oembed`.
- Podsumowania: Gemini API (`generateContent`) dostaje link do filmu. Klucz użytkownika jest tylko w jego przeglądarce (`mytube-klucz`), nigdy w kodzie ani w kopii. Lista modeli to `MODELE` w `index.html`, od najlepszego do zapasowego. Filmy powyżej 90 minut idą w częściach po 75 minut z przerwą, żeby zmieścić się w darmowym limicie.
- Dyktowanie notatek: strona nagrywa mikrofon (`MediaRecorder`, do 5 minut), zamienia nagranie na WAV 16 kHz i wysyła do Gemini tym samym kluczem. Zapisują się tylko główne myśli jako zwykła notatka z minutą filmu, bez nagrania i pełnego tekstu. Podczas nagrywania pasek pokazuje głośność. Po 3 s ciszy pojawia się wybór mikrofonu, zapamiętany w `mytube-mikrofon`. Ciche nagranie jest wzmacniane. Po błędzie nagranie czeka w pamięci karty na ponowienie. Instrukcja dla AI to `ZASADY_NOTATKI`, a modele to `MODELE_NOTATKI` (najpierw szybki, po limicie czasu następny).
- Dane użytkownika (postęp, notatki, podsumowania, dodane filmy) są w `localStorage` pod kluczem `mytube`. Kopia całości jest w Netlify Blobs, wspólna dla telefonu i komputera. Zmieniając stronę, nie wolno zepsuć odczytu starych danych: pilnuje tego funkcja `popraw`.
- Łączenie danych: każda rzecz ma datę zmiany w `stan.zm`, wygrywa nowsza, a usunięcie to data bez wartości (`polacz`). Każdą zmianę zapisuj przez `zapisz()`, samo `pisz("mytube", ...)` zgubi datę. Wczytanie kopii z pliku dokłada, nie zastępuje.
- Kopia działa tylko dla zalogowanego właściciela (`context.user` przy stronie Private). Gdy strona stanie się publiczna, funkcja odmawia, a notatki zostają w przeglądarce. Podglądy zmian mają osobny magazyn `mytube-podglad`. Klucz Gemini nie jest wysyłany. Logowanie wygasa po godzinie (401), więc po powrocie do strony wczytuje się ona od nowa.
- Repozytorium jest publiczne: żadnych prywatnych informacji ani kluczy w plikach.

## Pomysły na później
- Pytania do filmu (czat), nie tylko podsumowanie.
- Dzienny limit czasu oglądania.
