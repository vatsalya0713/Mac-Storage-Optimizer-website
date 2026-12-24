import type { ToolCopy } from '@/content/pages/tools/types'

export const macUninstallerCopy: ToolCopy = {
  metaTitle: 'Deinstalator na Maca: usuń aplikacje i ich resztki | MacDiskCleaner',
  metaDescription: 'Odinstaluj aplikacje na Macu do końca: MacDiskCleaner znajduje pamięć podręczną, preferencje, kontenery i pliki pomocnicze i usuwa je razem z aplikacją.',
  keywords: [
    'deinstalator mac',
    'jak całkowicie odinstalować aplikację mac',
    'program do odinstalowywania aplikacji mac',
    'usuwanie resztek aplikacji mac',
    'jak odinstalować program na macu',
    'usuwanie plików aplikacji mac',
    'usuwanie aplikacji mac',
  ],
  breadcrumb: 'Deinstalator na Maca',
  h1: 'Odinstaluj aplikacje z Maca',
  h1Accent: 'i wszystko, co po sobie zostawiają.',
  lead: 'Przeciągnięcie aplikacji do Kosza zostawia na Macu pamięć podręczną, preferencje i pliki pomocnicze. MacDiskCleaner znajduje te pozostałości, pokazuje rozmiar każdej i usuwa je razem z aplikacją.',
  heroPoints: ['Znajduje pozostałe pliki', 'Najpierw pokazuje każdy plik', 'Najpierw do Kosza', 'Apple Silicon i Intel'],
  imageAlt: 'Deinstalator MacDiskCleaner z aplikacją, jej wersją, datą ostatniego otwarcia i pozostałościami w grupach Application Support, Caches, Preferences i Logs',
  whatIsTitle: 'Czym jest deinstalator na Maca?',
  whatIsText: 'Usuwa aplikację razem z plikami, które utworzyła poza swoim pakietem: w Application Support, Caches, Preferences, Containers, Group Containers i Logs. Przeciągnięcie do Kosza usuwa tylko samą aplikację, a pozostałości mogą z czasem urosnąć do gigabajtów.',
  featuresTitle: 'Czysta deinstalacja, plik po pliku',
  featuresLead: 'Zobacz, ile naprawdę zajmuje aplikacja, zanim ją usuniesz.',
  features: [
    {
      title: 'Pełny rozmiar aplikacji',
      text: 'Każda aplikacja pokazuje łączny rozmiar „aplikacja + dane”, więc wiesz, ile naprawdę odzyskasz.',
    },
    {
      title: 'Wyszukiwanie pozostałości',
      text: 'Pliki w Application Support, Caches, Preferences, Containers, Group Containers i Logs, dopasowane po nazwie i identyfikatorze aplikacji.',
    },
    {
      title: 'Wybierz, co usunąć',
      text: 'Pozostałości są pogrupowane według typu, z położeniem i rozmiarem. Odznacz, co chcesz zachować, albo usuń same pozostałości, by wyzerować aplikację.',
    },
    {
      title: 'Znajdź nieużywane aplikacje',
      text: 'Filtruj Unused (nieotwierane od 90 dni) lub Large (1 GB lub więcej), sortuj według nazwy albo rozmiaru i sprawdź, kiedy ostatnio otwarto każdą aplikację.',
    },
    {
      title: 'Najpierw Kosz',
      text: 'Aplikacja i jej pliki trafiają do Kosza, więc możesz je przywrócić, dopóki go nie opróżnisz.',
    },
    {
      title: 'Aplikacje Apple są chronione',
      text: 'Wbudowane aplikacje Apple nie pojawiają się na liście, więc nie usuniesz ich przez pomyłkę. Każdy plik przechodzi też tę samą kontrolę bezpieczeństwa co w reszcie aplikacji.',
    },
  ],
  stepsTitle: 'Odinstaluj aplikację do końca w trzech krokach',
  steps: [
    {
      title: 'Wybierz aplikację',
      text: 'Otwórz Uninstaller (Deinstalator) i wybierz aplikację. Użyj Unused, Large lub pola wyszukiwania, by znaleźć te, które warto usunąć.',
    },
    {
      title: 'Przejrzyj pozostałości',
      text: 'Zobacz wersję, położenie, datę ostatniego otwarcia i każdy plik pomocniczy, pamięć podręczną i preferencje aplikacji, pogrupowane według typu.',
    },
    {
      title: 'Odinstaluj',
      text: 'Kliknij Uninstall… (Odinstaluj) i potwierdź. Aplikacja i zaznaczone pliki trafią razem do Kosza.',
    },
  ],
  compareTitle: 'MacDiskCleaner a inne sposoby odinstalowania',
  compareLead: 'Jak najczęściej porównywane aplikacje radzą sobie z odinstalowywaniem.',
  rows: [
    {
      label: 'Cena',
      values: ['Darmowa wersja + Pro za $12.99 raz', 'Subskrypcja (od ok. $39.95 rocznie)', 'Za darmo', '$9.99 raz'],
    },
    { label: 'Deinstalator (usuwa pozostałości)', values: ['Pro', true, false, false] },
    { label: 'Pokazuje każdą pozostałość przed usunięciem', values: [true, true, false, false] },
    { label: 'Czyszczenie śmieci i pamięci podręcznej', values: [true, true, true, false] },
    { label: 'Wyszukiwanie duplikatów plików', values: [true, true, false, false] },
    { label: 'Skanowanie w poszukiwaniu złośliwego oprogramowania', values: [false, true, false, false] },
  ],
  faq: [
    {
      q: 'Jak całkowicie odinstalować aplikację na Macu?',
      a: 'Zamknij aplikację, przeciągnij ją z Aplikacji do Kosza, a potem usuń pozostałości z ~/Library: Application Support, Caches, Preferences, Containers, Group Containers i Logs. Deinstalator MacDiskCleaner znajduje te pliki i usuwa je razem z aplikacją w jednym kroku.',
    },
    {
      q: 'Czy przeciągnięcie aplikacji do Kosza ją odinstalowuje?',
      a: 'Usuwa aplikację, ale nie pliki, które utworzyła w folderze Biblioteka. Pamięć podręczna, preferencje i pliki pomocnicze zostają na Macu, dopóki ich nie usuniesz.',
    },
    {
      q: 'Czy deinstalator jest darmowy?',
      a: 'Deinstalator jest częścią Pro ($12.99 jednorazowo). W darmowej wersji panel główny nadal pokazuje, ile masz aplikacji i ile miejsca zajmują razem z danymi.',
    },
    {
      q: 'Czy mogę odinstalować wbudowane aplikacje Apple?',
      a: 'Nie. Aplikacje będące częścią macOS, np. Safari, są chronione przez system i MacDiskCleaner ich nie usunie.',
    },
    {
      q: 'Jakie aplikacje znajduje deinstalator?',
      a: 'Aplikacje z folderu Aplikacje i Twojego osobistego folderu Aplikacje, także te o jeden folder głębiej. Aplikacje Apple są pomijane, a MacDiskCleaner nie odinstaluje samego siebie, gdy działa.',
    },
    {
      q: 'Czy mogę wyzerować aplikację bez odinstalowywania?',
      a: 'Tak. Odznacz samą aplikację, zostaw zaznaczone pozostałości i kliknij Remove Selected… (Usuń zaznaczone). Aplikacja zostanie i wystartuje od nowa, jak przy pierwszym otwarciu.',
    },
    {
      q: 'A jeśli usunę coś przez pomyłkę?',
      a: 'Wszystko trafia najpierw do Kosza. Otwórz Kosz w Finderze, zaznacz rzeczy i wybierz „Przywróć z Kosza”.',
    },
    {
      q: 'Czy pozostałe pliki można bezpiecznie usunąć?',
      a: 'Po usuniętej aplikacji tak: to jej pamięć podręczna, ustawienia i dane. Jeśli możesz ją jeszcze zainstalować i chcesz zachować ustawienia, odznacz foldery Preferences i Application Support przed odinstalowaniem.',
    },
  ],
  related: [
    { href: '/blog/how-to-delete-files-mac-wont-delete', label: 'Pliki, których nie da się usunąć na Macu' },
    { href: '/blog/how-to-uninstall-apps-on-mac', label: 'Jak odinstalować aplikacje na Macu' },
    { href: '/mac-cleaner', label: 'Aplikacja do czyszczenia Maca' },
    { href: '/mac-optimizer', label: 'Optymalizacja dysku Maca' },
  ],
  ctaTitle: 'Usuwaj aplikacje do końca',
  ctaText: 'Pobierz za darmo i zobacz, ile naprawdę zajmują aplikacje i ich pozostałości.',
}
