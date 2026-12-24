import type { Localized } from '@/lib/localized'
import type { FaqItem } from '@/components/site/FaqSection'
import * as ja from '@/content/pages/i18n/ja/vs'
import * as it from '@/content/pages/i18n/it/vs'
import * as ptBr from '@/content/pages/i18n/pt-br/vs'
import * as ko from '@/content/pages/i18n/ko/vs'
import * as zhHant from '@/content/pages/i18n/zh-hant/vs'
import * as tr from '@/content/pages/i18n/tr/vs'
import * as nl from '@/content/pages/i18n/nl/vs'
import * as kaCopy from '@/content/pages/i18n/ka/vs'
import * as caCopy from '@/content/pages/i18n/ca/vs'
import * as msCopy from '@/content/pages/i18n/ms/vs'
import * as srCopy from '@/content/pages/i18n/sr/vs'
import * as hrCopy from '@/content/pages/i18n/hr/vs'
import * as ruCopy from '@/content/pages/i18n/ru/vs'
import * as roCopy from '@/content/pages/i18n/ro/vs'
import * as heCopy from '@/content/pages/i18n/he/vs'
import * as thCopy from '@/content/pages/i18n/th/vs'
import * as idCopy from '@/content/pages/i18n/id/vs'
import * as svCopy from '@/content/pages/i18n/sv/vs'
import * as plCopy from '@/content/pages/i18n/pl/vs'
import * as arCopy from '@/content/pages/i18n/ar/vs'
import * as zhHansCopy from '@/content/pages/i18n/zh-hans/vs'

export type Cell = boolean | string

export type ComparisonCopy = {
  metaTitle: string
  metaDescription: string
  breadcrumb: string
  h1: string
  lead: string
  columns: string[] // first is always MacDiskCleaner
  rows: { label: string; values: Cell[] }[]
  tableNote: string
  differencesTitle: string
  differences: { title: string; text: string }[]
  deepDive?: { title: string; sections: { h: string; p: string[] }[] }
  verdictTitle: string
  verdicts: { name: string; text: string }[]
  faq: FaqItem[]
  ctaTitle: string
  ctaText: string
  related: { href: string; label: string }[]
}

// Competitor facts were checked against each vendor's public pages
// (pricing, trial terms, feature lists) in October 2026. Prices vary by
// region and promotions, so they are stated as approximate list prices.

export const vsCleanMyMac: Localized<ComparisonCopy> = {
  en: {
    metaTitle: 'MacDiskCleaner vs CleanMyMac (2026): $12.99 Once vs Subscription',
    metaDescription:
      'MacDiskCleaner vs CleanMyMac, with OnyX for reference: subscription vs one-time price, free tiers, features, malware tools and safety compared.',
    breadcrumb: 'vs. CleanMyMac',
    h1: 'MacDiskCleaner vs CleanMyMac',
    lead: 'Two popular Mac cleaners with very different price models — a yearly subscription versus a one-time $12.99 — plus the free OnyX for reference. Here is an honest side-by-side so you can pick the right one.',
    columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX'],
    rows: [
      { label: 'Price', values: ['Free tier + $12.99 one-time Pro', 'Subscription (from about $39.95/yr) or a pricier one-time licence', 'Free'] },
      { label: 'Free option', values: ['Free forever: full scan + 2 GB cleanup', '7-day trial, then a paid plan', 'Completely free'] },
      { label: 'Junk & cache cleanup', values: [true, true, true] },
      { label: 'Duplicate file finder', values: [true, true, false] },
      { label: 'Large & old file finder', values: [true, true, false] },
      { label: 'App uninstaller (removes leftovers)', values: ['Pro', true, false] },
      { label: 'Developer cleanup (Xcode, node_modules…)', values: [true, 'Partly', false] },
      { label: 'Malware scanning', values: [false, true, false] },
      { label: 'Advanced system maintenance scripts', values: [false, 'Some', true] },
      { label: 'Guided, beginner-friendly interface', values: [true, true, false] },
      { label: 'Moves files to Trash first', values: [true, true, 'Depends on the task'] },
    ],
    tableNote: 'Competitor prices are approximate list prices and vary by region and promotion. Check each vendor’s site for current pricing.',
    differencesTitle: 'The key differences',
    differences: [
      { title: 'Price model', text: 'CleanMyMac is mainly sold as a yearly subscription; its one-time licence covers only the current major version. OnyX is free. MacDiskCleaner has a free tier that never expires and a single $12.99 Pro upgrade with lifetime updates.' },
      { title: 'Scope', text: 'CleanMyMac is the broadest suite — cleanup plus malware scanning, performance tools and an app updater. MacDiskCleaner focuses on storage: junk, duplicates, large and old files, developer caches, uninstalling and privacy. OnyX is a maintenance toolbox for experienced users.' },
      { title: 'Ease of use', text: 'CleanMyMac and MacDiskCleaner guide you and show what each item is before removing it. OnyX exposes powerful system tasks with little explanation, so it suits people who already know what they do.' },
    ],
    verdictTitle: 'Which one should you choose?',
    verdicts: [
      { name: 'MacDiskCleaner', text: 'Best if you want a focused storage cleaner without a subscription: a free tier you can actually use, then $12.99 once.' },
      { name: 'CleanMyMac', text: 'Best if you want the widest all-in-one feature set, including malware scanning, and don’t mind a yearly fee.' },
      { name: 'OnyX', text: 'Best for technically confident users who want free, manual maintenance tools and don’t need a duplicate or large-file finder.' },
    ],
    faq: [
      { q: 'Is CleanMyMac better than OnyX?', a: 'They do different jobs. CleanMyMac is a guided, paid all-in-one cleaner with malware scanning; OnyX is a free maintenance utility for advanced users. If you mainly need disk space back, a focused cleaner like MacDiskCleaner covers that for a one-time $12.99.' },
      { q: 'Is there a free alternative to CleanMyMac?', a: 'Yes. OnyX is completely free but technical. MacDiskCleaner has a free tier with no time limit: scan everything and clean up to 2 GB, then upgrade once for $12.99 if you need more.' },
      { q: 'Is CleanMyMac a subscription?', a: 'Mostly. MacPaw sells CleanMyMac as a yearly subscription and also offers a one-time licence that includes updates only for the current major version.' },
      { q: 'Can I use MacDiskCleaner and OnyX together?', a: 'Yes. Many people use OnyX for occasional maintenance scripts and MacDiskCleaner to find and safely remove the files actually taking up space.' },
    ],
    ctaTitle: 'Try MacDiskCleaner before you decide',
    ctaText: 'Free download, no account. See exactly what it finds on your Mac.',
    related: [
      { href: '/vs/onyx', label: 'MacDiskCleaner vs OnyX in detail' },
      { href: '/vs/daisydisk', label: 'MacDiskCleaner vs DaisyDisk' },
      { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Best free Mac cleaners' },
    ],
  },
  es: {
    metaTitle: 'MacDiskCleaner vs CleanMyMac (2026): $12.99 una vez o suscripción',
    metaDescription:
      'MacDiskCleaner vs CleanMyMac, con OnyX como referencia: suscripción o pago único, planes gratuitos, funciones, antimalware y seguridad.',
    breadcrumb: 'vs. CleanMyMac',
    h1: 'MacDiskCleaner vs CleanMyMac',
    lead: 'Dos limpiadores de Mac populares con modelos de precio muy distintos —suscripción anual frente a un pago único de $12.99—, con OnyX, gratuito, como referencia. Aquí tienes una comparativa honesta para elegir bien.',
    columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX'],
    rows: [
      { label: 'Precio', values: ['Plan gratis + Pro por $12.99 (pago único)', 'Suscripción (desde unos $39.95/año) o licencia única más cara', 'Gratis'] },
      { label: 'Opción gratuita', values: ['Gratis para siempre: análisis completo + 2 GB de limpieza', 'Prueba de 7 días y después de pago', 'Totalmente gratis'] },
      { label: 'Limpieza de basura y cachés', values: [true, true, true] },
      { label: 'Buscador de duplicados', values: [true, true, false] },
      { label: 'Buscador de archivos grandes y antiguos', values: [true, true, false] },
      { label: 'Desinstalador (elimina restos)', values: ['Pro', true, false] },
      { label: 'Limpieza para desarrolladores (Xcode, node_modules…)', values: [true, 'En parte', false] },
      { label: 'Análisis de malware', values: [false, true, false] },
      { label: 'Scripts avanzados de mantenimiento', values: [false, 'Algunos', true] },
      { label: 'Interfaz guiada y sencilla', values: [true, true, false] },
      { label: 'Mueve a la Papelera primero', values: [true, true, 'Según la tarea'] },
    ],
    tableNote: 'Los precios de la competencia son aproximados y varían según la región y las promociones. Consulta la web de cada fabricante.',
    differencesTitle: 'Las diferencias clave',
    differences: [
      { title: 'Modelo de precio', text: 'CleanMyMac se vende sobre todo como suscripción anual; su licencia única solo cubre la versión principal actual. OnyX es gratis. MacDiskCleaner tiene un plan gratuito que no caduca y una única mejora Pro de $12.99 con actualizaciones de por vida.' },
      { title: 'Alcance', text: 'CleanMyMac es la suite más amplia: limpieza, antimalware, rendimiento y actualizador de apps. MacDiskCleaner se centra en el almacenamiento: basura, duplicados, archivos grandes y antiguos, cachés de desarrollo, desinstalación y privacidad. OnyX es una caja de herramientas de mantenimiento para usuarios avanzados.' },
      { title: 'Facilidad de uso', text: 'CleanMyMac y MacDiskCleaner te guían y muestran qué es cada elemento antes de borrarlo. OnyX ofrece tareas potentes del sistema con poca explicación, así que es para quien ya sabe lo que hace.' },
    ],
    verdictTitle: '¿Cuál deberías elegir?',
    verdicts: [
      { name: 'MacDiskCleaner', text: 'Ideal si quieres un limpiador de almacenamiento centrado y sin suscripción: un plan gratuito útil de verdad y después $12.99 una sola vez.' },
      { name: 'CleanMyMac', text: 'Ideal si quieres el conjunto de funciones más amplio, antimalware incluido, y no te importa pagar cada año.' },
      { name: 'OnyX', text: 'Ideal para usuarios con conocimientos que quieren herramientas de mantenimiento gratis y no necesitan buscar duplicados ni archivos grandes.' },
    ],
    faq: [
      { q: '¿CleanMyMac es mejor que OnyX?', a: 'Hacen trabajos distintos. CleanMyMac es un limpiador guiado de pago con antimalware; OnyX es una utilidad de mantenimiento gratuita para usuarios avanzados. Si sobre todo necesitas recuperar espacio, un limpiador centrado como MacDiskCleaner lo cubre por $12.99 una vez.' },
      { q: '¿Hay una alternativa gratuita a CleanMyMac?', a: 'Sí. OnyX es totalmente gratis pero técnico. MacDiskCleaner tiene un plan gratuito sin límite de tiempo: analiza todo y limpia hasta 2 GB, y si necesitas más, mejora una sola vez por $12.99.' },
      { q: '¿CleanMyMac es una suscripción?', a: 'Principalmente. MacPaw vende CleanMyMac como suscripción anual y también ofrece una licencia única que solo incluye actualizaciones de la versión principal actual.' },
      { q: '¿Puedo usar MacDiskCleaner y OnyX a la vez?', a: 'Sí. Mucha gente usa OnyX para tareas de mantenimiento ocasionales y MacDiskCleaner para encontrar y eliminar con seguridad lo que de verdad ocupa espacio.' },
    ],
    ctaTitle: 'Prueba MacDiskCleaner antes de decidir',
    ctaText: 'Descarga gratis, sin cuenta. Mira exactamente lo que encuentra en tu Mac.',
    related: [
      { href: '/vs/onyx', label: 'MacDiskCleaner vs OnyX en detalle' },
      { href: '/vs/daisydisk', label: 'MacDiskCleaner vs DaisyDisk' },
      { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Los mejores limpiadores de Mac gratis' },
    ],
  },
  de: {
    metaTitle: 'MacDiskCleaner vs CleanMyMac (2026): einmalig $12.99 oder Abo',
    metaDescription:
      'MacDiskCleaner vs CleanMyMac, mit OnyX als Referenz: Abo oder Einmalkauf, Gratis-Versionen, Funktionen, Malware-Schutz und Sicherheit.',
    breadcrumb: 'vs. CleanMyMac',
    h1: 'MacDiskCleaner vs CleanMyMac',
    lead: 'Zwei beliebte Mac Cleaner mit sehr unterschiedlichem Preismodell – Jahresabo gegen einmalig $12.99 – plus das kostenlose OnyX als Referenz. Hier der ehrliche Vergleich, damit du das Passende wählst.',
    columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX'],
    rows: [
      { label: 'Preis', values: ['Gratis-Version + Pro für einmalig $12.99', 'Abo (ab ca. $39.95/Jahr) oder teurere Einmal-Lizenz', 'Kostenlos'] },
      { label: 'Kostenlose Option', values: ['Für immer gratis: kompletter Scan + 2 GB Aufräumen', '7 Tage Test, danach kostenpflichtig', 'Komplett kostenlos'] },
      { label: 'Datenmüll & Caches entfernen', values: [true, true, true] },
      { label: 'Duplikat-Finder', values: [true, true, false] },
      { label: 'Große & alte Dateien finden', values: [true, true, false] },
      { label: 'App-Deinstallation (inkl. Reste)', values: ['Pro', true, false] },
      { label: 'Entwickler-Bereinigung (Xcode, node_modules …)', values: [true, 'Teilweise', false] },
      { label: 'Malware-Scan', values: [false, true, false] },
      { label: 'Erweiterte Wartungsskripte', values: [false, 'Einige', true] },
      { label: 'Geführte, einsteigerfreundliche Oberfläche', values: [true, true, false] },
      { label: 'Zuerst in den Papierkorb', values: [true, true, 'Je nach Aufgabe'] },
    ],
    tableNote: 'Preise der Mitbewerber sind ungefähre Listenpreise und variieren je nach Region und Aktion. Aktuelle Preise auf der jeweiligen Website prüfen.',
    differencesTitle: 'Die wichtigsten Unterschiede',
    differences: [
      { title: 'Preismodell', text: 'CleanMyMac wird vor allem als Jahresabo verkauft; die Einmal-Lizenz gilt nur für die aktuelle Hauptversion. OnyX ist kostenlos. MacDiskCleaner hat eine Gratis-Version ohne Ablauf und ein einmaliges Pro-Upgrade für $12.99 mit lebenslangen Updates.' },
      { title: 'Umfang', text: 'CleanMyMac ist die umfangreichste Suite – Aufräumen plus Malware-Scan, Leistungswerkzeuge und App-Updater. MacDiskCleaner konzentriert sich auf Speicher: Datenmüll, Duplikate, große und alte Dateien, Entwickler-Caches, Deinstallation und Datenschutz. OnyX ist ein Wartungs-Werkzeugkasten für Erfahrene.' },
      { title: 'Bedienung', text: 'CleanMyMac und MacDiskCleaner führen dich und zeigen, was jedes Objekt ist, bevor es entfernt wird. OnyX bietet mächtige Systemaufgaben mit wenig Erklärung – eher für Leute, die genau wissen, was sie tun.' },
    ],
    verdictTitle: 'Welches solltest du wählen?',
    verdicts: [
      { name: 'MacDiskCleaner', text: 'Ideal, wenn du einen fokussierten Speicher-Cleaner ohne Abo willst: eine wirklich nutzbare Gratis-Version, danach einmalig $12.99.' },
      { name: 'CleanMyMac', text: 'Ideal, wenn du den größten Funktionsumfang inklusive Malware-Scan willst und eine Jahresgebühr in Kauf nimmst.' },
      { name: 'OnyX', text: 'Ideal für technisch versierte Nutzer, die kostenlose manuelle Wartungswerkzeuge wollen und keinen Duplikat- oder Große-Dateien-Finder brauchen.' },
    ],
    faq: [
      { q: 'Ist CleanMyMac besser als OnyX?', a: 'Die beiden haben unterschiedliche Aufgaben. CleanMyMac ist ein geführter, kostenpflichtiger All-in-one-Cleaner mit Malware-Scan; OnyX ist ein kostenloses Wartungstool für Fortgeschrittene. Wenn du vor allem Speicher zurück willst, deckt ein fokussierter Cleaner wie MacDiskCleaner das für einmalig $12.99 ab.' },
      { q: 'Gibt es eine kostenlose Alternative zu CleanMyMac?', a: 'Ja. OnyX ist komplett kostenlos, aber technisch. MacDiskCleaner hat eine Gratis-Version ohne Zeitlimit: alles scannen und bis zu 2 GB aufräumen – bei Bedarf einmalig für $12.99 upgraden.' },
      { q: 'Ist CleanMyMac ein Abo?', a: 'Überwiegend. MacPaw verkauft CleanMyMac als Jahresabo und bietet zusätzlich eine Einmal-Lizenz, die nur Updates der aktuellen Hauptversion enthält.' },
      { q: 'Kann ich MacDiskCleaner und OnyX zusammen nutzen?', a: 'Ja. Viele nutzen OnyX für gelegentliche Wartungsskripte und MacDiskCleaner, um die Dateien zu finden und sicher zu entfernen, die wirklich Platz belegen.' },
    ],
    ctaTitle: 'Teste MacDiskCleaner, bevor du dich entscheidest',
    ctaText: 'Kostenloser Download, kein Konto. Sieh genau, was auf deinem Mac gefunden wird.',
    related: [
      { href: '/vs/onyx', label: 'MacDiskCleaner vs OnyX im Detail' },
      { href: '/vs/daisydisk', label: 'MacDiskCleaner vs DaisyDisk' },
      { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Die besten kostenlosen Mac Cleaner' },
    ],
  },
  fr: {
    metaTitle: 'MacDiskCleaner vs CleanMyMac (2026) : $12.99 ou abonnement',
    metaDescription:
      'MacDiskCleaner vs CleanMyMac, avec OnyX en référence : abonnement ou paiement unique, offres gratuites, fonctions, antimalware et sécurité.',
    breadcrumb: 'vs. CleanMyMac',
    h1: 'MacDiskCleaner vs CleanMyMac',
    lead: 'Deux nettoyeurs Mac populaires aux modèles de prix très différents — abonnement annuel contre $12.99 une seule fois — avec OnyX, gratuit, en référence. Voici un comparatif honnête pour bien choisir.',
    columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX'],
    rows: [
      { label: 'Prix', values: ['Offre gratuite + Pro à $12.99 (paiement unique)', 'Abonnement (à partir d’environ $39.95/an) ou licence unique plus chère', 'Gratuit'] },
      { label: 'Option gratuite', values: ['Gratuit pour toujours : analyse complète + 2 Go de nettoyage', 'Essai de 7 jours, puis payant', 'Entièrement gratuit'] },
      { label: 'Nettoyage des fichiers inutiles et caches', values: [true, true, true] },
      { label: 'Recherche de doublons', values: [true, true, false] },
      { label: 'Recherche de gros et anciens fichiers', values: [true, true, false] },
      { label: 'Désinstallateur (supprime les restes)', values: ['Pro', true, false] },
      { label: 'Nettoyage développeur (Xcode, node_modules…)', values: [true, 'En partie', false] },
      { label: 'Analyse antimalware', values: [false, true, false] },
      { label: 'Scripts de maintenance avancés', values: [false, 'Quelques-uns', true] },
      { label: 'Interface guidée et accessible', values: [true, true, false] },
      { label: 'Passe d’abord par la Corbeille', values: [true, true, 'Selon la tâche'] },
    ],
    tableNote: 'Les prix des concurrents sont des prix catalogue approximatifs, variables selon la région et les promotions. Vérifiez sur le site de chaque éditeur.',
    differencesTitle: 'Les différences essentielles',
    differences: [
      { title: 'Modèle de prix', text: 'CleanMyMac se vend surtout en abonnement annuel ; sa licence unique ne couvre que la version majeure en cours. OnyX est gratuit. MacDiskCleaner propose une offre gratuite sans limite de durée et une seule mise à niveau Pro à $12.99 avec mises à jour à vie.' },
      { title: 'Périmètre', text: 'CleanMyMac est la suite la plus complète — nettoyage, antimalware, outils de performance et mise à jour des apps. MacDiskCleaner se concentre sur le stockage : fichiers inutiles, doublons, gros et anciens fichiers, caches de développement, désinstallation et confidentialité. OnyX est une boîte à outils de maintenance pour utilisateurs expérimentés.' },
      { title: 'Facilité d’utilisation', text: 'CleanMyMac et MacDiskCleaner vous guident et montrent ce qu’est chaque élément avant de le supprimer. OnyX donne accès à des tâches système puissantes avec peu d’explications : il s’adresse à ceux qui savent ce qu’ils font.' },
    ],
    verdictTitle: 'Lequel choisir ?',
    verdicts: [
      { name: 'MacDiskCleaner', text: 'Idéal si vous voulez un nettoyeur de stockage ciblé, sans abonnement : une offre gratuite vraiment utile, puis $12.99 une seule fois.' },
      { name: 'CleanMyMac', text: 'Idéal si vous voulez l’ensemble de fonctions le plus large, antimalware compris, et qu’un abonnement annuel ne vous gêne pas.' },
      { name: 'OnyX', text: 'Idéal pour les utilisateurs avertis qui veulent des outils de maintenance gratuits et manuels, sans besoin de chercher doublons ou gros fichiers.' },
    ],
    faq: [
      { q: 'CleanMyMac est-il meilleur qu’OnyX ?', a: 'Ils ne font pas le même travail. CleanMyMac est un nettoyeur guidé et payant avec antimalware ; OnyX est un utilitaire de maintenance gratuit pour utilisateurs avancés. Si vous voulez surtout récupérer de l’espace, un nettoyeur ciblé comme MacDiskCleaner le fait pour $12.99 une fois.' },
      { q: 'Existe-t-il une alternative gratuite à CleanMyMac ?', a: 'Oui. OnyX est entièrement gratuit mais technique. MacDiskCleaner propose une offre gratuite sans limite de durée : analysez tout et nettoyez jusqu’à 2 Go, puis passez à Pro une seule fois pour $12.99 si besoin.' },
      { q: 'CleanMyMac est-il un abonnement ?', a: 'Principalement. MacPaw vend CleanMyMac en abonnement annuel et propose aussi une licence unique qui n’inclut que les mises à jour de la version majeure en cours.' },
      { q: 'Peut-on utiliser MacDiskCleaner et OnyX ensemble ?', a: 'Oui. Beaucoup utilisent OnyX pour des scripts de maintenance ponctuels et MacDiskCleaner pour trouver et supprimer sans risque les fichiers qui prennent vraiment de la place.' },
    ],
    ctaTitle: 'Essayez MacDiskCleaner avant de décider',
    ctaText: 'Téléchargement gratuit, sans compte. Voyez exactement ce qu’il trouve sur votre Mac.',
    related: [
      { href: '/vs/onyx', label: 'MacDiskCleaner vs OnyX en détail' },
      { href: '/vs/daisydisk', label: 'MacDiskCleaner vs DaisyDisk' },
      { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Les meilleurs nettoyeurs Mac gratuits' },
    ],
  },
  ja: ja.vsCleanMyMac,
  it: it.vsCleanMyMac,
  'pt-br': ptBr.vsCleanMyMac,
  ko: ko.vsCleanMyMac,
  'zh-hant': zhHant.vsCleanMyMac,
  tr: tr.vsCleanMyMac,
  nl: nl.vsCleanMyMac,
  ka: kaCopy.vsCleanMyMac,
  ca: caCopy.vsCleanMyMac,
  ms: msCopy.vsCleanMyMac,
  sr: srCopy.vsCleanMyMac,
  hr: hrCopy.vsCleanMyMac,
  ru: ruCopy.vsCleanMyMac,
  ro: roCopy.vsCleanMyMac,
  he: heCopy.vsCleanMyMac,
  th: thCopy.vsCleanMyMac,
  id: idCopy.vsCleanMyMac,
  sv: svCopy.vsCleanMyMac,
  pl: plCopy.vsCleanMyMac,
  ar: arCopy.vsCleanMyMac,
  'zh-hans': zhHansCopy.vsCleanMyMac,
}

export const vsOnyx: Localized<ComparisonCopy> = {
  en: {
    metaTitle: 'MacDiskCleaner vs OnyX (2026): Which Free Mac Cleaner Fits You?',
    metaDescription:
      'OnyX vs MacDiskCleaner: a free maintenance toolbox for advanced users vs a guided cleaner with duplicate and large-file finders and a free tier.',
    breadcrumb: 'vs. OnyX',
    h1: 'MacDiskCleaner vs OnyX',
    lead: 'OnyX is a free, powerful maintenance utility for technically confident users. MacDiskCleaner is guided and beginner-friendly, and finds the duplicates and large files OnyX doesn’t look for.',
    columns: ['MacDiskCleaner', 'OnyX'],
    rows: [
      { label: 'Price', values: ['Free tier + $12.99 one-time Pro', 'Free'] },
      { label: 'Junk & cache cleanup', values: [true, true] },
      { label: 'Duplicate file finder', values: [true, false] },
      { label: 'Large & old file finder', values: [true, false] },
      { label: 'Folder-size browser', values: ['Space Lens', false] },
      { label: 'App uninstaller (removes leftovers)', values: ['Pro', false] },
      { label: 'Developer cleanup (Xcode, node_modules…)', values: [true, false] },
      { label: 'Startup items manager', values: ['Pro', false] },
      { label: 'Maintenance scripts, Spotlight/Launch Services rebuilds', values: [false, true] },
      { label: 'Hidden macOS settings', values: [false, true] },
      { label: 'One build for every recent macOS', values: [true, 'Separate build per macOS version'] },
      { label: 'Shows what will be removed first', values: [true, 'Partly'] },
    ],
    tableNote: 'OnyX is developed by Titanium Software and publishes a specific version for each major macOS release.',
    differencesTitle: 'The key differences',
    differences: [
      { title: 'Purpose', text: 'OnyX is a maintenance toolbox: it runs maintenance scripts, rebuilds databases and indexes, clears caches and exposes hidden settings. MacDiskCleaner is built to answer "what is using my space?" and remove it safely.' },
      { title: 'Finding space', text: 'MacDiskCleaner scans for duplicates, large and old files, old downloads, developer caches and app leftovers, with sizes for each. OnyX has no duplicate or large-file finder.' },
      { title: 'Who it suits', text: 'OnyX assumes you know what each task does. MacDiskCleaner explains every item, labels anything risky as Review first, and moves everything to the Trash.' },
    ],
    deepDive: {
      title: 'OnyX and MacDiskCleaner in practice',
      sections: [
        {
          h: 'What OnyX is good at',
          p: [
            'OnyX shines when macOS itself misbehaves. If Spotlight stops finding files, you can rebuild its index. If the “Open With” menu shows duplicate apps, you can rebuild the Launch Services database. It can also run macOS maintenance tasks, clear system and user caches, and change hidden Finder, Dock and screenshot settings that have no switch in System Settings.',
            'Because OnyX is built for one macOS release at a time, download the version that matches your system. On first launch it offers to check the structure of your startup disk, and some tasks ask for your administrator password or a restart.',
          ],
        },
        {
          h: 'What MacDiskCleaner is good at',
          p: [
            'MacDiskCleaner answers a different question: what is filling my disk, and what can I safely remove? One scan shows usage by category, and Space Lens lists folders by size. Separate views find duplicate files (matched by their content, not just their name), large and old files, forgotten downloads, junk and caches, and developer data such as Xcode DerivedData, simulators and node_modules folders.',
            'Every item shows its size and location before you remove it, and removed files go to the Trash first, so you can restore them from Recently Deleted if you change your mind.',
          ],
        },
        {
          h: 'A note on cleaning caches',
          p: [
            'Both apps can clear caches, but caches are rebuilt as you use your Mac. Clearing them frees space for a while and can make apps start a little slower the first time afterwards. On most Macs the biggest wins are elsewhere: duplicate photos and videos, old installers and disk images, large downloads and developer build data. That is where MacDiskCleaner spends most of its effort.',
          ],
        },
        {
          h: 'Can you use both?',
          p: [
            'Yes, they don’t conflict. A sensible routine is to use MacDiskCleaner whenever storage runs low, and to keep OnyX for the occasional maintenance job when something in macOS stops working properly. Just avoid running cache cleanups in both apps at the same moment.',
          ],
        },
      ],
    },
    verdictTitle: 'Which one should you choose?',
    verdicts: [
      { name: 'MacDiskCleaner', text: 'Best if your goal is getting disk space back safely, with a guided scan and a free tier that never expires.' },
      { name: 'OnyX', text: 'Best if you want free, manual system maintenance and customisation, and you’re comfortable with technical options.' },
    ],
    faq: [
      { q: 'Is OnyX safe to use?', a: 'OnyX is a long-standing, well-known free utility. It is safe when used as intended, but it assumes you understand each task — there’s no guided “here’s what’s safe to clean” view.' },
      { q: 'Does OnyX find duplicate or large files?', a: 'No. OnyX focuses on maintenance, cache cleaning and settings. To find duplicates and large files you need a separate tool such as MacDiskCleaner.' },
      { q: 'Is OnyX free?', a: 'Yes, OnyX is free. Download it only from the developer, Titanium Software, and pick the version that matches your macOS release.' },
      { q: 'Why pay for MacDiskCleaner Pro if OnyX is free?', a: 'You may not need to: the free tier lets you scan everything and clean up to 2 GB. Pro ($12.99 once) removes the cap and adds a guided uninstaller, privacy cleaner, startup manager and scheduled scans.' },
      { q: 'Does OnyX work on the latest macOS?', a: 'OnyX publishes a separate version for each major macOS release, and a new version can arrive some time after Apple ships a new macOS. Check the developer’s site for the build that matches your Mac. MacDiskCleaner is a single app for macOS 12 Monterey and later.' },
      { q: 'Can I use OnyX and MacDiskCleaner on the same Mac?', a: 'Yes. They don’t conflict: use MacDiskCleaner to find and remove what is taking up space, and OnyX for occasional system maintenance. Avoid running cache cleanups in both at the same time.' },
    ],
    ctaTitle: 'See what OnyX can’t show you',
    ctaText: 'Free download — find duplicates, large files and leftovers in one scan.',
    related: [
      { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
      { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Best free Mac cleaners' },
      { href: '/blog/how-to-clean-junk-files-mac', label: 'How to clean junk files on Mac' },
    ],
  },
  es: {
    metaTitle: 'MacDiskCleaner vs OnyX (2026): ¿qué limpiador gratis te conviene?',
    metaDescription:
      'OnyX vs MacDiskCleaner: herramientas de mantenimiento gratis para expertos frente a un limpiador guiado con buscador de duplicados y plan gratuito.',
    breadcrumb: 'vs. OnyX',
    h1: 'MacDiskCleaner vs OnyX',
    lead: 'OnyX es una utilidad de mantenimiento gratuita y potente para usuarios con conocimientos. MacDiskCleaner es guiado y sencillo, y encuentra los duplicados y archivos grandes que OnyX no busca.',
    columns: ['MacDiskCleaner', 'OnyX'],
    rows: [
      { label: 'Precio', values: ['Plan gratis + Pro por $12.99 (pago único)', 'Gratis'] },
      { label: 'Limpieza de basura y cachés', values: [true, true] },
      { label: 'Buscador de duplicados', values: [true, false] },
      { label: 'Buscador de archivos grandes y antiguos', values: [true, false] },
      { label: 'Explorador de tamaño de carpetas', values: ['Space Lens', false] },
      { label: 'Desinstalador (elimina restos)', values: ['Pro', false] },
      { label: 'Limpieza para desarrolladores (Xcode, node_modules…)', values: [true, false] },
      { label: 'Gestor de ítems de inicio', values: ['Pro', false] },
      { label: 'Scripts de mantenimiento, reconstrucción de Spotlight/Launch Services', values: [false, true] },
      { label: 'Ajustes ocultos de macOS', values: [false, true] },
      { label: 'Una sola versión para todos los macOS recientes', values: [true, 'Una versión por cada macOS'] },
      { label: 'Muestra antes lo que se va a borrar', values: [true, 'En parte'] },
    ],
    tableNote: 'OnyX lo desarrolla Titanium Software, que publica una versión específica para cada versión principal de macOS.',
    differencesTitle: 'Las diferencias clave',
    differences: [
      { title: 'Propósito', text: 'OnyX es una caja de herramientas de mantenimiento: ejecuta scripts, reconstruye bases de datos e índices, borra cachés y da acceso a ajustes ocultos. MacDiskCleaner está pensado para responder «¿qué ocupa mi espacio?» y eliminarlo con seguridad.' },
      { title: 'Encontrar espacio', text: 'MacDiskCleaner busca duplicados, archivos grandes y antiguos, descargas viejas, cachés de desarrollo y restos de apps, con el tamaño de cada uno. OnyX no tiene buscador de duplicados ni de archivos grandes.' },
      { title: 'Para quién es', text: 'OnyX da por hecho que sabes qué hace cada tarea. MacDiskCleaner explica cada elemento, marca lo delicado como «Revisar antes» y lo mueve todo a la Papelera.' },
    ],
    deepDive: {
      title: 'OnyX y MacDiskCleaner en la práctica',
      sections: [
        {
          h: 'En qué destaca OnyX',
          p: [
            'OnyX brilla cuando el propio macOS falla. Si Spotlight deja de encontrar archivos, puedes reconstruir su índice. Si el menú «Abrir con» muestra apps duplicadas, puedes reconstruir la base de datos de Launch Services. También ejecuta tareas de mantenimiento de macOS, borra cachés del sistema y del usuario, y cambia ajustes ocultos del Finder, el Dock y las capturas de pantalla que no tienen interruptor en Ajustes del Sistema.',
            'Como OnyX se publica para cada versión de macOS, descarga la que corresponde a tu sistema. Al abrirlo por primera vez propone comprobar la estructura del disco de arranque, y algunas tareas piden tu contraseña de administrador o un reinicio.',
          ],
        },
        {
          h: 'En qué destaca MacDiskCleaner',
          p: [
            'MacDiskCleaner responde a otra pregunta: ¿qué está llenando mi disco y qué puedo borrar con seguridad? Un solo análisis muestra el uso por categorías, y Space Lens ordena las carpetas por tamaño. Otras vistas encuentran archivos duplicados (comparando su contenido, no solo el nombre), archivos grandes y antiguos, descargas olvidadas, basura y cachés, y datos de desarrollo como DerivedData de Xcode, simuladores y carpetas node_modules.',
            'Cada elemento muestra su tamaño y su ubicación antes de quitarlo, y lo que eliminas va primero a la Papelera, así que puedes recuperarlo desde Eliminados recientemente si cambias de opinión.',
          ],
        },
        {
          h: 'Una nota sobre las cachés',
          p: [
            'Las dos apps pueden borrar cachés, pero las cachés se vuelven a crear mientras usas el Mac. Borrarlas libera espacio durante un tiempo y puede hacer que algunas apps tarden un poco más en abrirse la primera vez. En la mayoría de los Mac lo que más ocupa está en otra parte: fotos y vídeos duplicados, instaladores e imágenes de disco antiguos, descargas grandes y datos de compilación. Ahí es donde MacDiskCleaner pone el foco.',
          ],
        },
        {
          h: '¿Se pueden usar las dos?',
          p: [
            'Sí, no chocan entre sí. Una rutina sensata es usar MacDiskCleaner cuando te quedes sin espacio y reservar OnyX para un mantenimiento puntual cuando algo de macOS deje de funcionar bien. Eso sí, evita limpiar cachés con las dos apps al mismo tiempo.',
          ],
        },
      ],
    },
    verdictTitle: '¿Cuál deberías elegir?',
    verdicts: [
      { name: 'MacDiskCleaner', text: 'Ideal si tu objetivo es recuperar espacio con seguridad, con un análisis guiado y un plan gratuito que no caduca.' },
      { name: 'OnyX', text: 'Ideal si quieres mantenimiento y personalización del sistema gratis y manuales, y te sientes cómodo con opciones técnicas.' },
    ],
    faq: [
      { q: '¿Es seguro usar OnyX?', a: 'OnyX es una utilidad gratuita veterana y conocida. Es segura si se usa como está previsto, pero da por hecho que entiendes cada tarea: no hay una vista guiada de «esto es seguro limpiar».' },
      { q: '¿OnyX encuentra archivos duplicados o grandes?', a: 'No. OnyX se centra en el mantenimiento, la limpieza de cachés y los ajustes. Para encontrar duplicados y archivos grandes necesitas otra herramienta, como MacDiskCleaner.' },
      { q: '¿OnyX es gratis?', a: 'Sí, OnyX es gratis. Descárgalo solo desde la web de su desarrollador, Titanium Software, y elige la versión que corresponde a tu macOS.' },
      { q: '¿Por qué pagar MacDiskCleaner Pro si OnyX es gratis?', a: 'Puede que no lo necesites: el plan gratuito te permite analizar todo y limpiar hasta 2 GB. Pro ($12.99 una vez) quita el límite y añade desinstalador guiado, limpiador de privacidad, gestor de inicio y análisis programados.' },
      { q: '¿OnyX funciona con la última versión de macOS?', a: 'OnyX publica una versión distinta para cada versión principal de macOS, y la nueva puede tardar un tiempo en llegar después de que Apple lance un macOS nuevo. Consulta la web del desarrollador para elegir la adecuada. MacDiskCleaner es una sola app para macOS 12 Monterey y posteriores.' },
      { q: '¿Puedo usar OnyX y MacDiskCleaner en el mismo Mac?', a: 'Sí. No chocan: usa MacDiskCleaner para encontrar y quitar lo que ocupa espacio, y OnyX para un mantenimiento puntual del sistema. Evita limpiar cachés con las dos al mismo tiempo.' },
    ],
    ctaTitle: 'Descubre lo que OnyX no te muestra',
    ctaText: 'Descarga gratis: encuentra duplicados, archivos grandes y restos en un solo análisis.',
    related: [
      { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
      { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Los mejores limpiadores de Mac gratis' },
      { href: '/blog/how-to-clean-junk-files-mac', label: 'Cómo limpiar archivos basura en Mac' },
    ],
  },
  de: {
    metaTitle: 'MacDiskCleaner vs OnyX (2026): Welcher Gratis-Cleaner passt zu dir?',
    metaDescription:
      'OnyX vs MacDiskCleaner: kostenloser Wartungs-Werkzeugkasten für Profis gegen geführten Cleaner mit Duplikat-Finder und Gratis-Version.',
    breadcrumb: 'vs. OnyX',
    h1: 'MacDiskCleaner vs OnyX',
    lead: 'OnyX ist ein kostenloses, mächtiges Wartungstool für technisch versierte Nutzer. MacDiskCleaner ist geführt und einsteigerfreundlich und findet die Duplikate und großen Dateien, nach denen OnyX nicht sucht.',
    columns: ['MacDiskCleaner', 'OnyX'],
    rows: [
      { label: 'Preis', values: ['Gratis-Version + Pro für einmalig $12.99', 'Kostenlos'] },
      { label: 'Datenmüll & Caches entfernen', values: [true, true] },
      { label: 'Duplikat-Finder', values: [true, false] },
      { label: 'Große & alte Dateien finden', values: [true, false] },
      { label: 'Ordnergrößen-Browser', values: ['Space Lens', false] },
      { label: 'App-Deinstallation (inkl. Reste)', values: ['Pro', false] },
      { label: 'Entwickler-Bereinigung (Xcode, node_modules …)', values: [true, false] },
      { label: 'Startobjekte-Manager', values: ['Pro', false] },
      { label: 'Wartungsskripte, Spotlight-/Launch-Services-Neuaufbau', values: [false, true] },
      { label: 'Versteckte macOS-Einstellungen', values: [false, true] },
      { label: 'Eine Version für alle aktuellen macOS', values: [true, 'Eigene Version je macOS'] },
      { label: 'Zeigt vorher, was entfernt wird', values: [true, 'Teilweise'] },
    ],
    tableNote: 'OnyX wird von Titanium Software entwickelt, das für jede macOS-Hauptversion eine eigene Version veröffentlicht.',
    differencesTitle: 'Die wichtigsten Unterschiede',
    differences: [
      { title: 'Zweck', text: 'OnyX ist ein Wartungs-Werkzeugkasten: Es führt Wartungsskripte aus, baut Datenbanken und Indizes neu auf, leert Caches und macht versteckte Einstellungen zugänglich. MacDiskCleaner beantwortet die Frage „Was belegt meinen Speicher?“ und entfernt es sicher.' },
      { title: 'Speicher finden', text: 'MacDiskCleaner sucht Duplikate, große und alte Dateien, alte Downloads, Entwickler-Caches und App-Reste – jeweils mit Größe. OnyX hat keinen Duplikat- oder Große-Dateien-Finder.' },
      { title: 'Für wen', text: 'OnyX setzt voraus, dass du jede Aufgabe verstehst. MacDiskCleaner erklärt jedes Objekt, markiert Riskantes als „Erst prüfen“ und verschiebt alles in den Papierkorb.' },
    ],
    deepDive: {
      title: 'OnyX und MacDiskCleaner in der Praxis',
      sections: [
        {
          h: 'Wofür OnyX gut ist',
          p: [
            'OnyX spielt seine Stärken aus, wenn macOS selbst Probleme macht. Findet Spotlight keine Dateien mehr, kannst du den Index neu aufbauen. Zeigt das Menü „Öffnen mit“ doppelte Apps, lässt sich die Launch-Services-Datenbank neu erstellen. Außerdem führt OnyX Wartungsaufgaben von macOS aus, leert System- und Benutzer-Caches und ändert versteckte Einstellungen für Finder, Dock und Bildschirmfotos, für die es in den Systemeinstellungen keinen Schalter gibt.',
            'Da OnyX für jede macOS-Version einzeln erscheint, lade die Version, die zu deinem System passt. Beim ersten Start bietet es an, die Struktur des Startvolumes zu prüfen, und manche Aufgaben verlangen dein Administratorpasswort oder einen Neustart.',
          ],
        },
        {
          h: 'Wofür MacDiskCleaner gut ist',
          p: [
            'MacDiskCleaner beantwortet eine andere Frage: Was füllt meinen Speicher, und was kann ich gefahrlos entfernen? Ein Scan zeigt die Belegung nach Kategorien, und Space Lens listet Ordner nach Größe. Eigene Ansichten finden doppelte Dateien (anhand ihres Inhalts, nicht nur des Namens), große und alte Dateien, vergessene Downloads, Datenmüll und Caches sowie Entwicklerdaten wie Xcode-DerivedData, Simulatoren und node_modules-Ordner.',
            'Jedes Element zeigt vor dem Entfernen seine Größe und seinen Ort, und entfernte Dateien landen zuerst im Papierkorb. Du kannst sie also unter „Zuletzt gelöscht“ wiederherstellen, wenn du es dir anders überlegst.',
          ],
        },
        {
          h: 'Ein Hinweis zu Caches',
          p: [
            'Beide Apps können Caches leeren, doch Caches werden bei der Nutzung des Macs neu angelegt. Das Leeren schafft vorübergehend Platz und kann dazu führen, dass Apps beim nächsten Start etwas länger brauchen. Auf den meisten Macs liegt das größte Potenzial woanders: doppelte Fotos und Videos, alte Installationsprogramme und Disk-Images, große Downloads und Build-Daten. Genau darauf konzentriert sich MacDiskCleaner.',
          ],
        },
        {
          h: 'Kann man beide nutzen?',
          p: [
            'Ja, sie kommen sich nicht in die Quere. Sinnvoll ist es, MacDiskCleaner zu nutzen, wenn der Speicher knapp wird, und OnyX für gelegentliche Wartung, wenn etwas in macOS nicht mehr richtig funktioniert. Lass nur nicht beide Apps gleichzeitig Caches leeren.',
          ],
        },
      ],
    },
    verdictTitle: 'Welches solltest du wählen?',
    verdicts: [
      { name: 'MacDiskCleaner', text: 'Ideal, wenn du sicher Speicher zurückgewinnen willst – mit geführtem Scan und einer Gratis-Version ohne Ablauf.' },
      { name: 'OnyX', text: 'Ideal, wenn du kostenlose, manuelle Systemwartung und Anpassung willst und mit technischen Optionen vertraut bist.' },
    ],
    faq: [
      { q: 'Ist OnyX sicher?', a: 'OnyX ist ein bewährtes, bekanntes Gratis-Tool. Es ist sicher, wenn es wie vorgesehen genutzt wird, setzt aber voraus, dass du jede Aufgabe verstehst – eine geführte Ansicht „das kann sicher weg“ gibt es nicht.' },
      { q: 'Findet OnyX doppelte oder große Dateien?', a: 'Nein. OnyX konzentriert sich auf Wartung, Cache-Bereinigung und Einstellungen. Für Duplikate und große Dateien brauchst du ein anderes Tool wie MacDiskCleaner.' },
      { q: 'Ist OnyX kostenlos?', a: 'Ja, OnyX ist kostenlos. Lade es nur beim Entwickler Titanium Software herunter und wähle die Version, die zu deinem macOS passt.' },
      { q: 'Warum MacDiskCleaner Pro kaufen, wenn OnyX gratis ist?', a: 'Vielleicht musst du das gar nicht: Mit der Gratis-Version kannst du alles scannen und bis zu 2 GB aufräumen. Pro (einmalig $12.99) hebt die Grenze auf und bringt geführte Deinstallation, Datenschutz-Bereinigung, Startobjekte-Manager und geplante Scans.' },
      { q: 'Funktioniert OnyX mit dem neuesten macOS?', a: 'OnyX erscheint für jede große macOS-Version in einer eigenen Ausgabe, und die neue Version kann etwas nach dem macOS-Release kommen. Auf der Website des Entwicklers findest du die passende Version. MacDiskCleaner ist eine einzige App für macOS 12 Monterey und neuer.' },
      { q: 'Kann ich OnyX und MacDiskCleaner auf demselben Mac nutzen?', a: 'Ja. Sie kommen sich nicht in die Quere: Mit MacDiskCleaner findest und entfernst du, was Platz belegt, mit OnyX erledigst du gelegentliche Systemwartung. Lass nur nicht beide gleichzeitig Caches leeren.' },
    ],
    ctaTitle: 'Sieh, was OnyX dir nicht zeigt',
    ctaText: 'Kostenloser Download – Duplikate, große Dateien und Reste in einem Scan finden.',
    related: [
      { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
      { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Die besten kostenlosen Mac Cleaner' },
      { href: '/blog/how-to-clean-junk-files-mac', label: 'Datenmüll auf dem Mac entfernen' },
    ],
  },
  fr: {
    metaTitle: 'MacDiskCleaner vs OnyX (2026) : quel nettoyeur Mac gratuit choisir ?',
    metaDescription:
      'OnyX vs MacDiskCleaner : boîte à outils de maintenance gratuite pour experts ou nettoyeur guidé avec détection des doublons et offre gratuite.',
    breadcrumb: 'vs. OnyX',
    h1: 'MacDiskCleaner vs OnyX',
    lead: 'OnyX est un utilitaire de maintenance gratuit et puissant pour les utilisateurs avertis. MacDiskCleaner est guidé et accessible, et trouve les doublons et gros fichiers qu’OnyX ne cherche pas.',
    columns: ['MacDiskCleaner', 'OnyX'],
    rows: [
      { label: 'Prix', values: ['Offre gratuite + Pro à $12.99 (paiement unique)', 'Gratuit'] },
      { label: 'Nettoyage des fichiers inutiles et caches', values: [true, true] },
      { label: 'Recherche de doublons', values: [true, false] },
      { label: 'Recherche de gros et anciens fichiers', values: [true, false] },
      { label: 'Explorateur de taille des dossiers', values: ['Space Lens', false] },
      { label: 'Désinstallateur (supprime les restes)', values: ['Pro', false] },
      { label: 'Nettoyage développeur (Xcode, node_modules…)', values: [true, false] },
      { label: 'Gestion des éléments au démarrage', values: ['Pro', false] },
      { label: 'Scripts de maintenance, reconstruction Spotlight/Launch Services', values: [false, true] },
      { label: 'Réglages cachés de macOS', values: [false, true] },
      { label: 'Une seule version pour les macOS récents', values: [true, 'Une version par macOS'] },
      { label: 'Montre d’abord ce qui sera supprimé', values: [true, 'En partie'] },
    ],
    tableNote: 'OnyX est développé par Titanium Software, qui publie une version spécifique pour chaque version majeure de macOS.',
    differencesTitle: 'Les différences essentielles',
    differences: [
      { title: 'Objectif', text: 'OnyX est une boîte à outils de maintenance : il exécute des scripts, reconstruit bases de données et index, vide les caches et donne accès à des réglages cachés. MacDiskCleaner répond à la question « qu’est-ce qui occupe mon espace ? » et le supprime sans risque.' },
      { title: 'Trouver de l’espace', text: 'MacDiskCleaner recherche doublons, gros et anciens fichiers, vieux téléchargements, caches de développement et restes d’apps, avec la taille de chacun. OnyX n’a ni recherche de doublons ni de gros fichiers.' },
      { title: 'Pour qui', text: 'OnyX suppose que vous savez ce que fait chaque tâche. MacDiskCleaner explique chaque élément, marque ce qui est délicat « À vérifier » et place tout dans la Corbeille.' },
    ],
    deepDive: {
      title: 'OnyX et MacDiskCleaner en pratique',
      sections: [
        {
          h: 'Les points forts d’OnyX',
          p: [
            'OnyX est utile quand macOS lui-même se comporte mal. Si Spotlight ne trouve plus vos fichiers, vous pouvez reconstruire son index. Si le menu « Ouvrir avec » affiche des apps en double, vous pouvez reconstruire la base Launch Services. Il lance aussi des tâches de maintenance de macOS, vide les caches système et utilisateur, et modifie des réglages cachés du Finder, du Dock et des captures d’écran absents des Réglages Système.',
            'Comme OnyX existe en une version par version de macOS, téléchargez celle qui correspond à votre système. Au premier lancement, il propose de vérifier la structure du disque de démarrage, et certaines tâches demandent votre mot de passe administrateur ou un redémarrage.',
          ],
        },
        {
          h: 'Les points forts de MacDiskCleaner',
          p: [
            'MacDiskCleaner répond à une autre question : qu’est-ce qui remplit mon disque, et que puis-je supprimer sans risque ? Une seule analyse montre l’utilisation par catégorie, et Space Lens classe les dossiers par taille. D’autres vues trouvent les fichiers en double (comparés par leur contenu, pas seulement par leur nom), les fichiers volumineux et anciens, les téléchargements oubliés, les fichiers inutiles et caches, ainsi que les données de développement comme DerivedData de Xcode, les simulateurs et les dossiers node_modules.',
            'Chaque élément affiche sa taille et son emplacement avant suppression, et les fichiers retirés vont d’abord à la Corbeille : vous pouvez les restaurer depuis Supprimés récemment si vous changez d’avis.',
          ],
        },
        {
          h: 'À propos du nettoyage des caches',
          p: [
            'Les deux apps savent vider les caches, mais ceux-ci se reconstruisent à l’usage. Les vider libère de l’espace pour un temps et peut ralentir légèrement le premier lancement des apps ensuite. Sur la plupart des Mac, les vrais gains sont ailleurs : photos et vidéos en double, anciens installeurs et images disque, gros téléchargements et données de compilation. C’est là que MacDiskCleaner concentre ses efforts.',
          ],
        },
        {
          h: 'Peut-on utiliser les deux ?',
          p: [
            'Oui, ils ne se gênent pas. Une routine raisonnable : MacDiskCleaner quand l’espace manque, OnyX pour une maintenance ponctuelle quand quelque chose ne fonctionne plus correctement dans macOS. Évitez simplement de vider les caches avec les deux apps en même temps.',
          ],
        },
      ],
    },
    verdictTitle: 'Lequel choisir ?',
    verdicts: [
      { name: 'MacDiskCleaner', text: 'Idéal si votre objectif est de récupérer de l’espace en sécurité, avec une analyse guidée et une offre gratuite sans limite de durée.' },
      { name: 'OnyX', text: 'Idéal si vous voulez une maintenance et une personnalisation du système gratuites et manuelles, et que les options techniques ne vous font pas peur.' },
    ],
    faq: [
      { q: 'OnyX est-il sûr ?', a: 'OnyX est un utilitaire gratuit ancien et reconnu. Il est sûr s’il est utilisé comme prévu, mais suppose que vous comprenez chaque tâche — il n’y a pas de vue guidée « voici ce qu’on peut nettoyer ».' },
      { q: 'OnyX trouve-t-il les doublons ou les gros fichiers ?', a: 'Non. OnyX se concentre sur la maintenance, le nettoyage des caches et les réglages. Pour les doublons et gros fichiers, il faut un autre outil comme MacDiskCleaner.' },
      { q: 'OnyX est-il gratuit ?', a: 'Oui, OnyX est gratuit. Téléchargez-le uniquement chez son développeur, Titanium Software, et choisissez la version correspondant à votre macOS.' },
      { q: 'Pourquoi payer MacDiskCleaner Pro si OnyX est gratuit ?', a: 'Ce n’est peut-être pas nécessaire : l’offre gratuite permet de tout analyser et de nettoyer jusqu’à 2 Go. Pro ($12.99 une fois) lève la limite et ajoute désinstallateur guidé, nettoyage de la confidentialité, gestion du démarrage et analyses programmées.' },
      { q: 'OnyX fonctionne-t-il avec le dernier macOS ?', a: 'OnyX publie une version distincte pour chaque version majeure de macOS, et la nouvelle peut arriver quelque temps après la sortie d’un macOS. Consultez le site du développeur pour choisir la bonne. MacDiskCleaner est une seule app pour macOS 12 Monterey et versions ultérieures.' },
      { q: 'Puis-je utiliser OnyX et MacDiskCleaner sur le même Mac ?', a: 'Oui. Ils ne se gênent pas : MacDiskCleaner pour trouver et retirer ce qui prend de la place, OnyX pour une maintenance ponctuelle du système. Évitez de vider les caches avec les deux en même temps.' },
    ],
    ctaTitle: 'Découvrez ce qu’OnyX ne vous montre pas',
    ctaText: 'Téléchargement gratuit — doublons, gros fichiers et restes en une seule analyse.',
    related: [
      { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
      { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Les meilleurs nettoyeurs Mac gratuits' },
      { href: '/blog/how-to-clean-junk-files-mac', label: 'Supprimer les fichiers inutiles sur Mac' },
    ],
  },
  ja: ja.vsOnyx,
  it: it.vsOnyx,
  'pt-br': ptBr.vsOnyx,
  ko: ko.vsOnyx,
  'zh-hant': zhHant.vsOnyx,
  tr: tr.vsOnyx,
  nl: nl.vsOnyx,
  ka: kaCopy.vsOnyx,
  ca: caCopy.vsOnyx,
  ms: msCopy.vsOnyx,
  sr: srCopy.vsOnyx,
  hr: hrCopy.vsOnyx,
  ru: ruCopy.vsOnyx,
  ro: roCopy.vsOnyx,
  he: heCopy.vsOnyx,
  th: thCopy.vsOnyx,
  id: idCopy.vsOnyx,
  sv: svCopy.vsOnyx,
  pl: plCopy.vsOnyx,
  ar: arCopy.vsOnyx,
  'zh-hans': zhHansCopy.vsOnyx,
}

export const vsDaisyDisk: Localized<ComparisonCopy> = {
  en: {
    metaTitle: 'MacDiskCleaner vs DaisyDisk (2026): Disk Map vs Guided Cleaner',
    metaDescription:
      'DaisyDisk ($9.99) maps your disk and you delete by hand; MacDiskCleaner finds junk, duplicates and large files for you, with a free tier.',
    breadcrumb: 'vs. DaisyDisk',
    h1: 'MacDiskCleaner vs DaisyDisk',
    lead: 'DaisyDisk draws a beautiful map of your disk, then you decide what to delete. MacDiskCleaner goes looking for junk, duplicates and large files for you — and has a genuinely free tier.',
    columns: ['MacDiskCleaner', 'DaisyDisk'],
    rows: [
      { label: 'Price', values: ['Free tier + $12.99 one-time Pro', '$9.99 one-time'] },
      { label: 'Free option', values: ['Scan everything + clean up to 2 GB', 'Trial scans but can’t delete'] },
      { label: 'Interactive visual disk map', values: [false, true] },
      { label: 'Folder-size browser', values: ['Space Lens', true] },
      { label: 'Junk & cache cleanup', values: [true, false] },
      { label: 'Duplicate file finder', values: [true, false] },
      { label: 'Large & old file finder', values: [true, 'Manually, via the map'] },
      { label: 'App uninstaller (removes leftovers)', values: ['Pro', false] },
      { label: 'Developer cleanup (Xcode, node_modules…)', values: [true, false] },
      { label: 'Files reviewed before deletion', values: [true, true] },
    ],
    tableNote: 'DaisyDisk pricing from the developer’s site; one licence covers up to five personal Macs.',
    differencesTitle: 'The key differences',
    differences: [
      { title: 'Exploring vs finding', text: 'DaisyDisk is the best way to see where space went: its sunburst map lets you drill into any folder. MacDiskCleaner instead searches for specific kinds of waste — duplicates, caches, old downloads, developer data — and lists them for you.' },
      { title: 'Cleaning', text: 'With DaisyDisk you collect items and delete them yourself. MacDiskCleaner suggests what is safe, marks anything risky as Review first, and moves everything to the Trash.' },
      { title: 'Free use', text: 'DaisyDisk’s trial can scan but not delete. MacDiskCleaner’s free tier scans everything and cleans up to 2 GB in total, with no time limit.' },
    ],
    deepDive: {
      title: 'DaisyDisk and MacDiskCleaner in practice',
      sections: [
        {
          h: 'How DaisyDisk works',
          p: [
            'You choose a disk, DaisyDisk scans it and draws a sunburst map. Each ring is a level of folders and the size of each segment shows how much space it takes, so one oversized folder stands out at a glance. You click to drill down, drag anything you no longer want into the collector at the bottom, and delete the collected items when you’re done.',
            'It’s an excellent way to explore. The decisions, though, are all yours: DaisyDisk shows that a folder is 40 GB, not whether its contents are safe to remove.',
          ],
        },
        {
          h: 'How MacDiskCleaner works',
          p: [
            'MacDiskCleaner starts from the kinds of waste that usually fill a Mac and looks for them directly. Duplicates are matched by file content, so renamed copies are found too. Large and old files, forgotten downloads, junk and caches, and developer data such as Xcode DerivedData, simulators and node_modules each get their own list with sizes and locations.',
            'When you remove something it goes to the Trash first, and you can restore it from Recently Deleted. For a folder-by-folder view, Space Lens lists folders by size, although it isn’t a sunburst map.',
          ],
        },
        {
          h: 'Where each one falls short',
          p: [
            'DaisyDisk can’t tell you which two photos are identical or which caches will simply be rebuilt, so you need to know what you’re looking at. MacDiskCleaner doesn’t have DaisyDisk’s visual map, and its free tier stops after 2 GB of cleanup in total; scanning stays free.',
          ],
        },
        {
          h: 'What about System Data?',
          p: [
            'Both apps will show a large System Data or “hidden” amount that you can’t simply open. It usually consists of caches, logs, Time Machine local snapshots and app support files. Neither app should be used to delete system folders blindly; our guide to clearing System Data explains what is safe to remove and how.',
          ],
        },
      ],
    },
    verdictTitle: 'Which one should you choose?',
    verdicts: [
      { name: 'MacDiskCleaner', text: 'Best if you want the app to find the waste for you — duplicates, junk, developer caches — and remove it safely.' },
      { name: 'DaisyDisk', text: 'Best if you enjoy exploring your disk visually and prefer to decide everything manually.' },
    ],
    faq: [
      { q: 'What does DaisyDisk do differently?', a: 'DaisyDisk’s strength is its interactive sunburst map of your disk: you explore folders visually and delete manually. It doesn’t automatically search for duplicates, junk files or app leftovers.' },
      { q: 'Can I use both?', a: 'Sure. Some people explore storage with DaisyDisk and use MacDiskCleaner for automatic duplicate and junk detection plus safe, Trash-first removal.' },
      { q: 'Does MacDiskCleaner have a visual breakdown?', a: 'Yes: the Storage view shows usage by category and Space Lens lists folders by size so you can drill down. It isn’t a sunburst map like DaisyDisk’s.' },
      { q: 'Is DaisyDisk free?', a: 'DaisyDisk has a free trial that can scan your disk, but deleting files requires the $9.99 licence.' },
      { q: 'Does DaisyDisk find duplicate files?', a: 'No. DaisyDisk shows how much space folders and files take, but it doesn’t compare file contents. MacDiskCleaner’s duplicate finder matches files by content, so it also catches copies with different names.' },
      { q: 'Is DaisyDisk or MacDiskCleaner better?', a: 'It depends on how you like to work. If you want to explore your disk visually and decide everything yourself, DaisyDisk is great. If you want the app to find duplicates, junk, old downloads and developer data for you, MacDiskCleaner is the better fit, and you can try it free.' },
    ],
    ctaTitle: 'Let MacDiskCleaner find the waste for you',
    ctaText: 'Free download — duplicates, junk and large files in one scan.',
    related: [
      { href: '/blog/find-delete-large-files-mac', label: 'How to find large files on Mac' },
      { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
      { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Best Mac storage cleaner apps' },
      { href: '/clear-system-data-mac', label: 'How to clear System Data on Mac' },
    ],
  },
  es: {
    metaTitle: 'MacDiskCleaner vs DaisyDisk (2026): mapa del disco o limpiador guiado',
    metaDescription:
      'DaisyDisk ($9.99) muestra un mapa del disco y borras a mano; MacDiskCleaner encuentra basura, duplicados y archivos grandes, con plan gratuito.',
    breadcrumb: 'vs. DaisyDisk',
    h1: 'MacDiskCleaner vs DaisyDisk',
    lead: 'DaisyDisk dibuja un mapa precioso de tu disco y luego tú decides qué borrar. MacDiskCleaner busca por ti archivos basura, duplicados y archivos grandes, y tiene un plan gratuito de verdad.',
    columns: ['MacDiskCleaner', 'DaisyDisk'],
    rows: [
      { label: 'Precio', values: ['Plan gratis + Pro por $12.99 (pago único)', '$9.99 (pago único)'] },
      { label: 'Opción gratuita', values: ['Analiza todo + limpia hasta 2 GB', 'La prueba analiza pero no borra'] },
      { label: 'Mapa visual interactivo del disco', values: [false, true] },
      { label: 'Explorador de tamaño de carpetas', values: ['Space Lens', true] },
      { label: 'Limpieza de basura y cachés', values: [true, false] },
      { label: 'Buscador de duplicados', values: [true, false] },
      { label: 'Buscador de archivos grandes y antiguos', values: [true, 'A mano, con el mapa'] },
      { label: 'Desinstalador (elimina restos)', values: ['Pro', false] },
      { label: 'Limpieza para desarrolladores (Xcode, node_modules…)', values: [true, false] },
      { label: 'Revisión antes de borrar', values: [true, true] },
    ],
    tableNote: 'Precio de DaisyDisk según la web del desarrollador; una licencia cubre hasta cinco Mac personales.',
    differencesTitle: 'Las diferencias clave',
    differences: [
      { title: 'Explorar o encontrar', text: 'DaisyDisk es la mejor forma de ver adónde se fue el espacio: su mapa circular te deja entrar en cualquier carpeta. MacDiskCleaner, en cambio, busca tipos concretos de desperdicio (duplicados, cachés, descargas antiguas, datos de desarrollo) y te los lista.' },
      { title: 'Limpieza', text: 'Con DaisyDisk reúnes los elementos y los borras tú. MacDiskCleaner sugiere lo que es seguro, marca lo delicado como «Revisar antes» y lo mueve todo a la Papelera.' },
      { title: 'Uso gratuito', text: 'La prueba de DaisyDisk analiza pero no borra. El plan gratuito de MacDiskCleaner lo analiza todo y limpia hasta 2 GB en total, sin límite de tiempo.' },
    ],
    deepDive: {
      title: 'DaisyDisk y MacDiskCleaner en la práctica',
      sections: [
        {
          h: 'Cómo funciona DaisyDisk',
          p: [
            'Eliges un disco, DaisyDisk lo analiza y dibuja un mapa circular. Cada anillo es un nivel de carpetas y el tamaño de cada segmento indica cuánto ocupa, así que una carpeta enorme salta a la vista. Haces clic para profundizar, arrastras lo que ya no quieres al colector de la parte inferior y borras lo reunido cuando terminas.',
            'Es una forma excelente de explorar. Pero todas las decisiones son tuyas: DaisyDisk te muestra que una carpeta ocupa 40 GB, no si su contenido se puede borrar sin riesgo.',
          ],
        },
        {
          h: 'Cómo funciona MacDiskCleaner',
          p: [
            'MacDiskCleaner parte de los tipos de desperdicio que suelen llenar un Mac y los busca directamente. Los duplicados se comparan por contenido, así que también encuentra copias con otro nombre. Los archivos grandes y antiguos, las descargas olvidadas, la basura y las cachés, y los datos de desarrollo como DerivedData de Xcode, simuladores y node_modules tienen cada uno su lista con tamaños y ubicaciones.',
            'Lo que quitas va primero a la Papelera, y puedes recuperarlo desde Eliminados recientemente. Para ver carpeta por carpeta, Space Lens ordena las carpetas por tamaño, aunque no es un mapa circular.',
          ],
        },
        {
          h: 'Dónde se queda corto cada uno',
          p: [
            'DaisyDisk no te dice qué dos fotos son idénticas ni qué cachés se volverán a crear, así que necesitas saber qué estás viendo. MacDiskCleaner no tiene el mapa visual de DaisyDisk, y su versión gratis se detiene tras 2 GB de limpieza en total; el análisis sigue siendo gratis.',
          ],
        },
        {
          h: '¿Y los Datos del sistema?',
          p: [
            'Las dos apps mostrarán una cantidad grande de Datos del sistema o espacio «oculto» que no puedes abrir sin más. Suele estar formada por cachés, registros, instantáneas locales de Time Machine y archivos de soporte de apps. Ninguna de las dos debe usarse para borrar carpetas del sistema a ciegas; nuestra guía para liberar Datos del sistema explica qué es seguro quitar y cómo.',
          ],
        },
      ],
    },
    verdictTitle: '¿Cuál deberías elegir?',
    verdicts: [
      { name: 'MacDiskCleaner', text: 'Ideal si quieres que la app encuentre el desperdicio por ti (duplicados, basura, cachés de desarrollo) y lo elimine con seguridad.' },
      { name: 'DaisyDisk', text: 'Ideal si disfrutas explorando tu disco de forma visual y prefieres decidirlo todo a mano.' },
    ],
    faq: [
      { q: '¿Qué hace DaisyDisk de forma distinta?', a: 'Su punto fuerte es el mapa circular interactivo del disco: exploras las carpetas visualmente y borras a mano. No busca automáticamente duplicados, archivos basura ni restos de apps.' },
      { q: '¿Puedo usar los dos?', a: 'Claro. Hay quien explora el almacenamiento con DaisyDisk y usa MacDiskCleaner para detectar duplicados y basura automáticamente y borrarlos con seguridad, pasando por la Papelera.' },
      { q: '¿MacDiskCleaner tiene un desglose visual?', a: 'Sí: la vista Almacenamiento muestra el uso por categorías y Space Lens lista las carpetas por tamaño para que profundices. No es un mapa circular como el de DaisyDisk.' },
      { q: '¿DaisyDisk es gratis?', a: 'DaisyDisk tiene una prueba gratuita que analiza el disco, pero para borrar archivos necesitas la licencia de $9.99.' },
      { q: '¿DaisyDisk encuentra archivos duplicados?', a: 'No. DaisyDisk muestra cuánto ocupan carpetas y archivos, pero no compara su contenido. El buscador de duplicados de MacDiskCleaner compara los archivos por contenido, así que también encuentra copias con otro nombre.' },
      { q: '¿Qué es mejor, DaisyDisk o MacDiskCleaner?', a: 'Depende de cómo prefieras trabajar. Si quieres explorar el disco de forma visual y decidirlo todo tú, DaisyDisk es estupendo. Si prefieres que la app encuentre por ti duplicados, basura, descargas antiguas y datos de desarrollo, MacDiskCleaner encaja mejor, y puedes probarlo gratis.' },
    ],
    ctaTitle: 'Deja que MacDiskCleaner encuentre el desperdicio',
    ctaText: 'Descarga gratis: duplicados, basura y archivos grandes en un solo análisis.',
    related: [
      { href: '/blog/find-delete-large-files-mac', label: 'Cómo encontrar archivos grandes en Mac' },
      { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
      { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Mejores apps para limpiar el almacenamiento del Mac' },
      { href: '/clear-system-data-mac', label: 'Cómo liberar Datos del sistema en el Mac' },
    ],
  },
  de: {
    metaTitle: 'MacDiskCleaner vs DaisyDisk (2026): Speicherkarte oder Cleaner?',
    metaDescription:
      'DaisyDisk ($9.99) zeigt eine Speicherkarte, gelöscht wird von Hand; MacDiskCleaner findet Datenmüll, Duplikate und große Dateien – auch gratis.',
    breadcrumb: 'vs. DaisyDisk',
    h1: 'MacDiskCleaner vs DaisyDisk',
    lead: 'DaisyDisk zeichnet eine schöne Karte deiner Festplatte – dann entscheidest du, was weg kann. MacDiskCleaner sucht Datenmüll, Duplikate und große Dateien für dich und hat eine wirklich kostenlose Version.',
    columns: ['MacDiskCleaner', 'DaisyDisk'],
    rows: [
      { label: 'Preis', values: ['Gratis-Version + Pro für einmalig $12.99', 'Einmalig $9.99'] },
      { label: 'Kostenlose Option', values: ['Alles scannen + bis zu 2 GB aufräumen', 'Testversion scannt, löscht aber nicht'] },
      { label: 'Interaktive visuelle Speicherkarte', values: [false, true] },
      { label: 'Ordnergrößen-Browser', values: ['Space Lens', true] },
      { label: 'Datenmüll & Caches entfernen', values: [true, false] },
      { label: 'Duplikat-Finder', values: [true, false] },
      { label: 'Große & alte Dateien finden', values: [true, 'Manuell über die Karte'] },
      { label: 'App-Deinstallation (inkl. Reste)', values: ['Pro', false] },
      { label: 'Entwickler-Bereinigung (Xcode, node_modules …)', values: [true, false] },
      { label: 'Prüfung vor dem Löschen', values: [true, true] },
    ],
    tableNote: 'DaisyDisk-Preis laut Website des Entwicklers; eine Lizenz gilt für bis zu fünf private Macs.',
    differencesTitle: 'Die wichtigsten Unterschiede',
    differences: [
      { title: 'Erkunden vs. Finden', text: 'DaisyDisk zeigt am besten, wohin der Speicher verschwunden ist: Mit der Sunburst-Karte gehst du in jeden Ordner. MacDiskCleaner sucht stattdessen gezielt nach Verschwendung – Duplikate, Caches, alte Downloads, Entwicklerdaten – und listet sie auf.' },
      { title: 'Aufräumen', text: 'Bei DaisyDisk sammelst du Objekte und löschst sie selbst. MacDiskCleaner schlägt Sicheres vor, markiert Riskantes als „Erst prüfen“ und verschiebt alles in den Papierkorb.' },
      { title: 'Kostenlos nutzen', text: 'Die DaisyDisk-Testversion scannt, löscht aber nicht. Die Gratis-Version von MacDiskCleaner scannt alles und räumt insgesamt bis zu 2 GB auf – ohne Zeitlimit.' },
    ],
    deepDive: {
      title: 'DaisyDisk und MacDiskCleaner in der Praxis',
      sections: [
        {
          h: 'So funktioniert DaisyDisk',
          p: [
            'Du wählst ein Laufwerk, DaisyDisk scannt es und zeichnet eine kreisförmige Karte. Jeder Ring ist eine Ordnerebene, und die Größe jedes Segments zeigt, wie viel Platz es belegt, sodass ein riesiger Ordner sofort auffällt. Per Klick gehst du tiefer, ziehst nicht mehr benötigte Elemente in den Sammelbereich unten und löschst sie am Ende gemeinsam.',
            'Zum Erkunden ist das hervorragend. Die Entscheidungen liegen aber ganz bei dir: DaisyDisk zeigt, dass ein Ordner 40 GB groß ist, nicht ob sein Inhalt gefahrlos entfernt werden kann.',
          ],
        },
        {
          h: 'So funktioniert MacDiskCleaner',
          p: [
            'MacDiskCleaner geht von den typischen Platzfressern auf einem Mac aus und sucht gezielt danach. Duplikate werden anhand des Dateiinhalts erkannt, also auch umbenannte Kopien. Große und alte Dateien, vergessene Downloads, Datenmüll und Caches sowie Entwicklerdaten wie Xcode-DerivedData, Simulatoren und node_modules bekommen jeweils eine eigene Liste mit Größe und Speicherort.',
            'Was du entfernst, landet zuerst im Papierkorb und lässt sich unter „Zuletzt gelöscht“ wiederherstellen. Für eine Ansicht Ordner für Ordner listet Space Lens die Ordner nach Größe, allerdings nicht als kreisförmige Karte.',
          ],
        },
        {
          h: 'Wo beide an Grenzen stoßen',
          p: [
            'DaisyDisk sagt dir nicht, welche zwei Fotos identisch sind oder welche Caches ohnehin neu angelegt werden; du musst also wissen, was du vor dir hast. MacDiskCleaner hat keine visuelle Karte wie DaisyDisk, und die Gratisversion endet nach insgesamt 2 GB Bereinigung; das Scannen bleibt kostenlos.',
          ],
        },
        {
          h: 'Und was ist mit „Systemdaten“?',
          p: [
            'Beide Apps zeigen einen großen Posten „Systemdaten“ oder „versteckten“ Speicher, den du nicht einfach öffnen kannst. Er besteht meist aus Caches, Protokollen, lokalen Time-Machine-Schnappschüssen und Support-Dateien von Apps. Keine der beiden Apps sollte zum blinden Löschen von Systemordnern genutzt werden; unser Ratgeber zu Systemdaten erklärt, was sicher entfernt werden kann und wie.',
          ],
        },
      ],
    },
    verdictTitle: 'Welches solltest du wählen?',
    verdicts: [
      { name: 'MacDiskCleaner', text: 'Ideal, wenn die App die Verschwendung für dich finden soll – Duplikate, Datenmüll, Entwickler-Caches – und sicher entfernt.' },
      { name: 'DaisyDisk', text: 'Ideal, wenn du deinen Speicher gern visuell erkundest und alles selbst entscheiden willst.' },
    ],
    faq: [
      { q: 'Was macht DaisyDisk anders?', a: 'Die Stärke von DaisyDisk ist die interaktive Sunburst-Karte: Du erkundest Ordner visuell und löschst manuell. Nach Duplikaten, Datenmüll oder App-Resten sucht es nicht automatisch.' },
      { q: 'Kann ich beide nutzen?', a: 'Klar. Manche erkunden den Speicher mit DaisyDisk und nutzen MacDiskCleaner für die automatische Suche nach Duplikaten und Datenmüll samt sicherem Löschen über den Papierkorb.' },
      { q: 'Hat MacDiskCleaner eine visuelle Aufschlüsselung?', a: 'Ja: Die Speicheransicht zeigt die Belegung nach Kategorien, und Space Lens listet Ordner nach Größe zum Hineinklicken. Eine Sunburst-Karte wie bei DaisyDisk ist es nicht.' },
      { q: 'Ist DaisyDisk kostenlos?', a: 'DaisyDisk hat eine kostenlose Testversion, die scannen kann; zum Löschen brauchst du die Lizenz für $9.99.' },
      { q: 'Findet DaisyDisk doppelte Dateien?', a: 'Nein. DaisyDisk zeigt, wie viel Platz Ordner und Dateien belegen, vergleicht aber keine Dateiinhalte. Die Duplikatsuche von MacDiskCleaner vergleicht Dateien nach Inhalt und findet daher auch Kopien mit anderem Namen.' },
      { q: 'Was ist besser, DaisyDisk oder MacDiskCleaner?', a: 'Das hängt von deiner Arbeitsweise ab. Wenn du deinen Speicher visuell erkunden und alles selbst entscheiden willst, ist DaisyDisk großartig. Wenn die App Duplikate, Datenmüll, alte Downloads und Entwicklerdaten für dich finden soll, passt MacDiskCleaner besser, und du kannst es kostenlos testen.' },
    ],
    ctaTitle: 'Lass MacDiskCleaner die Verschwendung finden',
    ctaText: 'Kostenloser Download – Duplikate, Datenmüll und große Dateien in einem Scan.',
    related: [
      { href: '/blog/find-delete-large-files-mac', label: 'Große Dateien auf dem Mac finden' },
      { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
      { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Die besten Mac-Speicher-Cleaner' },
      { href: '/clear-system-data-mac', label: 'Systemdaten auf dem Mac löschen' },
    ],
  },
  fr: {
    metaTitle: 'MacDiskCleaner vs DaisyDisk (2026) : carte ou nettoyeur guidé ?',
    metaDescription:
      'DaisyDisk ($9.99) cartographie le disque et vous supprimez à la main ; MacDiskCleaner trouve fichiers inutiles, doublons et gros fichiers, gratuitement.',
    breadcrumb: 'vs. DaisyDisk',
    h1: 'MacDiskCleaner vs DaisyDisk',
    lead: 'DaisyDisk dessine une superbe carte de votre disque, puis c’est à vous de décider quoi supprimer. MacDiskCleaner cherche pour vous les fichiers inutiles, doublons et gros fichiers — avec une offre vraiment gratuite.',
    columns: ['MacDiskCleaner', 'DaisyDisk'],
    rows: [
      { label: 'Prix', values: ['Offre gratuite + Pro à $12.99 (paiement unique)', '$9.99 (paiement unique)'] },
      { label: 'Option gratuite', values: ['Tout analyser + nettoyer jusqu’à 2 Go', 'L’essai analyse mais ne supprime pas'] },
      { label: 'Carte visuelle interactive du disque', values: [false, true] },
      { label: 'Explorateur de taille des dossiers', values: ['Space Lens', true] },
      { label: 'Nettoyage des fichiers inutiles et caches', values: [true, false] },
      { label: 'Recherche de doublons', values: [true, false] },
      { label: 'Recherche de gros et anciens fichiers', values: [true, 'À la main, via la carte'] },
      { label: 'Désinstallateur (supprime les restes)', values: ['Pro', false] },
      { label: 'Nettoyage développeur (Xcode, node_modules…)', values: [true, false] },
      { label: 'Vérification avant suppression', values: [true, true] },
    ],
    tableNote: 'Prix de DaisyDisk selon le site de l’éditeur ; une licence couvre jusqu’à cinq Mac personnels.',
    differencesTitle: 'Les différences essentielles',
    differences: [
      { title: 'Explorer ou trouver', text: 'DaisyDisk est le meilleur moyen de voir où est parti l’espace : sa carte en rayons permet d’entrer dans n’importe quel dossier. MacDiskCleaner recherche plutôt des types précis de gaspillage — doublons, caches, vieux téléchargements, données de développement — et vous les liste.' },
      { title: 'Nettoyage', text: 'Avec DaisyDisk, vous rassemblez les éléments et les supprimez vous-même. MacDiskCleaner suggère ce qui est sûr, marque ce qui est délicat « À vérifier » et place tout dans la Corbeille.' },
      { title: 'Usage gratuit', text: 'L’essai de DaisyDisk analyse mais ne supprime pas. L’offre gratuite de MacDiskCleaner analyse tout et nettoie jusqu’à 2 Go au total, sans limite de durée.' },
    ],
    deepDive: {
      title: 'DaisyDisk et MacDiskCleaner en pratique',
      sections: [
        {
          h: 'Comment fonctionne DaisyDisk',
          p: [
            'Vous choisissez un disque, DaisyDisk l’analyse et dessine une carte circulaire. Chaque anneau correspond à un niveau de dossiers et la taille de chaque segment indique l’espace occupé : un dossier énorme saute aux yeux. Vous cliquez pour descendre, glissez ce dont vous ne voulez plus dans le collecteur en bas, puis supprimez le tout à la fin.',
            'C’est un excellent outil d’exploration. Mais toutes les décisions vous reviennent : DaisyDisk montre qu’un dossier pèse 40 Go, pas si son contenu peut être supprimé sans risque.',
          ],
        },
        {
          h: 'Comment fonctionne MacDiskCleaner',
          p: [
            'MacDiskCleaner part des types de fichiers qui remplissent habituellement un Mac et les recherche directement. Les doublons sont comparés par contenu, donc les copies renommées sont aussi trouvées. Les fichiers volumineux et anciens, les téléchargements oubliés, les fichiers inutiles et caches, ainsi que les données de développement comme DerivedData de Xcode, les simulateurs et node_modules ont chacun leur liste avec taille et emplacement.',
            'Ce que vous retirez va d’abord à la Corbeille, et vous pouvez le restaurer depuis Supprimés récemment. Pour une vue dossier par dossier, Space Lens classe les dossiers par taille, sans être une carte circulaire.',
          ],
        },
        {
          h: 'Les limites de chacun',
          p: [
            'DaisyDisk ne vous dit pas quelles photos sont identiques ni quels caches seront simplement recréés : il faut savoir ce que l’on regarde. MacDiskCleaner n’a pas la carte visuelle de DaisyDisk, et sa version gratuite s’arrête après 2 Go de nettoyage au total ; l’analyse reste gratuite.',
          ],
        },
        {
          h: 'Et les « Données système » ?',
          p: [
            'Les deux apps affichent une grande quantité de Données système ou d’espace « caché » que l’on ne peut pas simplement ouvrir. Il s’agit en général de caches, de journaux, d’instantanés locaux Time Machine et de fichiers de support d’apps. Aucune des deux ne doit servir à supprimer des dossiers système à l’aveugle ; notre guide sur les Données système explique ce qui peut être retiré sans risque, et comment.',
          ],
        },
      ],
    },
    verdictTitle: 'Lequel choisir ?',
    verdicts: [
      { name: 'MacDiskCleaner', text: 'Idéal si vous voulez que l’app trouve le gaspillage pour vous — doublons, fichiers inutiles, caches de développement — et le supprime sans risque.' },
      { name: 'DaisyDisk', text: 'Idéal si vous aimez explorer votre disque visuellement et préférez tout décider vous-même.' },
    ],
    faq: [
      { q: 'Qu’est-ce que DaisyDisk fait différemment ?', a: 'Son point fort est sa carte interactive en rayons : vous explorez les dossiers visuellement et supprimez à la main. Il ne recherche pas automatiquement les doublons, fichiers inutiles ou restes d’apps.' },
      { q: 'Peut-on utiliser les deux ?', a: 'Bien sûr. Certains explorent leur stockage avec DaisyDisk et utilisent MacDiskCleaner pour détecter automatiquement doublons et fichiers inutiles, puis les supprimer via la Corbeille.' },
      { q: 'MacDiskCleaner propose-t-il une vue visuelle ?', a: 'Oui : la vue Stockage montre l’occupation par catégorie et Space Lens liste les dossiers par taille pour descendre dans l’arborescence. Ce n’est pas une carte en rayons comme DaisyDisk.' },
      { q: 'DaisyDisk est-il gratuit ?', a: 'DaisyDisk propose un essai gratuit qui analyse le disque, mais la suppression nécessite la licence à $9.99.' },
      { q: 'DaisyDisk trouve-t-il les fichiers en double ?', a: 'Non. DaisyDisk montre l’espace occupé par les dossiers et fichiers, mais ne compare pas leur contenu. Le détecteur de doublons de MacDiskCleaner compare les fichiers par contenu et trouve donc aussi les copies renommées.' },
      { q: 'Lequel est le meilleur, DaisyDisk ou MacDiskCleaner ?', a: 'Tout dépend de votre façon de travailler. Pour explorer votre disque visuellement et tout décider vous-même, DaisyDisk est excellent. Pour que l’app trouve à votre place doublons, fichiers inutiles, anciens téléchargements et données de développement, MacDiskCleaner convient mieux, et vous pouvez l’essayer gratuitement.' },
    ],
    ctaTitle: 'Laissez MacDiskCleaner trouver le gaspillage',
    ctaText: 'Téléchargement gratuit — doublons, fichiers inutiles et gros fichiers en une analyse.',
    related: [
      { href: '/blog/find-delete-large-files-mac', label: 'Trouver les gros fichiers sur Mac' },
      { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
      { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Meilleures apps de nettoyage du stockage Mac' },
      { href: '/clear-system-data-mac', label: 'Libérer les Données système sur Mac' },
    ],
  },
  ja: ja.vsDaisyDisk,
  it: it.vsDaisyDisk,
  'pt-br': ptBr.vsDaisyDisk,
  ko: ko.vsDaisyDisk,
  'zh-hant': zhHant.vsDaisyDisk,
  tr: tr.vsDaisyDisk,
  nl: nl.vsDaisyDisk,
  ka: kaCopy.vsDaisyDisk,
  ca: caCopy.vsDaisyDisk,
  ms: msCopy.vsDaisyDisk,
  sr: srCopy.vsDaisyDisk,
  hr: hrCopy.vsDaisyDisk,
  ru: ruCopy.vsDaisyDisk,
  ro: roCopy.vsDaisyDisk,
  he: heCopy.vsDaisyDisk,
  th: thCopy.vsDaisyDisk,
  id: idCopy.vsDaisyDisk,
  sv: svCopy.vsDaisyDisk,
  pl: plCopy.vsDaisyDisk,
  ar: arCopy.vsDaisyDisk,
  'zh-hans': zhHansCopy.vsDaisyDisk,
}
