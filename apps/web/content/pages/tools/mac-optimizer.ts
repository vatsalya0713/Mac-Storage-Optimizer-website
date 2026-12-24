import type { Localized } from '@/lib/localized'
import type { ToolCopy } from './types'
import * as ja from '@/content/pages/i18n/ja/mac-optimizer'
import * as it from '@/content/pages/i18n/it/mac-optimizer'
import * as ptBr from '@/content/pages/i18n/pt-br/mac-optimizer'
import * as ko from '@/content/pages/i18n/ko/mac-optimizer'
import * as zhHant from '@/content/pages/i18n/zh-hant/mac-optimizer'
import * as tr from '@/content/pages/i18n/tr/mac-optimizer'
import * as nl from '@/content/pages/i18n/nl/mac-optimizer'
import * as kaCopy from '@/content/pages/i18n/ka/mac-optimizer'
import * as caCopy from '@/content/pages/i18n/ca/mac-optimizer'
import * as msCopy from '@/content/pages/i18n/ms/mac-optimizer'
import * as srCopy from '@/content/pages/i18n/sr/mac-optimizer'
import * as hrCopy from '@/content/pages/i18n/hr/mac-optimizer'
import * as ruCopy from '@/content/pages/i18n/ru/mac-optimizer'
import * as roCopy from '@/content/pages/i18n/ro/mac-optimizer'
import * as heCopy from '@/content/pages/i18n/he/mac-optimizer'
import * as thCopy from '@/content/pages/i18n/th/mac-optimizer'
import * as idCopy from '@/content/pages/i18n/id/mac-optimizer'
import * as svCopy from '@/content/pages/i18n/sv/mac-optimizer'
import * as plCopy from '@/content/pages/i18n/pl/mac-optimizer'
import * as arCopy from '@/content/pages/i18n/ar/mac-optimizer'
import * as zhHansCopy from '@/content/pages/i18n/zh-hans/mac-optimizer'

// Targets "mac optimizer", "mac storage optimizer", "optimize mac storage"
// and "best cleaner for mac" style searches from people whose Mac feels full
// or slow.
export const macOptimizerCopy: Localized<ToolCopy> = {
  en: {
    metaTitle: 'Mac Storage Optimizer — Optimize Mac & Free Up Space | MacDiskCleaner',
    metaDescription:
      'A Mac storage optimizer that clears junk, duplicates and large files, trims login items and shows live CPU and memory. Free to scan, no subscription.',
    keywords: [
      'mac optimizer',
      'mac storage optimizer',
      'mac storage optimizer free',
      'optimize mac storage',
      'mac optimization app',
      'best cleaner for mac',
      'mac cleaner and optimizer',
      'optimize macbook',
      'free up space on mac',
    ],
    breadcrumb: 'Mac Optimizer',
    h1: 'Optimize your Mac’s storage,',
    h1Accent: 'without the guesswork.',
    lead: 'MacDiskCleaner clears the files that fill your disk, trims the apps that start with your Mac and shows live CPU, memory and disk use — all in one place, with every change shown before it happens.',
    heroPoints: ['Free to scan', 'No subscription', 'Trash-first cleanup', 'Live system monitor'],
    imageAlt: 'MacDiskCleaner Mac optimizer dashboard showing storage use and space to free up',
    whatIsTitle: 'What does a Mac optimizer do?',
    whatIsText:
      'A Mac optimizer frees up storage and removes background load. It clears caches, duplicates, large unused files and app leftovers, and lets you remove apps that launch at login. A full startup disk slows a Mac down because macOS needs free space for memory swap, updates and caches, so freeing space is usually the biggest win.',
    featuresTitle: 'One app to keep your Mac lean',
    featuresLead: 'Storage, startup and live system health, side by side.',
    features: [
      { title: 'Junk & cache cleanup', text: 'App caches, logs and temporary files that build up over months, labelled by how safe they are to remove.' },
      { title: 'Duplicates & large files', text: 'Exact copies found by file contents, and the biggest forgotten files sorted by size.' },
      { title: 'Developer & AI cleanup', text: 'Xcode data, node_modules, package caches and local AI models, with a note on what downloads again.' },
      { title: 'Startup Manager', text: 'See the apps that open at login and remove the ones you don’t need.', pro: true },
      { title: 'Live System Monitor', text: 'CPU, memory, disk, network and battery health in real time, plus which apps use the most.' },
      { title: 'Scheduled scans', text: 'Let MacDiskCleaner check your Mac quietly on a schedule and tell you when there is space to free.', pro: true },
    ],
    stepsTitle: 'Optimize your Mac in three steps',
    steps: [
      { title: 'Scan', text: 'Run a quick or deep scan. Nothing is changed while it looks.' },
      { title: 'Review', text: 'See what was found, grouped by type with sizes, and pick what to remove.' },
      { title: 'Optimize', text: 'Files go to the Trash so you can put them back, and removed login items can be added again in System Settings.' },
    ],
    compareTitle: 'MacDiskCleaner vs other Mac optimizers',
    compareLead: 'An honest look at the apps people compare most often.',
    rows: [
      { label: 'Price', values: ['Free tier + $12.99 one-time Pro', 'Subscription (from about $39.95/yr)', 'Free', '$9.99 one-time'] },
      { label: 'Junk & cache cleanup', values: [true, true, true, false] },
      { label: 'Duplicate file finder', values: [true, true, false, false] },
      { label: 'Developer cleanup (Xcode, node_modules…)', values: [true, 'Partly', false, false] },
      { label: 'Live CPU & memory monitor', values: [true, true, false, false] },
      { label: 'Malware scanning', values: [false, true, false, false] },
    ],
    faq: [
      { q: 'What is the best cleaner and optimizer for Mac?', a: 'For most people it is one that frees real space, shows every file before removing it and doesn’t lock you into a subscription. MacDiskCleaner does that for a one-time $12.99 with a free tier. CleanMyMac is a broad suite with malware scanning on a yearly plan, and OnyX is a free maintenance toolbox for technical users.' },
      { q: 'Will optimizing my Mac make it faster?', a: 'It helps most when your startup disk is nearly full or many apps launch at login. If you already have plenty of free space, removing files won’t noticeably change speed — turning off unneeded login items usually helps more.' },
      { q: 'How do I optimize Mac storage for free?', a: 'Turn on the suggestions in System Settings → General → Storage, empty the Trash and delete old downloads. MacDiskCleaner’s free tier scans your whole Mac and lets you clean up to 2 GB in total, which is often enough to get past a “disk almost full” warning.' },
      { q: 'Is it safe to use a Mac optimizer?', a: 'Yes, if it shows what it changes and can undo it. MacDiskCleaner moves files to the Trash instead of erasing them, blocks system folders, Keychains and Preferences, and only removes the login items you choose.' },
      { q: 'Does MacDiskCleaner “clean RAM”?', a: 'No. Memory “cleaners” mostly push data out that macOS will load again. MacDiskCleaner shows memory pressure and the apps using the most memory, so you can quit the right one.' },
      { q: 'Is it a subscription?', a: 'No. Pro is a single $12.99 payment with lifetime updates and a 30-day refund.' },
    ],
    related: [
      { href: '/disk-space-analyzer-mac', label: 'Mac disk space analyzer' },
      { href: '/mac-cleaner', label: 'Mac cleaner app' },
      { href: '/blog/how-to-clean-up-mac-hard-drive', label: 'How to clean up your Mac hard drive' },
      { href: '/blog/clear-cache-mac', label: 'How to clear cache on a Mac' },
    ],
    ctaTitle: 'Give your Mac room to breathe',
    ctaText: 'Download free, scan your Mac and see what can be cleared — no account needed.',
  },

  es: {
    metaTitle: 'Optimizador para Mac: optimiza el almacenamiento | MacDiskCleaner',
    metaDescription:
      'Optimizador de almacenamiento para Mac: borra basura, duplicados y archivos grandes, controla los ítems de inicio y mira CPU y memoria. Sin suscripción.',
    keywords: [
      'optimizador mac',
      'optimizar almacenamiento mac',
      'optimizar mac',
      'mejor limpiador para mac',
      'limpiador y optimizador mac',
      'liberar espacio mac',
      'mac optimizer',
    ],
    breadcrumb: 'Optimizador para Mac',
    h1: 'Optimiza el almacenamiento de tu Mac',
    h1Accent: 'sin adivinar.',
    lead: 'MacDiskCleaner borra los archivos que llenan tu disco, controla las apps que arrancan con el Mac y muestra CPU, memoria y disco en directo, todo en un mismo lugar y enseñándote cada cambio antes de hacerlo.',
    heroPoints: ['Análisis gratis', 'Sin suscripción', 'Todo va a la Papelera', 'Monitor del sistema en directo'],
    imageAlt: 'Panel del optimizador de Mac MacDiskCleaner con el almacenamiento usado y el espacio que se puede liberar',
    whatIsTitle: '¿Qué hace un optimizador para Mac?',
    whatIsText:
      'Un optimizador para Mac libera almacenamiento y quita carga en segundo plano. Borra cachés, duplicados, archivos grandes sin usar y restos de apps, y te deja quitar las apps que se abren al iniciar sesión. Un disco de arranque lleno ralentiza el Mac porque macOS necesita espacio para la memoria virtual, las actualizaciones y las cachés, así que liberar espacio suele ser lo que más se nota.',
    featuresTitle: 'Una app para mantener tu Mac ligero',
    featuresLead: 'Almacenamiento, inicio y estado del sistema, juntos.',
    features: [
      { title: 'Limpieza de basura y cachés', text: 'Cachés, registros y temporales que se acumulan durante meses, marcados según lo seguro que es quitarlos.' },
      { title: 'Duplicados y archivos grandes', text: 'Copias exactas encontradas por su contenido y los archivos olvidados más grandes, ordenados por tamaño.' },
      { title: 'Limpieza de desarrollo e IA', text: 'Datos de Xcode, node_modules, cachés de paquetes y modelos de IA locales, indicando qué se vuelve a descargar.' },
      { title: 'Gestor de inicio', text: 'Ve las apps que se abren al iniciar sesión y quita las que no necesitas.', pro: true },
      { title: 'Monitor del sistema en directo', text: 'CPU, memoria, disco, red y salud de la batería en tiempo real, y qué apps consumen más.' },
      { title: 'Análisis programados', text: 'MacDiskCleaner revisa tu Mac en segundo plano y te avisa cuando hay espacio que liberar.', pro: true },
    ],
    stepsTitle: 'Optimiza tu Mac en tres pasos',
    steps: [
      { title: 'Analiza', text: 'Haz un análisis rápido o profundo. No se cambia nada mientras busca.' },
      { title: 'Revisa', text: 'Mira lo encontrado, agrupado por tipo y con tamaños, y elige qué quitar.' },
      { title: 'Optimiza', text: 'Los archivos van a la Papelera para que puedas recuperarlos, y los ítems de inicio quitados se pueden volver a añadir en Ajustes del Sistema.' },
    ],
    compareTitle: 'MacDiskCleaner frente a otros optimizadores',
    compareLead: 'Una comparación honesta con las apps que más se comparan.',
    rows: [
      { label: 'Precio', values: ['Plan gratis + Pro por $12.99 (pago único)', 'Suscripción (desde unos $39.95/año)', 'Gratis', '$9.99 (pago único)'] },
      { label: 'Limpieza de basura y cachés', values: [true, true, true, false] },
      { label: 'Buscador de duplicados', values: [true, true, false, false] },
      { label: 'Limpieza de desarrollo (Xcode, node_modules…)', values: [true, 'En parte', false, false] },
      { label: 'Monitor de CPU y memoria', values: [true, true, false, false] },
      { label: 'Análisis de malware', values: [false, true, false, false] },
    ],
    faq: [
      { q: '¿Cuál es el mejor limpiador y optimizador para Mac?', a: 'Para la mayoría, uno que libere espacio real, enseñe cada archivo antes de quitarlo y no te ate a una suscripción. MacDiskCleaner lo hace por $12.99 una vez, con plan gratis. CleanMyMac es una suite amplia con análisis de malware en plan anual, y OnyX es una caja de herramientas gratis para usuarios técnicos.' },
      { q: '¿Optimizar el Mac lo hace más rápido?', a: 'Ayuda sobre todo cuando el disco de arranque está casi lleno o muchas apps se abren al iniciar sesión. Si ya tienes mucho espacio libre, borrar archivos no cambiará mucho la velocidad; desactivar ítems de inicio suele ayudar más.' },
      { q: '¿Cómo optimizo el almacenamiento del Mac gratis?', a: 'Activa las recomendaciones de Ajustes del Sistema → General → Almacenamiento, vacía la Papelera y borra descargas antiguas. El plan gratis de MacDiskCleaner analiza todo el Mac y permite limpiar hasta 2 GB en total, a menudo suficiente para quitar el aviso de disco casi lleno.' },
      { q: '¿Es seguro usar un optimizador para Mac?', a: 'Sí, si muestra lo que cambia y permite deshacerlo. MacDiskCleaner envía los archivos a la Papelera en lugar de borrarlos, bloquea carpetas del sistema, llaveros y preferencias, y solo quita los ítems de inicio que tú eliges.' },
      { q: '¿MacDiskCleaner «limpia la RAM»?', a: 'No. Los «limpiadores de memoria» sobre todo expulsan datos que macOS volverá a cargar. MacDiskCleaner muestra la presión de memoria y qué apps usan más, para que cierres la adecuada.' },
      { q: '¿Es una suscripción?', a: 'No. Pro es un pago único de $12.99 con actualizaciones de por vida y reembolso en 30 días.' },
    ],
    related: [
      { href: '/disk-space-analyzer-mac', label: 'Analizador de disco para Mac' },
      { href: '/mac-cleaner', label: 'App limpiador de Mac' },
      { href: '/blog/how-to-clean-up-mac-hard-drive', label: 'Cómo limpiar el disco duro del Mac' },
      { href: '/blog/clear-cache-mac', label: 'Cómo borrar la caché en el Mac' },
    ],
    ctaTitle: 'Dale espacio a tu Mac',
    ctaText: 'Descárgalo gratis, analiza tu Mac y mira qué se puede liberar, sin crear cuenta.',
  },

  de: {
    metaTitle: 'Mac Optimierer – Mac-Speicher optimieren | MacDiskCleaner',
    metaDescription:
      'Speicher-Optimierer für den Mac: entfernt Junk, Duplikate und große Dateien, verwaltet Anmeldeobjekte und zeigt CPU und Speicher live. Ohne Abo.',
    keywords: [
      'mac optimierer',
      'mac speicher optimieren',
      'mac optimieren',
      'bester mac cleaner',
      'mac cleaner und optimierer',
      'speicherplatz freigeben mac',
      'mac optimizer',
    ],
    breadcrumb: 'Mac Optimierer',
    h1: 'Optimiere den Speicher deines Mac',
    h1Accent: 'ohne Rätselraten.',
    lead: 'MacDiskCleaner entfernt die Dateien, die deine Festplatte füllen, verwaltet die Apps, die mit dem Mac starten, und zeigt CPU, Arbeitsspeicher und Festplatte live – alles an einem Ort, jede Änderung vorher sichtbar.',
    heroPoints: ['Kostenlos scannen', 'Kein Abo', 'Erst in den Papierkorb', 'System-Monitor live'],
    imageAlt: 'Dashboard des Mac-Optimierers MacDiskCleaner mit Speichernutzung und freizugebendem Platz',
    whatIsTitle: 'Was macht ein Mac-Optimierer?',
    whatIsText:
      'Ein Mac-Optimierer schafft Speicherplatz und nimmt Last aus dem Hintergrund. Er entfernt Caches, Duplikate, große ungenutzte Dateien und App-Reste und lässt dich Apps entfernen, die beim Anmelden starten. Ein volles Startvolume bremst den Mac, weil macOS freien Platz für Auslagerung, Updates und Caches braucht – Platz schaffen bringt daher meist am meisten.',
    featuresTitle: 'Eine App, die deinen Mac schlank hält',
    featuresLead: 'Speicher, Autostart und Systemzustand nebeneinander.',
    features: [
      { title: 'Junk & Caches', text: 'App-Caches, Protokolle und temporäre Dateien aus Monaten – markiert danach, wie sicher das Entfernen ist.' },
      { title: 'Duplikate & große Dateien', text: 'Exakte Kopien nach Dateiinhalt und die größten vergessenen Dateien, nach Größe sortiert.' },
      { title: 'Entwickler- & KI-Aufräumen', text: 'Xcode-Daten, node_modules, Paket-Caches und lokale KI-Modelle – mit Hinweis, was neu geladen wird.' },
      { title: 'Autostart-Verwaltung', text: 'Apps sehen, die beim Anmelden starten, und Unnötige entfernen.', pro: true },
      { title: 'System-Monitor live', text: 'CPU, Arbeitsspeicher, Festplatte, Netzwerk und Batteriezustand in Echtzeit – und welche Apps am meisten nutzen.' },
      { title: 'Geplante Scans', text: 'MacDiskCleaner prüft deinen Mac im Hintergrund und meldet sich, wenn Platz frei werden kann.', pro: true },
    ],
    stepsTitle: 'Den Mac in drei Schritten optimieren',
    steps: [
      { title: 'Scannen', text: 'Schnell- oder Tiefenscan starten. Beim Suchen wird nichts verändert.' },
      { title: 'Prüfen', text: 'Funde nach Art und Größe sehen und auswählen, was weg soll.' },
      { title: 'Optimieren', text: 'Dateien wandern in den Papierkorb und lassen sich zurücklegen; entfernte Anmeldeobjekte kannst du in den Systemeinstellungen wieder hinzufügen.' },
    ],
    compareTitle: 'MacDiskCleaner im Vergleich mit anderen Optimierern',
    compareLead: 'Ein ehrlicher Blick auf die am häufigsten verglichenen Apps.',
    rows: [
      { label: 'Preis', values: ['Gratis-Version + Pro für einmalig $12.99', 'Abo (ab ca. $39.95/Jahr)', 'Kostenlos', 'Einmalig $9.99'] },
      { label: 'Junk & Caches entfernen', values: [true, true, true, false] },
      { label: 'Duplikate finden', values: [true, true, false, false] },
      { label: 'Entwickler-Aufräumen (Xcode, node_modules…)', values: [true, 'Teilweise', false, false] },
      { label: 'CPU- & Speicher-Monitor', values: [true, true, false, false] },
      { label: 'Malware-Scan', values: [false, true, false, false] },
    ],
    faq: [
      { q: 'Was ist der beste Cleaner und Optimierer für den Mac?', a: 'Für die meisten einer, der echten Platz schafft, jede Datei vor dem Entfernen zeigt und nicht an ein Abo bindet. MacDiskCleaner leistet das für einmalig $12.99 mit Gratis-Version. CleanMyMac ist eine breite Suite mit Malware-Scan im Jahresabo, OnyX ein kostenloser Werkzeugkasten für Technik-Fans.' },
      { q: 'Wird mein Mac durch Optimieren schneller?', a: 'Am meisten hilft es bei fast vollem Startvolume oder vielen Apps im Autostart. Mit viel freiem Platz ändert Löschen kaum etwas am Tempo – unnötige Anmeldeobjekte abzuschalten bringt dann mehr.' },
      { q: 'Wie optimiere ich den Mac-Speicher kostenlos?', a: 'Aktiviere die Empfehlungen unter Systemeinstellungen → Allgemein → Speicher, leere den Papierkorb und lösche alte Downloads. Die Gratis-Version von MacDiskCleaner scannt den ganzen Mac und räumt insgesamt bis zu 2 GB auf – oft genug gegen die Warnung „Startvolume fast voll“.' },
      { q: 'Ist ein Mac-Optimierer sicher?', a: 'Ja, wenn er zeigt, was er ändert, und es rückgängig machen kann. MacDiskCleaner legt Dateien in den Papierkorb statt sie zu löschen, sperrt Systemordner, Schlüsselbunde und Einstellungen und entfernt nur die Anmeldeobjekte, die du wählst.' },
      { q: 'Kann MacDiskCleaner den „RAM aufräumen“?', a: 'Nein. „RAM-Cleaner“ verdrängen meist nur Daten, die macOS wieder lädt. MacDiskCleaner zeigt den Speicherdruck und die Apps mit dem größten Verbrauch, damit du gezielt eine beendest.' },
      { q: 'Ist es ein Abo?', a: 'Nein. Pro ist eine einmalige Zahlung von $12.99 mit lebenslangen Updates und 30 Tagen Rückerstattung.' },
    ],
    related: [
      { href: '/disk-space-analyzer-mac', label: 'Speicherplatz-Analyse für den Mac' },
      { href: '/mac-cleaner', label: 'Mac-Cleaner-App' },
      { href: '/blog/how-to-clean-up-mac-hard-drive', label: 'Mac-Festplatte aufräumen' },
      { href: '/blog/clear-cache-mac', label: 'Cache auf dem Mac leeren' },
    ],
    ctaTitle: 'Gib deinem Mac wieder Luft',
    ctaText: 'Kostenlos laden, Mac scannen und sehen, was frei werden kann – ohne Konto.',
  },

  fr: {
    metaTitle: 'Optimiseur Mac : optimisez le stockage de votre Mac | MacDiskCleaner',
    metaDescription:
      'Optimiseur de stockage pour Mac : supprime fichiers inutiles, doublons et gros fichiers, gère les éléments de connexion et affiche CPU et mémoire. Sans abonnement.',
    keywords: [
      'optimiseur mac',
      'optimiser stockage mac',
      'optimiser mac',
      'meilleur nettoyeur mac',
      'nettoyeur et optimiseur mac',
      'libérer de l’espace mac',
      'mac optimizer',
    ],
    breadcrumb: 'Optimiseur Mac',
    h1: 'Optimisez le stockage de votre Mac',
    h1Accent: 'sans deviner.',
    lead: 'MacDiskCleaner supprime les fichiers qui remplissent votre disque, gère les apps qui démarrent avec le Mac et affiche en direct CPU, mémoire et disque — au même endroit, chaque changement étant montré avant d’être fait.',
    heroPoints: ['Analyse gratuite', 'Sans abonnement', 'Tout passe par la Corbeille', 'Moniteur système en direct'],
    imageAlt: 'Tableau de bord de l’optimiseur Mac MacDiskCleaner avec le stockage utilisé et l’espace à libérer',
    whatIsTitle: 'Que fait un optimiseur pour Mac ?',
    whatIsText:
      'Un optimiseur pour Mac libère du stockage et allège l’arrière-plan. Il supprime caches, doublons, gros fichiers inutilisés et restes d’apps, et permet de retirer les apps lancées à la connexion. Un disque de démarrage plein ralentit le Mac, car macOS a besoin d’espace libre pour la mémoire virtuelle, les mises à jour et les caches : libérer de l’espace est donc souvent le gain le plus net.',
    featuresTitle: 'Une app pour garder votre Mac léger',
    featuresLead: 'Stockage, démarrage et état du système, côte à côte.',
    features: [
      { title: 'Fichiers inutiles et caches', text: 'Caches, journaux et fichiers temporaires accumulés depuis des mois, classés selon leur sûreté de suppression.' },
      { title: 'Doublons et gros fichiers', text: 'Copies exactes repérées par leur contenu et les plus gros fichiers oubliés, triés par taille.' },
      { title: 'Nettoyage dev et IA', text: 'Données Xcode, node_modules, caches de paquets et modèles d’IA locaux, avec une note sur ce qui se retélécharge.' },
      { title: 'Gestionnaire de démarrage', text: 'Voyez les apps lancées à la connexion et retirez celles qui ne servent pas.', pro: true },
      { title: 'Moniteur système en direct', text: 'CPU, mémoire, disque, réseau et santé de la batterie en temps réel, et les apps les plus gourmandes.' },
      { title: 'Analyses planifiées', text: 'MacDiskCleaner vérifie votre Mac en arrière-plan et vous prévient quand de l’espace peut être libéré.', pro: true },
    ],
    stepsTitle: 'Optimisez votre Mac en trois étapes',
    steps: [
      { title: 'Analysez', text: 'Lancez une analyse rapide ou approfondie. Rien n’est modifié pendant la recherche.' },
      { title: 'Vérifiez', text: 'Consultez les résultats par type et par taille, et choisissez ce qu’il faut supprimer.' },
      { title: 'Optimisez', text: 'Les fichiers vont à la Corbeille et peuvent être remis en place ; les éléments de connexion retirés peuvent être rajoutés dans Réglages Système.' },
    ],
    compareTitle: 'MacDiskCleaner face aux autres optimiseurs',
    compareLead: 'Un regard honnête sur les apps les plus comparées.',
    rows: [
      { label: 'Prix', values: ['Offre gratuite + Pro à $12.99 (paiement unique)', 'Abonnement (à partir d’environ $39.95/an)', 'Gratuit', '$9.99 (paiement unique)'] },
      { label: 'Nettoyage des fichiers inutiles et caches', values: [true, true, true, false] },
      { label: 'Recherche de doublons', values: [true, true, false, false] },
      { label: 'Nettoyage dev (Xcode, node_modules…)', values: [true, 'En partie', false, false] },
      { label: 'Moniteur CPU et mémoire', values: [true, true, false, false] },
      { label: 'Analyse antimalware', values: [false, true, false, false] },
    ],
    faq: [
      { q: 'Quel est le meilleur nettoyeur et optimiseur pour Mac ?', a: 'Pour la plupart, celui qui libère un vrai espace, montre chaque fichier avant de le supprimer et n’impose pas d’abonnement. MacDiskCleaner le fait pour $12.99 une fois, avec une offre gratuite. CleanMyMac est une suite large avec antimalware en formule annuelle, et OnyX une boîte à outils gratuite pour utilisateurs avertis.' },
      { q: 'Optimiser mon Mac le rendra-t-il plus rapide ?', a: 'Surtout si le disque de démarrage est presque plein ou si beaucoup d’apps se lancent à la connexion. Avec beaucoup d’espace libre, supprimer des fichiers change peu la vitesse ; désactiver les éléments de connexion inutiles aide davantage.' },
      { q: 'Comment optimiser le stockage du Mac gratuitement ?', a: 'Activez les recommandations de Réglages Système → Général → Stockage, videz la Corbeille et supprimez les anciens téléchargements. L’offre gratuite de MacDiskCleaner analyse tout le Mac et nettoie jusqu’à 2 Go au total, souvent assez pour faire disparaître l’alerte « disque presque plein ».' },
      { q: 'Un optimiseur pour Mac est-il sûr ?', a: 'Oui, s’il montre ce qu’il change et permet de l’annuler. MacDiskCleaner place les fichiers dans la Corbeille au lieu de les effacer, bloque dossiers système, trousseaux et préférences, et ne retire que les éléments de connexion que vous choisissez.' },
      { q: 'MacDiskCleaner « nettoie-t-il la RAM » ?', a: 'Non. Les « nettoyeurs de mémoire » chassent surtout des données que macOS rechargera. MacDiskCleaner affiche la pression mémoire et les apps qui en consomment le plus, pour quitter la bonne.' },
      { q: 'Est-ce un abonnement ?', a: 'Non. Pro est un paiement unique de $12.99 avec mises à jour à vie et remboursement sous 30 jours.' },
    ],
    related: [
      { href: '/disk-space-analyzer-mac', label: 'Analyseur d’espace disque pour Mac' },
      { href: '/mac-cleaner', label: 'App de nettoyage pour Mac' },
      { href: '/blog/how-to-clean-up-mac-hard-drive', label: 'Nettoyer le disque dur de son Mac' },
      { href: '/blog/clear-cache-mac', label: 'Vider le cache sur Mac' },
    ],
    ctaTitle: 'Redonnez de l’air à votre Mac',
    ctaText: 'Téléchargez gratuitement, analysez votre Mac et voyez ce qui peut être libéré, sans compte.',
  },
  ja: ja.macOptimizerCopy,
  it: it.macOptimizerCopy,
  'pt-br': ptBr.macOptimizerCopy,
  ko: ko.macOptimizerCopy,
  'zh-hant': zhHant.macOptimizerCopy,
  tr: tr.macOptimizerCopy,
  nl: nl.macOptimizerCopy,
  ka: kaCopy.macOptimizerCopy,
  ca: caCopy.macOptimizerCopy,
  ms: msCopy.macOptimizerCopy,
  sr: srCopy.macOptimizerCopy,
  hr: hrCopy.macOptimizerCopy,
  ru: ruCopy.macOptimizerCopy,
  ro: roCopy.macOptimizerCopy,
  he: heCopy.macOptimizerCopy,
  th: thCopy.macOptimizerCopy,
  id: idCopy.macOptimizerCopy,
  sv: svCopy.macOptimizerCopy,
  pl: plCopy.macOptimizerCopy,
  ar: arCopy.macOptimizerCopy,
  'zh-hans': zhHansCopy.macOptimizerCopy,
}
