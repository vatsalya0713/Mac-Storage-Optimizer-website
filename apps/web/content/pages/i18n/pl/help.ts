import type { HelpCopy } from '@/content/pages/help'

export const helpCopy: HelpCopy = {
  metaTitle: 'Pomoc MacDiskCleaner: instalacja, czyszczenie, licencje i wsparcie',
  metaDescription: 'Jak skonfigurować MacDiskCleaner, bezpiecznie czyścić, używać Auto-Clean, alertów i widżetu na pasku menu, aktywować lub przenieść licencję Pro i uzyskać pomoc.',
  breadcrumb: 'Pomoc',
  h1: 'MacDiskCleaner',
  h1Accent: 'Centrum pomocy',
  lead: 'Szybkie odpowiedzi: pierwsze kroki, bezpieczne czyszczenie, Auto-Clean, licencja Pro i typowe problemy.',
  topicsTitle: 'Przeglądaj tematy',
  topics: [
    {
      id: 'start',
      title: 'Pierwsze kroki',
      summary: 'Instalacja, pierwsze skanowanie i pełny dostęp do dysku.',
      items: [
        {
          q: 'Jak zainstalować MacDiskCleaner?',
          a: 'Pobierz go z macdiskcleaner.com, otwórz pobrany plik i przeciągnij MacDiskCleaner do folderu Aplikacje. Otwórz go z Aplikacji; jeśli macOS zapyta o aplikację pobraną z internetu, kliknij Otwórz.',
        },
        {
          q: 'Jak uruchomić pierwsze skanowanie?',
          a: 'Kliknij Scan (Skanuj) w panelu głównym i wybierz, czego szukać. Skanowanie jest darmowe i nieograniczone, a nic nie zniknie, dopóki nie wybierzesz czyszczenia.',
        },
        {
          q: 'Czy muszę zezwolić na pełny dostęp do dysku?',
          a: 'To opcjonalne. Bez niego macOS ukrywa niektóre foldery (Poczta, Wiadomości, Safari i dane części aplikacji), więc wyniki są mniej kompletne. Aby zezwolić, otwórz Ustawienia systemowe → Prywatność i ochrona → Pełny dostęp do dysku, włącz MacDiskCleaner, a potem zamknij i otwórz aplikację ponownie.',
        },
      ],
    },
    {
      id: 'cleaning',
      title: 'Bezpieczne czyszczenie',
      summary: 'Co jest usuwane i jak to cofnąć.',
      items: [
        {
          q: 'Gdzie trafiają usunięte pliki?',
          a: 'Wszystko, co usuwa MacDiskCleaner, trafia najpierw do Kosza. Otwórz Recently Deleted (Ostatnio usunięte) na pasku bocznym, by zobaczyć, co usunięto, i przywrócić rzeczy, o ile Kosz nie został opróżniony.',
        },
        {
          q: 'Jak opróżnić Kosz?',
          a: 'Otwórz Trash (Kosz) na pasku bocznym, by zobaczyć, ile zajmuje i co zawiera, a potem kliknij Empty Trash (Opróżnij Kosz) i potwierdź. Opróżnienie usuwa pliki na dobre, więc najpierw zajrzyj do Recently Deleted, jeśli coś może się jeszcze przydać.',
        },
        {
          q: 'Czy mogę zabronić MacDiskCleaner ruszania folderu?',
          a: 'Tak. W Settings (Ustawienia) dodaj folder w sekcji „Never touch these folders” (nigdy nie ruszaj tych folderów). Nie pojawi się w wynikach, a aplikacja nigdy go nie usunie.',
        },
        {
          q: 'Czy czyszczenie pamięci podręcznej jest bezpieczne?',
          a: 'Tak. Aplikacje odtwarzają ją w razie potrzeby. MacDiskCleaner nigdy nie rusza folderów systemowych macOS, a pierwsze uruchomienie aplikacji po czyszczeniu może być tylko odrobinę wolniejsze.',
        },
      ],
    },
    {
      id: 'auto',
      title: 'Auto-Clean, alerty i pasek menu',
      summary: 'Automatyczne czyszczenie, powiadomienia i widżet.',
      items: [
        {
          q: 'Jak działa Auto-Clean?',
          a: 'Włącz go w Settings → Auto-Clean (Ustawienia → Automatyczne czyszczenie) i wybierz co 7 dni lub co miesiąc. Przenosi do Kosza pamięć podręczną aplikacji, logi i stare pliki tymczasowe z folderu domowego. Pomija otwarte aplikacje i wszystko, co zmieniło się w ostatnim dniu, i nigdy nie rusza dokumentów, zdjęć ani backupów. W darmowym planie korzysta z darmowego limitu; Pro nie ma limitu.',
        },
        {
          q: 'Czym są inteligentne alerty?',
          a: 'To krótkie powiadomienia, gdy dysk startowy jest prawie pełny, kończy się pamięć, aplikacja przez kilka minut obciąża procesor albo Mac się nagrzewa. Wyłącz wszystkie albo tylko jeden rodzaj w Settings → Alerts & Menu Bar (Ustawienia → Alerty i pasek menu).',
        },
        {
          q: 'Co pokazuje widżet na pasku menu i jak go ukryć?',
          a: 'Kliknij ikonę, by zobaczyć dysk, procesor, pamięć, baterię, sieć i trzy najbardziej obciążające aplikacje oraz przyciski Clean (Wyczyść) i Scan (Skanuj). W Settings → Menu bar (Ustawienia → Pasek menu) wybierz, co widać obok ikony (wolne miejsce, procesor, pamięć, bateria lub sama ikona), albo wyłącz widżet. Zamykanie ciężkich aplikacji z panelu jest częścią Pro.',
        },
        {
          q: 'Czym jest AI Data (dane AI)?',
          a: 'Znajduje modele AI, zbiory danych i pamięć podręczną pobrane przez aplikacje takie jak Hugging Face, Ollama, LM Studio, Whisper, GPT4All, Jan i DiffusionBee, często dziesiątki gigabajtów. Każda karta mówi, jak wracają modele, otwarte aplikacje są pomijane, a wszystko trafia najpierw do Kosza. Modele Apple są pokazane, ale usunąć je może tylko macOS.',
        },
        {
          q: 'Czym różni się darmowy monitor od Pro?',
          a: 'Każdy widzi na żywo procesor, pamięć, dysk, sieć i baterię z ostatnią minutą historii i trzema najbardziej obciążającymi aplikacjami. Pro dodaje 5 i 15 minut historii, wszystkie otwarte aplikacje, sortowanie według pamięci lub dysku i zamykanie ciężkich aplikacji.',
        },
      ],
    },
    {
      id: 'pro',
      title: 'Pro i licencje',
      summary: 'Zakup, aktywacja i przenoszenie licencji.',
      items: [
        {
          q: 'Co zawiera darmowy plan?',
          a: 'Skanowanie całego Maca, wszystkie ekrany wyników, Auto-Clean, inteligentne alerty, widżet na pasku menu i monitor na żywo oraz do 2 GB czyszczenia łącznie. Pro za jednorazowe $12.99 znosi limit i dodaje deinstalator, czyszczenie prywatności, menedżera autostartu, pełny monitor i zaplanowane skanowanie.',
        },
        {
          q: 'Zapłacone. Jak odblokować Pro?',
          a: 'Jeśli zakup był w aplikacji, Pro odblokuje się samo w kilka sekund. Klucz licencyjny wysyłamy też e-mailem: kliknij ikonę klucza na pasku bocznym (albo Settings → License → Enter Key, czyli Ustawienia → Licencja → Wpisz klucz) i wklej go.',
        },
        {
          q: 'Jak przenieść licencję na nowego Maca?',
          a: 'Na starym Macu otwórz Settings → License → Manage… (Ustawienia → Licencja → Zarządzaj) i wybierz Deactivate on This Mac (dezaktywuj na tym Macu). Potem wpisz ten sam klucz na nowym. Jeśli starego Maca już nie masz, napisz do pomocy, a zwolnimy klucz.',
        },
        {
          q: 'Czy mogę dostać zwrot pieniędzy?',
          a: 'Tak, w ciągu 30 dni od zakupu. Napisz do nas przez stronę kontaktu (macdiskcleaner.com/contact) z adresu e-mail użytego przy zakupie.',
        },
      ],
    },
    {
      id: 'trouble',
      title: 'Rozwiązywanie problemów',
      summary: 'Typowe problemy i szybkie rozwiązania.',
      items: [
        {
          q: 'Okno płatności się nie otworzyło.',
          a: 'Upewnij się, że masz najnowszą wersję (MacDiskCleaner → Check for Updates…, czyli „Sprawdź uaktualnienia”). W oknie płatności możesz też kliknąć Open in Browser (otwórz w przeglądarce). Po zapłacie Pro odblokuje się samo albo możesz wpisać klucz z e-maila.',
        },
        {
          q: 'Folder jest pusty albo wyników jest mało.',
          a: 'macOS prawdopodobnie ukrywa chronione foldery. Zezwól na pełny dostęp do dysku (zobacz „Pierwsze kroki”) i skanuj ponownie.',
        },
        {
          q: 'Jak uaktualnić aplikację?',
          a: 'Wybierz MacDiskCleaner → Check for Updates… (Sprawdź uaktualnienia) na pasku menu albo włącz automatyczne sprawdzanie w Settings → Updates (Ustawienia → Uaktualnienia).',
        },
        {
          q: 'Uaktualnienie zatrzymuje się na „Installing”. Co zrobić?',
          a: 'Może się to zdarzyć w wersjach od 1.2.0 do 1.2.2. Naciśnij Option-Command-Esc, wybierz MacDiskCleaner i kliknij Wymuś koniec. Uaktualnienie dokończy się wtedy samo.',
        },
        {
          q: 'Jak odinstalować MacDiskCleaner?',
          a: 'Zamknij go, a potem przeciągnij z Aplikacji do Kosza. Ustawienia i historia skanowania są w ~/Library/Application Support/MacStorageOptimizer, jeśli chcesz usunąć także je.',
        },
      ],
    },
    {
      id: 'privacy',
      title: 'Prywatność',
      summary: 'Co zostaje na Twoim Macu.',
      items: [
        {
          q: 'Czy MacDiskCleaner wysyła moje pliki?',
          a: 'Nie. Skanowanie i sprawdzanie duplikatów odbywa się na Twoim Macu. Nazwy plików, ścieżki i zawartość nigdy nigdzie nie są wysyłane.',
        },
        {
          q: 'Co wysyła anonimowa statystyka użycia?',
          a: 'Raz dziennie: anonimowy identyfikator instalacji, wersję aplikacji i macOS, język aplikacji oraz to, czy masz wersję darmową, czy Pro. Wyłączysz ją w Settings → Privacy → „Share anonymous usage count” (Ustawienia → Prywatność → Udostępniaj anonimową statystykę).',
        },
      ],
    },
  ],
  contactTitle: 'Nadal potrzebujesz pomocy?',
  contactText: 'Napisz do nas, a odpowie Ci prawdziwa osoba, zwykle w ciągu jednego dnia roboczego.',
  contactButton: 'Kontakt z pomocą',
  guidesLink: 'Czytaj poradniki o miejscu na dysku',
}
