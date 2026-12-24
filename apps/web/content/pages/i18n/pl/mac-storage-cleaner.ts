import type { ToolCopy } from '@/content/pages/tools/types'

export const macStorageCleanerCopy: ToolCopy = {
  metaTitle: 'Czyszczenie dysku Maca i MacBooka: zwolnij miejsce | MacDiskCleaner',
  metaDescription: 'Darmowe czyszczenie dysku na MacBooka Air, Pro i iMaca: znajdź pamięć podręczną, duplikaty, duże pliki i stare backupy, a potem bezpiecznie przenieś je do Kosza.',
  keywords: [
    'czyszczenie dysku mac',
    'czyszczenie dysku macbook',
    'darmowe czyszczenie dysku mac',
    'darmowe czyszczenie dysku macbook',
    'aplikacja do czyszczenia dysku mac',
    'program do czyszczenia dysku mac',
    'jak wyczyścić dysk mac',
    'jak zwolnić miejsce na macbooku',
    'czyszczenie dysku macbook air',
    'czyszczenie dysku macbook pro',
  ],
  breadcrumb: 'Czyszczenie dysku Maca',
  h1: 'Czyszczenie dysku Maca,',
  h1Accent: 'które pokazuje wszystko, zanim wyczyści.',
  lead: 'MacDiskCleaner skanuje MacBooka, iMaca lub Maca mini i pokazuje dokładnie, co zapełnia dysk: pamięć podręczną aplikacji, stare pobrane pliki, duplikaty, zapomniane backupy iPhone’a, załączniki Poczty i pliki powyżej 1 GB. Ty wybierasz, co usunąć, a każda rzecz trafia do Kosza, więc możesz ją przywrócić.',
  heroPoints: ['Darmowe pobranie', 'Nieograniczone skanowanie', 'Najpierw Kosz, można cofnąć', 'Bez subskrypcji'],
  imageAlt: 'MacDiskCleaner pokazujący pamięć podręczną, duplikaty i duże pliki do wyczyszczenia na MacBooku',
  stats: [
    { value: '2 GB', label: 'darmowego czyszczenia, bez limitu czasu' },
    { value: '$12.99', label: 'Pro raz, bez subskrypcji' },
    { value: 'macOS 12+', label: 'od Monterey po najnowszy macOS' },
    { value: 'M1+ i Intel', label: 'jedna uniwersalna aplikacja' },
  ],
  whatIsTitle: 'Czym jest program do czyszczenia dysku Maca?',
  whatIsText: 'To aplikacja, która znajduje na dysku Maca pliki, których już nie potrzebujesz (pamięć podręczną, logi, stare pobrane pliki, duplikaty, duże zapomniane pliki i stare backupy urządzeń), i usuwa je, by zwolnić miejsce. Bezpieczna najpierw pokazuje każdą pozycję, nigdy nie rusza plików systemowych macOS i przenosi wybrane rzeczy do Kosza, zamiast usuwać je od razu. MacDiskCleaner robi to wszystko, a skanowanie jest zawsze darmowe.',
  featuresTitle: 'Wszystko, co powinien robić program do czyszczenia MacBooka',
  featuresLead: 'Jedno skanowanie, każde miejsce, w którym chowają się gigabajty, i nic nie znika bez Twojej zgody.',
  features: [
    {
      title: 'Czyszczenie śmieci i pamięci podręcznej',
      text: 'Pamięć podręczna aplikacji, logi i pliki tymczasowe, które odtwarzają się w razie potrzeby, pogrupowane tak, by było widać, co trzyma każda aplikacja.',
    },
    {
      title: 'Wyszukiwanie duplikatów plików',
      text: 'Porównuje zawartość plików, a nie tylko nazwy, i zawsze zostawia jedną kopię każdego pliku.',
    },
    {
      title: 'Duże i stare pliki',
      text: 'Pliki powyżej 100 MB, 500 MB, 1 GB lub 5 GB oraz nieotwierane od miesięcy. Usuwanie dużych plików jest w Pro.',
      pro: true,
    },
    { title: 'Mapa Space Lens', text: 'Kolorowa mapa folderów, na której od razu widać, co zajmuje najwięcej.' },
    {
      title: 'Backupy iPhone’a i załączniki Poczty',
      text: 'Znajduje stare backupy iPhone’a i iPada oraz załączniki zapisane przez Pocztę, dwa z największych ukrytych pożeraczy miejsca na MacBooku.',
    },
    {
      title: 'Auto-Clean (automatyczne czyszczenie)',
      text: 'Przenosi do Kosza pamięć podręczną, logi i stare pliki tymczasowe co 7 dni lub co miesiąc. W darmowej wersji w ramach 2 GB.',
    },
    {
      title: 'Czyszczenie deweloperskie',
      text: 'Xcode DerivedData, node_modules i foldery kompilacji z etykietą Safe to rebuild (można odbudować) lub Review first (najpierw sprawdź).',
      pro: true,
    },
    {
      title: 'Alert o miejscu na dysku',
      text: 'Powiadomienie, gdy dysk startowy jest prawie pełny, zanim macOS zacznie narzekać.',
    },
    {
      title: 'Znajdź dowolny plik zwykłymi słowami',
      text: 'Wpisz „wideo powyżej 1 GB starsze niż 6 miesięcy” i masz listę. Za darmo.',
    },
  ],
  highlights: {
    title: 'Gdzie chowa się miejsce na typowym MacBooku',
    lead: 'Rozmiary bardzo się różnią między Makami. To typowe zakresy, jakie widujemy, a skanowanie pokaże Twoje prawdziwe liczby.',
    items: [
      {
        title: 'Pamięć podręczna aplikacji',
        size: 'Często 2–10 GB',
        text: 'Przeglądarki, Spotify, Slack, aplikacje Adobe i gry trzymają pamięć podręczną, która rośnie miesiącami. Można ją bezpiecznie usunąć; aplikacje odtworzą, co trzeba.',
      },
      {
        title: 'Folder Pobrane',
        size: 'Często 5–30 GB',
        text: 'Instalatory, pliki ZIP, filmy i pliki PDF otwarte raz i nigdy nieprzeniesione.',
      },
      {
        title: 'Backupy iPhone’a i iPada',
        size: 'Nawet dziesiątki GB',
        text: 'Każdy lokalny backup starego telefonu zostaje na Macu, dopóki go nie usuniesz.',
      },
      {
        title: 'Duplikaty plików',
        size: 'Często 1–15 GB',
        text: 'Te same zdjęcia, filmy i dokumenty zapisane dwa razy w różnych folderach.',
      },
      {
        title: 'Duże i zapomniane pliki',
        size: 'Pliki powyżej 1 GB',
        text: 'Stare nagrania ekranu, obrazy dysków i wyeksportowane projekty, których już nie potrzebujesz.',
      },
      {
        title: 'Dane deweloperskie i AI',
        size: 'Nawet 20–100 GB',
        text: 'Dane Xcode, node_modules, symulatory i pobrane modele AI na Macach używanych do programowania.',
      },
    ],
  },
  stepsTitle: 'Wyczyść dysk Maca w trzech krokach',
  steps: [
    {
      title: 'Skanuj',
      text: 'Otwórz MacDiskCleaner i kliknij Scan (Skanuj). Odczytuje dysk na miejscu i niczego nie wysyła.',
    },
    {
      title: 'Sprawdź',
      text: 'Każda pozycja ma rozmiar, położenie i powód, dla którego ją znaleziono. Zaznacz, co ma zniknąć.',
    },
    { title: 'Wyczyść', text: 'Zaznaczone pliki trafiają do Kosza. Zmiana zdania? Przywróć je z Kosza.' },
  ],
  guide: {
    title: 'Czyszczenie dysku Maca: jak bezpiecznie zwolnić miejsce na MacBooku',
    lead: 'Większość problemów z miejscem na Macu bierze się z kilku folderów. Oto co naprawdę zajmuje dysk, co można bezpiecznie usunąć i jak wybrać program godny zaufania.',
    sections: [
      {
        h: 'Dlaczego dysk MacBooka tak szybko się zapełnia',
        p: [
          'Wiele modeli MacBook Air i MacBook Pro ma 256 GB lub 512 GB, a sam macOS z uaktualnieniami zabiera sporą część. Reszta zapełnia się po cichu: aplikacje trzymają pamięć podręczną, Wiadomości i Poczta zapisują każdy załącznik, Zdjęcia trzymają oryginały, a każdy lokalny backup iPhone’a może być tak duży jak sam telefon.',
          'macOS potrzebuje wolnego miejsca do pracy. Używa dysku na plik wymiany, uaktualnienia i pliki tymczasowe, więc prawie pełny dysk oznacza nie tylko ciasnotę, ale i wolnego Maca.',
        ],
      },
      {
        h: 'Co program powinien usuwać, a co zostawić w spokoju',
        p: ['Dobry program celuje w pliki, które można bezpiecznie usunąć lub których wyraźnie już nie potrzebujesz:'],
        list: [
          'Pamięć podręczna i logi, które aplikacje odtwarzają same',
          'Zduplikowane kopie tego samego pliku, z zachowaniem jednej',
          'Stare pobrane pliki, instalatory i obrazy dysków',
          'Stare backupy iPhone’a i iPada, których już nie potrzebujesz',
          'Duże pliki nieotwierane od miesięcy, po sprawdzeniu przez Ciebie',
        ],
        after: [
          'Nigdy nie powinien usuwać plików systemowych macOS, dokumentów bez pytania ani niczego w bibliotece Zdjęć. MacDiskCleaner pomija chronione foldery systemowe i wszystko, co czyścisz, przenosi najpierw do Kosza.',
        ],
      },
      {
        h: 'Program do czyszczenia a wbudowane ustawienia Miejsce',
        p: [
          'macOS ma stronę Miejsce w Ustawieniach systemowych (Ogólne → Miejsce) ze wskazówkami typu „Przechowuj w iCloud” i „Opróżniaj Kosz automatycznie”. To dobry początek, ale nie znajdzie duplikatów, nie pokaże pamięci podręcznej poszczególnych aplikacji ani zapomnianych dużych plików rozsianych po folderach. Program do czyszczenia dodaje te szczegóły, a MacDiskCleaner objaśnia też każdą pozycję, zanim ją usuniesz.',
        ],
      },
      {
        h: 'Czyszczenie dysku czy pamięci?',
        p: [
          'Dysk to miejsce, gdzie leżą pliki. Pamięć (RAM) to to, czego teraz używają otwarte aplikacje. Czyszczenie dysku zwalnia miejsce; czyszczenie pamięci pokazuje, co zużywa RAM, i pomaga zamknąć ciężkie aplikacje. MacDiskCleaner robi jedno i drugie: czyści dysk, jak opisano tutaj, i ma darmowy monitor pamięci na pasku menu.',
        ],
      },
      {
        h: 'Jak wybrać bezpieczny program do czyszczenia MacBooka',
        p: ['Zanim zainstalujesz jakikolwiek program, sprawdź te punkty:'],
        list: [
          'Podpisany i poświadczony przez Apple, więc macOS otwiera go bez ostrzeżeń',
          'Pokazuje każdy plik przed usunięciem, bez chowania wyników za opłatą',
          'Przenosi pliki do Kosza, zamiast usuwać je od razu',
          'Skanuje na Twoim Macu i nie wysyła plików ani ich nazw',
          'Jasna cena: darmowa wersja lub jednorazowa kwota widoczna od razu',
        ],
      },
      {
        h: 'Ile wolnego miejsca powinien mieć MacBook?',
        p: [
          'Zostaw wolne co najmniej 10–15% dysku, czyli około 20 GB na MacBooku z 256 GB. Poniżej tego uaktualnienia macOS mogą się nie udać, a wymiana pamięci wszystko spowalnia. MacDiskCleaner może ostrzec, gdy dysk jest prawie pełny, a Auto-Clean nie pozwala pamięci podręcznej znów się nagromadzić.',
        ],
      },
    ],
    ctaTitle: 'Sprawdź, co zapełnia Twojego Maca',
    ctaText: 'Skanowanie jest darmowe i pokazuje każdy plik, zanim cokolwiek zniknie.',
  },
  compareTitle: 'MacDiskCleaner a inne programy do czyszczenia dysku Maca',
  compareLead: 'Jak wypadają najczęściej porównywane programy do czyszczenia dysku.',
  rows: [
    {
      label: 'Cena',
      values: ['Darmowa wersja + Pro za $12.99 raz', 'Subskrypcja (od ok. $39.95 rocznie)', 'Za darmo', '$9.99 raz'],
    },
    { label: 'Czyszczenie śmieci i pamięci podręcznej', values: [true, true, true, false] },
    { label: 'Wyszukiwanie duplikatów plików', values: [true, true, false, false] },
    { label: 'Wyszukiwanie dużych i starych plików', values: [true, true, false, 'Ręcznie, na mapie'] },
    { label: 'Wizualna mapa folderów', values: [true, true, false, true] },
    { label: 'Bez subskrypcji', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Jaki jest najlepszy program do czyszczenia dysku na Maca?',
      a: 'Taki, który pokazuje każdy plik przed usunięciem, przenosi pliki do Kosza, pomija pliki systemowe i ma jasną cenę. MacDiskCleaner spełnia to wszystko, z darmową wersją i Pro za jednorazowe $12.99. CleanMyMac to szerszy płatny pakiet, DaisyDisk to wizualna mapa dysku, a OnyX to darmowe narzędzie konserwacyjne.',
    },
    {
      q: 'Czy jest darmowy program do czyszczenia dysku na MacBooka?',
      a: 'Tak. MacDiskCleaner pobierzesz za darmo: skanowanie jest nieograniczone, a bezpłatnie wyczyścisz łącznie do 2 GB, bez konta i okresu próbnego. Pro, $12.99 raz, znosi limit i dodaje usuwanie dużych plików, czyszczenie deweloperskie i deinstalator.',
    },
    {
      q: 'Czy program do czyszczenia dysku na Macu jest bezpieczny?',
      a: 'Tak, gdy pokazuje każdą pozycję i przenosi pliki do Kosza. MacDiskCleaner nigdy nie rusza folderów systemowych macOS, wyjaśnia, dlaczego znalazł każdy plik, a wszystko, co wyczyścisz, da się przywrócić z Kosza.',
    },
    {
      q: 'Ile miejsca mogę zwolnić na MacBooku?',
      a: 'To zależy od sposobu używania. Wiele MacBooków zwalnia 10–30 GB z pamięci podręcznej, pobranych plików, duplikatów i starych backupów iPhone’a, a Maki do programowania lub wideo często dużo więcej. Skanowanie pokaże dokładne liczby przed czyszczeniem.',
    },
    {
      q: 'Czy działa na MacBooku Air i Pro z M1 lub nowszym?',
      a: 'Tak. MacDiskCleaner to jedna uniwersalna aplikacja z natywnym kodem dla Apple Silicon i Intel, na macOS 12 Monterey lub nowszym, na MacBooku Air, MacBooku Pro, iMacu, Macu mini i Macu Studio.',
    },
    {
      q: 'Czym różni się czyszczenie dysku od czyszczenia pamięci?',
      a: 'Czyszczenie dysku zwalnia miejsce tam, gdzie zapisane są pliki. Czyszczenie pamięci dotyczy RAM, czyli pamięci używanej przez otwarte aplikacje. MacDiskCleaner ma jedno i drugie: czyszczenie dysku i darmowy monitor pamięci na pasku menu.',
    },
    {
      q: 'Dlaczego Dane systemowe są tak duże na moim Macu?',
      a: 'Dane systemowe obejmują pamięć podręczną, logi, migawki Time Machine, backupy iPhone’a i dane aplikacji. Program do czyszczenia może usunąć pamięć podręczną, logi i backupy; migawki kurczą się same, gdy macOS potrzebuje miejsca. Nasz poradnik o Danych systemowych wyjaśnia każdą część.',
    },
    {
      q: 'Czy potrzebuję czyszczenia dysku, jeśli używam iCloud?',
      a: 'Często tak. iCloud może trzymać pliki tylko w chmurze, ale pamięć podręczna, pobrane pliki, duplikaty, backupy iPhone’a i dane aplikacji nadal zostają na Macu. Program je znajdzie, iCloud nie.',
    },
  ],
  related: [
    { href: '/blog/macbook-storage-cleaner', label: 'Czyszczenie dysku MacBooka: poradnik krok po kroku' },
    { href: '/mac-memory-cleaner', label: 'Czyszczenie pamięci Maca' },
    { href: '/disk-space-analyzer-mac', label: 'Analiza miejsca na dysku Maca' },
    { href: '/clear-system-data-mac', label: 'Wyczyść Dane systemowe na Macu' },
    { href: '/large-file-finder-mac', label: 'Wyszukiwanie dużych plików na Macu' },
    { href: '/duplicate-file-finder-mac', label: 'Wyszukiwanie duplikatów na Macu' },
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Najlepsze programy do czyszczenia Maca w 2026' },
    { href: '/blog/is-256gb-enough-macbook', label: 'Czy 256 GB wystarczy na MacBooka?' },
  ],
  ctaTitle: 'Zwolnij miejsce na Macu jeszcze dziś',
  ctaText: 'Pobierz darmowy program do czyszczenia dysku, przeskanuj Maca w kilka minut i zobacz każdy plik, zanim cokolwiek zniknie.',
}
