import type { DownloadsCopy } from '@/content/pages/downloads'

export const downloadsCopy: DownloadsCopy = {
  metaTitle: 'Pobierz MacDiskCleaner na Maca — za darmo, Apple Silicon i Intel',
  metaDescription: 'Pobierz najnowszą wersję MacDiskCleaner: jedna darmowa, uniwersalna aplikacja na Maki z Apple Silicon i Intel z macOS 12+. Bez konta, z sumą kontrolną SHA-256.',
  breadcrumb: 'Pobierz',
  h1: 'Jeden plik.',
  h1Accent: 'Każdy Mac.',
  lead: 'MacDiskCleaner to jedna uniwersalna aplikacja skompilowana natywnie dla Apple Silicon i Intel. Nie musisz wybierać wersji, po prostu działa szybko na każdym Macu.',
  versionLine: 'Wersja {version} · {size} MB · wydana {date}',
  whatsNew: 'Co nowego',
  verify: 'Sprawdź sumę kontrolną',
  recommended: 'ZALECANE · PODPISANE I POŚWIADCZONE PRZEZ APPLE',
  dmgTitle: 'Pobierz i zainstaluj w 3 krokach',
  dmgText: 'Podpisana certyfikatem Apple Developer ID i poświadczona przez Apple. Otwórz pobrany plik, przeciągnij MacDiskCleaner do Aplikacji i uruchom. Bez Terminala i hasła administratora.',
  dmgButton: 'Pobierz MacDiskCleaner',
  steps: [
    {
      title: 'Pobierz',
      text: 'Kliknij przycisk powyżej. Uniwersalny plik ma około 8 MB i działa na Apple Silicon oraz Intel.',
    },
    {
      title: 'Przeciągnij do Aplikacji',
      text: 'Otwórz pobrany plik i przeciągnij MacDiskCleaner na folder Aplikacje.',
    },
    {
      title: 'Otwórz',
      text: 'Uruchom z Aplikacji lub Launchpada. macOS może raz poprosić o potwierdzenie aplikacji z internetu: kliknij Otwórz.',
    },
  ],
  trust: '<b>Poświadczona przez Apple.</b> Każde wydanie sprawdza usługa poświadczania Apple, zanim je opublikujemy. Uaktualnienia instalują się z poziomu aplikacji i są sprawdzane z opublikowaną sumą kontrolną.',
  terminalTitle: 'Wolisz Terminal?',
  terminalText: 'Jedna linijka pobiera najnowszą wersję, sprawdza opublikowaną sumę SHA-256, instaluje ją w Aplikacjach i otwiera. Wygodne przy wielu Macach.',
  terminalHint: 'Otwórz Terminal (Aplikacje → Narzędzia), wklej i naciśnij Return.',
  viewScript: 'Zobacz skrypt',
  reqTitle: 'Wymagania systemowe',
  requirements: [
    'macOS 12 Monterey lub nowszy',
    'Procesor Apple Silicon (M1 lub nowszy) albo Intel',
    'Około 50 MB wolnego miejsca na dysku',
    'Bez konta i rejestracji',
  ],
  afterTitle: 'Po instalacji: pierwsze skanowanie',
  afterSteps: [
    {
      title: 'Zezwól na pełny dostęp do dysku (opcjonalnie)',
      text: 'macOS ukrywa niektóre foldery, np. dane Safari, Poczty i części aplikacji, dopóki nie dasz dostępu. Aplikacja pokazuje baner z przyciskiem Open Settings (otwórz ustawienia). Nic nie jest wysyłane, a ten krok możesz pominąć.',
    },
    {
      title: 'Uruchom skanowanie',
      text: 'Panel główny i widok Storage (Miejsce) pokazują, co zajmuje dysk, według kategorii. Space Lens (mapa miejsca) układa foldery według rozmiaru, więc widać, gdzie zniknęło miejsce.',
    },
    {
      title: 'Sprawdź wyniki',
      text: 'Przejrzyj duplikaty, duże i stare pliki, stare pobrane pliki, śmieci i dane deweloperskie. Każda pozycja ma rozmiar i położenie, a Ty decydujesz, co usunąć.',
    },
    {
      title: 'Czyść bezpiecznie',
      text: 'Usunięte pliki trafiają najpierw do Kosza. Zmiana zdania? Przywróć je z Recently Deleted (Ostatnio usunięte). Darmowa wersja czyści łącznie do 2 GB.',
    },
  ],
  faq: [
    {
      q: 'Czy pobranie jest darmowe?',
      a: 'Tak. Pobranie jest darmowe, a darmowa wersja nigdy nie wygasa: skanuj wszystko i wyczyść bezpłatnie łącznie do 2 GB. Pro to opcjonalne ulepszenie za jednorazowe $12.99.',
    },
    {
      q: 'Której wersji potrzebuję na Maca z serii M lub Intel?',
      a: 'Jest tylko jedna. Aplikacja zawiera natywny kod dla Apple Silicon i Intel, więc ten sam plik działa natywnie na obu.',
    },
    {
      q: 'Czy macOS ostrzeże mnie przy otwieraniu?',
      a: 'MacDiskCleaner jest podpisany certyfikatem Apple Developer ID i poświadczony przez Apple, więc nie zobaczysz ostrzeżeń o niezidentyfikowanym deweloperze ani o tym, że aplikacji nie można sprawdzić. Przy pierwszym otwarciu macOS prosi o potwierdzenie aplikacji pobranej z internetu, co jest normalne poza App Store. Kliknij Otwórz.',
    },
    {
      q: 'Jak uaktualnić MacDiskCleaner?',
      a: 'Aplikacja sama sprawdza uaktualnienia i instaluje je jednym kliknięciem, więc nie trzeba pobierać jej ponownie ze strony.',
    },
    {
      q: 'Jak ją odinstalować?',
      a: 'Zamknij aplikację i przeciągnij MacDiskCleaner z Aplikacji do Kosza. Ustawienia są w ~/Library/Application Support/MacStorageOptimizer i można je usunąć tak samo.',
    },
    {
      q: 'Czy MacDiskCleaner można bezpiecznie pobrać?',
      a: 'Tak. Każde wydanie jest podpisane certyfikatem Apple Developer ID i poświadczone przez Apple, a jego suma SHA-256 jest na stronie Bezpieczeństwo. Plik zawiera tylko aplikację: bez reklam, dodatkowych programów i konta.',
    },
    {
      q: 'Czy wymaga pełnego dostępu do dysku?',
      a: 'Nie, to opcja. Bez niego aplikacja nadal skanuje foldery użytkownika, ale macOS ukrywa niektóre miejsca, np. dane Safari i Poczty. Dostęp możesz dać później z banera w aplikacji albo w Ustawienia systemowe › Prywatność i ochrona › Pełny dostęp do dysku.',
    },
    {
      q: 'Czy mogę zainstalować ją na kilku Macach?',
      a: 'Tak. Darmową wersję zainstalujesz na dowolnej liczbie Maców. Licencja Pro ($12.99) aktywuje się na jednym, a plan Rodzina ($24.99) na maksymalnie pięciu.',
    },
  ],
}
