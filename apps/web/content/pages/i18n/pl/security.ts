import type { SecurityCopy } from '@/content/pages/security'

export const securityCopy: SecurityCopy = {
  metaTitle: 'Czy MacDiskCleaner jest bezpieczny? Jak chroni pliki i prywatność',
  metaDescription: 'MacDiskCleaner przenosi wszystko do Kosza, blokuje chronione ścieżki systemowe, skanuje lokalnie bez wysyłania danych i publikuje sumę kontrolną każdego wydania.',
  breadcrumb: 'Bezpieczeństwo i prywatność',
  h1: 'Stworzony tak,',
  h1Accent: 'by można mu było ufać.',
  lead: 'Program do czyszczenia ma sens tylko wtedy, gdy możesz mu powierzyć swoje pliki. Oto jak dokładnie chroni je MacDiskCleaner.',
  promises: [
    {
      title: 'Wszystko trafia najpierw do Kosza',
      text: 'Żaden plik nie jest wymazywany od razu. Czyszczenie korzysta z Kosza macOS, więc wszystko, co usuniesz, da się przywrócić, dopóki go nie opróżnisz.',
    },
    {
      title: 'Chronione ścieżki są niedostępne',
      text: 'Foldery systemowe, pęki kluczy, preferencje i bazy danych prywatności są na sztywnej liście blokad. Każde usunięcie jest z nią porównywane tuż przed wykonaniem, niezależnie od ekranu, na którym kliknięto.',
    },
    {
      title: 'Zatwierdzasz każde usunięcie',
      text: 'Nic nie znika bez Twojej wiedzy. Niedawno używane projekty, archiwa Xcode i podobne rzeczy mają etykietę „Review first” (najpierw sprawdź) i pozostają niezaznaczone.',
    },
    {
      title: 'Skanowanie zostaje na Twoim Macu',
      text: 'Nazwy, ścieżki i zawartość plików są analizowane lokalnie i nigdy nie są wysyłane. Jedyne połączenia sieciowe to aktywacja licencji, płatność, sprawdzanie uaktualnień i, w darmowym planie, suma wyczyszczonego miejsca (sama liczba, bez szczegółów plików).',
    },
    {
      title: 'Wybierasz, co skanować',
      text: 'Wskaż cały folder domowy albo tylko wybrane foldery. Wyniki są zapisywane tylko na Twoim Macu i można je w każdej chwili usunąć.',
    },
    {
      title: 'Sprawdzone uaktualnienia',
      text: 'Każde wydanie ma opublikowaną sumę SHA-256. Wbudowany mechanizm uaktualnień nie zainstaluje pliku, który się z nią nie zgadza.',
    },
  ],
  sizeTitle: 'Dlaczego plik ma tylko {size} MB?',
  sizeText: 'Bo aplikacja jest naprawdę natywna. MacDiskCleaner napisano w Swift i SwiftUI, własnych technologiach Apple dla macOS, i bezpośrednio korzysta z wbudowanych interfejsów plików i Kosza. Nie ma w nim silnika przeglądarki ani dołączonego środowiska, więc mały plik to dokładnie to, czego oczekuje się od wyspecjalizowanego natywnego narzędzia na Maca.',
  verifyTitle: 'Sprawdź pobrany plik',
  verifyText: 'Wersja {version}. Porównaj tę sumę kontrolną ze swoim plikiem za pomocą poniższego polecenia w Terminalu.',
  notarizedNote: 'MacDiskCleaner jest udostępniany bezpośrednio na tej stronie, podpisany certyfikatem Apple Developer ID i poświadczony przez Apple. Każde wydanie sprawdza usługa poświadczania Apple przed publikacją, więc macOS rozpoznaje je jako pochodzące od zidentyfikowanego dewelopera. Uaktualnienia instalują się z poziomu aplikacji, a każdy plik jest porównywany z sumą SHA-256.',
  faq: [
    {
      q: 'Czy MacDiskCleaner może usunąć pliki systemowe?',
      a: 'Nie. Foldery systemowe, pęki kluczy, preferencje i bazy danych prywatności są na liście blokad sprawdzanej tuż przed każdym usunięciem, więc nie da się ich usunąć nawet przez pomyłkę.',
    },
    {
      q: 'Czy mogę cofnąć czyszczenie?',
      a: 'Tak. Wszystko trafia do Kosza, więc możesz go otworzyć i użyć „Przywróć z Kosza”, dopóki go nie opróżnisz.',
    },
    {
      q: 'Czy wymaga pełnego dostępu do dysku?',
      a: 'To opcjonalne. Bez niego skanowanie pomija foldery chronione przez macOS (np. dane Poczty i Safari). Z nim może zobaczyć także te miejsca. Dostęp przyznasz lub cofniesz w każdej chwili w Ustawienia systemowe → Prywatność i ochrona → Pełny dostęp do dysku.',
    },
    {
      q: 'Jakie dane opuszczają mojego Maca?',
      a: 'Tylko klucz licencyjny i zahaszowany identyfikator sprzętu podczas aktywacji, suma wyczyszczonego miejsca w darmowym planie (jedna liczba), strona płatności przy zakupie i sprawdzenie wersji. Nazwy, ścieżki i zawartość plików nigdy nie są wysyłane.',
    },
  ],
}
