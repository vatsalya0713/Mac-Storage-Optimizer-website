import type { DevelopersCopy } from '@/content/pages/developers'

export const developersCopy: DevelopersCopy = {
  metaTitle: 'Czyszczenie Maca dla deweloperów: Xcode DerivedData i node_modules',
  metaDescription: 'Bezpiecznie usuń Xcode DerivedData, node_modules oraz pamięć podręczną CocoaPods, Cargo, Gradle i pakietów na Macu. Rozpoznaje projekty, nie rusza kodu ani .git.',
  breadcrumb: 'Dla deweloperów',
  h1: 'Odzyskaj dysk od',
  h1Accent: 'śmieci po kompilacji.',
  lead: 'Xcode, Node, Gradle i inne narzędzia po cichu zapełniają Maca gigabajtami plików, które da się odtworzyć. Karta Developer (Deweloper) je znajduje, mówi, co można bezpiecznie zbudować od nowa, i przenosi do Kosza, nie dotykając kodu źródłowego.',
  findsTitle: 'Co znajduje',
  findsLead: 'Siedem zestawów narzędzi i wszystko, co odbudowują one same.',
  colTool: 'Narzędzia',
  colItems: 'Co jest czyszczone',
  colRestore: 'Jak wraca',
  targets: [
    {
      tool: 'Xcode',
      items: 'DerivedData, Archives, iOS/watchOS DeviceSupport, pamięć podręczna symulatorów',
      restore: 'Odtwarza się przy następnej kompilacji lub podłączeniu urządzenia',
    },
    {
      tool: 'JavaScript / Node',
      items: 'node_modules, pamięć kompilacji .next oraz pamięć podręczna npm, Yarn i pnpm',
      restore: 'npm install, yarn lub pnpm install',
    },
    {
      tool: 'Swift',
      items: 'Foldery .build, pamięć podręczna Swift Package Manager oraz Pods i pamięć CocoaPods',
      restore: 'swift build, pod install',
    },
    { tool: 'Rust', items: 'Foldery target Cargo i pamięć podręczna rejestru', restore: 'cargo build' },
    {
      tool: 'Python',
      items: 'Środowiska wirtualne (.venv, venv) i pamięć podręczna pip',
      restore: 'Utwórz ponownie przez python -m venv i zainstaluj zależności',
    },
    {
      tool: 'Java / Gradle / Android',
      items: 'Wyniki kompilacji Gradle i pamięć podręczna Gradle',
      restore: 'Następna kompilacja Gradle',
    },
    {
      tool: 'Homebrew i Go',
      items: 'Pliki pobrane przez Homebrew i pamięć kompilacji Go',
      restore: 'Pobiera się ponownie w razie potrzeby',
    },
  ],
  safetyTitle: 'Zaprojektowany, by chronić Twoją pracę',
  safety: [
    {
      title: 'Rozpoznaje projekty, nie zgaduje ścieżek',
      text: 'Folder node_modules, target lub build trafia na listę tylko wtedy, gdy tuż obok leży plik manifestu (package.json, Cargo.toml, Podfile, build.gradle…). Kod źródłowy i foldery .git nigdy nie są brane pod uwagę.',
    },
    {
      title: '„Safe to rebuild” (można odbudować) a „Review first” (najpierw sprawdź)',
      text: 'Wszystko z projektów używanych w ostatnich dwóch tygodniach, archiwa Xcode, które mogły trafić do użytkowników, oraz DerivedData przy otwartym Xcode mają etykietę Review first i pozostają niezaznaczone.',
    },
    {
      title: 'Zawsze najpierw Kosz',
      text: 'Wszystko jest przenoszone do Kosza, a nie wymazywane, więc można to przywrócić. Resztę narzędzia odtworzą same.',
    },
    {
      title: 'Szybko i lokalnie',
      text: 'Skanowanie działa w całości na Twoim Macu. Żadne nazwy plików ani ścieżki nie są nigdzie wysyłane.',
    },
  ],
  safetyLink: 'Jak MacDiskCleaner dba o Twoje pliki',
  guidesTitle: 'Poradniki czyszczenia dla deweloperów',
  pricingTitle: 'Skanowanie za darmo, uczciwa cena',
  pricingPoints: [
    'Skanuj wszystko, zawsze za darmo',
    'Czyszczenie deweloperskie jest w Pro: $12.99 raz, bez subskrypcji',
    'Każda usuwana rzecz trafia najpierw do Kosza',
    'Aplikacja uniwersalna: Apple Silicon i Intel',
  ],
  faq: [
    {
      q: 'Czy można bezpiecznie usunąć node_modules?',
      a: 'Tak. npm, Yarn lub pnpm w pełni odtworzą node_modules z pliku blokady. MacDiskCleaner pokazuje ten folder tylko wtedy, gdy obok leży package.json, niedawno używane projekty oznacza jako Review first i przenosi go do Kosza, więc da się go odzyskać.',
    },
    {
      q: 'Czy mogę usunąć Xcode DerivedData?',
      a: 'Tak. DerivedData zawiera produkty kompilacji i indeksy, które Xcode odtwarza; pierwsza kompilacja potrwa dłużej. Najpierw zamknij Xcode; MacDiskCleaner ostrzeże, jeśli jest uruchomiony.',
    },
    {
      q: 'Czy usuwać archiwa Xcode?',
      a: 'Tylko te, których już nie potrzebujesz. Archiwa są niezbędne do odczytania raportów awarii wydanych wersji, dlatego MacDiskCleaner oznacza je jako Review first i nigdy nie zaznacza ich z góry.',
    },
    {
      q: 'Czy czyści Dockera?',
      a: 'Pokazuje, ile miejsca zajmują obrazy, kontenery i pamięć kompilacji Dockera (tylko do odczytu), oraz polecenie, które je odzyska. Sam nigdy nie usuwa danych Dockera, bo trzeba to zrobić przez Dockera.',
    },
    {
      q: 'Czy ruszy mój kod źródłowy lub historię git?',
      a: 'Nie. Dotyczy tylko folderów zależności, wyników kompilacji i pamięci podręcznej narzędzi, a każdy jest sprawdzany po sąsiednim pliku manifestu. Foldery .git i pliki źródłowe nigdy nie są brane pod uwagę.',
    },
    {
      q: 'Czy karta Developer jest darmowa?',
      a: 'Skanowanie jest zawsze darmowe, więc zobaczysz każdą pamięć podręczną i folder kompilacji wraz z rozmiarem. Usuwanie plików deweloperskich jest częścią Pro ($12.99 jednorazowo, bez subskrypcji).',
    },
  ],
}
