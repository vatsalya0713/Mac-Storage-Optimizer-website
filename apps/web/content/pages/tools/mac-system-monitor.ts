import type { Localized } from '@/lib/localized'
import type { ToolCopy } from './types'
import * as ja from '@/content/pages/i18n/ja/mac-system-monitor'
import * as it from '@/content/pages/i18n/it/mac-system-monitor'
import * as ptBr from '@/content/pages/i18n/pt-br/mac-system-monitor'
import * as ko from '@/content/pages/i18n/ko/mac-system-monitor'
import * as zhHant from '@/content/pages/i18n/zh-hant/mac-system-monitor'
import * as tr from '@/content/pages/i18n/tr/mac-system-monitor'
import * as nl from '@/content/pages/i18n/nl/mac-system-monitor'
import * as kaCopy from '@/content/pages/i18n/ka/mac-system-monitor'
import * as caCopy from '@/content/pages/i18n/ca/mac-system-monitor'
import * as msCopy from '@/content/pages/i18n/ms/mac-system-monitor'
import * as srCopy from '@/content/pages/i18n/sr/mac-system-monitor'
import * as hrCopy from '@/content/pages/i18n/hr/mac-system-monitor'
import * as ruCopy from '@/content/pages/i18n/ru/mac-system-monitor'
import * as roCopy from '@/content/pages/i18n/ro/mac-system-monitor'
import * as heCopy from '@/content/pages/i18n/he/mac-system-monitor'
import * as thCopy from '@/content/pages/i18n/th/mac-system-monitor'
import * as idCopy from '@/content/pages/i18n/id/mac-system-monitor'
import * as svCopy from '@/content/pages/i18n/sv/mac-system-monitor'
import * as plCopy from '@/content/pages/i18n/pl/mac-system-monitor'
import * as arCopy from '@/content/pages/i18n/ar/mac-system-monitor'
import * as zhHansCopy from '@/content/pages/i18n/zh-hans/mac-system-monitor'

// Targets "mac system monitor", "mac cpu monitor", "mac menu bar monitor",
// "check mac temperature", "mac battery health" and "activity monitor
// alternative". Matches the app's Monitor screen: live CPU, memory (app,
// wired, compressed), memory pressure and swap, disk read/write, network,
// battery (charge, cycle count, health), temperature state, top apps by CPU /
// memory / disk; free = 1 min history and top 3 apps, Pro = 15 min, all apps,
// Quit. Alerts: memory low, an app hogging the CPU, Mac running hot, startup disk almost full (all
// free) and disk filling up fast (Pro).
export const macSystemMonitorCopy: Localized<ToolCopy> = {
  en: {
    metaTitle: 'Mac System Monitor: CPU, Memory & Menu Bar (Free) | MacDiskCleaner',
    metaDescription:
      'A free Mac system monitor: live CPU, memory pressure, disk, network, battery health and temperature, the busiest apps, and a menu bar widget with smart alerts.',
    keywords: [
      'mac system monitor',
      'mac cpu monitor',
      'mac menu bar system monitor',
      'activity monitor alternative mac',
      'check battery health mac',
      'mac temperature monitor',
      'mac memory monitor',
      'mac performance monitor free',
    ],
    breadcrumb: 'Mac System Monitor',
    h1: 'See what your Mac is doing,',
    h1Accent: 'at a glance.',
    lead: 'MacDiskCleaner’s Monitor shows CPU, memory pressure, disk, network, battery health and temperature live, ranks the apps using the most, and warns you before your Mac slows down or fills up — right from the menu bar.',
    heroPoints: ['Free', 'Menu bar widget', 'Smart alerts', 'Apple silicon & Intel'],
    imageAlt: 'MacDiskCleaner Monitor screen with live CPU, memory, disk, network, battery and top apps',
    whatIsTitle: 'Why use a system monitor on a Mac?',
    whatIsText:
      'Activity Monitor shows every process, which is a lot to read when you just want to know why the fan is loud or the Mac feels slow. A system monitor puts the numbers that matter on one screen — CPU, memory pressure, swap, disk activity, battery and temperature — points to the app behind them and tells you when something needs attention.',
    featuresTitle: 'Everything that matters, on one screen',
    featuresLead: 'Live numbers, the apps behind them, and a heads-up when it counts.',
    features: [
      { title: 'CPU and memory, live', text: 'CPU split into user and system, memory split into app, wired and compressed, plus memory pressure and swap.' },
      { title: 'Disk and network', text: 'Disk read/write and network download/upload, updated every 2 seconds.' },
      { title: 'Battery health', text: 'Charge, charging state, cycle count and battery health in one card.' },
      { title: 'Temperature state', text: 'Normal, Warm or Hot at a glance, with an alert when your Mac runs hot.' },
      { title: 'Top apps', text: 'The apps using the most CPU, memory or disk. Free shows the top 3; Pro shows all and lets you quit them.', pro: true },
      { title: 'Menu bar widget and alerts', text: 'Free space, CPU, memory or battery next to the clock, plus alerts for low memory, an app hogging the CPU, a hot Mac and an almost full disk.' },
    ],
    stepsTitle: 'Find out why your Mac is slow in three steps',
    steps: [
      { title: 'Open Monitor', text: 'Or click the menu bar icon for the quick view.' },
      { title: 'Spot the cause', text: 'High memory pressure, a busy CPU or a hot Mac — and the app behind it.' },
      { title: 'Fix it', text: 'Quit the app, free disk space for swap, or remove login items you don’t need.' },
    ],
    compareTitle: 'System monitoring: MacDiskCleaner vs other Mac apps',
    compareLead: 'An honest look at the apps people compare most often.',
    rows: [
      { label: 'Price', values: ['Free tier + $12.99 one-time Pro', 'Subscription (from about $39.95/yr)', 'Free', '$9.99 one-time'] },
      { label: 'Live memory pressure', values: [true, true, false, false] },
      { label: 'Apps using the most memory', values: [true, true, false, false] },
      { label: 'Low-memory alerts', values: [true, true, false, false] },
      { label: 'No subscription', values: [true, false, true, true] },
    ],
    faq: [
      { q: 'Is there a free system monitor for Mac?', a: 'Yes. MacDiskCleaner’s Monitor, menu bar widget and smart alerts are free. Pro ($12.99 once) adds 15 minutes of history, every app in the list and quitting apps from the Monitor.' },
      { q: 'How do I check battery health on a Mac?', a: 'Open System Settings ▸ Battery and click the info button next to Battery Health, or open Monitor in MacDiskCleaner to see charge, cycle count and health together.' },
      { q: 'How do I see CPU and memory in the menu bar?', a: 'Turn on the menu bar widget in MacDiskCleaner’s Settings ▸ Alerts & Menu Bar and choose free space, CPU, memory or battery to show next to the icon.' },
      { q: 'Why is my Mac running hot?', a: 'Usually one app keeps the CPU busy — a browser tab, a video export or a stuck helper. The Monitor shows the top app; quitting or restarting it normally cools the Mac down.' },
      { q: 'Does the monitor slow my Mac down?', a: 'No. It samples system counters every 2 seconds, which uses a tiny fraction of the CPU.' },
    ],
    related: [
      { href: '/blog/see-ram-usage-mac-menu-bar', label: 'See RAM usage in the menu bar' },
      { href: '/blog/find-app-slowing-down-mac', label: 'Which app is slowing down my Mac?' },
      { href: '/blog/what-is-draining-battery-mac', label: 'What is draining my MacBook battery?' },
      { href: '/blog/activity-monitor-alternative-mac', label: 'Activity Monitor alternative' },
      { href: '/blog/mac-menu-bar-system-monitor', label: 'Menu bar system monitor guide' },
      { href: '/mac-memory-cleaner', label: 'Mac memory cleaner' },
      { href: '/blog/speed-up-mac', label: 'How to speed up a slow Mac' },
      { href: '/blog/how-to-free-up-memory-on-mac', label: 'How to free up memory on a Mac' },
    ],
    ctaTitle: 'Know why your Mac slows down',
    ctaText: 'Download free and turn on the menu bar widget. No account needed.',
  },

  es: {
    metaTitle: 'Monitor del sistema para Mac gratis: CPU, memoria y batería',
    metaDescription:
      'Monitor del sistema gratis para Mac: CPU, presión de memoria, disco, red, batería y temperatura en directo, las apps que más usan y alertas en la barra de menús.',
    keywords: ['monitor del sistema mac', 'monitor cpu mac', 'monitor barra de menús mac', 'alternativa monitor de actividad mac', 'salud de la batería mac', 'temperatura mac'],
    breadcrumb: 'Monitor del sistema para Mac',
    h1: 'Mira qué está haciendo tu Mac,',
    h1Accent: 'de un vistazo.',
    lead: 'El Monitor de MacDiskCleaner muestra en directo CPU, presión de memoria, disco, red, salud de la batería y temperatura, ordena las apps que más consumen y te avisa antes de que el Mac se ralentice o se llene, desde la barra de menús.',
    heroPoints: ['Gratis', 'Widget en la barra de menús', 'Alertas inteligentes', 'Apple silicon e Intel'],
    imageAlt: 'Pantalla Monitor de MacDiskCleaner con CPU, memoria, disco, red, batería y apps principales',
    whatIsTitle: '¿Para qué un monitor del sistema en Mac?',
    whatIsText:
      'Monitor de Actividad muestra todos los procesos, demasiado cuando solo quieres saber por qué suena el ventilador o va lento el Mac. Un monitor del sistema reúne lo importante en una pantalla —CPU, presión de memoria, intercambio, disco, batería y temperatura—, señala la app responsable y te avisa cuando algo necesita atención.',
    featuresTitle: 'Todo lo importante en una pantalla',
    featuresLead: 'Cifras en directo, las apps que hay detrás y un aviso cuando importa.',
    features: [
      { title: 'CPU y memoria en directo', text: 'CPU de usuario y sistema; memoria de apps, permanente y comprimida, con presión de memoria e intercambio.' },
      { title: 'Disco y red', text: 'Lectura/escritura del disco y descarga/subida de red, cada 2 segundos.' },
      { title: 'Salud de la batería', text: 'Carga, estado de carga, ciclos y salud de la batería en una tarjeta.' },
      { title: 'Temperatura', text: 'Normal, templado o caliente de un vistazo, con alerta si el Mac se calienta.' },
      { title: 'Apps principales', text: 'Las apps que más CPU, memoria o disco usan. Gratis muestra las 3 primeras; Pro todas y permite cerrarlas.', pro: true },
      { title: 'Barra de menús y alertas', text: 'Espacio libre, CPU, memoria o batería junto al reloj, y alertas de poca memoria, una app que acapara la CPU, Mac caliente y disco casi lleno.' },
    ],
    stepsTitle: 'Descubre por qué va lento tu Mac en tres pasos',
    steps: [
      { title: 'Abre el Monitor', text: 'O pulsa el icono de la barra de menús.' },
      { title: 'Encuentra la causa', text: 'Presión de memoria alta, CPU ocupada o Mac caliente, y la app responsable.' },
      { title: 'Soluciónalo', text: 'Cierra la app, libera disco para el intercambio o quita ítems de inicio que no necesitas.' },
    ],
    compareTitle: 'Monitorización: MacDiskCleaner frente a otras apps',
    compareLead: 'Una comparación honesta.',
    rows: [
      { label: 'Precio', values: ['Plan gratis + Pro por $12.99 (pago único)', 'Suscripción (desde unos $39.95/año)', 'Gratis', '$9.99 pago único'] },
      { label: 'Presión de memoria en vivo', values: [true, true, false, false] },
      { label: 'Apps que más memoria usan', values: [true, true, false, false] },
      { label: 'Avisos de poca memoria', values: [true, true, false, false] },
      { label: 'Sin suscripción', values: [true, false, true, true] },
    ],
    faq: [
      { q: '¿Hay un monitor del sistema gratis para Mac?', a: 'Sí. El Monitor, el widget de la barra de menús y las alertas de MacDiskCleaner son gratis. Pro ($12.99 una vez) añade 15 minutos de historial, todas las apps y cerrarlas desde el Monitor.' },
      { q: '¿Cómo veo la salud de la batería del Mac?', a: 'Abre Ajustes del Sistema ▸ Batería y pulsa el botón de información junto a Salud de la batería, o abre el Monitor de MacDiskCleaner para ver carga, ciclos y salud juntos.' },
      { q: '¿Cómo veo CPU y memoria en la barra de menús?', a: 'Activa el widget en Ajustes ▸ Alertas y barra de menús de MacDiskCleaner y elige espacio libre, CPU, memoria o batería.' },
      { q: '¿Por qué se calienta mi Mac?', a: 'Normalmente una app mantiene la CPU ocupada: una pestaña, una exportación de vídeo o un proceso atascado. El Monitor muestra la app principal; cerrarla suele enfriar el Mac.' },
      { q: '¿El monitor ralentiza el Mac?', a: 'No. Lee los contadores del sistema cada 2 segundos y usa una fracción mínima de la CPU.' },
    ],
    related: [
      { href: '/blog/see-ram-usage-mac-menu-bar', label: 'Ver la RAM en la barra de menús' },
      { href: '/blog/find-app-slowing-down-mac', label: '¿Qué app ralentiza mi Mac?' },
      { href: '/blog/what-is-draining-battery-mac', label: '¿Qué gasta la batería de mi MacBook?' },
      { href: '/blog/activity-monitor-alternative-mac', label: 'Alternativa al Monitor de Actividad' },
      { href: '/blog/mac-menu-bar-system-monitor', label: 'Guía del monitor en la barra de menús' },
      { href: '/mac-memory-cleaner', label: 'Limpiador de memoria para Mac' },
      { href: '/blog/speed-up-mac', label: 'Cómo acelerar un Mac lento' },
      { href: '/blog/how-to-free-up-memory-on-mac', label: 'Cómo liberar memoria en un Mac' },
    ],
    ctaTitle: 'Descubre por qué se ralentiza tu Mac',
    ctaText: 'Descarga gratis y activa el widget de la barra de menús. Sin cuenta.',
  },

  de: {
    metaTitle: 'Mac-Systemmonitor: CPU, RAM & Menüleiste (gratis) | MacDiskCleaner',
    metaDescription:
      'Kostenloser Systemmonitor für den Mac: CPU, Speicherdruck, Festplatte, Netzwerk, Akku und Temperatur live, die aktivsten Apps und Hinweise in der Menüleiste.',
    keywords: ['mac systemmonitor', 'mac cpu monitor', 'mac menüleiste monitor', 'aktivitätsanzeige alternative', 'batteriezustand mac prüfen', 'mac temperatur anzeigen'],
    breadcrumb: 'Mac Systemmonitor',
    h1: 'Sieh auf einen Blick,',
    h1Accent: 'was dein Mac gerade tut.',
    lead: 'Der Monitor von MacDiskCleaner zeigt CPU, Speicherdruck, Volume, Netzwerk, Batteriezustand und Temperatur live, sortiert die aktivsten Apps und warnt dich, bevor der Mac langsam oder voll wird – direkt aus der Menüleiste.',
    heroPoints: ['Kostenlos', 'Menüleisten-Widget', 'Intelligente Hinweise', 'Apple Silicon & Intel'],
    imageAlt: 'Monitor-Bildschirm von MacDiskCleaner mit CPU, Speicher, Volume, Netzwerk, Batterie und Top-Apps',
    whatIsTitle: 'Wozu ein Systemmonitor auf dem Mac?',
    whatIsText:
      'Die Aktivitätsanzeige listet jeden Prozess – viel zu lesen, wenn du nur wissen willst, warum der Lüfter laut ist. Ein Systemmonitor bündelt das Wichtige auf einem Bildschirm – CPU, Speicherdruck, Auslagerung, Volume, Batterie und Temperatur –, zeigt die verantwortliche App und meldet sich, wenn etwas Aufmerksamkeit braucht.',
    featuresTitle: 'Alles Wichtige auf einem Bildschirm',
    featuresLead: 'Live-Werte, die Apps dahinter und ein Hinweis, wenn es zählt.',
    features: [
      { title: 'CPU und Speicher live', text: 'CPU nach Benutzer und System, Speicher nach App, fest und komprimiert, dazu Speicherdruck und Auslagerung.' },
      { title: 'Volume und Netzwerk', text: 'Lesen/Schreiben und Download/Upload, alle 2 Sekunden aktualisiert.' },
      { title: 'Batteriezustand', text: 'Ladung, Ladestatus, Ladezyklen und Zustand in einer Karte.' },
      { title: 'Temperatur', text: 'Normal, warm oder heiß auf einen Blick, mit Hinweis, wenn der Mac heiß läuft.' },
      { title: 'Top-Apps', text: 'Die Apps mit der meisten CPU-, Speicher- oder Volume-Last. Gratis zeigt die Top 3; Pro alle, mit Beenden.', pro: true },
      { title: 'Menüleiste und Hinweise', text: 'Freier Speicher, CPU, Arbeitsspeicher oder Batterie neben der Uhr, plus Hinweise bei wenig Speicher, einer App mit hoher CPU-Last, heißem Mac und fast vollem Volume.' },
    ],
    stepsTitle: 'In drei Schritten herausfinden, warum der Mac langsam ist',
    steps: [
      { title: 'Monitor öffnen', text: 'Oder auf das Menüleisten-Symbol klicken.' },
      { title: 'Ursache finden', text: 'Hoher Speicherdruck, volle CPU oder heißer Mac – und die App dahinter.' },
      { title: 'Beheben', text: 'App beenden, Platz für die Auslagerung schaffen oder unnötige Anmeldeobjekte entfernen.' },
    ],
    compareTitle: 'Systemüberwachung: MacDiskCleaner und andere Mac-Apps',
    compareLead: 'Ein ehrlicher Vergleich.',
    rows: [
      { label: 'Preis', values: ['Gratis-Version + Pro für $12.99 (einmalig)', 'Abo (ab ca. $39.95/Jahr)', 'Kostenlos', '$9.99 einmalig'] },
      { label: 'Speicherdruck live', values: [true, true, false, false] },
      { label: 'Apps mit dem meisten Speicher', values: [true, true, false, false] },
      { label: 'Hinweise bei wenig Speicher', values: [true, true, false, false] },
      { label: 'Kein Abo', values: [true, false, true, true] },
    ],
    faq: [
      { q: 'Gibt es einen kostenlosen Systemmonitor für den Mac?', a: 'Ja. Monitor, Menüleisten-Widget und Hinweise von MacDiskCleaner sind kostenlos. Pro (einmalig $12.99) bringt 15 Minuten Verlauf, alle Apps und Beenden direkt im Monitor.' },
      { q: 'Wie prüfe ich den Batteriezustand?', a: 'Systemeinstellungen ▸ Batterie, dann die Info-Taste neben Batteriezustand – oder im Monitor von MacDiskCleaner Ladung, Zyklen und Zustand zusammen sehen.' },
      { q: 'Wie zeige ich CPU und Speicher in der Menüleiste?', a: 'Das Widget in MacDiskCleaner unter Einstellungen ▸ Hinweise & Menüleiste einschalten und freien Speicher, CPU, Arbeitsspeicher oder Batterie wählen.' },
      { q: 'Warum wird mein Mac heiß?', a: 'Meist hält eine App die CPU beschäftigt – ein Browser-Tab, ein Video-Export oder ein hängender Prozess. Der Monitor zeigt die Top-App; Beenden kühlt den Mac meist ab.' },
      { q: 'Bremst der Monitor den Mac?', a: 'Nein. Er liest alle 2 Sekunden Systemzähler und braucht nur einen winzigen Teil der CPU.' },
    ],
    related: [
      { href: '/blog/see-ram-usage-mac-menu-bar', label: 'RAM in der Menüleiste anzeigen' },
      { href: '/blog/find-app-slowing-down-mac', label: 'Welche App bremst meinen Mac?' },
      { href: '/blog/what-is-draining-battery-mac', label: 'Was leert den MacBook-Akku?' },
      { href: '/blog/activity-monitor-alternative-mac', label: 'Alternative zur Aktivitätsanzeige' },
      { href: '/blog/mac-menu-bar-system-monitor', label: 'Systemmonitor in der Menüleiste' },
      { href: '/mac-memory-cleaner', label: 'Mac Memory Cleaner' },
      { href: '/blog/speed-up-mac', label: 'Einen langsamen Mac beschleunigen' },
      { href: '/blog/how-to-free-up-memory-on-mac', label: 'Arbeitsspeicher freigeben' },
    ],
    ctaTitle: 'Wissen, warum der Mac langsam wird',
    ctaText: 'Kostenlos laden und das Menüleisten-Widget einschalten. Ohne Konto.',
  },

  fr: {
    metaTitle: 'Moniteur système Mac gratuit : processeur, mémoire, batterie',
    metaDescription:
      'Moniteur système gratuit pour Mac : processeur, pression mémoire, disque, réseau, batterie et température en direct, les apps les plus actives et des alertes.',
    keywords: ['moniteur système mac', 'moniteur processeur mac', 'moniteur barre des menus mac', 'alternative moniteur d’activité', 'santé batterie mac', 'température mac'],
    breadcrumb: 'Moniteur système Mac',
    h1: 'Voyez ce que fait votre Mac,',
    h1Accent: 'en un coup d’œil.',
    lead: 'Le Moniteur de MacDiskCleaner affiche en direct processeur, pression mémoire, disque, réseau, santé de la batterie et température, classe les apps les plus gourmandes et vous prévient avant que le Mac ralentisse ou se remplisse — depuis la barre des menus.',
    heroPoints: ['Gratuit', 'Widget de barre des menus', 'Alertes intelligentes', 'Apple silicon et Intel'],
    imageAlt: 'Écran Moniteur de MacDiskCleaner avec processeur, mémoire, disque, réseau, batterie et apps principales',
    whatIsTitle: 'Pourquoi un moniteur système sur Mac ?',
    whatIsText:
      'Le Moniteur d’activité liste chaque processus, beaucoup à lire quand on veut juste savoir pourquoi le ventilateur souffle. Un moniteur système réunit l’essentiel sur un écran — processeur, pression mémoire, swap, disque, batterie et température —, désigne l’app responsable et vous alerte quand il faut agir.',
    featuresTitle: 'Tout l’essentiel sur un écran',
    featuresLead: 'Des chiffres en direct, les apps derrière et une alerte au bon moment.',
    features: [
      { title: 'Processeur et mémoire en direct', text: 'Processeur utilisateur et système ; mémoire des apps, résidente et compressée, avec pression mémoire et swap.' },
      { title: 'Disque et réseau', text: 'Lecture/écriture et téléchargement/envoi, toutes les 2 secondes.' },
      { title: 'Santé de la batterie', text: 'Charge, état de charge, nombre de cycles et santé sur une carte.' },
      { title: 'Température', text: 'Normale, tiède ou chaude d’un coup d’œil, avec alerte si le Mac chauffe.' },
      { title: 'Apps principales', text: 'Les apps qui utilisent le plus le processeur, la mémoire ou le disque. Gratuit : les 3 premières ; Pro : toutes, avec Quitter.', pro: true },
      { title: 'Barre des menus et alertes', text: 'Espace libre, processeur, mémoire ou batterie près de l’horloge, et alertes mémoire faible, app qui accapare le processeur, Mac chaud et disque presque plein.' },
    ],
    stepsTitle: 'Savoir pourquoi votre Mac est lent en trois étapes',
    steps: [
      { title: 'Ouvrez le Moniteur', text: 'Ou cliquez sur l’icône de la barre des menus.' },
      { title: 'Trouvez la cause', text: 'Pression mémoire élevée, processeur occupé ou Mac chaud — et l’app derrière.' },
      { title: 'Corrigez', text: 'Quittez l’app, libérez du disque pour le swap ou retirez les éléments d’ouverture inutiles.' },
    ],
    compareTitle: 'Surveillance système : MacDiskCleaner et les autres apps Mac',
    compareLead: 'Une comparaison honnête.',
    rows: [
      { label: 'Prix', values: ['Version gratuite + Pro à $12.99 (une fois)', 'Abonnement (dès environ $39.95/an)', 'Gratuit', '$9.99 une fois'] },
      { label: 'Pression mémoire en direct', values: [true, true, false, false] },
      { label: 'Apps les plus gourmandes en mémoire', values: [true, true, false, false] },
      { label: 'Alertes mémoire faible', values: [true, true, false, false] },
      { label: 'Sans abonnement', values: [true, false, true, true] },
    ],
    faq: [
      { q: 'Existe-t-il un moniteur système gratuit pour Mac ?', a: 'Oui. Le Moniteur, le widget de barre des menus et les alertes de MacDiskCleaner sont gratuits. Pro ($12.99 une fois) ajoute 15 minutes d’historique, toutes les apps et Quitter depuis le Moniteur.' },
      { q: 'Comment vérifier la santé de la batterie ?', a: 'Réglages Système ▸ Batterie, puis le bouton d’info près de Santé de la batterie — ou le Moniteur de MacDiskCleaner, qui affiche charge, cycles et santé ensemble.' },
      { q: 'Comment afficher processeur et mémoire dans la barre des menus ?', a: 'Activez le widget dans Réglages ▸ Alertes et barre des menus de MacDiskCleaner et choisissez espace libre, processeur, mémoire ou batterie.' },
      { q: 'Pourquoi mon Mac chauffe-t-il ?', a: 'Le plus souvent, une app occupe le processeur : un onglet, un export vidéo ou un processus bloqué. Le Moniteur indique l’app principale ; la quitter refroidit généralement le Mac.' },
      { q: 'Le moniteur ralentit-il le Mac ?', a: 'Non. Il lit les compteurs système toutes les 2 secondes et n’utilise qu’une infime part du processeur.' },
    ],
    related: [
      { href: '/blog/see-ram-usage-mac-menu-bar', label: 'Voir la RAM dans la barre des menus' },
      { href: '/blog/find-app-slowing-down-mac', label: 'Quelle app ralentit mon Mac ?' },
      { href: '/blog/what-is-draining-battery-mac', label: 'Qu’est-ce qui vide la batterie du MacBook ?' },
      { href: '/blog/activity-monitor-alternative-mac', label: 'Alternative au Moniteur d’activité' },
      { href: '/blog/mac-menu-bar-system-monitor', label: 'Moniteur dans la barre des menus' },
      { href: '/mac-memory-cleaner', label: 'Nettoyeur de mémoire Mac' },
      { href: '/blog/speed-up-mac', label: 'Accélérer un Mac lent' },
      { href: '/blog/how-to-free-up-memory-on-mac', label: 'Libérer de la mémoire sur Mac' },
    ],
    ctaTitle: 'Comprenez pourquoi votre Mac ralentit',
    ctaText: 'Téléchargez gratuitement et activez le widget de barre des menus. Sans compte.',
  },
  ja: ja.macSystemMonitorCopy,
  it: it.macSystemMonitorCopy,
  'pt-br': ptBr.macSystemMonitorCopy,
  ko: ko.macSystemMonitorCopy,
  'zh-hant': zhHant.macSystemMonitorCopy,
  tr: tr.macSystemMonitorCopy,
  nl: nl.macSystemMonitorCopy,
  ka: kaCopy.macSystemMonitorCopy,
  ca: caCopy.macSystemMonitorCopy,
  ms: msCopy.macSystemMonitorCopy,
  sr: srCopy.macSystemMonitorCopy,
  hr: hrCopy.macSystemMonitorCopy,
  ru: ruCopy.macSystemMonitorCopy,
  ro: roCopy.macSystemMonitorCopy,
  he: heCopy.macSystemMonitorCopy,
  th: thCopy.macSystemMonitorCopy,
  id: idCopy.macSystemMonitorCopy,
  sv: svCopy.macSystemMonitorCopy,
  pl: plCopy.macSystemMonitorCopy,
  ar: arCopy.macSystemMonitorCopy,
  'zh-hans': zhHansCopy.macSystemMonitorCopy,
}
