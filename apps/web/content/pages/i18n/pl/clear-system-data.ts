import type { ClearSystemDataCopy } from '@/content/pages/clear-system-data'

export const clearSystemDataCopy: ClearSystemDataCopy = {
  metaTitle: 'Jak wyczyścić dane systemowe na Macu (bezpiecznie, krok po kroku, 2026)',
  metaDescription: 'Co naprawdę zawierają „Dane systemowe” na Macu i jak je bezpiecznie zmniejszyć: migawki, pamięć podręczna, logi, backupy iPhone’a i Xcode, z gotowymi poleceniami.',
  breadcrumb: 'Wyczyść dane systemowe',
  h1: 'Wyczyść „Dane systemowe” na Macu',
  h1Accent: 'bezpiecznym sposobem.',
  lead: 'Dane systemowe to często największy i najsłabiej wyjaśniony pasek w widoku miejsca na Macu. Oto co naprawdę zawierają i jak je zmniejszyć, niczego nie psując.',
  quickTitle: 'Szybka odpowiedź',
  quick: 'Nie da się usunąć „Danych systemowych” jako całości, ale można je zmniejszyć: usuń stare lokalne migawki Time Machine, wyczyść pamięć podręczną i logi w ~/Library, usuń stare backupy iPhone’a i iPada, wyczyść dane Xcode i inne dane deweloperskie, a potem uruchom Maca ponownie, by pozbyć się plików wymiany. Efekt sprawdzisz w Ustawienia systemowe → Ogólne → Miejsce.',
  insideTitle: 'Co zwykle kryje się w Danych systemowych',
  inside: [
    { name: 'Lokalne migawki Time Machine', where: 'Zarządza nimi macOS; lista: tmutil' },
    { name: 'Pamięć podręczna aplikacji', where: '~/Library/Caches' },
    { name: 'Logi i raporty diagnostyczne', where: '~/Library/Logs' },
    { name: 'Backupy iPhone’a i iPada', where: '~/Library/Application Support/MobileSync/Backup' },
    { name: 'Xcode, symulatory i inne dane deweloperskie', where: '~/Library/Developer' },
    {
      name: 'Pozostałości po usuniętych aplikacjach',
      where: '~/Library/Application Support, ~/Library/Containers',
    },
    {
      name: 'Pliki wymiany i tymczasowe',
      where: 'Tworzone przez macOS podczas pracy; znikają po ponownym uruchomieniu',
    },
  ],
  manualTitle: 'Krok po kroku: ręcznie zmniejsz Dane systemowe',
  manualLead: 'Idź od góry do dołu, bo pierwsze kroki zwykle zwalniają najwięcej miejsca. Zamknij aplikacje przed czyszczeniem ich pamięci podręcznej.',
  manual: [
    {
      title: '1. Sprawdź, co pokazuje macOS',
      text: 'Otwórz Ustawienia systemowe → Ogólne → Miejsce i poczekaj, aż pasek skończy obliczenia. Zapisz rozmiar Danych systemowych, by móc zmierzyć efekt.',
    },
    {
      title: '2. Usuń stare lokalne migawki Time Machine',
      text: 'Jeśli używasz Time Machine, macOS trzyma lokalne migawki na dysku i wlicza je do Danych systemowych. Wyświetl ich listę, a potem usuń niepotrzebne, używając daty z nazwy (macOS usuwa je też sam, gdy zaczyna brakować miejsca).',
      code: "tmutil listlocalsnapshots /\nsudo tmutil deletelocalsnapshots 2026-10-01-120000",
    },
    {
      title: '3. Wyczyść pamięć podręczną aplikacji',
      text: 'W Finderze wybierz Idź → Idź do folderu…, wpisz ~/Library/Caches i przenieś do Kosza foldery często używanych aplikacji (przeglądarki, Spotify, Slack, Adobe…). Aplikacje odtworzą to, czego potrzebują.',
    },
    {
      title: '4. Usuń stare logi',
      text: 'Przejdź do ~/Library/Logs i usuń stare foldery logów oraz DiagnosticReports. Przydają się tylko przy szukaniu usterek.',
    },
    {
      title: '5. Usuń stare backupy iPhone’a i iPada',
      text: 'Podłącz iPhone’a lub iPada, zaznacz go na pasku bocznym Findera, kliknij „Zarządzaj backupami” i usuń te, których już nie potrzebujesz. Jeśli nie masz urządzenia, otwórz ~/Library/Application Support/MobileSync/Backup i przenieś stare foldery do Kosza. Pełny backup może mieć dziesiątki gigabajtów.',
    },
    {
      title: '6. Wyczyść dane Xcode i symulatorów (deweloperzy)',
      text: 'DerivedData i stare symulatory można bezpiecznie usunąć; Xcode odtworzy to, czego potrzebuje.',
      code: "rm -rf ~/Library/Developer/Xcode/DerivedData\nxcrun simctl delete unavailable",
    },
    {
      title: '7. Usuń pozostałości po usuniętych aplikacjach',
      text: 'Poszukaj w ~/Library/Application Support i ~/Library/Containers folderów z nazwami aplikacji, których już nie masz, i przenieś je do Kosza.',
    },
    {
      title: '8. Opróżnij Kosz i uruchom ponownie',
      text: 'Miejsce zwolni się dopiero po opróżnieniu Kosza. Ponowne uruchomienie usunie potem pliki wymiany i tymczasowe. Sprawdź Miejsce jeszcze raz, bo Dane systemowe mogą odświeżać się kilka minut.',
    },
  ],
  avoidTitle: 'Tego nie usuwaj',
  avoid: [
    'Niczego w /System, /Library/Apple ani /private: macOS chroni te miejsca nie bez powodu.',
    'Pęków kluczy (~/Library/Keychains) i preferencji (~/Library/Preferences).',
    'Folderów Containers aplikacji, których używasz: tam są ich dokumenty i ustawienia.',
  ],
  fastTitle: 'Szybszy sposób: niech MacDiskCleaner to znajdzie',
  fast: [
    {
      title: 'Zobacz prawdziwy podział',
      text: 'Jedno skanowanie pokazuje pamięć podręczną, logi, dane deweloperskie i pozostałości aplikacji, z których składają się Dane systemowe, wraz z rozmiarami.',
    },
    {
      title: 'Wybierz, co usunąć',
      text: 'Bezpieczne rzeczy są oznaczone; wszystko, co warto sprawdzić, ma etykietę Review first (najpierw sprawdź) i pozostaje niezaznaczone.',
    },
    {
      title: 'Czyść bezpiecznie',
      text: 'Wszystko trafia najpierw do Kosza, a chronione ścieżki systemowe są zablokowane, więc nic ważnego nie zginie.',
    },
  ],
  guideLink: 'Dlaczego Dane systemowe są tak duże (ponad 100 GB)? Przeczytaj pełne wyjaśnienie',
  faq: [
    {
      q: 'Czym dokładnie są „Dane systemowe” na Macu?',
      a: 'To zbiorcza kategoria w sekcji Miejsce dla wszystkiego, co nie jest aplikacją, dokumentem, zdjęciem, iCloud Drive ani inną nazwaną kategorią: pamięć podręczna, logi, lokalne migawki Time Machine, backupy urządzeń, dane deweloperskie, pliki pomocnicze aplikacji i pliki tymczasowe.',
    },
    {
      q: 'Czy mogę wyczyścić Dane systemowe na Macu?',
      a: 'Nie jako jedną rzecz, ale możesz je bezpiecznie zmniejszyć, usuwając to, z czego się składają: stare migawki, pamięć podręczną, logi, backupy urządzeń, dane deweloperskie i pozostałości aplikacji. Nigdy nie usuwaj plików w /System ani pęków kluczy.',
    },
    {
      q: 'Dlaczego moje Dane systemowe mają ponad 100 GB?',
      a: 'Zwykle winne są jedna lub dwie rzeczy: nieusunięte lokalne migawki Time Machine, kilka starych backupów iPhone’a lub iPada albo dane Xcode i symulatorów. Sprawdź najpierw te trzy.',
    },
    {
      q: 'Czy ponowne uruchomienie zmniejsza Dane systemowe?',
      a: 'Tak, trochę: usuwa pliki wymiany i część plików tymczasowych i daje macOS okazję do pozbycia się niepotrzebnych migawek. Nie usunie pamięci podręcznej, backupów ani danych deweloperskich.',
    },
    {
      q: 'Czy można bezpiecznie usunąć ~/Library/Caches?',
      a: 'Czyszczenie folderów pamięci podręcznej poszczególnych aplikacji jest bezpieczne. Odtworzą się same, choć aplikacja może za pierwszym razem działać wolniej. Najpierw ją zamknij i przenieś foldery do Kosza, zamiast je wymazywać.',
    },
    {
      q: 'Dlaczego Dane systemowe ciągle odrastają?',
      a: 'Pamięć podręczna, logi i migawki tworzą się na nowo podczas używania Maca. To normalne; czyszczenie co miesiąc lub dwa wystarcza, a MacDiskCleaner Pro może skanować według harmonogramu.',
    },
  ],
  ctaTitle: 'Zobacz, co naprawdę kryje się w Twoich Danych systemowych',
}
