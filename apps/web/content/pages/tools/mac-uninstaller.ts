import type { Localized } from '@/lib/localized'
import type { ToolCopy } from './types'
import * as ja from '@/content/pages/i18n/ja/mac-uninstaller'
import * as it from '@/content/pages/i18n/it/mac-uninstaller'
import * as ptBr from '@/content/pages/i18n/pt-br/mac-uninstaller'
import * as ko from '@/content/pages/i18n/ko/mac-uninstaller'
import * as zhHant from '@/content/pages/i18n/zh-hant/mac-uninstaller'
import * as tr from '@/content/pages/i18n/tr/mac-uninstaller'
import * as nl from '@/content/pages/i18n/nl/mac-uninstaller'
import * as kaCopy from '@/content/pages/i18n/ka/mac-uninstaller'
import * as caCopy from '@/content/pages/i18n/ca/mac-uninstaller'
import * as msCopy from '@/content/pages/i18n/ms/mac-uninstaller'
import * as srCopy from '@/content/pages/i18n/sr/mac-uninstaller'
import * as hrCopy from '@/content/pages/i18n/hr/mac-uninstaller'
import * as ruCopy from '@/content/pages/i18n/ru/mac-uninstaller'
import * as roCopy from '@/content/pages/i18n/ro/mac-uninstaller'
import * as heCopy from '@/content/pages/i18n/he/mac-uninstaller'
import * as thCopy from '@/content/pages/i18n/th/mac-uninstaller'
import * as idCopy from '@/content/pages/i18n/id/mac-uninstaller'
import * as svCopy from '@/content/pages/i18n/sv/mac-uninstaller'
import * as plCopy from '@/content/pages/i18n/pl/mac-uninstaller'
import * as arCopy from '@/content/pages/i18n/ar/mac-uninstaller'
import * as zhHansCopy from '@/content/pages/i18n/zh-hans/mac-uninstaller'

// Targets "mac uninstaller", "uninstall apps mac completely" and "remove app
// leftovers mac".
export const macUninstallerCopy: Localized<ToolCopy> = {
  en: {
    metaTitle: 'Mac Uninstaller: Remove Apps and Leftover Files | MacDiskCleaner',
    metaDescription:
      'Uninstall Mac apps completely: MacDiskCleaner finds the caches, preferences, containers and support files an app leaves behind and removes them with it.',
    keywords: [
      'mac uninstaller',
      'uninstall apps mac completely',
      'app uninstaller mac',
      'remove app leftovers mac',
      'how to completely uninstall an app on mac',
      'delete app support files mac',
      'mac app remover',
    ],
    breadcrumb: 'Mac Uninstaller',
    h1: 'Uninstall Mac apps',
    h1Accent: 'and everything they leave behind.',
    lead: 'Dragging an app to the Trash leaves its caches, preferences and support files on your Mac. MacDiskCleaner finds those leftovers, shows each one with its size, and removes them together with the app.',
    heroPoints: ['Finds leftover files', 'Shows every file first', 'Trash-first removal', 'Apple Silicon & Intel'],
    imageAlt: 'MacDiskCleaner Uninstaller showing an app with its version, last-opened date and leftover files grouped into Application Support, Caches, Preferences and Logs',
    whatIsTitle: 'What is a Mac uninstaller?',
    whatIsText:
      'A Mac uninstaller removes an app together with the files it created outside the app bundle — in Application Support, Caches, Preferences, Containers, Group Containers and Logs. Dragging an app to the Trash only removes the app itself, so these leftovers can add up to gigabytes over time.',
    featuresTitle: 'A clean uninstall, file by file',
    featuresLead: 'See what an app really takes up before you remove it.',
    features: [
      { title: 'Full app size', text: 'Each app shows its total “app + data” size, so you know what you’ll actually get back.' },
      { title: 'Leftover finder', text: 'Files in Application Support, Caches, Preferences, Containers, Group Containers and Logs, matched by the app’s name and bundle identifier.' },
      { title: 'Pick what goes', text: 'Leftovers are grouped by type with their location and size. Untick anything you want to keep, or remove only the leftovers to reset an app.' },
      { title: 'Find apps you don’t use', text: 'Filter by Unused (not opened in 90 days) or Large (1 GB or more), sort by name or size, and see when each app was last opened.' },
      { title: 'Trash first', text: 'The app and its files go to the Trash, so you can put them back until you empty it.' },
      { title: 'Apple apps protected', text: 'Apple’s built-in apps aren’t listed, so they can’t be removed by mistake. Every file also passes the same safety check as the rest of the app.' },
    ],
    stepsTitle: 'Uninstall an app completely in three steps',
    steps: [
      { title: 'Choose the app', text: 'Open Uninstaller and pick an app. Use Unused, Large or the search field to find the ones worth removing.' },
      { title: 'Review leftovers', text: 'See the app’s version, location, last-opened date and every support file, cache and preference it keeps, grouped by type.' },
      { title: 'Uninstall', text: 'Click Uninstall… and confirm. The app and the files you selected move to the Trash together.' },
    ],
    compareTitle: 'MacDiskCleaner vs other ways to uninstall',
    compareLead: 'How the apps people compare most often handle uninstalling.',
    rows: [
      { label: 'Price', values: ['Free tier + $12.99 one-time Pro', 'Subscription (from about $39.95/yr)', 'Free', '$9.99 one-time'] },
      { label: 'App uninstaller (removes leftovers)', values: ['Pro', true, false, false] },
      { label: 'Shows each leftover before removal', values: [true, true, false, false] },
      { label: 'Junk & cache cleanup', values: [true, true, true, false] },
      { label: 'Duplicate file finder', values: [true, true, false, false] },
      { label: 'Malware scanning', values: [false, true, false, false] },
    ],
    faq: [
      { q: 'How do I completely uninstall an app on a Mac?', a: 'Quit the app, drag it from Applications to the Trash, then remove its leftovers from ~/Library: Application Support, Caches, Preferences, Containers, Group Containers and Logs. MacDiskCleaner’s Uninstaller finds those files for you and removes them with the app in one step.' },
      { q: 'Does dragging an app to the Trash uninstall it?', a: 'It removes the app, but not the files it created in your Library folder. Those caches, preferences and support files stay on your Mac until you delete them.' },
      { q: 'Is the Uninstaller free?', a: 'The Uninstaller is part of Pro ($12.99 one-time). On the free tier, the Dashboard still shows how many apps you have and how much space they take together with their data.' },
      { q: 'Can I uninstall Apple’s built-in apps?', a: 'No. Apps that are part of macOS, such as Safari, are protected by the system and MacDiskCleaner won’t remove them.' },
      { q: 'Which apps does the Uninstaller find?', a: 'Apps in the Applications folder and in your personal Applications folder, including apps one folder deeper. Apple’s own apps are skipped, and MacDiskCleaner can’t uninstall itself while it is running.' },
      { q: 'Can I reset an app without uninstalling it?', a: 'Yes. Untick the app itself and leave its leftovers selected, then click Remove Selected…. The app stays installed and starts fresh, as if opened for the first time.' },
      { q: 'What if I remove something by mistake?', a: 'Everything goes to the Trash first. Open the Trash in Finder, select the items and choose Put Back.' },
      { q: 'Are leftover files safe to delete?', a: 'For an app you have removed, yes — they are its caches, settings and data. If you might reinstall the app and want to keep your settings, untick its Preferences and Application Support folders before uninstalling.' },
    ],
    related: [
      { href: '/blog/how-to-delete-files-mac-wont-delete', label: 'Files that won’t delete on a Mac' },
      { href: '/blog/how-to-uninstall-apps-on-mac', label: 'How to uninstall apps on a Mac' },
      { href: '/mac-cleaner', label: 'Mac cleaner app' },
      { href: '/mac-optimizer', label: 'Mac storage optimizer' },
    ],
    ctaTitle: 'Remove apps the complete way',
    ctaText: 'Download free and see how much space each app and its leftovers really take.',
  },

  es: {
    metaTitle: 'Desinstalador para Mac: borra apps y sus restos | MacDiskCleaner',
    metaDescription:
      'Desinstala apps del Mac por completo: MacDiskCleaner encuentra las cachés, preferencias, contenedores y archivos de soporte que deja una app y los borra con ella.',
    keywords: [
      'desinstalador mac',
      'desinstalar apps mac por completo',
      'desinstalar aplicaciones mac',
      'borrar restos de apps mac',
      'cómo desinstalar una app en mac',
      'mac uninstaller',
    ],
    breadcrumb: 'Desinstalador para Mac',
    h1: 'Desinstala apps del Mac',
    h1Accent: 'y todo lo que dejan atrás.',
    lead: 'Arrastrar una app a la Papelera deja sus cachés, preferencias y archivos de soporte en tu Mac. MacDiskCleaner encuentra esos restos, muestra cada uno con su tamaño y los elimina junto con la app.',
    heroPoints: ['Encuentra los restos', 'Te enseña cada archivo', 'Todo va a la Papelera', 'Apple Silicon e Intel'],
    imageAlt: 'Desinstalador de MacDiskCleaner con una app, su versión, la fecha de última apertura y sus restos agrupados en Application Support, Caches, Preferences y Logs',
    whatIsTitle: '¿Qué es un desinstalador para Mac?',
    whatIsText:
      'Un desinstalador para Mac elimina una app junto con los archivos que creó fuera de ella: en Application Support, Caches, Preferences, Containers, Group Containers y Logs. Arrastrar la app a la Papelera solo quita la app, así que esos restos pueden sumar gigas con el tiempo.',
    featuresTitle: 'Una desinstalación limpia, archivo por archivo',
    featuresLead: 'Mira lo que ocupa de verdad una app antes de quitarla.',
    features: [
      { title: 'Tamaño real de cada app', text: 'Cada app muestra su tamaño total «app + datos», para que sepas cuánto vas a recuperar de verdad.' },
      { title: 'Busca los restos', text: 'Archivos en Application Support, Caches, Preferences, Containers, Group Containers y Logs, asociados por el nombre y el identificador de la app.' },
      { title: 'Tú eliges qué se va', text: 'Los restos aparecen agrupados por tipo con su ubicación y tamaño. Desmarca lo que quieras conservar, o quita solo los restos para restablecer una app.' },
      { title: 'Encuentra apps que no usas', text: 'Filtra por Sin usar (no abiertas en 90 días) o Grande (1 GB o más), ordena por nombre o tamaño y mira cuándo se abrió cada app por última vez.' },
      { title: 'Primero a la Papelera', text: 'La app y sus archivos van a la Papelera, así que puedes recuperarlos hasta que la vacíes.' },
      { title: 'Apps de Apple protegidas', text: 'Las apps integradas de Apple no aparecen en la lista, así que no se pueden borrar por error. Además, cada archivo pasa el mismo control de seguridad que el resto de la app.' },
    ],
    stepsTitle: 'Desinstala una app por completo en tres pasos',
    steps: [
      { title: 'Elige la app', text: 'Abre el Desinstalador y elige una app. Usa Sin usar, Grande o el buscador para encontrar las que merece la pena quitar.' },
      { title: 'Revisa los restos', text: 'Mira la versión, la ubicación, la fecha de última apertura y cada archivo de soporte, caché y preferencia que guarda, agrupados por tipo.' },
      { title: 'Desinstala', text: 'Haz clic en Desinstalar… y confirma. La app y los archivos que elegiste van juntos a la Papelera.' },
    ],
    compareTitle: 'MacDiskCleaner frente a otras formas de desinstalar',
    compareLead: 'Cómo desinstalan las apps que más se comparan.',
    rows: [
      { label: 'Precio', values: ['Plan gratis + Pro por $12.99 (pago único)', 'Suscripción (desde unos $39.95/año)', 'Gratis', '$9.99 (pago único)'] },
      { label: 'Desinstalador (borra restos)', values: ['Pro', true, false, false] },
      { label: 'Muestra cada resto antes de borrar', values: [true, true, false, false] },
      { label: 'Limpieza de basura y cachés', values: [true, true, true, false] },
      { label: 'Buscador de duplicados', values: [true, true, false, false] },
      { label: 'Análisis de malware', values: [false, true, false, false] },
    ],
    faq: [
      { q: '¿Cómo desinstalo una app del Mac por completo?', a: 'Cierra la app, arrástrala de Aplicaciones a la Papelera y borra sus restos de ~/Library: Application Support, Caches, Preferences, Containers, Group Containers y Logs. El Desinstalador de MacDiskCleaner encuentra esos archivos y los quita con la app en un solo paso.' },
      { q: '¿Arrastrar una app a la Papelera la desinstala?', a: 'Quita la app, pero no los archivos que creó en tu carpeta Library. Esas cachés, preferencias y archivos de soporte siguen en el Mac hasta que los borres.' },
      { q: '¿El Desinstalador es gratis?', a: 'El Desinstalador forma parte de Pro ($12.99, pago único). En la versión gratis, el Panel muestra igualmente cuántas apps tienes y cuánto ocupan junto con sus datos.' },
      { q: '¿Puedo desinstalar las apps de Apple?', a: 'No. Las apps que forman parte de macOS, como Safari, están protegidas por el sistema y MacDiskCleaner no las borra.' },
      { q: '¿Qué apps encuentra el Desinstalador?', a: 'Las apps de la carpeta Aplicaciones y de tu carpeta Aplicaciones personal, incluidas las que están una carpeta más abajo. Las apps de Apple se omiten, y MacDiskCleaner no puede desinstalarse a sí mismo mientras está abierto.' },
      { q: '¿Puedo restablecer una app sin desinstalarla?', a: 'Sí. Desmarca la app y deja seleccionados sus restos; después haz clic en Eliminar selección…. La app sigue instalada y arranca como la primera vez.' },
      { q: '¿Y si borro algo por error?', a: 'Todo va primero a la Papelera. Abre la Papelera en el Finder, selecciona los elementos y elige Devolver.' },
      { q: '¿Es seguro borrar los restos?', a: 'Si ya quitaste la app, sí: son sus cachés, ajustes y datos. Si quizá la reinstales y quieres conservar tus ajustes, desmarca sus carpetas Preferences y Application Support antes de desinstalar.' },
    ],
    related: [
      { href: '/blog/how-to-delete-files-mac-wont-delete', label: 'Archivos que no se borran en el Mac' },
      { href: '/blog/how-to-uninstall-apps-on-mac', label: 'Cómo desinstalar apps en el Mac' },
      { href: '/mac-cleaner', label: 'App limpiador de Mac' },
      { href: '/mac-optimizer', label: 'Optimizador de almacenamiento para Mac' },
    ],
    ctaTitle: 'Quita las apps del todo',
    ctaText: 'Descárgalo gratis y mira cuánto ocupa de verdad cada app con sus restos.',
  },

  de: {
    metaTitle: 'Mac-Deinstallation: Apps samt Resten entfernen | MacDiskCleaner',
    metaDescription:
      'Mac-Apps vollständig deinstallieren: MacDiskCleaner findet Caches, Einstellungen, Container und Supportdateien, die eine App hinterlässt, und entfernt sie mit.',
    keywords: [
      'mac deinstallationsprogramm',
      'apps vollständig deinstallieren mac',
      'mac app deinstallieren',
      'app reste entfernen mac',
      'programme deinstallieren mac',
      'mac uninstaller',
    ],
    breadcrumb: 'Mac Deinstaller',
    h1: 'Mac-Apps deinstallieren –',
    h1Accent: 'mit allem, was sie zurücklassen.',
    lead: 'Wer eine App in den Papierkorb zieht, lässt ihre Caches, Einstellungen und Supportdateien auf dem Mac. MacDiskCleaner findet diese Reste, zeigt jeden mit Größe und entfernt sie zusammen mit der App.',
    heroPoints: ['Findet App-Reste', 'Zeigt jede Datei vorher', 'Erst in den Papierkorb', 'Apple Silicon & Intel'],
    imageAlt: 'Deinstallation in MacDiskCleaner mit einer App, ihrer Version, dem Datum der letzten Nutzung und den Resten, gruppiert nach Application Support, Caches, Preferences und Logs',
    whatIsTitle: 'Was ist ein Deinstallationsprogramm für den Mac?',
    whatIsText:
      'Ein Mac-Deinstaller entfernt eine App zusammen mit den Dateien, die sie außerhalb des App-Pakets angelegt hat – in Application Support, Caches, Preferences, Containers, Group Containers und Logs. Wer die App nur in den Papierkorb zieht, entfernt nur die App selbst; die Reste können sich über die Zeit auf Gigabytes summieren.',
    featuresTitle: 'Sauber deinstallieren, Datei für Datei',
    featuresLead: 'Sieh, was eine App wirklich belegt, bevor du sie entfernst.',
    features: [
      { title: 'Echte App-Größe', text: 'Jede App zeigt ihre Gesamtgröße „App + Daten“, damit du weißt, wie viel Platz du wirklich zurückbekommst.' },
      { title: 'Reste finden', text: 'Dateien in Application Support, Caches, Preferences, Containers, Group Containers und Logs, zugeordnet über Namen und Bundle-ID der App.' },
      { title: 'Du entscheidest', text: 'Reste werden nach Art gruppiert, mit Ort und Größe. Entferne das Häkchen bei allem, was bleiben soll, oder entferne nur die Reste, um eine App zurückzusetzen.' },
      { title: 'Ungenutzte Apps finden', text: 'Filtere nach Ungenutzt (90 Tage nicht geöffnet) oder Groß (ab 1 GB), sortiere nach Name oder Größe und sieh, wann jede App zuletzt geöffnet wurde.' },
      { title: 'Erst in den Papierkorb', text: 'Die App und ihre Dateien landen im Papierkorb, du kannst sie also zurücklegen, bis du ihn leerst.' },
      { title: 'Apple-Apps geschützt', text: 'Apples vorinstallierte Apps werden nicht aufgelistet und können daher nicht versehentlich entfernt werden. Jede Datei durchläuft außerdem dieselbe Sicherheitsprüfung wie im Rest der App.' },
    ],
    stepsTitle: 'Eine App in drei Schritten vollständig deinstallieren',
    steps: [
      { title: 'App auswählen', text: 'Öffne die Deinstallation und wähle eine App. Mit Ungenutzt, Groß oder dem Suchfeld findest du die Kandidaten.' },
      { title: 'Reste prüfen', text: 'Sieh dir Version, Speicherort, Datum der letzten Nutzung und alle Support-Dateien, Caches und Einstellungen der App an, nach Art gruppiert.' },
      { title: 'Deinstallieren', text: 'Klicke auf „Deinstallieren …“ und bestätige. Die App und die ausgewählten Dateien wandern gemeinsam in den Papierkorb.' },
    ],
    compareTitle: 'MacDiskCleaner im Vergleich mit anderen Wegen zu deinstallieren',
    compareLead: 'Wie die am häufigsten verglichenen Apps deinstallieren.',
    rows: [
      { label: 'Preis', values: ['Gratis-Version + Pro für einmalig $12.99', 'Abo (ab ca. $39.95/Jahr)', 'Kostenlos', 'Einmalig $9.99'] },
      { label: 'Deinstaller (entfernt Reste)', values: ['Pro', true, false, false] },
      { label: 'Zeigt jeden Rest vor dem Entfernen', values: [true, true, false, false] },
      { label: 'Junk & Caches entfernen', values: [true, true, true, false] },
      { label: 'Duplikate finden', values: [true, true, false, false] },
      { label: 'Malware-Scan', values: [false, true, false, false] },
    ],
    faq: [
      { q: 'Wie deinstalliere ich eine App auf dem Mac vollständig?', a: 'Beende die App, ziehe sie aus „Programme“ in den Papierkorb und entferne ihre Reste aus ~/Library: Application Support, Caches, Preferences, Containers, Group Containers und Logs. Der Deinstaller von MacDiskCleaner findet diese Dateien und entfernt sie mit der App in einem Schritt.' },
      { q: 'Reicht es, eine App in den Papierkorb zu ziehen?', a: 'Damit verschwindet die App, aber nicht die Dateien, die sie in deinem Library-Ordner angelegt hat. Diese Caches, Einstellungen und Supportdateien bleiben, bis du sie löschst.' },
      { q: 'Ist die Deinstallation kostenlos?', a: 'Die Deinstallation gehört zu Pro ($12.99, einmalig). In der Gratisversion zeigt die Übersicht trotzdem, wie viele Apps du hast und wie viel Platz sie samt Daten belegen.' },
      { q: 'Kann ich Apples eigene Apps deinstallieren?', a: 'Nein. Apps, die zu macOS gehören, etwa Safari, sind vom System geschützt, und MacDiskCleaner entfernt sie nicht.' },
      { q: 'Welche Apps findet die Deinstallation?', a: 'Apps im Ordner „Programme“ und in deinem persönlichen Programme-Ordner, auch eine Ordnerebene tiefer. Apples eigene Apps werden übersprungen, und MacDiskCleaner kann sich nicht selbst deinstallieren, solange es läuft.' },
      { q: 'Kann ich eine App zurücksetzen, ohne sie zu deinstallieren?', a: 'Ja. Entferne das Häkchen bei der App selbst, lass ihre Reste ausgewählt und klicke auf „Auswahl entfernen …“. Die App bleibt installiert und startet wie beim ersten Mal.' },
      { q: 'Was, wenn ich versehentlich etwas entferne?', a: 'Alles landet zuerst im Papierkorb. Öffne den Papierkorb im Finder, wähle die Objekte aus und klicke auf „Zurücklegen“.' },
      { q: 'Kann ich die Reste gefahrlos löschen?', a: 'Bei einer entfernten App ja – es sind ihre Caches, Einstellungen und Daten. Willst du sie vielleicht neu installieren und deine Einstellungen behalten, entferne vorher den Haken bei Preferences und Application Support.' },
    ],
    related: [
      { href: '/blog/how-to-delete-files-mac-wont-delete', label: 'Dateien, die sich nicht löschen lassen' },
      { href: '/blog/how-to-uninstall-apps-on-mac', label: 'Apps auf dem Mac deinstallieren' },
      { href: '/mac-cleaner', label: 'Mac-Cleaner-App' },
      { href: '/mac-optimizer', label: 'Speicher-Optimierer für den Mac' },
    ],
    ctaTitle: 'Apps vollständig entfernen',
    ctaText: 'Kostenlos laden und sehen, wie viel Platz jede App samt Resten wirklich belegt.',
  },

  fr: {
    metaTitle: 'Désinstalleur Mac : apps et restes supprimés | MacDiskCleaner',
    metaDescription:
      'Désinstallez complètement les apps Mac : MacDiskCleaner trouve les caches, préférences, conteneurs et fichiers de support d’une app et les supprime avec elle.',
    keywords: [
      'désinstalleur mac',
      'désinstaller complètement une app mac',
      'désinstaller application mac',
      'supprimer restes application mac',
      'mac uninstaller',
    ],
    breadcrumb: 'Désinstalleur Mac',
    h1: 'Désinstallez les apps Mac',
    h1Accent: 'et tout ce qu’elles laissent derrière elles.',
    lead: 'Glisser une app dans la Corbeille laisse ses caches, préférences et fichiers de support sur votre Mac. MacDiskCleaner trouve ces restes, affiche chacun avec sa taille et les supprime avec l’app.',
    heroPoints: ['Trouve les restes', 'Montre chaque fichier', 'Passage par la Corbeille', 'Apple Silicon et Intel'],
    imageAlt: 'Désinstalleur MacDiskCleaner affichant une app, sa version, sa date de dernière ouverture et ses restes regroupés en Application Support, Caches, Preferences et Logs',
    whatIsTitle: 'Qu’est-ce qu’un désinstalleur pour Mac ?',
    whatIsText:
      'Un désinstalleur pour Mac supprime une app ainsi que les fichiers qu’elle a créés en dehors de son paquet — dans Application Support, Caches, Preferences, Containers, Group Containers et Logs. Glisser l’app dans la Corbeille ne supprime que l’app elle-même : ces restes peuvent atteindre plusieurs gigaoctets avec le temps.',
    featuresTitle: 'Une désinstallation propre, fichier par fichier',
    featuresLead: 'Voyez ce qu’une app occupe vraiment avant de la supprimer.',
    features: [
      { title: 'Taille réelle de chaque app', text: 'Chaque app affiche sa taille totale « app + données », pour savoir ce que vous allez vraiment récupérer.' },
      { title: 'Détecteur de restes', text: 'Fichiers dans Application Support, Caches, Preferences, Containers, Group Containers et Logs, associés par le nom et l’identifiant de l’app.' },
      { title: 'Vous choisissez', text: 'Les restes sont regroupés par type avec leur emplacement et leur taille. Décochez ce que vous voulez garder, ou retirez seulement les restes pour réinitialiser une app.' },
      { title: 'Repérer les apps inutilisées', text: 'Filtrez par Inutilisées (non ouvertes depuis 90 jours) ou Gros (1 Go ou plus), triez par nom ou taille et voyez quand chaque app a été ouverte pour la dernière fois.' },
      { title: 'Corbeille d’abord', text: 'L’app et ses fichiers vont à la Corbeille : vous pouvez les remettre en place tant qu’elle n’est pas vidée.' },
      { title: 'Apps Apple protégées', text: 'Les apps intégrées d’Apple ne sont pas listées, elles ne peuvent donc pas être supprimées par erreur. Chaque fichier passe aussi le même contrôle de sécurité que dans le reste de l’app.' },
    ],
    stepsTitle: 'Désinstallez complètement une app en trois étapes',
    steps: [
      { title: 'Choisir l’app', text: 'Ouvrez le Désinstallateur et choisissez une app. Utilisez Inutilisées, Gros ou la recherche pour trouver celles à retirer.' },
      { title: 'Vérifier les restes', text: 'Consultez la version, l’emplacement, la date de dernière ouverture et chaque fichier de support, cache et préférence de l’app, regroupés par type.' },
      { title: 'Désinstaller', text: 'Cliquez sur Désinstaller… et confirmez. L’app et les fichiers choisis partent ensemble à la Corbeille.' },
    ],
    compareTitle: 'MacDiskCleaner face aux autres façons de désinstaller',
    compareLead: 'Comment les apps les plus comparées gèrent la désinstallation.',
    rows: [
      { label: 'Prix', values: ['Offre gratuite + Pro à $12.99 (paiement unique)', 'Abonnement (à partir d’environ $39.95/an)', 'Gratuit', '$9.99 (paiement unique)'] },
      { label: 'Désinstalleur (supprime les restes)', values: ['Pro', true, false, false] },
      { label: 'Montre chaque reste avant suppression', values: [true, true, false, false] },
      { label: 'Nettoyage des fichiers inutiles et caches', values: [true, true, true, false] },
      { label: 'Recherche de doublons', values: [true, true, false, false] },
      { label: 'Analyse antimalware', values: [false, true, false, false] },
    ],
    faq: [
      { q: 'Comment désinstaller complètement une app sur Mac ?', a: 'Quittez l’app, glissez-la d’Applications vers la Corbeille, puis supprimez ses restes dans ~/Library : Application Support, Caches, Preferences, Containers, Group Containers et Logs. Le Désinstalleur de MacDiskCleaner trouve ces fichiers et les supprime avec l’app en une seule étape.' },
      { q: 'Glisser une app dans la Corbeille suffit-il ?', a: 'Cela supprime l’app, mais pas les fichiers qu’elle a créés dans votre dossier Bibliothèque. Ces caches, préférences et fichiers de support restent jusqu’à ce que vous les supprimiez.' },
      { q: 'Le Désinstalleur est-il gratuit ?', a: 'Le Désinstalleur fait partie de Pro ($12.99, paiement unique). Avec la version gratuite, le Tableau de bord indique tout de même combien d’apps vous avez et l’espace qu’elles occupent avec leurs données.' },
      { q: 'Puis-je désinstaller les apps intégrées d’Apple ?', a: 'Non. Les apps qui font partie de macOS, comme Safari, sont protégées par le système et MacDiskCleaner ne les supprime pas.' },
      { q: 'Quelles apps le Désinstalleur trouve-t-il ?', a: 'Les apps du dossier Applications et de votre dossier Applications personnel, y compris celles placées un dossier plus bas. Les apps d’Apple sont ignorées, et MacDiskCleaner ne peut pas se désinstaller lui-même pendant qu’il est ouvert.' },
      { q: 'Puis-je réinitialiser une app sans la désinstaller ?', a: 'Oui. Décochez l’app elle-même, laissez ses restes sélectionnés, puis cliquez sur Supprimer la sélection…. L’app reste installée et redémarre comme au premier lancement.' },
      { q: 'Et si je supprime quelque chose par erreur ?', a: 'Tout passe d’abord par la Corbeille. Ouvrez la Corbeille dans le Finder, sélectionnez les éléments et choisissez Remettre.' },
      { q: 'Les restes peuvent-ils être supprimés sans risque ?', a: 'Pour une app déjà supprimée, oui : ce sont ses caches, réglages et données. Si vous comptez la réinstaller et garder vos réglages, décochez ses dossiers Preferences et Application Support avant de désinstaller.' },
    ],
    related: [
      { href: '/blog/how-to-delete-files-mac-wont-delete', label: 'Fichiers impossibles à supprimer sur Mac' },
      { href: '/blog/how-to-uninstall-apps-on-mac', label: 'Désinstaller des apps sur Mac' },
      { href: '/mac-cleaner', label: 'App de nettoyage pour Mac' },
      { href: '/mac-optimizer', label: 'Optimiseur de stockage pour Mac' },
    ],
    ctaTitle: 'Supprimez les apps complètement',
    ctaText: 'Téléchargez gratuitement et voyez la place réelle de chaque app et de ses restes.',
  },
  ja: ja.macUninstallerCopy,
  it: it.macUninstallerCopy,
  'pt-br': ptBr.macUninstallerCopy,
  ko: ko.macUninstallerCopy,
  'zh-hant': zhHant.macUninstallerCopy,
  tr: tr.macUninstallerCopy,
  nl: nl.macUninstallerCopy,
  ka: kaCopy.macUninstallerCopy,
  ca: caCopy.macUninstallerCopy,
  ms: msCopy.macUninstallerCopy,
  sr: srCopy.macUninstallerCopy,
  hr: hrCopy.macUninstallerCopy,
  ru: ruCopy.macUninstallerCopy,
  ro: roCopy.macUninstallerCopy,
  he: heCopy.macUninstallerCopy,
  th: thCopy.macUninstallerCopy,
  id: idCopy.macUninstallerCopy,
  sv: svCopy.macUninstallerCopy,
  pl: plCopy.macUninstallerCopy,
  ar: arCopy.macUninstallerCopy,
  'zh-hans': zhHansCopy.macUninstallerCopy,
}
