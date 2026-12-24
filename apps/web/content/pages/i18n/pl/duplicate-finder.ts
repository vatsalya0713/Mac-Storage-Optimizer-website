import type { ToolCopy } from '@/content/pages/tools/types'

export const duplicateFinderCopy: ToolCopy = {
  metaTitle: 'Duplikaty plików na Macu: znajdź i usuń kopie | MacDiskCleaner',
  metaDescription: 'Znajdź duplikaty plików na Macu, porównując zawartość, a nie tylko nazwy. Jedna kopia zawsze zostaje, reszta trafia do Kosza. Skanowanie za darmo.',
  keywords: [
    'wyszukiwanie duplikatów mac',
    'jak znaleźć duplikaty plików mac',
    'usuwanie duplikatów mac',
    'usuń zduplikowane pliki mac',
    'darmowy program do duplikatów mac',
    'czyszczenie duplikatów mac',
    'duplikaty zdjęć i plików mac',
  ],
  breadcrumb: 'Wyszukiwanie duplikatów',
  h1: 'Znajdź duplikaty plików na Macu',
  h1Accent: 'i zostaw tylko jedną kopię.',
  lead: 'MacDiskCleaner porównuje zawartość plików, by znaleźć identyczne kopie w dowolnym miejscu Maca (pobrane pliki, dokumenty, zdjęcia, filmy i archiwa), i wskazuje najlepszą do zachowania, więc usuwasz tylko nadmiar.',
  heroPoints: ['Porównywanie zawartości', 'Jedna kopia zawsze zostaje', 'Darmowe skanowanie', 'Najpierw do Kosza'],
  imageAlt: 'Wyszukiwanie duplikatów w MacDiskCleaner grupujące identyczne pliki z oznaczoną kopią do zachowania',
  whatIsTitle: 'Czym jest program do wyszukiwania duplikatów?',
  whatIsText: 'Szuka plików o dokładnie tej samej zawartości, nawet jeśli mają inne nazwy lub foldery, i grupuje je, by można było usunąć nadmiarowe kopie. Porównywanie zawartości, a nie samej nazwy czy rozmiaru, sprawia, że dwa różne pliki nigdy nie zostaną uznane za takie same.',
  featuresTitle: 'Duplikaty pod kontrolą',
  featuresLead: 'Zaprojektowany, by chronić potrzebną kopię.',
  features: [
    {
      title: 'Dopasowanie zawartości',
      text: 'Pliki są porównywane za pomocą odcisku zawartości, więc podobne pliki o tej samej nazwie nigdy nie trafiają na listę.',
    },
    {
      title: 'Zachowaj właściwą kopię',
      text: 'W każdej grupie jedna kopia ma oznaczenie Keep (zachowaj) i nie da się jej zaznaczyć, więc nie usuniesz przypadkiem wszystkich.',
    },
    {
      title: 'Zobacz, ile odzyskasz',
      text: 'Każda grupa pokazuje, ile miejsca zwolni usunięcie nadmiarowych kopii, więc wiesz, gdzie się opłaca.',
    },
    {
      title: 'Dowolny typ pliku',
      text: 'Zdjęcia, filmy, muzyka, pliki PDF, instalatory i archiwa, w dowolnym miejscu skanowanych folderów.',
    },
    { title: 'Otwórz lub pokaż', text: 'Otwórz dowolną kopię albo pokaż ją w Finderze, zanim zdecydujesz.' },
    {
      title: 'Najpierw Kosz',
      text: 'Nadmiarowe kopie trafiają do Kosza, więc wszystko da się przywrócić, dopóki go nie opróżnisz.',
    },
  ],
  stepsTitle: 'Usuń duplikaty w trzech krokach',
  steps: [
    { title: 'Skanuj', text: 'Przeskanuj folder domowy albo wybierz foldery do sprawdzenia.' },
    {
      title: 'Przejrzyj grupy',
      text: 'Każda grupa pokazuje wszystkie kopie, ich położenie i tę, która zostanie.',
    },
    { title: 'Usuń nadmiar', text: 'Przenieś zbędne kopie do Kosza i odzyskaj miejsce.' },
  ],
  compareTitle: 'MacDiskCleaner a inne programy do duplikatów',
  compareLead: 'Jak najczęściej porównywane aplikacje radzą sobie z duplikatami.',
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
    { label: 'Wyszukiwanie duplikatów plików', values: [true, true, false, false] },
    { label: 'Wyszukiwanie dużych i starych plików', values: [true, true, false, 'Ręcznie, na mapie'] },
    { label: 'Czyszczenie śmieci i pamięci podręcznej', values: [true, true, true, false] },
    { label: 'Czyszczenie deweloperskie (Xcode, node_modules…)', values: [true, 'Częściowo', false, false] },
  ],
  faq: [
    {
      q: 'Jak znaleźć duplikaty plików na Macu?',
      a: 'macOS nie ma wbudowanego wyszukiwania duplikatów plików (Zdjęcia scalają tylko duplikaty w swojej bibliotece). Najszybciej użyć programu takiego jak MacDiskCleaner, który porównuje zawartość plików w wybranych folderach i grupuje kopie.',
    },
    {
      q: 'Czy usuwanie duplikatów jest bezpieczne?',
      a: 'Tak, o ile jedna kopia zostaje, a pliki są naprawdę identyczne. MacDiskCleaner grupuje tylko pliki o tej samej zawartości, zawsze zostawia jedną kopię, a resztę przenosi do Kosza, więc można je przywrócić.',
    },
    {
      q: 'Czy jest darmowy program do duplikatów na Maca?',
      a: 'Tak. MacDiskCleaner znajduje duplikaty za darmo i bez limitu czasu, a bezpłatnie usuniesz łącznie do 2 GB. Pro ($12.99 jednorazowo) znosi ten limit.',
    },
    {
      q: 'Czy znajduje zduplikowane zdjęcia?',
      a: 'Znajduje identyczne pliki zdjęć i filmów w Twoich folderach. Dla zdjęć w aplikacji Zdjęcia użyj jej albumu Duplikaty, który bezpiecznie scala je w bibliotece.',
    },
    {
      q: 'Która kopia zostaje?',
      a: 'MacDiskCleaner proponuje kopię do zachowania, zwykle tę w najsensowniejszym miejscu, np. w Dokumentach zamiast w Pobranych, a Ty wybierasz, które z pozostałych usunąć.',
    },
    {
      q: 'Czy pliki o tej samej nazwie to duplikaty?',
      a: 'Nie. Dwa pliki trafiają do grupy tylko wtedy, gdy mają identyczną zawartość. Pliki o tej samej nazwie, ale innej zawartości, pozostają nietknięte.',
    },
  ],
  related: [
    { href: '/blog/find-duplicate-files-mac', label: 'Jak znaleźć duplikaty plików na MacBooku' },
    { href: '/blog/duplicate-photos-mac', label: 'Jak usunąć zduplikowane zdjęcia na Macu' },
    { href: '/large-file-finder-mac', label: 'Znajdź duże pliki na Macu' },
    { href: '/disk-space-analyzer-mac', label: 'Analiza miejsca na dysku Maca' },
    { href: '/mac-cleaner', label: 'Aplikacja do czyszczenia Maca' },
  ],
  ctaTitle: 'Znajdź kopie, których nie potrzebujesz',
  ctaText: 'Pobierz za darmo, przeskanuj Maca i zobacz, ile miejsca zajmują duplikaty.',
}
