import type { ToolCopy } from '@/content/pages/tools/types'

export const macSystemMonitorCopy: ToolCopy = {
  metaTitle: 'Monitor systemu na Maca: procesor, RAM, pasek menu | MacDiskCleaner',
  metaDescription: 'Darmowy monitor systemu na Maca: procesor, presja pamięci, dysk, sieć, kondycja baterii i temperatura na żywo oraz widżet na pasku menu z alertami.',
  keywords: [
    'monitor systemu mac',
    'monitor procesora mac',
    'monitor systemu pasek menu mac',
    'alternatywa dla monitora aktywności mac',
    'jak sprawdzić kondycję baterii mac',
    'temperatura maca monitor',
    'monitor pamięci mac',
    'darmowy monitor wydajności mac',
  ],
  breadcrumb: 'Monitor systemu Maca',
  h1: 'Zobacz, co robi Twój Mac,',
  h1Accent: 'jednym spojrzeniem.',
  lead: 'Monitor MacDiskCleaner pokazuje na żywo procesor, presję pamięci, dysk, sieć, kondycję baterii i temperaturę, układa aplikacje według obciążenia i ostrzega, zanim Mac zwolni lub się zapełni, prosto z paska menu.',
  heroPoints: ['Za darmo', 'Widżet na pasku menu', 'Inteligentne alerty', 'Apple silicon i Intel'],
  imageAlt: 'Ekran monitora MacDiskCleaner z procesorem, pamięcią, dyskiem, siecią, baterią i najbardziej obciążającymi aplikacjami na żywo',
  whatIsTitle: 'Po co monitor systemu na Macu?',
  whatIsText: 'Monitor aktywności pokazuje każdy proces, a to dużo czytania, gdy chcesz tylko wiedzieć, czemu wiatrak szumi albo Mac działa wolno. Monitor systemu zbiera ważne liczby na jednym ekranie (procesor, presja pamięci, plik wymiany, dysk, bateria i temperatura), wskazuje odpowiedzialną aplikację i mówi, kiedy coś wymaga uwagi.',
  featuresTitle: 'Wszystko, co ważne, na jednym ekranie',
  featuresLead: 'Liczby na żywo, stojące za nimi aplikacje i ostrzeżenie, gdy to istotne.',
  features: [
    {
      title: 'Procesor i pamięć na żywo',
      text: 'Procesor z podziałem na użytkownika i system, pamięć na aplikacje, rezydentną i skompresowaną, a do tego presja pamięci i plik wymiany.',
    },
    {
      title: 'Dysk i sieć',
      text: 'Odczyt i zapis dysku oraz pobieranie i wysyłanie w sieci, odświeżane co 2 sekundy.',
    },
    {
      title: 'Kondycja baterii',
      text: 'Naładowanie, stan ładowania, liczba cykli i kondycja baterii na jednej karcie.',
    },
    {
      title: 'Stan temperatury',
      text: 'Normalny, ciepły lub gorący na pierwszy rzut oka, z alertem, gdy Mac się przegrzewa.',
    },
    {
      title: 'Najbardziej obciążające aplikacje',
      text: 'Aplikacje zużywające najwięcej procesora, pamięci lub dysku. Darmowa wersja pokazuje 3 pierwsze; Pro wszystkie i pozwala je zamknąć.',
      pro: true,
    },
    {
      title: 'Widżet na pasku menu i alerty',
      text: 'Wolne miejsce, procesor, pamięć lub bateria obok zegara oraz alerty o małej ilości pamięci, aplikacji obciążającej procesor, gorącym Macu i prawie pełnym dysku.',
    },
  ],
  stepsTitle: 'Sprawdź, czemu Mac jest wolny, w trzech krokach',
  steps: [
    { title: 'Otwórz Monitor', text: 'Albo kliknij ikonę na pasku menu, by szybko zerknąć.' },
    {
      title: 'Znajdź przyczynę',
      text: 'Wysoka presja pamięci, zajęty procesor lub gorący Mac i aplikacja, która za tym stoi.',
    },
    {
      title: 'Napraw',
      text: 'Zamknij aplikację, zwolnij miejsce na plik wymiany lub usuń zbędne rzeczy z autostartu.',
    },
  ],
  compareTitle: 'Monitorowanie systemu: MacDiskCleaner a inne aplikacje na Maca',
  compareLead: 'Uczciwe spojrzenie na najczęściej porównywane aplikacje.',
  rows: [
    {
      label: 'Cena',
      values: ['Darmowa wersja + Pro za $12.99 raz', 'Subskrypcja (od ok. $39.95 rocznie)', 'Za darmo', '$9.99 raz'],
    },
    { label: 'Presja pamięci na żywo', values: [true, true, false, false] },
    { label: 'Aplikacje zużywające najwięcej pamięci', values: [true, true, false, false] },
    { label: 'Alerty o małej ilości pamięci', values: [true, true, false, false] },
    { label: 'Bez subskrypcji', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Czy jest darmowy monitor systemu na Maca?',
      a: 'Tak. Monitor, widżet na pasku menu i inteligentne alerty MacDiskCleaner są darmowe. Pro ($12.99 raz) dodaje 15 minut historii, wszystkie aplikacje na liście i zamykanie ich z monitora.',
    },
    {
      q: 'Jak sprawdzić kondycję baterii na Macu?',
      a: 'Otwórz Ustawienia systemowe → Bateria i kliknij przycisk informacji obok „Kondycja baterii” albo otwórz Monitor w MacDiskCleaner, by zobaczyć razem naładowanie, liczbę cykli i kondycję.',
    },
    {
      q: 'Jak zobaczyć procesor i pamięć na pasku menu?',
      a: 'Włącz widżet w Settings ▸ Alerts & Menu Bar (Ustawienia → Alerty i pasek menu) w MacDiskCleaner i wybierz, co ma być obok ikony: wolne miejsce, procesor, pamięć lub bateria.',
    },
    {
      q: 'Dlaczego mój Mac się nagrzewa?',
      a: 'Zwykle jedna aplikacja obciąża procesor: karta przeglądarki, eksport wideo lub zawieszony proces. Monitor pokazuje tę najbardziej obciążającą; jej zamknięcie lub ponowne uruchomienie zwykle studzi Maca.',
    },
    {
      q: 'Czy monitor spowalnia Maca?',
      a: 'Nie. Odczytuje liczniki systemu co 2 sekundy, co zużywa znikomą część procesora.',
    },
  ],
  related: [
    { href: '/blog/see-ram-usage-mac-menu-bar', label: 'Zobacz użycie RAM na pasku menu' },
    { href: '/blog/find-app-slowing-down-mac', label: 'Która aplikacja spowalnia Maca?' },
    { href: '/blog/what-is-draining-battery-mac', label: 'Co zużywa baterię MacBooka?' },
    { href: '/blog/activity-monitor-alternative-mac', label: 'Alternatywa dla Monitora aktywności' },
    { href: '/blog/mac-menu-bar-system-monitor', label: 'Poradnik: monitor systemu na pasku menu' },
    { href: '/mac-memory-cleaner', label: 'Czyszczenie pamięci Maca' },
    { href: '/blog/speed-up-mac', label: 'Jak przyspieszyć wolnego Maca' },
    { href: '/blog/how-to-free-up-memory-on-mac', label: 'Jak zwolnić pamięć na Macu' },
  ],
  ctaTitle: 'Dowiedz się, czemu Mac zwalnia',
  ctaText: 'Pobierz za darmo i włącz widżet na pasku menu. Konto nie jest potrzebne.',
}
