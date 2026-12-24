import type { Localized } from '@/lib/localized'
import type { ToolCopy } from './types'
import * as ja from '@/content/pages/i18n/ja/no-subscription'
import * as it from '@/content/pages/i18n/it/no-subscription'
import * as ptBr from '@/content/pages/i18n/pt-br/no-subscription'
import * as ko from '@/content/pages/i18n/ko/no-subscription'
import * as zhHant from '@/content/pages/i18n/zh-hant/no-subscription'
import * as tr from '@/content/pages/i18n/tr/no-subscription'
import * as nl from '@/content/pages/i18n/nl/no-subscription'
import * as kaCopy from '@/content/pages/i18n/ka/no-subscription'
import * as caCopy from '@/content/pages/i18n/ca/no-subscription'
import * as msCopy from '@/content/pages/i18n/ms/no-subscription'
import * as srCopy from '@/content/pages/i18n/sr/no-subscription'
import * as hrCopy from '@/content/pages/i18n/hr/no-subscription'
import * as ruCopy from '@/content/pages/i18n/ru/no-subscription'
import * as roCopy from '@/content/pages/i18n/ro/no-subscription'
import * as heCopy from '@/content/pages/i18n/he/no-subscription'
import * as thCopy from '@/content/pages/i18n/th/no-subscription'
import * as idCopy from '@/content/pages/i18n/id/no-subscription'
import * as svCopy from '@/content/pages/i18n/sv/no-subscription'
import * as plCopy from '@/content/pages/i18n/pl/no-subscription'
import * as arCopy from '@/content/pages/i18n/ar/no-subscription'
import * as zhHansCopy from '@/content/pages/i18n/zh-hans/no-subscription'

// Targets "mac cleaner no subscription", "mac cleaner one time purchase" and
// "cleanmymac alternative without subscription".
export const noSubscriptionCopy: Localized<ToolCopy> = {
  en: {
    metaTitle: 'Mac Cleaner Without a Subscription — Pay Once, $12.99 | MacDiskCleaner',
    metaDescription:
      'A Mac cleaner you buy once: $12.99 for unlimited cleanup, lifetime updates and a 30-day refund. No yearly plan, no auto-renewal. Free tier included.',
    keywords: [
      'mac cleaner no subscription',
      'mac cleaner one time purchase',
      'mac cleaner lifetime license',
      'cleanmymac alternative without subscription',
      'mac cleaner without subscription',
      'one-time payment mac cleaner',
    ],
    breadcrumb: 'No Subscription',
    h1: 'A Mac cleaner you pay for',
    h1Accent: 'once — not every year.',
    lead: 'MacDiskCleaner Pro is a single $12.99 payment. No yearly plan, no auto-renewal, no account. You get unlimited cleanup, every Pro tool and lifetime updates — and the free tier keeps working if you never pay.',
    heroPoints: ['$12.99 one-time', 'Lifetime updates', '30-day refund', 'Free tier included'],
    imageAlt: 'MacDiskCleaner dashboard: a Mac cleaner sold as a one-time purchase',
    whatIsTitle: 'Why pick a Mac cleaner without a subscription?',
    whatIsText:
      'Most people clean their Mac a few times a year, when storage runs low. Paying a yearly subscription for that adds up quickly. A one-time license costs less over time, keeps working when you stop paying attention to it, and never renews by surprise.',
    featuresTitle: 'Everything included in the one-time price',
    featuresLead: 'No feature is locked behind a higher yearly tier.',
    features: [
      { title: 'Unlimited cleanup', text: 'No 2 GB cap: clean junk, duplicates, large files and developer clutter as often as you like.' },
      { title: 'App Uninstaller', text: 'Remove apps with their caches, preferences and support files.', pro: true },
      { title: 'Privacy Cleaner', text: 'Browser history, cache and cookies, and Quick Look thumbnails.', pro: true },
      { title: 'Startup Manager', text: 'See and remove the apps that launch every time you log in.', pro: true },
      { title: 'Scheduled scans', text: 'Quiet background checks that tell you when there is space to free.', pro: true },
      { title: 'Lifetime updates', text: 'New features and macOS support at no extra cost, plus priority support.' },
    ],
    stepsTitle: 'Try it free, buy once if it helps',
    steps: [
      { title: 'Download free', text: 'No account, no card. Scan your whole Mac and see every result.' },
      { title: 'Clean 2 GB free', text: 'Use the free cleanup allowance to see the app work on your own files.' },
      { title: 'Upgrade once', text: 'Pay $12.99 one time to remove the limit. Refund within 30 days if it’s not for you.' },
    ],
    compareTitle: 'One-time price vs subscription',
    compareLead: 'What you pay with the cleaners people compare most often.',
    rows: [
      { label: 'Price', values: ['Free tier + $12.99 one-time Pro', 'Subscription (from about $39.95/yr)', 'Free', '$9.99 one-time'] },
      { label: 'Free option', values: ['Full scan + 2 GB cleanup, no time limit', '7-day trial', 'Completely free', 'Trial scans but can’t delete'] },
      { label: 'Junk & cache cleanup', values: [true, true, true, false] },
      { label: 'Duplicate file finder', values: [true, true, false, false] },
      { label: 'App uninstaller (removes leftovers)', values: ['Pro', true, false, false] },
      { label: 'Malware scanning', values: [false, true, false, false] },
    ],
    faq: [
      { q: 'Is there a good Mac cleaner without a subscription?', a: 'Yes. MacDiskCleaner Pro is a one-time $12.99 purchase with lifetime updates. OnyX is free, and DaisyDisk ($9.99) is a one-time purchase but only analyzes disk space. CleanMyMac is mainly sold as a yearly subscription.' },
      { q: 'What happens after I pay?', a: 'Buy from inside the app and Pro unlocks right away; you also get a license key by email. There is nothing to renew and no account to keep.' },
      { q: 'Do updates cost extra?', a: 'No. All future updates are included in the one-time price.' },
      { q: 'Can I move my license to a new Mac?', a: 'Yes. Choose Deactivate License on the old Mac, then activate the key on the new one. If the old Mac is gone, contact support and we will help.' },
      { q: 'What if it isn’t right for me?', a: 'You can ask for a full refund within 30 days, no questions asked. Email support with your license key.' },
      { q: 'Is the free version limited in time?', a: 'No. Scanning and browsing every result are free forever, and you can clean up to 2 GB in total at no cost.' },
    ],
    related: [
      { href: '/pricing', label: 'Pricing and plans' },
      { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac' },
      { href: '/free-mac-cleaner', label: 'Free Mac cleaner: what’s included' },
      { href: '/mac-cleaner', label: 'Mac cleaner app' },
    ],
    ctaTitle: 'Pay once. Keep your Mac clean.',
    ctaText: 'Download free, try it on your own files, and upgrade only if it helps.',
  },

  es: {
    metaTitle: 'Limpiador de Mac sin suscripción: $12.99 una vez | MacDiskCleaner',
    metaDescription:
      'Un limpiador de Mac que compras una vez: $12.99 por limpieza ilimitada, actualizaciones de por vida y reembolso en 30 días. Sin plan anual ni renovación.',
    keywords: [
      'limpiador mac sin suscripción',
      'limpiador mac pago único',
      'limpiador mac licencia de por vida',
      'alternativa a cleanmymac sin suscripción',
      'mac cleaner no subscription',
    ],
    breadcrumb: 'Sin suscripción',
    h1: 'Un limpiador de Mac que pagas',
    h1Accent: 'una vez, no cada año.',
    lead: 'MacDiskCleaner Pro es un pago único de $12.99. Sin plan anual, sin renovación automática, sin cuenta. Tienes limpieza ilimitada, todas las herramientas Pro y actualizaciones de por vida, y el plan gratis sigue funcionando si nunca pagas.',
    heroPoints: ['$12.99 pago único', 'Actualizaciones de por vida', 'Reembolso en 30 días', 'Plan gratis incluido'],
    imageAlt: 'Panel de MacDiskCleaner: un limpiador de Mac de pago único',
    whatIsTitle: '¿Por qué un limpiador de Mac sin suscripción?',
    whatIsText:
      'La mayoría limpia el Mac unas pocas veces al año, cuando se queda sin espacio. Pagar una suscripción anual por eso sale caro. Una licencia de pago único cuesta menos con el tiempo, sigue funcionando aunque no estés pendiente y nunca se renueva por sorpresa.',
    featuresTitle: 'Todo incluido en el precio único',
    featuresLead: 'Ninguna función queda tras un plan anual más caro.',
    features: [
      { title: 'Limpieza ilimitada', text: 'Sin tope de 2 GB: limpia basura, duplicados, archivos grandes y restos de desarrollo cuando quieras.' },
      { title: 'Desinstalador', text: 'Quita apps con sus cachés, preferencias y archivos de soporte.', pro: true },
      { title: 'Limpiador de privacidad', text: 'Historial, caché y cookies del navegador, y miniaturas de Vista Rápida.', pro: true },
      { title: 'Gestor de inicio', text: 'Ve y quita las apps que se abren cada vez que inicias sesión.', pro: true },
      { title: 'Análisis programados', text: 'Revisiones discretas en segundo plano que te avisan cuando hay espacio que liberar.', pro: true },
      { title: 'Actualizaciones de por vida', text: 'Nuevas funciones y soporte para nuevas versiones de macOS sin coste extra, con soporte prioritario.' },
    ],
    stepsTitle: 'Pruébalo gratis y compra una vez si te ayuda',
    steps: [
      { title: 'Descárgalo gratis', text: 'Sin cuenta ni tarjeta. Analiza todo el Mac y mira cada resultado.' },
      { title: 'Limpia 2 GB gratis', text: 'Usa la limpieza gratis para ver la app funcionar con tus propios archivos.' },
      { title: 'Mejora una vez', text: 'Paga $12.99 una sola vez para quitar el límite. Reembolso en 30 días si no te convence.' },
    ],
    compareTitle: 'Pago único frente a suscripción',
    compareLead: 'Lo que pagas con los limpiadores que más se comparan.',
    rows: [
      { label: 'Precio', values: ['Plan gratis + Pro por $12.99 (pago único)', 'Suscripción (desde unos $39.95/año)', 'Gratis', '$9.99 (pago único)'] },
      { label: 'Opción gratuita', values: ['Análisis completo + 2 GB de limpieza, sin límite de tiempo', 'Prueba de 7 días', 'Totalmente gratis', 'La prueba analiza pero no borra'] },
      { label: 'Limpieza de basura y cachés', values: [true, true, true, false] },
      { label: 'Buscador de duplicados', values: [true, true, false, false] },
      { label: 'Desinstalador (borra restos)', values: ['Pro', true, false, false] },
      { label: 'Análisis de malware', values: [false, true, false, false] },
    ],
    faq: [
      { q: '¿Hay un buen limpiador de Mac sin suscripción?', a: 'Sí. MacDiskCleaner Pro es una compra única de $12.99 con actualizaciones de por vida. OnyX es gratis, y DaisyDisk ($9.99) es de pago único pero solo analiza el espacio. CleanMyMac se vende sobre todo como suscripción anual.' },
      { q: '¿Qué pasa después de pagar?', a: 'Si compras desde la app, Pro se desbloquea al momento; además recibes una clave de licencia por correo. No hay nada que renovar ni cuenta que mantener.' },
      { q: '¿Las actualizaciones cuestan aparte?', a: 'No. Todas las actualizaciones futuras están incluidas en el precio único.' },
      { q: '¿Puedo pasar mi licencia a otro Mac?', a: 'Sí. Elige Desactivar licencia en el Mac antiguo y activa la clave en el nuevo. Si ya no tienes el Mac antiguo, escribe a soporte y te ayudamos.' },
      { q: '¿Y si no es para mí?', a: 'Puedes pedir el reembolso completo en 30 días, sin preguntas. Escribe a soporte con tu clave de licencia.' },
      { q: '¿La versión gratis tiene límite de tiempo?', a: 'No. Analizar y ver todos los resultados es gratis para siempre, y puedes limpiar hasta 2 GB en total sin coste.' },
    ],
    related: [
      { href: '/pricing', label: 'Precios y planes' },
      { href: '/vs/cleanmymac', label: 'MacDiskCleaner frente a CleanMyMac' },
      { href: '/free-mac-cleaner', label: 'Limpiador de Mac gratis: qué incluye' },
      { href: '/mac-cleaner', label: 'App limpiador de Mac' },
    ],
    ctaTitle: 'Paga una vez. Mantén tu Mac limpio.',
    ctaText: 'Descárgalo gratis, pruébalo con tus archivos y mejora solo si te ayuda.',
  },

  de: {
    metaTitle: 'Mac Cleaner ohne Abo – einmal zahlen, $12.99 | MacDiskCleaner',
    metaDescription:
      'Ein Mac-Cleaner, den du einmal kaufst: $12.99 für unbegrenztes Aufräumen, lebenslange Updates und 30 Tage Rückerstattung. Kein Jahresabo, keine Verlängerung.',
    keywords: [
      'mac cleaner ohne abo',
      'mac cleaner einmalzahlung',
      'mac cleaner lebenslange lizenz',
      'cleanmymac alternative ohne abo',
      'mac cleaner no subscription',
    ],
    breadcrumb: 'Ohne Abo',
    h1: 'Ein Mac-Cleaner, den du',
    h1Accent: 'einmal bezahlst – nicht jedes Jahr.',
    lead: 'MacDiskCleaner Pro kostet einmalig $12.99. Kein Jahresabo, keine automatische Verlängerung, kein Konto. Du bekommst unbegrenztes Aufräumen, alle Pro-Werkzeuge und lebenslange Updates – und die Gratis-Version läuft weiter, auch wenn du nie zahlst.',
    heroPoints: ['Einmalig $12.99', 'Lebenslange Updates', '30 Tage Rückerstattung', 'Gratis-Version dabei'],
    imageAlt: 'Dashboard von MacDiskCleaner: ein Mac-Cleaner als Einmalkauf',
    whatIsTitle: 'Warum ein Mac-Cleaner ohne Abo?',
    whatIsText:
      'Die meisten räumen ihren Mac ein paar Mal im Jahr auf, wenn der Speicher knapp wird. Dafür jedes Jahr ein Abo zu zahlen, summiert sich schnell. Eine Einmal-Lizenz kostet auf Dauer weniger, läuft einfach weiter und verlängert sich nie überraschend.',
    featuresTitle: 'Alles im Einmalpreis enthalten',
    featuresLead: 'Keine Funktion versteckt sich hinter einem teureren Jahrestarif.',
    features: [
      { title: 'Unbegrenztes Aufräumen', text: 'Keine 2-GB-Grenze: Junk, Duplikate, große Dateien und Entwickler-Reste so oft du willst.' },
      { title: 'Deinstaller', text: 'Apps samt Caches, Einstellungen und Supportdateien entfernen.', pro: true },
      { title: 'Datenschutz-Reiniger', text: 'Browserverlauf, Cache und Cookies sowie Übersicht-Miniaturen.', pro: true },
      { title: 'Autostart-Verwaltung', text: 'Apps sehen und entfernen, die bei jeder Anmeldung starten.', pro: true },
      { title: 'Geplante Scans', text: 'Leise Prüfungen im Hintergrund, die melden, wenn Platz frei werden kann.', pro: true },
      { title: 'Lebenslange Updates', text: 'Neue Funktionen und Unterstützung neuer macOS-Versionen ohne Aufpreis, dazu bevorzugter Support.' },
    ],
    stepsTitle: 'Kostenlos testen, einmal kaufen, wenn es hilft',
    steps: [
      { title: 'Kostenlos laden', text: 'Kein Konto, keine Karte. Ganzen Mac scannen und jedes Ergebnis sehen.' },
      { title: '2 GB gratis aufräumen', text: 'Nutze das Gratis-Kontingent, um die App mit deinen eigenen Dateien zu testen.' },
      { title: 'Einmal upgraden', text: 'Einmalig $12.99 zahlen und die Grenze aufheben. 30 Tage Rückerstattung, falls es nicht passt.' },
    ],
    compareTitle: 'Einmalpreis oder Abo',
    compareLead: 'Was du bei den am häufigsten verglichenen Cleanern zahlst.',
    rows: [
      { label: 'Preis', values: ['Gratis-Version + Pro für einmalig $12.99', 'Abo (ab ca. $39.95/Jahr)', 'Kostenlos', 'Einmalig $9.99'] },
      { label: 'Kostenlose Option', values: ['Kompletter Scan + 2 GB Aufräumen, ohne Zeitlimit', '7 Tage Test', 'Komplett kostenlos', 'Testversion scannt, löscht aber nicht'] },
      { label: 'Junk & Caches entfernen', values: [true, true, true, false] },
      { label: 'Duplikate finden', values: [true, true, false, false] },
      { label: 'Deinstaller (entfernt Reste)', values: ['Pro', true, false, false] },
      { label: 'Malware-Scan', values: [false, true, false, false] },
    ],
    faq: [
      { q: 'Gibt es einen guten Mac-Cleaner ohne Abo?', a: 'Ja. MacDiskCleaner Pro ist ein Einmalkauf für $12.99 mit lebenslangen Updates. OnyX ist kostenlos, DaisyDisk ($9.99) ein Einmalkauf, analysiert aber nur den Speicher. CleanMyMac wird vor allem als Jahresabo verkauft.' },
      { q: 'Was passiert nach dem Kauf?', a: 'Kaufst du in der App, wird Pro sofort freigeschaltet; zusätzlich erhältst du einen Lizenzschlüssel per E-Mail. Nichts zu verlängern, kein Konto zu pflegen.' },
      { q: 'Kosten Updates extra?', a: 'Nein. Alle künftigen Updates sind im Einmalpreis enthalten.' },
      { q: 'Kann ich die Lizenz auf einen neuen Mac übertragen?', a: 'Ja. Wähle auf dem alten Mac „Lizenz deaktivieren“ und aktiviere den Schlüssel auf dem neuen. Ist der alte Mac weg, hilft dir der Support.' },
      { q: 'Und wenn es nichts für mich ist?', a: 'Du kannst innerhalb von 30 Tagen ohne Rückfragen die volle Rückerstattung verlangen. Schreib dem Support mit deinem Lizenzschlüssel.' },
      { q: 'Ist die Gratis-Version zeitlich begrenzt?', a: 'Nein. Scannen und alle Ergebnisse ansehen ist dauerhaft kostenlos, und du kannst insgesamt bis zu 2 GB gratis aufräumen.' },
    ],
    related: [
      { href: '/pricing', label: 'Preise und Pläne' },
      { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac' },
      { href: '/free-mac-cleaner', label: 'Kostenloser Mac-Cleaner: was enthalten ist' },
      { href: '/mac-cleaner', label: 'Mac-Cleaner-App' },
    ],
    ctaTitle: 'Einmal zahlen. Mac sauber halten.',
    ctaText: 'Kostenlos laden, mit deinen Dateien testen und nur upgraden, wenn es hilft.',
  },

  fr: {
    metaTitle: 'Nettoyeur Mac sans abonnement : $12.99 une fois | MacDiskCleaner',
    metaDescription:
      'Un nettoyeur Mac acheté une fois : $12.99 pour un nettoyage illimité, des mises à jour à vie et un remboursement sous 30 jours. Sans abonnement annuel.',
    keywords: [
      'nettoyeur mac sans abonnement',
      'nettoyeur mac paiement unique',
      'nettoyeur mac licence à vie',
      'alternative cleanmymac sans abonnement',
      'mac cleaner no subscription',
    ],
    breadcrumb: 'Sans abonnement',
    h1: 'Un nettoyeur Mac que vous payez',
    h1Accent: 'une fois, pas chaque année.',
    lead: 'MacDiskCleaner Pro coûte $12.99 en paiement unique. Pas de formule annuelle, pas de renouvellement automatique, pas de compte. Vous obtenez un nettoyage illimité, tous les outils Pro et les mises à jour à vie — et l’offre gratuite continue de fonctionner si vous ne payez jamais.',
    heroPoints: ['$12.99 une fois', 'Mises à jour à vie', 'Remboursement 30 jours', 'Offre gratuite incluse'],
    imageAlt: 'Tableau de bord MacDiskCleaner : un nettoyeur Mac vendu en paiement unique',
    whatIsTitle: 'Pourquoi un nettoyeur Mac sans abonnement ?',
    whatIsText:
      'La plupart des gens nettoient leur Mac quelques fois par an, quand l’espace manque. Payer un abonnement annuel pour cela revient vite cher. Une licence à paiement unique coûte moins sur la durée, continue de fonctionner sans y penser et ne se renouvelle jamais par surprise.',
    featuresTitle: 'Tout est inclus dans le prix unique',
    featuresLead: 'Aucune fonction réservée à une formule annuelle plus chère.',
    features: [
      { title: 'Nettoyage illimité', text: 'Sans limite de 2 Go : fichiers inutiles, doublons, gros fichiers et restes de dev, aussi souvent que vous voulez.' },
      { title: 'Désinstalleur', text: 'Supprimez les apps avec leurs caches, préférences et fichiers de support.', pro: true },
      { title: 'Nettoyeur de confidentialité', text: 'Historique, cache et cookies du navigateur, et vignettes Coup d’œil.', pro: true },
      { title: 'Gestionnaire de démarrage', text: 'Voyez et retirez les apps lancées à chaque connexion.', pro: true },
      { title: 'Analyses planifiées', text: 'Vérifications discrètes en arrière-plan qui vous préviennent quand de l’espace peut être libéré.', pro: true },
      { title: 'Mises à jour à vie', text: 'Nouvelles fonctions et prise en charge des nouvelles versions de macOS sans surcoût, avec support prioritaire.' },
    ],
    stepsTitle: 'Essayez gratuitement, achetez une fois si ça aide',
    steps: [
      { title: 'Téléchargez gratuitement', text: 'Sans compte ni carte. Analysez tout le Mac et voyez chaque résultat.' },
      { title: 'Nettoyez 2 Go gratuitement', text: 'Utilisez le quota gratuit pour voir l’app à l’œuvre sur vos propres fichiers.' },
      { title: 'Passez à Pro une fois', text: 'Payez $12.99 une seule fois pour lever la limite. Remboursement sous 30 jours si ça ne vous convient pas.' },
    ],
    compareTitle: 'Prix unique ou abonnement',
    compareLead: 'Ce que vous payez avec les nettoyeurs les plus comparés.',
    rows: [
      { label: 'Prix', values: ['Offre gratuite + Pro à $12.99 (paiement unique)', 'Abonnement (à partir d’environ $39.95/an)', 'Gratuit', '$9.99 (paiement unique)'] },
      { label: 'Option gratuite', values: ['Analyse complète + 2 Go de nettoyage, sans limite de durée', 'Essai de 7 jours', 'Entièrement gratuit', 'L’essai analyse mais ne supprime pas'] },
      { label: 'Nettoyage des fichiers inutiles et caches', values: [true, true, true, false] },
      { label: 'Recherche de doublons', values: [true, true, false, false] },
      { label: 'Désinstalleur (supprime les restes)', values: ['Pro', true, false, false] },
      { label: 'Analyse antimalware', values: [false, true, false, false] },
    ],
    faq: [
      { q: 'Existe-t-il un bon nettoyeur Mac sans abonnement ?', a: 'Oui. MacDiskCleaner Pro est un achat unique de $12.99 avec mises à jour à vie. OnyX est gratuit, et DaisyDisk ($9.99) est un achat unique mais n’analyse que l’espace disque. CleanMyMac est surtout vendu en abonnement annuel.' },
      { q: 'Que se passe-t-il après le paiement ?', a: 'Si vous achetez depuis l’app, Pro se débloque aussitôt ; vous recevez aussi une clé de licence par e-mail. Rien à renouveler, aucun compte à gérer.' },
      { q: 'Les mises à jour sont-elles payantes ?', a: 'Non. Toutes les futures mises à jour sont incluses dans le prix unique.' },
      { q: 'Puis-je transférer ma licence sur un nouveau Mac ?', a: 'Oui. Choisissez Désactiver la licence sur l’ancien Mac, puis activez la clé sur le nouveau. Si l’ancien Mac n’est plus là, contactez le support.' },
      { q: 'Et si ça ne me convient pas ?', a: 'Vous pouvez demander un remboursement complet sous 30 jours, sans justification. Écrivez au support avec votre clé de licence.' },
      { q: 'La version gratuite est-elle limitée dans le temps ?', a: 'Non. Analyser et consulter tous les résultats est gratuit pour toujours, et vous pouvez nettoyer jusqu’à 2 Go au total sans frais.' },
    ],
    related: [
      { href: '/pricing', label: 'Tarifs et offres' },
      { href: '/vs/cleanmymac', label: 'MacDiskCleaner face à CleanMyMac' },
      { href: '/free-mac-cleaner', label: 'Nettoyeur Mac gratuit : ce qui est inclus' },
      { href: '/mac-cleaner', label: 'App de nettoyage pour Mac' },
    ],
    ctaTitle: 'Payez une fois. Gardez un Mac propre.',
    ctaText: 'Téléchargez gratuitement, essayez sur vos fichiers et passez à Pro seulement si ça aide.',
  },
  ja: ja.noSubscriptionCopy,
  it: it.noSubscriptionCopy,
  'pt-br': ptBr.noSubscriptionCopy,
  ko: ko.noSubscriptionCopy,
  'zh-hant': zhHant.noSubscriptionCopy,
  tr: tr.noSubscriptionCopy,
  nl: nl.noSubscriptionCopy,
  ka: kaCopy.noSubscriptionCopy,
  ca: caCopy.noSubscriptionCopy,
  ms: msCopy.noSubscriptionCopy,
  sr: srCopy.noSubscriptionCopy,
  hr: hrCopy.noSubscriptionCopy,
  ru: ruCopy.noSubscriptionCopy,
  ro: roCopy.noSubscriptionCopy,
  he: heCopy.noSubscriptionCopy,
  th: thCopy.noSubscriptionCopy,
  id: idCopy.noSubscriptionCopy,
  sv: svCopy.noSubscriptionCopy,
  pl: plCopy.noSubscriptionCopy,
  ar: arCopy.noSubscriptionCopy,
  'zh-hans': zhHansCopy.noSubscriptionCopy,
}
