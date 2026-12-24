import type { Localized } from '@/lib/localized'
import type { FaqItem } from '@/components/site/FaqSection'
import * as ja from '@/content/pages/i18n/ja/help'
import * as it from '@/content/pages/i18n/it/help'
import * as ptBr from '@/content/pages/i18n/pt-br/help'
import * as ko from '@/content/pages/i18n/ko/help'
import * as zhHant from '@/content/pages/i18n/zh-hant/help'
import * as tr from '@/content/pages/i18n/tr/help'
import * as nl from '@/content/pages/i18n/nl/help'
import * as kaCopy from '@/content/pages/i18n/ka/help'
import * as caCopy from '@/content/pages/i18n/ca/help'
import * as msCopy from '@/content/pages/i18n/ms/help'
import * as srCopy from '@/content/pages/i18n/sr/help'
import * as hrCopy from '@/content/pages/i18n/hr/help'
import * as ruCopy from '@/content/pages/i18n/ru/help'
import * as roCopy from '@/content/pages/i18n/ro/help'
import * as heCopy from '@/content/pages/i18n/he/help'
import * as thCopy from '@/content/pages/i18n/th/help'
import * as idCopy from '@/content/pages/i18n/id/help'
import * as svCopy from '@/content/pages/i18n/sv/help'
import * as plCopy from '@/content/pages/i18n/pl/help'
import * as arCopy from '@/content/pages/i18n/ar/help'
import * as zhHansCopy from '@/content/pages/i18n/zh-hans/help'

export type HelpTopicId = 'start' | 'cleaning' | 'auto' | 'pro' | 'trouble' | 'privacy'

export type HelpCopy = {
  metaTitle: string
  metaDescription: string
  breadcrumb: string
  h1: string
  h1Accent: string
  lead: string
  topicsTitle: string
  topics: { id: HelpTopicId; title: string; summary: string; items: FaqItem[] }[]
  contactTitle: string
  contactText: string
  contactButton: string
  guidesLink: string
}

export const helpCopy: Localized<HelpCopy> = {
  en: {
    metaTitle: 'MacDiskCleaner Help — Setup, Cleaning, Auto-Clean, Licenses & Support',
    metaDescription:
      'How to set up MacDiskCleaner, clean safely, use Auto-Clean, smart alerts and the menu bar widget, activate or move a Pro license, and get support.',
    breadcrumb: 'Help',
    h1: 'MacDiskCleaner',
    h1Accent: 'Help Center',
    lead: 'Quick answers for getting started, cleaning safely, Auto-Clean, your Pro license and fixing common problems.',
    topicsTitle: 'Browse by topic',
    topics: [
      {
        id: 'start',
        title: 'Getting started',
        summary: 'Install, first scan and Full Disk Access.',
        items: [
          { q: 'How do I install MacDiskCleaner?', a: 'Download it from macdiskcleaner.com, open the downloaded file and drag MacDiskCleaner into your Applications folder. Open it from Applications; if macOS asks whether to open an app downloaded from the internet, click Open.' },
          { q: 'How do I run my first scan?', a: 'Click Scan on the Dashboard and choose what to look for. Scanning is free and unlimited, and nothing is removed until you choose to clean.' },
          { q: 'Do I need to allow Full Disk Access?', a: 'It is optional. Without it, macOS hides some folders (Mail, Messages, Safari and some app data), so results are less complete. To allow it, open System Settings → Privacy & Security → Full Disk Access, switch on MacDiskCleaner, then quit and reopen the app.' },
        ],
      },
      {
        id: 'cleaning',
        title: 'Cleaning safely',
        summary: 'What gets removed, and how to undo it.',
        items: [
          { q: 'Where do removed files go?', a: 'Everything MacDiskCleaner removes goes to the Trash first. Open Recently Deleted in the sidebar to see what was removed and put items back, as long as the Trash has not been emptied.' },
          { q: 'How do I empty the Trash?', a: 'Open Trash in the sidebar to see how much space it holds and what is in it, then click Empty Trash and confirm. Emptying erases the files for good, so check Recently Deleted first if you might want something back.' },
          { q: 'Can I stop MacDiskCleaner from touching a folder?', a: 'Yes. In Settings, add the folder under "Never touch these folders". It is left out of results and can never be removed by the app.' },
          { q: 'Is it safe to clean caches?', a: 'Yes. Apps rebuild their caches when needed. MacDiskCleaner never touches macOS system folders, and the first launch of an app after cleaning may just be a little slower.' },
        ],
      },
      {
        id: 'auto',
        title: 'Auto-Clean, alerts & menu bar',
        summary: 'Automatic cleaning, notifications and the widget.',
        items: [
          { q: 'How does Auto-Clean work?', a: 'Turn it on in Settings → Auto-Clean and choose every 7 days or every month. It moves app caches, logs and old temporary files in your home folder to the Trash. It skips apps that are open and anything changed in the last day, and never touches documents, photos or backups. On the free plan it uses your free cleanup allowance; Pro has no limit.' },
          { q: 'What are smart alerts?', a: 'Short notifications when your startup disk is almost full, memory is running low, an app keeps the CPU busy for minutes, or your Mac is running hot. Turn them all off, or just one kind, in Settings → Alerts & Menu Bar.' },
          { q: 'What does the menu bar widget show, and how do I hide it?', a: 'Click the icon for the disk, CPU, memory, battery, network and the three apps using the most, plus a Clean button and one-click Scan. In Settings → Menu bar choose what appears next to the icon (free space, CPU, memory, battery or icon only), or switch the widget off. Quitting heavy apps from the panel is part of Pro.' },
          { q: 'What is AI Data?', a: 'It finds AI models, datasets and caches that apps such as Hugging Face, Ollama, LM Studio, Whisper, GPT4All, Jan and DiffusionBee downloaded, often tens of gigabytes. Each card says how its models come back, apps that are open are skipped, and everything goes to the Trash first. Apple’s own models are shown but only macOS can remove them.' },
          { q: 'What is the difference between the free and Pro Monitor?', a: 'Everyone gets live CPU, memory, disk, network and battery readings with the last minute of history and the top three apps. Pro adds 5 and 15 minute history, every open app, sorting by memory or disk, and quitting heavy apps.' },
        ],
      },
      {
        id: 'pro',
        title: 'Pro & licenses',
        summary: 'Buying, activating and moving your license.',
        items: [
          { q: 'What does the free plan include?', a: 'Scanning your whole Mac, every result screen, Auto-Clean, smart alerts, the menu bar widget and the live Monitor, plus up to 2 GB of cleanup in total. Pro is a one-time $12.99 that removes the limit and adds the App Uninstaller, Privacy Cleaner, Startup Manager, the full Monitor and Scheduled Scans.' },
          { q: 'I paid. How do I unlock Pro?', a: 'If you bought inside the app, Pro unlocks by itself within a few seconds. Your license key is also emailed to you: click the key icon in the sidebar (or Settings → License → Enter Key) and paste it.' },
          { q: 'How do I move my license to a new Mac?', a: 'On the old Mac open Settings → License → Manage… and choose Deactivate on This Mac. Then enter the same key on the new Mac. If the old Mac is gone, email support and we will free the key.' },
          { q: 'Can I get a refund?', a: 'Yes, within 30 days of purchase. Send us a message on the Contact page (macdiskcleaner.com/contact) from the email address you used to buy.' },
        ],
      },
      {
        id: 'trouble',
        title: 'Troubleshooting',
        summary: 'Common problems and quick fixes.',
        items: [
          { q: 'The checkout window did not open.', a: 'Make sure you are on the latest version (MacDiskCleaner → Check for Updates…). In the checkout window you can also click Open in Browser. After paying, Pro unlocks automatically, or you can enter the key from your email.' },
          { q: 'A folder shows as empty or results look small.', a: 'macOS is probably hiding protected folders. Allow Full Disk Access (see Getting started) and scan again.' },
          { q: 'How do I update the app?', a: 'Choose MacDiskCleaner → Check for Updates… in the menu bar, or turn on automatic update checks in Settings → Updates.' },
          { q: 'My update stays on “Installing”. What can I do?', a: 'This can happen on versions 1.2.0 to 1.2.2. Press Option-Command-Esc, choose MacDiskCleaner and click Force Quit. The update then finishes by itself.' },
          { q: 'How do I uninstall MacDiskCleaner?', a: 'Quit it, then drag it from Applications to the Trash. Its settings and scan history are in ~/Library/Application Support/MacStorageOptimizer if you want to remove those too.' },
        ],
      },
      {
        id: 'privacy',
        title: 'Privacy',
        summary: 'What stays on your Mac.',
        items: [
          { q: 'Does MacDiskCleaner upload my files?', a: 'No. Scanning and duplicate checks happen on your Mac. File names, paths and contents are never sent anywhere.' },
          { q: 'What does the anonymous usage count send?', a: 'Once a day: an anonymous install ID, the app and macOS version, the app language and whether you are on Free or Pro. Turn it off in Settings → Privacy → "Share anonymous usage count".' },
        ],
      },
    ],
    contactTitle: 'Still need help?',
    contactText: 'Write to us and a real person will reply, usually within one business day.',
    contactButton: 'Contact support',
    guidesLink: 'Read the storage guides',
  },
  es: {
    metaTitle: 'Ayuda de MacDiskCleaner — Instalación, limpieza, licencias y soporte',
    metaDescription:
      'Cómo configurar MacDiskCleaner, limpiar con seguridad, usar la limpieza automática, las alertas y la barra de menús, activar o mover una licencia Pro y pedir ayuda.',
    breadcrumb: 'Ayuda',
    h1: 'Centro de ayuda de',
    h1Accent: 'MacDiskCleaner',
    lead: 'Respuestas rápidas para empezar, limpiar con seguridad, la limpieza automática, tu licencia Pro y resolver problemas comunes.',
    topicsTitle: 'Temas',
    topics: [
      {
        id: 'start',
        title: 'Primeros pasos',
        summary: 'Instalación, primer análisis y acceso total al disco.',
        items: [
          { q: '¿Cómo instalo MacDiskCleaner?', a: 'Descárgalo de macdiskcleaner.com, abre el archivo descargado y arrastra MacDiskCleaner a la carpeta Aplicaciones. Ábrelo desde Aplicaciones; si macOS pregunta si quieres abrir una app descargada de internet, pulsa Abrir.' },
          { q: '¿Cómo hago el primer análisis?', a: 'Pulsa Analizar en el Panel y elige qué buscar. Analizar es gratis e ilimitado, y no se quita nada hasta que decidas limpiar.' },
          { q: '¿Tengo que permitir el acceso total al disco?', a: 'Es opcional. Sin él, macOS oculta algunas carpetas (Mail, Mensajes, Safari y datos de apps) y los resultados son menos completos. Para permitirlo, abre Ajustes del Sistema → Privacidad y seguridad → Acceso total al disco, activa MacDiskCleaner y vuelve a abrir la app.' },
        ],
      },
      {
        id: 'cleaning',
        title: 'Limpiar con seguridad',
        summary: 'Qué se quita y cómo deshacerlo.',
        items: [
          { q: '¿A dónde van los archivos eliminados?', a: 'Todo lo que quita MacDiskCleaner va primero a la Papelera. Abre Eliminados recientemente en la barra lateral para ver lo quitado y devolverlo, mientras no se haya vaciado la Papelera.' },
          { q: '¿Cómo vacío la Papelera?', a: 'Abre Papelera en la barra lateral para ver cuánto espacio ocupa y qué contiene, pulsa Vaciar Papelera y confirma. Vaciarla borra los archivos para siempre, así que revisa antes Eliminados recientemente si quieres recuperar algo.' },
          { q: '¿Puedo impedir que MacDiskCleaner toque una carpeta?', a: 'Sí. En Ajustes, añádela en «No tocar nunca estas carpetas». Queda fuera de los resultados y la app nunca podrá quitarla.' },
          { q: '¿Es seguro limpiar las cachés?', a: 'Sí. Las apps vuelven a crear sus cachés cuando las necesitan. MacDiskCleaner nunca toca las carpetas del sistema, y la primera apertura de una app tras limpiar puede ser algo más lenta.' },
        ],
      },
      {
        id: 'auto',
        title: 'Limpieza automática, alertas y barra de menús',
        summary: 'Limpieza automática, avisos y widget.',
        items: [
          { q: '¿Cómo funciona la limpieza automática?', a: 'Actívala en Ajustes → Limpieza automática y elige cada 7 días o cada mes. Mueve a la Papelera las cachés de apps, los registros y los temporales antiguos de tu carpeta de inicio. Se salta las apps abiertas y lo cambiado en el último día, y nunca toca documentos, fotos ni copias. En el plan gratuito usa tu limpieza gratuita disponible; Pro no tiene límite.' },
          { q: '¿Qué son las alertas inteligentes?', a: 'Avisos breves cuando el disco de arranque está casi lleno, queda poca memoria, una app mantiene la CPU ocupada durante minutos o tu Mac está muy caliente. Desactívalas todas, o solo un tipo, en Ajustes → Alertas y barra de menús.' },
          { q: '¿Qué muestra el widget de la barra de menús y cómo lo oculto?', a: 'Pulsa el icono para ver el disco, la CPU, la memoria, la batería, la red y las tres apps que más consumen, con un botón Limpiar y Analizar en un clic. En Ajustes → Barra de menús eliges qué se ve junto al icono (espacio libre, CPU, memoria, batería o solo el icono) o desactivas el widget. Cerrar apps pesadas desde el panel es parte de Pro.' },
          { q: '¿Qué es Datos de IA?', a: 'Encuentra modelos, conjuntos de datos y cachés de IA que descargaron apps como Hugging Face, Ollama, LM Studio, Whisper, GPT4All, Jan y DiffusionBee, a menudo decenas de gigas. Cada tarjeta indica cómo vuelven sus modelos, se saltan las apps abiertas y todo va primero a la Papelera. Los modelos propios de Apple se muestran, pero solo macOS puede quitarlos.' },
          { q: '¿Qué diferencia hay entre el Monitor gratis y el de Pro?', a: 'Todos tienen CPU, memoria, disco, red y batería en vivo con el último minuto de historial y las tres apps que más consumen. Pro añade historial de 5 y 15 minutos, todas las apps abiertas, orden por memoria o disco y cerrar apps pesadas.' },
        ],
      },
      {
        id: 'pro',
        title: 'Pro y licencias',
        summary: 'Comprar, activar y mover tu licencia.',
        items: [
          { q: '¿Qué incluye el plan gratuito?', a: 'Analizar todo tu Mac, todas las pantallas de resultados, la limpieza automática, las alertas inteligentes, el widget de la barra de menús y el Monitor en vivo, más hasta 2 GB de limpieza en total. Pro es un pago único de $12.99 que quita el límite y añade el Desinstalador, el Limpiador de privacidad, el Gestor de inicio, el Monitor completo y los Análisis programados.' },
          { q: 'Ya pagué. ¿Cómo desbloqueo Pro?', a: 'Si compraste dentro de la app, Pro se desbloquea solo en unos segundos. También recibes la clave por correo: pulsa el icono de llave en la barra lateral (o Ajustes → Licencia → Introducir clave) y pégala.' },
          { q: '¿Cómo paso mi licencia a otro Mac?', a: 'En el Mac antiguo abre Ajustes → Licencia → Gestionar… y elige Desactivar en este Mac. Luego introduce la misma clave en el Mac nuevo. Si ya no tienes el Mac antiguo, escribe a soporte y liberaremos la clave.' },
          { q: '¿Puedo pedir un reembolso?', a: 'Sí, durante los 30 días siguientes a la compra. Escríbenos desde la página de Contacto (macdiskcleaner.com/contact) con el correo que usaste al comprar.' },
        ],
      },
      {
        id: 'trouble',
        title: 'Solución de problemas',
        summary: 'Problemas habituales y soluciones rápidas.',
        items: [
          { q: 'No se abrió la ventana de pago.', a: 'Comprueba que tienes la última versión (MacDiskCleaner → Buscar actualizaciones…). En la ventana de pago también puedes pulsar Abrir en el navegador. Tras pagar, Pro se desbloquea solo, o puedes introducir la clave del correo.' },
          { q: 'Una carpeta aparece vacía o los resultados parecen pequeños.', a: 'Seguramente macOS está ocultando carpetas protegidas. Permite el acceso total al disco (ver Primeros pasos) y vuelve a analizar.' },
          { q: '¿Cómo actualizo la app?', a: 'Elige MacDiskCleaner → Buscar actualizaciones… en la barra de menús, o activa la comprobación automática en Ajustes → Actualizaciones.' },
          { q: 'Mi actualización se queda en «Instalando». ¿Qué hago?', a: 'Puede ocurrir en las versiones 1.2.0 a 1.2.2. Pulsa Opción-Comando-Esc, elige MacDiskCleaner y haz clic en Forzar salida. Después, la actualización termina sola.' },
          { q: '¿Cómo desinstalo MacDiskCleaner?', a: 'Ciérralo y arrástralo de Aplicaciones a la Papelera. Sus ajustes e historial de análisis están en ~/Library/Application Support/MacStorageOptimizer si también quieres quitarlos.' },
        ],
      },
      {
        id: 'privacy',
        title: 'Privacidad',
        summary: 'Lo que se queda en tu Mac.',
        items: [
          { q: '¿MacDiskCleaner sube mis archivos?', a: 'No. Los análisis y la búsqueda de duplicados se hacen en tu Mac. Nunca se envían nombres, rutas ni contenidos de archivos.' },
          { q: '¿Qué envía el recuento de uso anónimo?', a: 'Una vez al día: un ID de instalación anónimo, la versión de la app y de macOS, el idioma de la app y si usas Gratis o Pro. Desactívalo en Ajustes → Privacidad → «Compartir recuento de uso anónimo».' },
        ],
      },
    ],
    contactTitle: '¿Sigues necesitando ayuda?',
    contactText: 'Escríbenos y te responderá una persona real, normalmente en un día laborable.',
    contactButton: 'Contactar con soporte',
    guidesLink: 'Leer las guías de almacenamiento',
  },
  de: {
    metaTitle: 'MacDiskCleaner Hilfe — Einrichtung, Aufräumen, Lizenzen & Support',
    metaDescription:
      'So richtest du MacDiskCleaner ein, räumst sicher auf, nutzt Auto-Clean, Hinweise und die Menüleiste, aktivierst oder überträgst eine Pro-Lizenz und erhältst Hilfe.',
    breadcrumb: 'Hilfe',
    h1: 'MacDiskCleaner',
    h1Accent: 'Hilfe-Center',
    lead: 'Schnelle Antworten zum Einstieg, zum sicheren Aufräumen, zu Auto-Clean, deiner Pro-Lizenz und zu häufigen Problemen.',
    topicsTitle: 'Themen',
    topics: [
      {
        id: 'start',
        title: 'Erste Schritte',
        summary: 'Installation, erster Scan und Festplattenvollzugriff.',
        items: [
          { q: 'Wie installiere ich MacDiskCleaner?', a: 'Lade es von macdiskcleaner.com, öffne die geladene Datei und ziehe MacDiskCleaner in den Ordner „Programme“. Öffne es dort; fragt macOS, ob eine aus dem Internet geladene App geöffnet werden soll, klicke auf „Öffnen“.' },
          { q: 'Wie starte ich den ersten Scan?', a: 'Klicke in der Übersicht auf „Scannen“ und wähle, wonach gesucht werden soll. Scannen ist kostenlos und unbegrenzt, und nichts wird entfernt, bevor du dich zum Aufräumen entscheidest.' },
          { q: 'Muss ich den Festplattenvollzugriff erlauben?', a: 'Er ist optional. Ohne ihn verbirgt macOS einige Ordner (Mail, Nachrichten, Safari und App-Daten), die Ergebnisse sind dann weniger vollständig. Zum Erlauben öffne Systemeinstellungen → Datenschutz & Sicherheit → Festplattenvollzugriff, schalte MacDiskCleaner ein und öffne die App neu.' },
        ],
      },
      {
        id: 'cleaning',
        title: 'Sicher aufräumen',
        summary: 'Was entfernt wird und wie du es rückgängig machst.',
        items: [
          { q: 'Wo landen entfernte Dateien?', a: 'Alles, was MacDiskCleaner entfernt, kommt zuerst in den Papierkorb. Unter „Zuletzt gelöscht“ in der Seitenleiste siehst du es und kannst es zurücklegen, solange der Papierkorb nicht geleert wurde.' },
          { q: 'Wie entleere ich den Papierkorb?', a: 'Öffne „Papierkorb“ in der Seitenleiste, um zu sehen, wie viel Platz er belegt und was darin liegt, klicke auf „Papierkorb entleeren“ und bestätige. Danach sind die Dateien endgültig weg, schau also vorher unter „Zuletzt gelöscht“ nach, falls du etwas zurückbrauchst.' },
          { q: 'Kann ich einen Ordner vor MacDiskCleaner schützen?', a: 'Ja. Füge ihn in den Einstellungen unter „Diese Ordner nie anfassen“ hinzu. Er erscheint nicht in den Ergebnissen und kann von der App nie entfernt werden.' },
          { q: 'Kann ich Caches gefahrlos löschen?', a: 'Ja. Apps erstellen ihre Caches bei Bedarf neu. MacDiskCleaner fasst Systemordner von macOS nie an; der erste Start einer App nach dem Aufräumen kann etwas langsamer sein.' },
        ],
      },
      {
        id: 'auto',
        title: 'Auto-Clean, Hinweise & Menüleiste',
        summary: 'Automatisches Aufräumen, Mitteilungen und Widget.',
        items: [
          { q: 'Wie funktioniert Auto-Clean?', a: 'Schalte es unter Einstellungen → Auto-Clean ein und wähle alle 7 Tage oder jeden Monat. App-Caches, Protokolle und alte temporäre Dateien in deinem Benutzerordner kommen in den Papierkorb. Offene Apps und am letzten Tag Geändertes werden übersprungen, Dokumente, Fotos und Backups nie angefasst. Im Gratis-Plan zählt das zum Gratis-Kontingent; Pro hat kein Limit.' },
          { q: 'Was sind intelligente Hinweise?', a: 'Kurze Mitteilungen, wenn das Startvolume fast voll ist, der Arbeitsspeicher knapp wird, eine App die CPU minutenlang auslastet oder dein Mac sehr warm wird. Schalte alle oder einzelne unter Einstellungen → Hinweise & Menüleiste aus.' },
          { q: 'Was zeigt das Menüleisten-Widget und wie blende ich es aus?', a: 'Ein Klick auf das Symbol zeigt Festplatte, CPU, Arbeitsspeicher, Batterie, Netzwerk und die drei aktivsten Apps, dazu „Aufräumen“ und Scannen per Klick. Unter Einstellungen → Menüleiste wählst du, was neben dem Symbol steht (freier Speicher, CPU, Arbeitsspeicher, Batterie oder nur Symbol), oder schaltest das Widget aus. Schwere Apps direkt im Panel beenden gehört zu Pro.' },
          { q: 'Was sind KI-Daten?', a: 'Die Funktion findet KI-Modelle, Datensätze und Caches, die Apps wie Hugging Face, Ollama, LM Studio, Whisper, GPT4All, Jan und DiffusionBee geladen haben – oft zig Gigabyte. Jede Karte sagt, wie die Modelle zurückkommen, geöffnete Apps werden übersprungen, und alles kommt zuerst in den Papierkorb. Apples eigene Modelle werden angezeigt, aber nur macOS kann sie entfernen.' },
          { q: 'Was unterscheidet den Gratis- vom Pro-Monitor?', a: 'Alle sehen CPU, Arbeitsspeicher, Festplatte, Netzwerk und Batterie live mit der letzten Minute Verlauf und den drei aktivsten Apps. Pro bietet 5 und 15 Minuten Verlauf, alle offenen Apps, Sortieren nach Speicher oder Festplatte und das Beenden schwerer Apps.' },
        ],
      },
      {
        id: 'pro',
        title: 'Pro & Lizenzen',
        summary: 'Kaufen, aktivieren und übertragen.',
        items: [
          { q: 'Was enthält der Gratis-Plan?', a: 'Scan des ganzen Mac, alle Ergebnisansichten, Auto-Clean, intelligente Hinweise, das Menüleisten-Widget und den Live-Monitor, dazu insgesamt bis zu 2 GB Aufräumen. Pro kostet einmalig $12.99, hebt das Limit auf und bringt Deinstallation, Datenschutz-Reiniger, Anmeldeobjekte, den vollen Monitor und geplante Scans.' },
          { q: 'Ich habe bezahlt. Wie schalte ich Pro frei?', a: 'Wenn du in der App gekauft hast, wird Pro nach wenigen Sekunden von selbst freigeschaltet. Den Lizenzschlüssel bekommst du auch per E-Mail: Klicke auf das Schlüsselsymbol in der Seitenleiste (oder Einstellungen → Lizenz → Schlüssel eingeben) und füge ihn ein.' },
          { q: 'Wie übertrage ich meine Lizenz auf einen neuen Mac?', a: 'Öffne auf dem alten Mac Einstellungen → Lizenz → Verwalten… und wähle „Auf diesem Mac deaktivieren“. Gib dann denselben Schlüssel auf dem neuen Mac ein. Ist der alte Mac weg, schreib dem Support und wir geben den Schlüssel frei.' },
          { q: 'Kann ich eine Erstattung bekommen?', a: 'Ja, innerhalb von 30 Tagen nach dem Kauf. Schreib uns über die Kontaktseite (macdiskcleaner.com/contact) mit der E-Mail-Adresse, die du beim Kauf verwendet hast.' },
        ],
      },
      {
        id: 'trouble',
        title: 'Problemlösung',
        summary: 'Häufige Probleme und schnelle Lösungen.',
        items: [
          { q: 'Das Bezahlfenster hat sich nicht geöffnet.', a: 'Prüfe, ob du die neueste Version hast (MacDiskCleaner → Nach Updates suchen…). Im Bezahlfenster kannst du auch „Im Browser öffnen“ wählen. Nach dem Bezahlen wird Pro automatisch freigeschaltet, oder du gibst den Schlüssel aus der E-Mail ein.' },
          { q: 'Ein Ordner wirkt leer oder die Ergebnisse sind klein.', a: 'Vermutlich verbirgt macOS geschützte Ordner. Erlaube den Festplattenvollzugriff (siehe Erste Schritte) und scanne erneut.' },
          { q: 'Wie aktualisiere ich die App?', a: 'Wähle in der Menüleiste MacDiskCleaner → Nach Updates suchen… oder schalte unter Einstellungen → Updates die automatische Prüfung ein.' },
          { q: 'Mein Update bleibt bei „Wird installiert“ stehen. Was kann ich tun?', a: 'Das kann in den Versionen 1.2.0 bis 1.2.2 passieren. Drücke Wahl-Befehl-Esc, wähle MacDiskCleaner und klicke auf „Sofort beenden“. Danach wird das Update von selbst fertig.' },
          { q: 'Wie deinstalliere ich MacDiskCleaner?', a: 'Beende die App und ziehe sie aus „Programme“ in den Papierkorb. Einstellungen und Scan-Verlauf liegen in ~/Library/Application Support/MacStorageOptimizer, falls du sie auch entfernen möchtest.' },
        ],
      },
      {
        id: 'privacy',
        title: 'Datenschutz',
        summary: 'Was auf deinem Mac bleibt.',
        items: [
          { q: 'Lädt MacDiskCleaner meine Dateien hoch?', a: 'Nein. Scans und Duplikatsuche laufen auf deinem Mac. Dateinamen, Pfade und Inhalte werden nie gesendet.' },
          { q: 'Was sendet die anonyme Nutzungszahl?', a: 'Einmal täglich: eine anonyme Installations-ID, App- und macOS-Version, die App-Sprache und ob du Gratis oder Pro nutzt. Abschalten unter Einstellungen → Datenschutz → „Anonyme Nutzungszahl teilen“.' },
        ],
      },
    ],
    contactTitle: 'Noch Fragen?',
    contactText: 'Schreib uns – ein echter Mensch antwortet, meist innerhalb eines Werktags.',
    contactButton: 'Support kontaktieren',
    guidesLink: 'Speicher-Anleitungen lesen',
  },
  fr: {
    metaTitle: 'Aide MacDiskCleaner — Installation, nettoyage, licences et support',
    metaDescription:
      'Configurer MacDiskCleaner, nettoyer sans risque, utiliser le nettoyage auto, les alertes et la barre des menus, activer ou transférer une licence Pro.',
    breadcrumb: 'Aide',
    h1: 'Centre d’aide',
    h1Accent: 'MacDiskCleaner',
    lead: 'Réponses rapides pour démarrer, nettoyer en sécurité, le nettoyage auto, votre licence Pro et les problèmes courants.',
    topicsTitle: 'Sujets',
    topics: [
      {
        id: 'start',
        title: 'Premiers pas',
        summary: 'Installation, première analyse et accès complet au disque.',
        items: [
          { q: 'Comment installer MacDiskCleaner ?', a: 'Téléchargez-le sur macdiskcleaner.com, ouvrez le fichier téléchargé et glissez MacDiskCleaner dans le dossier Applications. Ouvrez-le depuis Applications ; si macOS demande d’ouvrir une app téléchargée sur internet, cliquez sur Ouvrir.' },
          { q: 'Comment lancer ma première analyse ?', a: 'Cliquez sur Analyser dans le Tableau de bord et choisissez quoi chercher. L’analyse est gratuite et illimitée, et rien n’est supprimé tant que vous ne choisissez pas de nettoyer.' },
          { q: 'Dois-je autoriser l’accès complet au disque ?', a: 'C’est facultatif. Sans lui, macOS masque certains dossiers (Mail, Messages, Safari et données d’apps), les résultats sont donc moins complets. Pour l’autoriser, ouvrez Réglages Système → Confidentialité et sécurité → Accès complet au disque, activez MacDiskCleaner puis rouvrez l’app.' },
        ],
      },
      {
        id: 'cleaning',
        title: 'Nettoyer en sécurité',
        summary: 'Ce qui est supprimé et comment l’annuler.',
        items: [
          { q: 'Où vont les fichiers supprimés ?', a: 'Tout ce que MacDiskCleaner supprime va d’abord dans la Corbeille. Ouvrez Supprimés récemment dans la barre latérale pour voir ce qui a été retiré et le remettre, tant que la Corbeille n’a pas été vidée.' },
          { q: 'Comment vider la Corbeille ?', a: 'Ouvrez Corbeille dans la barre latérale pour voir l’espace occupé et son contenu, cliquez sur Vider la Corbeille et confirmez. Les fichiers sont alors effacés pour de bon : vérifiez d’abord Supprimés récemment si vous voulez récupérer quelque chose.' },
          { q: 'Puis-je empêcher MacDiskCleaner de toucher un dossier ?', a: 'Oui. Dans les Réglages, ajoutez-le à « Ne jamais toucher ces dossiers ». Il est exclu des résultats et l’app ne pourra jamais le supprimer.' },
          { q: 'Vider les caches est-il sans risque ?', a: 'Oui. Les apps reconstruisent leurs caches au besoin. MacDiskCleaner ne touche jamais aux dossiers système de macOS ; le premier lancement d’une app après nettoyage peut être un peu plus lent.' },
        ],
      },
      {
        id: 'auto',
        title: 'Nettoyage auto, alertes et barre des menus',
        summary: 'Nettoyage automatique, notifications et widget.',
        items: [
          { q: 'Comment fonctionne le nettoyage auto ?', a: 'Activez-le dans Réglages → Nettoyage auto et choisissez tous les 7 jours ou chaque mois. Il place dans la Corbeille les caches d’apps, journaux et vieux fichiers temporaires de votre dossier personnel. Il ignore les apps ouvertes et ce qui a changé la veille, et ne touche jamais documents, photos ou sauvegardes. Avec l’offre gratuite, il utilise votre quota gratuit ; Pro n’a pas de limite.' },
          { q: 'Que sont les alertes intelligentes ?', a: 'De courtes notifications quand le disque de démarrage est presque plein, la mémoire presque saturée, qu’une app occupe le processeur pendant plusieurs minutes ou que votre Mac chauffe. Désactivez-les toutes, ou un seul type, dans Réglages → Alertes et barre des menus.' },
          { q: 'Que montre le widget de la barre des menus et comment le masquer ?', a: 'Cliquez sur l’icône pour voir le disque, le processeur, la mémoire, la batterie, le réseau et les trois apps les plus actives, avec un bouton Nettoyer et l’analyse en un clic. Dans Réglages → Barre des menus, choisissez ce qui s’affiche à côté de l’icône (espace libre, processeur, mémoire, batterie ou icône seule), ou désactivez le widget. Quitter les apps lourdes depuis le panneau fait partie de Pro.' },
          { q: 'Que sont les Données IA ?', a: 'Elles regroupent les modèles, jeux de données et caches d’IA téléchargés par des apps comme Hugging Face, Ollama, LM Studio, Whisper, GPT4All, Jan et DiffusionBee, souvent des dizaines de Go. Chaque carte indique comment ses modèles reviennent, les apps ouvertes sont ignorées et tout passe d’abord par la Corbeille. Les modèles d’Apple sont affichés, mais seul macOS peut les supprimer.' },
          { q: 'Quelle différence entre le Moniteur gratuit et Pro ?', a: 'Tout le monde a CPU, mémoire, disque, réseau et batterie en direct avec la dernière minute d’historique et les trois apps les plus gourmandes. Pro ajoute l’historique 5 et 15 minutes, toutes les apps ouvertes, le tri par mémoire ou disque et la possibilité de quitter les apps lourdes.' },
        ],
      },
      {
        id: 'pro',
        title: 'Pro et licences',
        summary: 'Acheter, activer et transférer votre licence.',
        items: [
          { q: 'Que comprend l’offre gratuite ?', a: 'L’analyse de tout votre Mac, tous les écrans de résultats, le nettoyage auto, les alertes intelligentes, le widget de barre des menus et le Moniteur en direct, plus jusqu’à 2 Go de nettoyage au total. Pro coûte $12.99 une seule fois, supprime la limite et ajoute le Désinstalleur, le Nettoyeur de confidentialité, le Gestionnaire de démarrage, le Moniteur complet et les Analyses planifiées.' },
          { q: 'J’ai payé. Comment débloquer Pro ?', a: 'Si vous avez acheté dans l’app, Pro se débloque tout seul en quelques secondes. Votre clé de licence est aussi envoyée par e-mail : cliquez sur l’icône de clé dans la barre latérale (ou Réglages → Licence → Saisir la clé) et collez-la.' },
          { q: 'Comment transférer ma licence sur un nouveau Mac ?', a: 'Sur l’ancien Mac, ouvrez Réglages → Licence → Gérer… et choisissez Désactiver sur ce Mac. Saisissez ensuite la même clé sur le nouveau Mac. Si vous n’avez plus l’ancien Mac, écrivez au support et nous libérerons la clé.' },
          { q: 'Puis-je être remboursé ?', a: 'Oui, dans les 30 jours suivant l’achat. Écrivez-nous depuis la page Contact (macdiskcleaner.com/contact) avec l’adresse e-mail utilisée pour l’achat.' },
        ],
      },
      {
        id: 'trouble',
        title: 'Dépannage',
        summary: 'Problèmes courants et solutions rapides.',
        items: [
          { q: 'La fenêtre de paiement ne s’est pas ouverte.', a: 'Vérifiez que vous avez la dernière version (MacDiskCleaner → Rechercher des mises à jour…). Dans la fenêtre de paiement, vous pouvez aussi cliquer sur Ouvrir dans le navigateur. Après paiement, Pro se débloque automatiquement, ou saisissez la clé reçue par e-mail.' },
          { q: 'Un dossier paraît vide ou les résultats sont faibles.', a: 'macOS masque probablement des dossiers protégés. Autorisez l’accès complet au disque (voir Premiers pas) et relancez l’analyse.' },
          { q: 'Comment mettre à jour l’app ?', a: 'Choisissez MacDiskCleaner → Rechercher des mises à jour… dans la barre des menus, ou activez la vérification automatique dans Réglages → Mises à jour.' },
          { q: 'Ma mise à jour reste sur « Installation ». Que faire ?', a: 'Cela peut arriver avec les versions 1.2.0 à 1.2.2. Appuyez sur Option-Commande-Échap, choisissez MacDiskCleaner et cliquez sur Forcer à quitter. La mise à jour se termine ensuite toute seule.' },
          { q: 'Comment désinstaller MacDiskCleaner ?', a: 'Quittez-le puis glissez-le d’Applications vers la Corbeille. Ses réglages et son historique d’analyses sont dans ~/Library/Application Support/MacStorageOptimizer si vous voulez aussi les supprimer.' },
        ],
      },
      {
        id: 'privacy',
        title: 'Confidentialité',
        summary: 'Ce qui reste sur votre Mac.',
        items: [
          { q: 'MacDiskCleaner envoie-t-il mes fichiers ?', a: 'Non. Les analyses et la recherche de doublons se font sur votre Mac. Les noms, chemins et contenus de fichiers ne sont jamais envoyés.' },
          { q: 'Que transmet le comptage d’utilisation anonyme ?', a: 'Une fois par jour : un ID d’installation anonyme, les versions de l’app et de macOS, la langue de l’app et si vous êtes en Gratuit ou Pro. Désactivez-le dans Réglages → Confidentialité → « Partager un comptage d’utilisation anonyme ».' },
        ],
      },
    ],
    contactTitle: 'Besoin d’aide supplémentaire ?',
    contactText: 'Écrivez-nous : une vraie personne vous répond, généralement sous un jour ouvré.',
    contactButton: 'Contacter le support',
    guidesLink: 'Lire les guides de stockage',
  },
  ja: ja.helpCopy,
  it: it.helpCopy,
  'pt-br': ptBr.helpCopy,
  ko: ko.helpCopy,
  'zh-hant': zhHant.helpCopy,
  tr: tr.helpCopy,
  nl: nl.helpCopy,
  ka: kaCopy.helpCopy,
  ca: caCopy.helpCopy,
  ms: msCopy.helpCopy,
  sr: srCopy.helpCopy,
  hr: hrCopy.helpCopy,
  ru: ruCopy.helpCopy,
  ro: roCopy.helpCopy,
  he: heCopy.helpCopy,
  th: thCopy.helpCopy,
  id: idCopy.helpCopy,
  sv: svCopy.helpCopy,
  pl: plCopy.helpCopy,
  ar: arCopy.helpCopy,
  'zh-hans': zhHansCopy.helpCopy,
}
