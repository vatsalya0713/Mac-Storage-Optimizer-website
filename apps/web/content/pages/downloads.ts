import type { Localized } from '@/lib/localized'
import type { FaqItem } from '@/components/site/FaqSection'
import * as ja from '@/content/pages/i18n/ja/downloads'
import * as it from '@/content/pages/i18n/it/downloads'
import * as ptBr from '@/content/pages/i18n/pt-br/downloads'
import * as ko from '@/content/pages/i18n/ko/downloads'
import * as zhHant from '@/content/pages/i18n/zh-hant/downloads'
import * as tr from '@/content/pages/i18n/tr/downloads'
import * as nl from '@/content/pages/i18n/nl/downloads'
import * as kaCopy from '@/content/pages/i18n/ka/downloads'
import * as caCopy from '@/content/pages/i18n/ca/downloads'
import * as msCopy from '@/content/pages/i18n/ms/downloads'
import * as srCopy from '@/content/pages/i18n/sr/downloads'
import * as hrCopy from '@/content/pages/i18n/hr/downloads'
import * as ruCopy from '@/content/pages/i18n/ru/downloads'
import * as roCopy from '@/content/pages/i18n/ro/downloads'
import * as heCopy from '@/content/pages/i18n/he/downloads'
import * as thCopy from '@/content/pages/i18n/th/downloads'
import * as idCopy from '@/content/pages/i18n/id/downloads'
import * as svCopy from '@/content/pages/i18n/sv/downloads'
import * as plCopy from '@/content/pages/i18n/pl/downloads'
import * as arCopy from '@/content/pages/i18n/ar/downloads'
import * as zhHansCopy from '@/content/pages/i18n/zh-hans/downloads'

export type DownloadsCopy = {
  metaTitle: string
  metaDescription: string
  breadcrumb: string
  h1: string
  h1Accent: string
  lead: string
  versionLine: string // {version} {size} {date}
  whatsNew: string
  verify: string
  recommended: string
  dmgTitle: string
  dmgText: string
  dmgButton: string
  steps: { title: string; text: string }[]
  trust: string // rich: <b>
  terminalTitle: string
  terminalText: string
  terminalHint: string
  viewScript: string
  reqTitle: string
  requirements: string[]
  afterTitle: string
  afterSteps: { title: string; text: string }[]
  faq: FaqItem[]
}

export const downloadsCopy: Localized<DownloadsCopy> = {
  en: {
    metaTitle: 'Download MacDiskCleaner for Mac — Free, Apple Silicon & Intel',
    metaDescription:
      'Download the latest MacDiskCleaner: one free, universal app for Apple Silicon and Intel Macs on macOS 12+. No account, verified SHA-256 checksum.',
    breadcrumb: 'Download',
    h1: 'One download.',
    h1Accent: 'Every Mac.',
    lead: 'MacDiskCleaner ships as a single universal app compiled natively for both Apple Silicon and Intel — no version to pick, it just runs fast on whichever Mac you have.',
    versionLine: 'Version {version} · {size} MB · released {date}',
    whatsNew: "What's new",
    verify: 'Verify checksum',
    recommended: 'RECOMMENDED · SIGNED & NOTARIZED BY APPLE',
    dmgTitle: 'Download and install in 3 steps',
    dmgText: 'Signed with an Apple Developer ID and notarized by Apple. Open the download, drag MacDiskCleaner into Applications and open it — no Terminal or administrator password needed.',
    dmgButton: 'Download MacDiskCleaner',
    steps: [
      { title: 'Download', text: 'Click the button above. The universal file is about 8 MB and works on Apple Silicon and Intel.' },
      { title: 'Drag to Applications', text: 'Open the downloaded file and drag MacDiskCleaner onto the Applications folder.' },
      { title: 'Open it', text: 'Launch it from Applications or Launchpad. macOS may ask once to confirm an app from the internet — click Open.' },
    ],
    trust: '<b>Notarized by Apple.</b> Every release is checked by Apple’s notary service before it is published. Updates install from inside the app and are verified against a published checksum.',
    terminalTitle: 'Prefer Terminal?',
    terminalText: 'One line downloads the latest version, checks its published SHA-256 checksum, installs it in Applications and opens it. Handy for setting up many Macs.',
    terminalHint: 'Open Terminal (Applications → Utilities), paste, press Return.',
    viewScript: 'View the script',
    reqTitle: 'System requirements',
    requirements: [
      'macOS 12 Monterey or later',
      'Apple Silicon (M1 or newer) or Intel processor',
      'About 50 MB of free disk space',
      'No account or sign-up required',
    ],
    afterTitle: 'After you install: your first scan',
    afterSteps: [
      { title: 'Allow Full Disk Access (optional)', text: 'macOS hides some folders, such as Safari, Mail and some app data, until you allow access. The app shows a banner with an Open Settings button. Nothing is uploaded, and you can skip this step.' },
      { title: 'Run a scan', text: 'The Dashboard and Storage views show what is using your disk by category. Space Lens lists folders by size so you can see where the space went.' },
      { title: 'Review what it found', text: 'Check duplicates, large and old files, old downloads, junk and developer data. Each item shows its size and location, so you decide what goes.' },
      { title: 'Clean up safely', text: 'Removed files go to the Trash first. Changed your mind? Restore them from Recently Deleted. The free tier cleans up to 2 GB in total.' },
    ],
    faq: [
      { q: 'Is the download free?', a: 'Yes. The download is free and the free tier never expires: scan everything and clean up to 2 GB in total at no cost. Pro is an optional $12.99 one-time upgrade.' },
      { q: 'Which version do I need for an M-series or Intel Mac?', a: 'There is only one. The app is a universal binary with native code for Apple Silicon and Intel, so the same download runs natively on both.' },
      { q: 'Will macOS warn me when I open it?', a: 'MacDiskCleaner is signed with an Apple Developer ID and notarized by Apple, so you won’t see the "unidentified developer" or "can’t be checked" warnings. The first time you open it, macOS asks you to confirm opening an app downloaded from the internet — this is standard for apps outside the App Store. Click Open.' },
      { q: 'How do I update MacDiskCleaner?', a: 'The app checks for updates automatically and installs them in one click from inside the app, so you never need to download it again from the website.' },
      { q: 'How do I uninstall it?', a: 'Quit the app and drag MacDiskCleaner from Applications to the Trash. Its settings live in ~/Library/Application Support/MacStorageOptimizer and can be removed the same way.' },
      { q: 'Is MacDiskCleaner safe to download?', a: 'Yes. Every release is signed with an Apple Developer ID and notarized by Apple, and its SHA-256 checksum is published on the Security page. The download contains only the app: no ads, no bundled software and no account.' },
      { q: 'Does it need Full Disk Access?', a: 'No, it’s optional. Without it the app still scans your user folders, but macOS hides some locations such as Safari and Mail data. You can allow access later from the banner in the app or in System Settings › Privacy & Security › Full Disk Access.' },
      { q: 'Can I install it on more than one Mac?', a: 'Yes. The free version can be installed on any number of Macs. A Pro licence ($12.99) activates on one Mac, and the Family plan ($24.99) on up to five.' },
    ],
  },
  es: {
    metaTitle: 'Descargar MacDiskCleaner para Mac: gratis, Apple Silicon e Intel',
    metaDescription:
      'Descarga la última versión de MacDiskCleaner: una app gratis y universal para Mac Apple Silicon e Intel con macOS 12+. Sin cuenta, con SHA-256.',
    breadcrumb: 'Descargar',
    h1: 'Una descarga.',
    h1Accent: 'Todos los Mac.',
    lead: 'MacDiskCleaner es una sola app universal compilada de forma nativa para Apple Silicon e Intel: no hay versión que elegir, simplemente funciona rápido en tu Mac.',
    versionLine: 'Versión {version} · {size} MB · publicada el {date}',
    whatsNew: 'Novedades',
    verify: 'Verificar suma de control',
    recommended: 'RECOMENDADO · FIRMADA Y NOTARIZADA POR APPLE',
    dmgTitle: 'Descarga e instala en 3 pasos',
    dmgText: 'Firmada con un Developer ID de Apple y notarizada por Apple. Abre la descarga, arrastra MacDiskCleaner a Aplicaciones y ábrela; no necesitas Terminal ni contraseña de administrador.',
    dmgButton: 'Descargar MacDiskCleaner',
    steps: [
      { title: 'Descarga', text: 'Pulsa el botón de arriba. El archivo universal pesa unos 8 MB y funciona en Apple Silicon e Intel.' },
      { title: 'Arrastra a Aplicaciones', text: 'Abre el archivo descargado y arrastra MacDiskCleaner a la carpeta Aplicaciones.' },
      { title: 'Ábrela', text: 'Ábrela desde Aplicaciones o Launchpad. macOS puede pedirte una vez que confirmes una app de internet: pulsa Abrir.' },
    ],
    trust: '<b>Notarizada por Apple.</b> El servicio de notarización de Apple revisa cada versión antes de publicarla. Las actualizaciones se instalan desde la app y se verifican con una suma de control publicada.',
    terminalTitle: '¿Prefieres Terminal?',
    terminalText: 'Una sola línea descarga la última versión, comprueba su suma SHA-256 publicada, la instala en Aplicaciones y la abre. Útil para configurar muchos Mac.',
    terminalHint: 'Abre Terminal (Aplicaciones → Utilidades), pega el comando y pulsa Retorno.',
    viewScript: 'Ver el script',
    reqTitle: 'Requisitos del sistema',
    requirements: ['macOS 12 Monterey o posterior', 'Procesador Apple Silicon (M1 o posterior) o Intel', 'Unos 50 MB de espacio libre', 'Sin cuenta ni registro'],
    afterTitle: 'Después de instalar: tu primer análisis',
    afterSteps: [
      { title: 'Permite el acceso total al disco (opcional)', text: 'macOS oculta algunas carpetas, como los datos de Safari, Mail y de algunas apps, hasta que concedes acceso. La app muestra un aviso con un botón Abrir Ajustes. No se sube nada y puedes saltarte este paso.' },
      { title: 'Haz un análisis', text: 'Las vistas Panel y Almacenamiento muestran qué ocupa tu disco por categorías. Space Lens ordena las carpetas por tamaño para que veas adónde fue el espacio.' },
      { title: 'Revisa lo que encontró', text: 'Mira duplicados, archivos grandes y antiguos, descargas viejas, basura y datos de desarrollo. Cada elemento muestra su tamaño y ubicación, y tú decides qué se va.' },
      { title: 'Limpia con seguridad', text: 'Lo que quitas va primero a la Papelera. ¿Cambiaste de opinión? Recupéralo desde Eliminados recientemente. La versión gratis limpia hasta 2 GB en total.' },
    ],
    faq: [
      { q: '¿La descarga es gratis?', a: 'Sí. La descarga es gratuita y el plan gratuito no caduca: analiza todo y limpia hasta 2 GB en total sin pagar. Pro es una mejora opcional de pago único de $12.99.' },
      { q: '¿Qué versión necesito para un Mac con chip M o Intel?', a: 'Solo hay una. La app es un binario universal con código nativo para Apple Silicon e Intel, así que la misma descarga funciona de forma nativa en ambos.' },
      { q: '¿macOS me mostrará un aviso al abrirla?', a: 'MacDiskCleaner está firmada con un Developer ID de Apple y notarizada por Apple, así que no verás los avisos de «desarrollador no identificado» ni «no se puede verificar». La primera vez, macOS te pide confirmar que quieres abrir una app descargada de internet, algo habitual en las apps que no vienen de la App Store: pulsa Abrir.' },
      { q: '¿Cómo actualizo MacDiskCleaner?', a: 'La app busca actualizaciones automáticamente y las instala con un clic desde dentro, así que no necesitas volver a descargarla desde la web.' },
      { q: '¿Cómo la desinstalo?', a: 'Cierra la app y arrastra MacDiskCleaner desde Aplicaciones a la Papelera. Sus ajustes están en ~/Library/Application Support/MacStorageOptimizer y se pueden eliminar igual.' },
      { q: '¿Es seguro descargar MacDiskCleaner?', a: 'Sí. Cada versión está firmada con un Apple Developer ID y notarizada por Apple, y su suma SHA-256 se publica en la página de Seguridad. La descarga contiene solo la app: sin anuncios, sin software adicional y sin cuenta.' },
      { q: '¿Necesita acceso total al disco?', a: 'No, es opcional. Sin él, la app analiza igualmente tus carpetas de usuario, pero macOS oculta algunas ubicaciones como los datos de Safari y Mail. Puedes concederlo más tarde desde el aviso de la app o en Ajustes del Sistema › Privacidad y seguridad › Acceso total al disco.' },
      { q: '¿Puedo instalarlo en más de un Mac?', a: 'Sí. La versión gratis se puede instalar en todos los Mac que quieras. Una licencia Pro ($12.99) se activa en un Mac, y el plan Familia ($24.99) en hasta cinco.' },
    ],
  },
  de: {
    metaTitle: 'MacDiskCleaner herunterladen – kostenlos, Apple Silicon & Intel',
    metaDescription:
      'Neueste Version von MacDiskCleaner laden: eine kostenlose, universelle App für Apple-Silicon- und Intel-Macs ab macOS 12. Ohne Konto, mit SHA-256.',
    breadcrumb: 'Download',
    h1: 'Ein Download.',
    h1Accent: 'Jeder Mac.',
    lead: 'MacDiskCleaner ist eine einzige universelle App, nativ kompiliert für Apple Silicon und Intel – keine Version auswählen, sie läuft einfach schnell auf deinem Mac.',
    versionLine: 'Version {version} · {size} MB · veröffentlicht am {date}',
    whatsNew: 'Neuerungen',
    verify: 'Prüfsumme prüfen',
    recommended: 'EMPFOHLEN · VON APPLE SIGNIERT UND NOTARISIERT',
    dmgTitle: 'In 3 Schritten laden und installieren',
    dmgText: 'Mit einer Apple Developer ID signiert und von Apple notarisiert. Download öffnen, MacDiskCleaner in „Programme“ ziehen und starten – ohne Terminal und ohne Administratorpasswort.',
    dmgButton: 'MacDiskCleaner laden',
    steps: [
      { title: 'Laden', text: 'Klicke oben auf den Button. Die Universal-Datei ist etwa 8 MB groß und läuft auf Apple Silicon und Intel.' },
      { title: 'In Programme ziehen', text: 'Öffne die geladene Datei und ziehe MacDiskCleaner auf den Ordner Programme.' },
      { title: 'Öffnen', text: 'Starte die App aus Programme oder dem Launchpad. macOS fragt eventuell einmal nach, ob du eine App aus dem Internet öffnen willst – klicke auf Öffnen.' },
    ],
    trust: '<b>Von Apple notarisiert.</b> Jede Version wird vor der Veröffentlichung von Apples Notarisierungsdienst geprüft. Updates werden in der App installiert und mit einer veröffentlichten Prüfsumme verifiziert.',
    terminalTitle: 'Lieber über das Terminal?',
    terminalText: 'Eine Zeile lädt die neueste Version, prüft die veröffentlichte SHA-256-Prüfsumme, installiert sie in Programme und öffnet sie. Praktisch für viele Macs.',
    terminalHint: 'Terminal öffnen (Programme → Dienstprogramme), einfügen, Return drücken.',
    viewScript: 'Skript ansehen',
    reqTitle: 'Systemvoraussetzungen',
    requirements: ['macOS 12 Monterey oder neuer', 'Apple Silicon (ab M1) oder Intel-Prozessor', 'Etwa 50 MB freier Speicher', 'Kein Konto, keine Registrierung'],
    afterTitle: 'Nach der Installation: dein erster Scan',
    afterSteps: [
      { title: 'Festplattenvollzugriff erlauben (optional)', text: 'macOS verbirgt manche Ordner, etwa Daten von Safari, Mail und einigen Apps, bis du den Zugriff erlaubst. Die App zeigt dazu einen Hinweis mit der Taste „Einstellungen öffnen“. Es wird nichts hochgeladen, und du kannst den Schritt überspringen.' },
      { title: 'Scan starten', text: 'Die Ansichten Übersicht und Speicher zeigen, was deinen Speicher nach Kategorien belegt. Space Lens listet Ordner nach Größe, damit du siehst, wo der Platz geblieben ist.' },
      { title: 'Ergebnisse prüfen', text: 'Sieh dir Duplikate, große und alte Dateien, alte Downloads, Datenmüll und Entwicklerdaten an. Jedes Element zeigt Größe und Speicherort, und du entscheidest, was weg kann.' },
      { title: 'Sicher aufräumen', text: 'Entfernte Dateien landen zuerst im Papierkorb. Doch anders entschieden? Stelle sie unter „Zuletzt gelöscht“ wieder her. Die Gratisversion bereinigt insgesamt bis zu 2 GB.' },
    ],
    faq: [
      { q: 'Ist der Download kostenlos?', a: 'Ja. Der Download ist kostenlos und die Gratis-Version läuft nie ab: alles scannen und insgesamt bis zu 2 GB gratis aufräumen. Pro ist ein optionales Upgrade für einmalig $12.99.' },
      { q: 'Welche Version brauche ich für einen Mac mit M-Chip oder Intel?', a: 'Es gibt nur eine. Die App ist ein Universal Binary mit nativem Code für Apple Silicon und Intel – derselbe Download läuft auf beiden nativ.' },
      { q: 'Warnt macOS beim Öffnen?', a: 'MacDiskCleaner ist mit einer Apple Developer ID signiert und von Apple notarisiert, daher erscheinen keine Warnungen wie „nicht verifizierter Entwickler“ oder „kann nicht überprüft werden“. Beim ersten Start fragt macOS, ob du eine aus dem Internet geladene App öffnen willst – das ist bei Apps außerhalb des App Store üblich. Klicke auf Öffnen.' },
      { q: 'Wie aktualisiere ich MacDiskCleaner?', a: 'Die App sucht automatisch nach Updates und installiert sie mit einem Klick direkt in der App – ein erneuter Download von der Website ist nicht nötig.' },
      { q: 'Wie deinstalliere ich die App?', a: 'App beenden und MacDiskCleaner aus „Programme“ in den Papierkorb ziehen. Die Einstellungen liegen unter ~/Library/Application Support/MacStorageOptimizer und lassen sich genauso entfernen.' },
      { q: 'Ist der Download von MacDiskCleaner sicher?', a: 'Ja. Jede Version ist mit einer Apple Developer ID signiert und von Apple notarisiert, und ihre SHA-256-Prüfsumme steht auf der Sicherheitsseite. Der Download enthält nur die App: keine Werbung, keine Zusatzsoftware und kein Konto.' },
      { q: 'Braucht die App Festplattenvollzugriff?', a: 'Nein, das ist optional. Auch ohne scannt die App deine Benutzerordner, doch macOS verbirgt einige Orte wie Safari- und Mail-Daten. Du kannst den Zugriff später über den Hinweis in der App oder unter Systemeinstellungen › Datenschutz & Sicherheit › Festplattenvollzugriff erlauben.' },
      { q: 'Kann ich die App auf mehreren Macs installieren?', a: 'Ja. Die Gratisversion lässt sich auf beliebig vielen Macs installieren. Eine Pro-Lizenz ($12.99) wird auf einem Mac aktiviert, der Familienplan ($24.99) auf bis zu fünf.' },
    ],
  },
  fr: {
    metaTitle: 'Télécharger MacDiskCleaner pour Mac — gratuit, Apple Silicon et Intel',
    metaDescription:
      'Téléchargez la dernière version de MacDiskCleaner : une app gratuite et universelle pour Mac Apple Silicon et Intel sous macOS 12+, sans compte.',
    breadcrumb: 'Télécharger',
    h1: 'Un seul téléchargement.',
    h1Accent: 'Tous les Mac.',
    lead: 'MacDiskCleaner est une app universelle compilée nativement pour Apple Silicon et Intel : aucune version à choisir, elle tourne simplement vite sur votre Mac.',
    versionLine: 'Version {version} · {size} Mo · publiée le {date}',
    whatsNew: 'Nouveautés',
    verify: 'Vérifier la somme de contrôle',
    recommended: 'RECOMMANDÉ · SIGNÉE ET NOTARIÉE PAR APPLE',
    dmgTitle: 'Téléchargez et installez en 3 étapes',
    dmgText: 'Signée avec un Developer ID Apple et notariée par Apple. Ouvrez le téléchargement, glissez MacDiskCleaner dans Applications et lancez-la, sans Terminal ni mot de passe administrateur.',
    dmgButton: 'Télécharger MacDiskCleaner',
    steps: [
      { title: 'Téléchargez', text: 'Cliquez sur le bouton ci-dessus. Le fichier universel fait environ 8 Mo et fonctionne sur Apple Silicon et Intel.' },
      { title: 'Glissez dans Applications', text: 'Ouvrez le fichier téléchargé et glissez MacDiskCleaner sur le dossier Applications.' },
      { title: 'Ouvrez-la', text: 'Lancez-la depuis Applications ou le Launchpad. macOS peut demander une fois de confirmer l’ouverture d’une app venant d’Internet : cliquez sur Ouvrir.' },
    ],
    trust: '<b>Notariée par Apple.</b> Chaque version est vérifiée par le service de notarisation d’Apple avant sa publication. Les mises à jour s’installent depuis l’app et sont vérifiées par une somme de contrôle publiée.',
    terminalTitle: 'Vous préférez le Terminal ?',
    terminalText: 'Une seule ligne télécharge la dernière version, vérifie sa somme SHA-256 publiée, l’installe dans Applications et l’ouvre. Pratique pour équiper plusieurs Mac.',
    terminalHint: 'Ouvrez le Terminal (Applications → Utilitaires), collez, appuyez sur Entrée.',
    viewScript: 'Voir le script',
    reqTitle: 'Configuration requise',
    requirements: ['macOS 12 Monterey ou ultérieur', 'Processeur Apple Silicon (M1 ou plus récent) ou Intel', 'Environ 50 Mo d’espace libre', 'Aucun compte ni inscription'],
    afterTitle: 'Après l’installation : votre première analyse',
    afterSteps: [
      { title: 'Autoriser l’accès complet au disque (facultatif)', text: 'macOS masque certains dossiers, comme les données de Safari, de Mail et de certaines apps, tant que vous n’autorisez pas l’accès. L’app affiche un bandeau avec un bouton Ouvrir les réglages. Rien n’est envoyé, et vous pouvez passer cette étape.' },
      { title: 'Lancer une analyse', text: 'Les vues Tableau de bord et Stockage montrent ce qui occupe votre disque par catégorie. Space Lens classe les dossiers par taille pour voir où est passé l’espace.' },
      { title: 'Vérifier les résultats', text: 'Parcourez doublons, fichiers volumineux et anciens, vieux téléchargements, fichiers inutiles et données de développement. Chaque élément affiche sa taille et son emplacement : c’est vous qui décidez.' },
      { title: 'Nettoyer sans risque', text: 'Les fichiers retirés vont d’abord à la Corbeille. Vous changez d’avis ? Restaurez-les depuis Supprimés récemment. La version gratuite nettoie jusqu’à 2 Go au total.' },
    ],
    faq: [
      { q: 'Le téléchargement est-il gratuit ?', a: 'Oui. Le téléchargement est gratuit et l’offre gratuite n’expire jamais : analysez tout et nettoyez jusqu’à 2 Go au total sans payer. Pro est une option à $12.99 en paiement unique.' },
      { q: 'Quelle version pour un Mac à puce M ou Intel ?', a: 'Il n’y en a qu’une. L’app est un binaire universel avec du code natif pour Apple Silicon et Intel : le même téléchargement fonctionne nativement sur les deux.' },
      { q: 'macOS va-t-il afficher un avertissement à l’ouverture ?', a: 'MacDiskCleaner est signée avec un Developer ID Apple et notariée par Apple : pas d’avertissement « développeur non identifié » ni « impossible de vérifier ». À la première ouverture, macOS demande de confirmer l’ouverture d’une app téléchargée sur Internet, comme pour toute app hors App Store : cliquez sur Ouvrir.' },
      { q: 'Comment mettre à jour MacDiskCleaner ?', a: 'L’app recherche les mises à jour automatiquement et les installe en un clic depuis l’app : inutile de la retélécharger sur le site.' },
      { q: 'Comment la désinstaller ?', a: 'Quittez l’app et faites glisser MacDiskCleaner depuis Applications vers la Corbeille. Ses réglages se trouvent dans ~/Library/Application Support/MacStorageOptimizer et se suppriment de la même façon.' },
      { q: 'Le téléchargement de MacDiskCleaner est-il sûr ?', a: 'Oui. Chaque version est signée avec un Apple Developer ID et notarisée par Apple, et sa somme SHA-256 est publiée sur la page Sécurité. Le téléchargement ne contient que l’app : pas de publicité, pas de logiciel ajouté, pas de compte.' },
      { q: 'A-t-elle besoin de l’accès complet au disque ?', a: 'Non, c’est facultatif. Sans lui, l’app analyse quand même vos dossiers utilisateur, mais macOS masque certains emplacements comme les données de Safari et de Mail. Vous pouvez l’autoriser plus tard depuis le bandeau de l’app ou dans Réglages Système › Confidentialité et sécurité › Accès complet au disque.' },
      { q: 'Puis-je l’installer sur plusieurs Mac ?', a: 'Oui. La version gratuite s’installe sur autant de Mac que vous voulez. Une licence Pro ($12.99) s’active sur un Mac, et l’offre Famille ($24.99) sur cinq Mac maximum.' },
    ],
  },
  ja: ja.downloadsCopy,
  it: it.downloadsCopy,
  'pt-br': ptBr.downloadsCopy,
  ko: ko.downloadsCopy,
  'zh-hant': zhHant.downloadsCopy,
  tr: tr.downloadsCopy,
  nl: nl.downloadsCopy,
  ka: kaCopy.downloadsCopy,
  ca: caCopy.downloadsCopy,
  ms: msCopy.downloadsCopy,
  sr: srCopy.downloadsCopy,
  hr: hrCopy.downloadsCopy,
  ru: ruCopy.downloadsCopy,
  ro: roCopy.downloadsCopy,
  he: heCopy.downloadsCopy,
  th: thCopy.downloadsCopy,
  id: idCopy.downloadsCopy,
  sv: svCopy.downloadsCopy,
  pl: plCopy.downloadsCopy,
  ar: arCopy.downloadsCopy,
  'zh-hans': zhHansCopy.downloadsCopy,
}
