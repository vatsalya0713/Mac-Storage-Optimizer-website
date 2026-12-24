import type { MacCleanerCopy } from '@/content/pages/mac-cleaner'

export const macCleanerCopy: MacCleanerCopy = {
  metaTitle: 'Program do czyszczenia Maca: bezpiecznie zwolnij miejsce | MacDiskCleaner',
  metaDescription: 'Czyszczenie Maca, które pokazuje, co usuwa: śmieci, pamięć podręczną, duplikaty, duże pliki i resztki aplikacji. Skan za darmo, $12.99 raz, bez subskrypcji.',
  keywords: [
    'czyszczenie maca',
    'aplikacja do czyszczenia maca',
    'najlepszy program do czyszczenia maca',
    'najlepszy cleaner na maca',
    'program do czyszczenia mac',
    'mac cleaner po polsku',
    'mac cleaner pobierz',
    'bezpieczne czyszczenie maca',
    'czyszczenie macbooka',
    'czyszczenie maca ze śmieci',
  ],
  breadcrumb: 'Czyszczenie Maca',
  h1: 'Program do czyszczenia Maca,',
  h1Accent: 'który pokazuje, co usuwa.',
  lead: 'MacDiskCleaner znajduje zbędne pliki, pamięć podręczną, duplikaty, duże pliki i pozostałości aplikacji zapełniające Maca i pozwala sprawdzić każdą pozycję, zanim trafi do Kosza.',
  heroPoints: ['Darmowe skanowanie', 'Bez subskrypcji', 'Najpierw do Kosza', 'Apple Silicon i Intel'],
  heroImageAlt: 'Aplikacja MacDiskCleaner do czyszczenia Maca pokazująca zajęte miejsce i to, co można wyczyścić',
  whatIsTitle: 'Czym jest program do czyszczenia Maca?',
  whatIsText: 'To aplikacja, która znajduje pliki, których już nie potrzebujesz (pamięć podręczną, logi, duplikaty, duże zapomniane pliki, stare pobrane pliki i pozostałości po usuniętych aplikacjach), i usuwa je, by zwolnić miejsce. Dobra pokazuje dokładnie, co znalazła, przenosi pliki do Kosza, zamiast je wymazywać, i nigdy nie rusza plików systemowych.',
  cleansTitle: 'Co czyści MacDiskCleaner',
  cleansLead: 'Jedno skanowanie obejmuje miejsca, w których naprawdę znika miejsce na Macu.',
  cleans: [
    {
      title: 'Zbędne pliki i pamięć podręczna',
      text: 'Pamięć podręczna aplikacji, logi, raporty awarii i pliki tymczasowe, które zbierają się miesiącami zwykłego używania.',
    },
    {
      title: 'Duplikaty plików',
      text: 'Identyczne kopie znalezione przez porównanie zawartości, a nie tylko nazw, z oryginałem wskazanym do zachowania.',
    },
    {
      title: 'Duże i stare pliki',
      text: 'Pliki powyżej 100 MB i dawno nieotwierane, posortowane według rozmiaru, żeby największe zyski były na górze.',
    },
    {
      title: 'Bałagan w Pobranych',
      text: 'Stare instalatory (.dmg, .pkg), archiwa i zapomniane pobrane pliki, które można bezpiecznie przejrzeć i usunąć.',
    },
    {
      title: 'Pliki deweloperskie',
      text: 'Xcode DerivedData, pamięć podręczna symulatorów, node_modules, Cargo, Gradle i pakietów, z etykietą „bezpieczne” lub „najpierw sprawdź”.',
    },
    {
      title: 'Pozostałości aplikacji',
      text: 'Odinstaluj aplikacje razem z plikami pomocniczymi, pamięcią podręczną i preferencjami, które po sobie zostawiają.',
      pro: true,
    },
    {
      title: 'Ślady prywatności',
      text: 'Historia, pamięć podręczna i cookie przeglądarek oraz miniatury Szybkiego przeglądu.',
      pro: true,
    },
    {
      title: 'Autostart',
      text: 'Zobacz i usuń aplikacje, które uruchamiają się przy każdym logowaniu.',
      pro: true,
    },
    { title: 'Space Lens', text: 'Przeglądaj foldery według rozmiaru i sprawdź dokładnie, co zajmuje dysk.' },
  ],
  bestTitle: 'Jak wybrać najlepszy program do czyszczenia Maca',
  bestLead: 'Najlepszy program do czyszczenia Maca to taki, któremu możesz powierzyć swoje pliki. Sprawdź te pięć rzeczy, zanim cokolwiek zainstalujesz.',
  criteria: [
    {
      title: 'Pokazuje wszystko przed usunięciem',
      text: 'Powinieneś widzieć każdy plik, jego rozmiar i położenie, a nic nie powinno znikać automatycznie.',
    },
    {
      title: 'Używa Kosza',
      text: 'Pliki powinny trafiać najpierw do Kosza macOS, by pomyłkę dało się cofnąć poleceniem „Przywróć z Kosza”.',
    },
    {
      title: 'Trzyma się z dala od plików systemowych',
      text: 'Foldery systemowe, pęki kluczy i preferencje powinny być zablokowane, cokolwiek klikniesz.',
    },
    {
      title: 'Działa lokalnie',
      text: 'Nazwy i zawartość Twoich plików nigdy nie powinny być wysyłane do analizy.',
    },
    {
      title: 'Ma jasną cenę',
      text: 'Szukaj darmowej wersji, która naprawdę działa, i zrozumiałej ceny, a nie okresu próbnego zmieniającego się w roczną subskrypcję.',
    },
  ],
  compareTitle: 'MacDiskCleaner a inne programy do czyszczenia Maca',
  compareLead: 'Uczciwe spojrzenie na najczęściej porównywane aplikacje.',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX', 'DaisyDisk'],
  rows: [
    {
      label: 'Cena',
      values: ['Darmowa wersja + Pro za $12.99 raz', 'Subskrypcja (od ok. $39.95 rocznie)', 'Za darmo', '$9.99 raz'],
    },
    {
      label: 'Darmowa opcja',
      values: [
        'Pełne skanowanie + 2 GB czyszczenia, bez limitu czasu',
        '7 dni próbnych',
        'Całkowicie za darmo',
        'Wersja próbna skanuje, ale nie usuwa',
      ],
    },
    { label: 'Czyszczenie śmieci i pamięci podręcznej', values: [true, true, true, false] },
    { label: 'Wyszukiwanie duplikatów plików', values: [true, true, false, false] },
    { label: 'Wyszukiwanie dużych i starych plików', values: [true, true, false, 'Ręcznie, na mapie'] },
    { label: 'Deinstalator (usuwa pozostałości)', values: ['Pro', true, false, false] },
    { label: 'Czyszczenie deweloperskie (Xcode, node_modules…)', values: [true, 'Częściowo', false, false] },
    { label: 'Skanowanie w poszukiwaniu złośliwego oprogramowania', values: [false, true, false, false] },
  ],
  tableNote: 'Ceny konkurencji są orientacyjne i zależą od regionu oraz promocji. Aktualne ceny sprawdź na stronie producenta.',
  compareLinks: [
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Najlepsze programy do czyszczenia Maca w 2026' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner a CleanMyMac' },
    { href: '/vs/onyx', label: 'MacDiskCleaner a OnyX' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner a DaisyDisk' },
  ],
  freeTitle: 'Za darmo, bez limitu czasu',
  freeFeatures: [
    'Skanuj całego Maca, ile razy chcesz',
    'Zobacz każdy wynik, nic nie jest ukryte ani zamazane',
    'Wyczyść za darmo łącznie do 2 GB',
    'Bez konta, okresu próbnego i karty płatniczej',
  ],
  freeLink: 'Darmowe czyszczenie Maca: co zawiera',
  proTitle: 'Pro — $12.99 raz',
  proFeatures: [
    'Czyszczenie bez ograniczeń',
    'Deinstalator usuwający pozostałości',
    'Czyszczenie prywatności i menedżer autostartu',
    'Zaplanowane skanowanie i dożywotnie uaktualnienia',
  ],
  proLink: 'Zobacz cennik',
  howTitle: 'Wyczyść Maca w trzech krokach',
  steps: [
    {
      title: 'Skanuj',
      text: 'Wybierz szybkie lub głębokie skanowanie folderu domowego albo wskaż konkretne foldery.',
    },
    {
      title: 'Sprawdź',
      text: 'Wyniki są pogrupowane według typu, z rozmiarem i położeniem. Zaznacz, co chcesz usunąć.',
    },
    {
      title: 'Wyczyść',
      text: 'Zaznaczone pliki trafiają do Kosza, więc przywrócisz wszystko, dopóki go nie opróżnisz.',
    },
  ],
  duplicatesImageAlt: 'Wyszukiwanie duplikatów w MacDiskCleaner grupujące identyczne pliki',
  cleanupImageAlt: 'Ekran czyszczenia MacDiskCleaner z listą zbędnych plików i pamięci podręcznej do usunięcia',
  safetyTitle: 'Stworzony tak, by można mu było powierzyć pliki',
  safetyText: 'Każde czyszczenie trafia najpierw do Kosza. Foldery systemowe, pęki kluczy i preferencje są na sztywnej liście blokad sprawdzanej przed każdym usunięciem. Skanowanie działa w całości na Twoim Macu, a nazwy, ścieżki i zawartość plików nigdy nie są wysyłane.',
  safetyLink: 'Jak MacDiskCleaner dba o Twoje pliki',
  faq: [
    {
      q: 'Jaki jest najlepszy program do czyszczenia Maca?',
      a: 'To zależy od potrzeb. Do zwalniania miejsca bez subskrypcji MacDiskCleaner znajduje śmieci, duplikaty, duże pliki i dane deweloperskie za jednorazowe $12.99, z darmową wersją. CleanMyMac to najszerszy pakiet, ze skanowaniem złośliwego oprogramowania, ale głównie w rocznej subskrypcji. OnyX jest darmowy, lecz dla technicznych użytkowników, a DaisyDisk ($9.99) najlepiej nadaje się do wizualnego przeglądania dysku.',
    },
    {
      q: 'Czy potrzebuję programu do czyszczenia Maca?',
      a: 'Nie na co dzień, bo macOS sam zarządza większością plików tymczasowych. Program przydaje się, gdy kończy się miejsce albo chcesz szybko znaleźć duplikaty, duże zapomniane pliki, stare pobrane pliki i pozostałości po usuniętych aplikacjach, które trudno wytropić ręcznie.',
    },
    {
      q: 'Czy używanie programu do czyszczenia Maca jest bezpieczne?',
      a: 'Tak, jeśli pokazuje, co usunie, przenosi pliki do Kosza, zamiast je wymazywać, i blokuje pliki systemowe. MacDiskCleaner robi wszystkie trzy rzeczy: zatwierdzasz każde usunięcie, wszystko trafia najpierw do Kosza, a folderów systemowych, pęków kluczy i preferencji nie da się usunąć.',
    },
    {
      q: 'Czy istnieje darmowy program do czyszczenia Maca?',
      a: 'Tak. MacDiskCleaner pobierzesz i użyjesz do skanowania za darmo, bez limitu czasu, a łącznie do 2 GB wyczyścisz bezpłatnie. OnyX też jest darmowy, ale to zestaw narzędzi konserwacyjnych, a nie program prowadzący za rękę.',
    },
    {
      q: 'Czy macOS ma wbudowane narzędzie do czyszczenia?',
      a: 'Częściowo. Ustawienia systemowe → Ogólne → Miejsce proponują m.in. „Przechowuj w iCloud”, „Optymalizuj miejsce” i „Opróżniaj Kosz automatycznie” oraz pozwalają przejrzeć duże pliki w Dokumentach. Nie znajdą jednak duplikatów na całym Macu ani nie wyczyszczą pamięci podręcznej aplikacji i plików deweloperskich.',
    },
    {
      q: 'Czy czyszczenie przyspieszy mojego Maca?',
      a: 'Najbardziej pomaga, gdy dysk startowy jest prawie pełny, bo macOS potrzebuje wolnego miejsca na pamięć wirtualną, uaktualnienia i pamięć podręczną. Jeśli miejsca masz dużo, usuwanie plików nie przyspieszy Maca zauważalnie; zwykle więcej daje usunięcie zbędnych rzeczy otwieranych przy logowaniu.',
    },
    {
      q: 'Jakie Maki obsługuje MacDiskCleaner?',
      a: 'Każdego Maca z macOS 12 Monterey lub nowszym, z Apple Silicon (M1 i nowsze) lub Intel: MacBook Air, MacBook Pro, iMac, Mac mini, Mac Studio i Mac Pro.',
    },
    {
      q: 'Czy MacDiskCleaner to subskrypcja?',
      a: 'Nie. Pro to jedna płatność $12.99 z dożywotnimi uaktualnieniami i 30 dniami na zwrot. Jedna licencja aktywuje jednego Maca i możesz ją przenieść na nowego.',
    },
    {
      q: 'Czy MacDiskCleaner usuwa wirusy lub złośliwe oprogramowanie?',
      a: 'Nie. To program do czyszczenia dysku i nie ma skanera złośliwego oprogramowania. macOS ma własną wbudowaną ochronę (XProtect).',
    },
  ],
  guides: [
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Jak usunąć zbędne pliki z Maca' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Brakuje miejsca na Macu? Oto rozwiązanie' },
    { href: '/clear-system-data-mac', label: 'Jak wyczyścić Dane systemowe na Macu' },
    {
      href: '/blog/best-free-mac-cleaner-apps-2026',
      label: 'Najlepsze darmowe programy do czyszczenia Maca w 2026',
    },
  ],
  ctaTitle: 'Wypróbuj czyszczenie Maca za darmo',
  ctaText: 'Pobierz, przeskanuj i zobacz dokładnie, co można wyczyścić, bez zakładania konta.',
}
