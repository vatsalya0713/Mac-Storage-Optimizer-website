import type { ToolCopy } from '@/content/pages/tools/types'

export const largeFileFinderCopy: ToolCopy = {
  metaTitle: 'Duże pliki na Macu: szybkie wyszukiwanie | MacDiskCleaner',
  metaDescription: 'Znajdź największe pliki na Macu w kilka sekund: filtruj od 100 MB, 500 MB, 1 GB lub 5 GB, wyłap stare, nieotwierane pliki i bezpiecznie przenieś je do Kosza.',
  keywords: [
    'wyszukiwanie dużych plików mac',
    'jak znaleźć duże pliki mac',
    'duże pliki na macu',
    'największe pliki na macu',
    'wyszukiwanie plików według rozmiaru mac',
    'usuwanie dużych plików mac',
    'stare pliki mac',
  ],
  breadcrumb: 'Wyszukiwanie dużych plików',
  h1: 'Znajdź największe pliki',
  h1Accent: 'ukryte na Twoim Macu.',
  lead: 'Maca zapełniają zwykle stare filmy, obrazy dysków, archiwa i zapomniane pobrane pliki. MacDiskCleaner pokazuje każdy duży plik według rozmiaru oraz pliki nieotwierane od miesięcy, więc gigabajty zwolnisz kilkoma kliknięciami.',
  heroPoints: ['Darmowe skanowanie', 'Filtry rozmiaru do 5 GB', 'Wyszukiwanie starych plików', 'Najpierw do Kosza'],
  imageAlt: 'Wyszukiwanie dużych plików w MacDiskCleaner z listą największych plików na Macu',
  whatIsTitle: 'Czym jest wyszukiwanie dużych plików?',
  whatIsText: 'Skanuje Maca i pokazuje pliki większe od wybranego rozmiaru, od największego, wraz z położeniem. Garść dużych plików często zajmuje więcej niż tysiące małych, więc to najszybszy sposób na zwolnienie miejsca.',
  featuresTitle: 'Duże pliki w kilka sekund',
  featuresLead: 'Najpierw zobacz pliki, które warto usunąć.',
  features: [
    { title: 'Filtry rozmiaru', text: 'Pokaż pliki powyżej 100 MB, 500 MB, 1 GB lub 5 GB, od największego.' },
    { title: 'Stare pliki', text: 'Pliki od dawna nieotwierane, od 30 dni do 1 roku, do wyboru.' },
    {
      title: 'Wyszukiwanie zwykłymi słowami',
      text: 'Wpisz „wideo powyżej 2 GB” albo „pliki zip starsze niż rok” i od razu masz listę.',
    },
    {
      title: 'Mapa Space Lens',
      text: 'Zobacz, gdzie w folderach leżą duże pliki, jako kolorową mapę według zajętego miejsca.',
    },
    { title: 'Otwórz lub pokaż', text: 'Otwórz plik albo pokaż go w Finderze, zanim zdecydujesz o usunięciu.' },
    {
      title: 'Najpierw Kosz',
      text: 'Usunięte pliki trafiają do Kosza, więc wszystko da się przywrócić, dopóki go nie opróżnisz.',
    },
  ],
  stepsTitle: 'Znajdź i usuń duże pliki w trzech krokach',
  steps: [
    { title: 'Skanuj', text: 'Przeskanuj folder domowy lub wybrany folder.' },
    {
      title: 'Filtruj',
      text: 'Wybierz rozmiar i zobacz największe pliki na górze albo przejdź do Old Files (Stare pliki).',
    },
    { title: 'Usuń', text: 'Przenieś zbędne rzeczy do Kosza i odzyskaj miejsce.' },
  ],
  compareTitle: 'MacDiskCleaner a inne sposoby na duże pliki',
  compareLead: 'Jak duże pliki znajdują najczęściej porównywane aplikacje.',
  rows: [
    {
      label: 'Cena',
      values: ['Darmowa wersja + Pro za $12.99 raz', 'Subskrypcja (od ok. $39.95 rocznie)', 'Za darmo', '$9.99 raz'],
    },
    { label: 'Wyszukiwanie dużych i starych plików', values: [true, true, false, 'Ręcznie, na mapie'] },
    { label: 'Wizualna mapa folderów', values: [true, true, false, true] },
    { label: 'Wyszukiwanie duplikatów plików', values: [true, true, false, false] },
    { label: 'Czyszczenie śmieci i pamięci podręcznej', values: [true, true, true, false] },
    {
      label: 'Darmowa opcja',
      values: [
        'Pełne skanowanie + 2 GB czyszczenia, bez limitu czasu',
        '7 dni próbnych',
        'Całkowicie za darmo',
        'Wersja próbna skanuje, ale nie usuwa',
      ],
    },
  ],
  faq: [
    {
      q: 'Jak znaleźć duże pliki na Macu?',
      a: 'W Finderze naciśnij ⌘F, wybierz Rodzaj → Inne… → Wielkość pliku i ustaw „jest większa niż” 1 GB. Duże pliki zobaczysz też w Ustawienia systemowe → Ogólne → Miejsce → Dokumenty. MacDiskCleaner pokazuje wszystkie duże pliki z całego Maca w jednym miejscu, od największego.',
    },
    {
      q: 'Które duże pliki można bezpiecznie usunąć?',
      a: 'Zwykle bezpieczne są stare instalatory (.dmg, .pkg), rozpakowane archiwa, obejrzane filmy i stare backupy iPhone’a. Omijaj pliki w folderach systemowych i pakietach aplikacji; MacDiskCleaner blokuje je za Ciebie.',
    },
    {
      q: 'Czy wyszukiwanie dużych plików jest darmowe?',
      a: 'Tak, samo wyszukiwanie jest darmowe. Skanowanie i lista dużych oraz starych plików nie mają limitu czasu. Przenoszenie dużych plików z listy do Kosza jest częścią Pro ($12.99 jednorazowo); stare pliki wliczają się do darmowych 2 GB czyszczenia.',
    },
    {
      q: 'Czy mogę cofnąć usunięcie dużego pliku?',
      a: 'Tak. MacDiskCleaner przenosi pliki do Kosza. Użyj Put Back (Przywróć) na ekranie Recently Deleted albo „Przywróć z Kosza” w Finderze, dopóki go nie opróżnisz.',
    },
    {
      q: 'Dlaczego nie widzę niektórych folderów?',
      a: 'macOS chroni niektóre foldery, dopóki nie zezwolisz na pełny dostęp do dysku. Włącz go w Ustawienia systemowe → Prywatność i ochrona → Pełny dostęp do dysku, by uwzględnić Biurko, Dokumenty i Pobrane.',
    },
  ],
  related: [
    { href: '/blog/find-delete-large-files-mac', label: 'Jak znaleźć i usunąć duże pliki na Macu' },
    { href: '/disk-space-analyzer-mac', label: 'Analiza miejsca na dysku Maca' },
    { href: '/duplicate-file-finder-mac', label: 'Wyszukiwanie duplikatów na Macu' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Brakuje miejsca na Macu? Oto rozwiązanie' },
  ],
  ctaTitle: 'Znajdź swoje największe pliki',
  ctaText: 'Pobierz za darmo i zobacz największe pliki na Macu w kilka sekund.',
}
