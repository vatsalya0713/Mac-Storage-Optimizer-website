import type { ToolCopy } from '@/content/pages/tools/types'

export const diskAnalyzerCopy: ToolCopy = {
  metaTitle: 'Analiza dysku na Macu: sprawdź, co zajmuje miejsce | MacDiskCleaner',
  metaDescription: 'Darmowa analiza dysku na Macu: zobacz, co zajmuje miejsce, jako kolorową mapę folderów, szybko znajdź duże pliki i bezpiecznie je usuń.',
  keywords: [
    'analiza dysku mac',
    'analizator dysku macbook',
    'analiza pamięci masowej mac',
    'analizator miejsca na dysku mac',
    'zajętość dysku mac',
    'co zajmuje miejsce na macu',
    'mapa dysku mac',
    'program do analizy dysku mac',
    'darmowy analizator dysku mac',
  ],
  breadcrumb: 'Analiza miejsca na dysku',
  h1: 'Zobacz dokładnie, co',
  h1Accent: 'zajmuje miejsce na Macu.',
  lead: 'MacDiskCleaner pokazuje dysk jako kolorowe bloki o wielkości odpowiadającej zajętemu miejscu. Znajdź największe foldery w kilka sekund, wejdź głębiej i usuń zbędne rzeczy prosto z mapy.',
  heroPoints: ['Darmowe skanowanie', 'Wizualna mapa folderów', 'Usuwanie z mapy', 'Apple Silicon i Intel'],
  imageAlt: 'Analiza dysku w MacDiskCleaner pokazująca zajęte miejsce na Macu według kategorii',
  whatIsTitle: 'Czym jest analizator dysku na Maca?',
  whatIsText: 'Analizator dysku skanuje dysk i pokazuje, ile miejsca zajmuje każdy folder i plik, więc od razu widać, co zapełnia Maca. W przeciwieństwie do ekranu Miejsce w Ustawieniach systemowych pokazuje prawdziwe foldery, w tym ukrytą pamięć podręczną i duże elementy „Danych systemowych”, a nie tylko ogólne kategorie.',
  featuresTitle: 'Wszystko, czego trzeba, by zrozumieć swój dysk',
  featuresLead: 'Od szybkiego przeglądu po ten jeden plik, który pożera 40 GB.',
  features: [
    {
      title: 'Mapa Space Lens',
      text: 'Każdy folder to blok o wielkości odpowiadającej zajętemu miejscu. Kliknij, by powiększyć, wróć jednym kliknięciem.',
    },
    {
      title: 'Miejsce według kategorii',
      text: 'Aplikacje, dokumenty, zdjęcia, pliki deweloperskie, pamięć podręczna i Dane systemowe, każde z prawdziwym rozmiarem.',
    },
    {
      title: 'Wyszukiwanie dużych plików',
      text: 'Pliki powyżej 100 MB, 500 MB, 1 GB lub 5 GB, od największego.',
    },
    {
      title: 'Wyszukiwanie zwykłymi słowami',
      text: 'Wpisz „wideo powyżej 1 GB starsze niż 6 miesięcy” i po chwili masz pasujące pliki.',
    },
    {
      title: 'Usuwanie z mapy',
      text: 'Kliknij blok prawym przyciskiem, by pokazać go w Finderze lub po potwierdzeniu przenieść do Kosza.',
    },
    {
      title: 'Aktywność dysku na żywo',
      text: 'W monitorze zobaczysz na żywo prędkość odczytu i zapisu oraz zmiany wolnego miejsca.',
    },
  ],
  stepsTitle: 'Sprawdź, co zajmuje dysk, w trzech krokach',
  steps: [
    { title: 'Skanuj', text: 'Otwórz MacDiskCleaner i przeskanuj dysk startowy lub dowolny folder.' },
    {
      title: 'Odkrywaj',
      text: 'Spójrz na największe bloki w Space Lens albo posortuj listę według rozmiaru, by zobaczyć, gdzie znika miejsce.',
    },
    {
      title: 'Zwolnij miejsce',
      text: 'Przenieś zbędne rzeczy do Kosza. Wszystko da się przywrócić, dopóki go nie opróżnisz.',
    },
  ],
  compareTitle: 'MacDiskCleaner a inne analizatory dysku',
  compareLead: 'Jak najczęściej porównywane aplikacje radzą sobie z analizą dysku.',
  rows: [
    {
      label: 'Cena',
      values: ['Darmowa wersja + Pro za $12.99 raz', 'Subskrypcja (od ok. $39.95 rocznie)', 'Za darmo', '$9.99 raz'],
    },
    { label: 'Wizualna mapa folderów', values: [true, true, false, true] },
    { label: 'Usuwanie z mapy', values: [true, true, false, true] },
    { label: 'Wyszukiwanie dużych i starych plików', values: [true, true, false, 'Ręcznie, na mapie'] },
    { label: 'Wyszukiwanie duplikatów plików', values: [true, true, false, false] },
    { label: 'Czyszczenie śmieci i pamięci podręcznej', values: [true, true, true, false] },
  ],
  faq: [
    {
      q: 'Jak sprawdzić, co zajmuje miejsce na Macu?',
      a: 'Otwórz menu Apple → Ustawienia systemowe → Ogólne → Miejsce, by zobaczyć podsumowanie według kategorii. Do podglądu folder po folderze użyj analizatora dysku, np. MacDiskCleaner: pokazuje każdy folder według rozmiaru, więc od razu widzisz największe i możesz je otworzyć, by znaleźć pliki.',
    },
    {
      q: 'Jaki jest najlepszy analizator dysku na Maca?',
      a: 'Wybierz taki, który pokazuje prawdziwe foldery i pozwala bezpiecznie działać. MacDiskCleaner łączy wizualną mapę z usuwaniem dużych plików, duplikatów i śmieci; skanowanie jest darmowe, a czyszczenie bez limitu kosztuje $12.99 raz. DaisyDisk to znany analizator z samą mapą, a CleanMyMac ma podobną mapę w subskrypcji.',
    },
    {
      q: 'Czy jest darmowy analizator dysku na Maca?',
      a: 'Tak. MacDiskCleaner pobierzesz i użyjesz do skanowania za darmo, bez limitu czasu, a mapa, wyszukiwanie i lista dużych plików też są darmowe. Możesz także bezpłatnie wyczyścić łącznie do 2 GB.',
    },
    {
      q: 'Dlaczego Dane systemowe są tak duże na moim Macu?',
      a: 'Dane systemowe obejmują pamięć podręczną, logi, lokalne migawki Time Machine, backupy iPhone’a i pliki pomocnicze aplikacji. Analizator pokazuje, które z tych folderów są duże. Nasz poradnik o Danych systemowych wyjaśnia, co można bezpiecznie usunąć.',
    },
    {
      q: 'Czy analizator dysku sam usuwa pliki?',
      a: 'Nie. MacDiskCleaner nigdy niczego nie usuwa sam. Wybierasz, co usunąć, a rzeczy trafiają najpierw do Kosza, więc możesz je przywrócić.',
    },
    {
      q: 'Czy działa z dyskami zewnętrznymi?',
      a: 'Tak. Możesz skanować dowolny folder lub podłączony dysk, do którego macOS da aplikacji dostęp. Aby uzyskać pełne wyniki z folderu domowego, zezwól na pełny dostęp do dysku, gdy pojawi się prośba.',
    },
  ],
  related: [
    { href: '/mac-storage-cleaner', label: 'Czyszczenie dysku Maca' },
    { href: '/large-file-finder-mac', label: 'Znajdź duże pliki na Macu' },
    { href: '/clear-system-data-mac', label: 'Jak wyczyścić Dane systemowe na Macu' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Brakuje miejsca na Macu? Oto rozwiązanie' },
    { href: '/mac-optimizer', label: 'Optymalizacja dysku Maca' },
  ],
  ctaTitle: 'Zobacz, co zapełnia Maca',
  ctaText: 'Pobierz za darmo, przeskanuj dysk i zobacz każdy folder według rozmiaru, bez zakładania konta.',
}
