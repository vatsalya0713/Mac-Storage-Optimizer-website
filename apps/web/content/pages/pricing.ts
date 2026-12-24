import type { Localized } from '@/lib/localized'
import type { FaqItem } from '@/components/site/FaqSection'
import * as ja from '@/content/pages/i18n/ja/pricing'
import * as it from '@/content/pages/i18n/it/pricing'
import * as ptBr from '@/content/pages/i18n/pt-br/pricing'
import * as ko from '@/content/pages/i18n/ko/pricing'
import * as zhHant from '@/content/pages/i18n/zh-hant/pricing'
import * as tr from '@/content/pages/i18n/tr/pricing'
import * as nl from '@/content/pages/i18n/nl/pricing'
import * as kaCopy from '@/content/pages/i18n/ka/pricing'
import * as caCopy from '@/content/pages/i18n/ca/pricing'
import * as msCopy from '@/content/pages/i18n/ms/pricing'
import * as srCopy from '@/content/pages/i18n/sr/pricing'
import * as hrCopy from '@/content/pages/i18n/hr/pricing'
import * as ruCopy from '@/content/pages/i18n/ru/pricing'
import * as roCopy from '@/content/pages/i18n/ro/pricing'
import * as heCopy from '@/content/pages/i18n/he/pricing'
import * as thCopy from '@/content/pages/i18n/th/pricing'
import * as idCopy from '@/content/pages/i18n/id/pricing'
import * as svCopy from '@/content/pages/i18n/sv/pricing'
import * as plCopy from '@/content/pages/i18n/pl/pricing'
import * as arCopy from '@/content/pages/i18n/ar/pricing'
import * as zhHansCopy from '@/content/pages/i18n/zh-hans/pricing'

export type PricingCopy = {
  metaTitle: string
  metaDescription: string
  breadcrumb: string
  h1: string
  h1Accent: string
  lead: string
  freeName: string
  freeSub: string
  freeFeatures: string[]
  proBadge: string
  proName: string
  proSub: string
  proFeatures: string[]
  proCta: string
  /** Shown only when the Family plan is on sale. */
  macsLabel: string
  macsPro: string
  macsFamily: string
  familyFaq: FaqItem
  compareTitle: string
  compareRows: { label: string; free: string; pro: string }[]
  faqTitle: string
  faq: FaqItem[]
}

export const pricingCopy: Localized<PricingCopy> = {
  en: {
    metaTitle: 'MacDiskCleaner Pricing: Free & $12.99 One-Time Pro, No Subscription',
    metaDescription:
      'MacDiskCleaner pricing: scan free and clean up to 2 GB at no cost, then unlimited cleanup with Pro for $12.99 once. No subscription, 30-day refund.',
    breadcrumb: 'Pricing',
    h1: 'Simple. Honest.',
    h1Accent: 'One price.',
    lead: 'No subscriptions. No hidden fees. Pay once for Pro, or use a genuinely free tier forever.',
    freeName: 'Free',
    freeSub: 'Free forever — no trial.',
    freeFeatures: [
      'Scan your whole Mac — nothing hidden or blurred',
      'Duplicates, large & old files, downloads and junk, all visible',
      'Free cleanup up to 2 GB in total (lifetime allowance)',
      'Unlimited scans',
      'Auto-Clean, smart alerts & menu bar widget',
      'Live System Monitor',
      'Safe deletion — everything goes to the Trash first',
    ],
    proBadge: 'BEST VALUE',
    proName: 'Pro',
    proSub: 'One-time payment. No subscription, ever.',
    proFeatures: [
      'Unlimited cleanup — no 2 GB cap',
      'Remove large files & developer junk (Xcode, node_modules)',
      'App Uninstaller — removes leftover support files',
      'Privacy Cleaner — browser history, cache, cookies, thumbnails',
      'Unlimited Auto-Clean — every 7 days or every month',
      'Startup Manager — remove login items and background helpers',
      'Full Monitor — 15-minute history, every app, quit heavy apps',
      'Scheduled Scans — automatic background scanning',
      'Lifetime updates',
      'Priority support',
    ],
    proCta: 'Get Pro — $12.99',
    macsLabel: 'Macs per license',
    macsPro: '1 Mac',
    macsFamily: 'Up to 5 Macs',
    familyFaq: { q: "What is the Family plan?", a: "Family is a one-time $24.99 license that activates on up to 5 Macs, with everything in Pro. To swap a Mac, choose Deactivate License on the old one and activate the new one." },
    compareTitle: 'Free vs Pro at a glance',
    compareRows: [
      { label: 'Scanning & browsing results', free: 'Unlimited', pro: 'Unlimited' },
      { label: 'Cleanup', free: '2 GB total', pro: 'Unlimited' },
      { label: 'Large file removal', free: 'Find only', pro: 'Unlimited' },
      { label: 'Developer cleanup (Xcode, node_modules…)', free: 'Find only', pro: 'Unlimited' },
      { label: 'App Uninstaller', free: '—', pro: 'Included' },
      { label: 'Privacy Cleaner', free: '—', pro: 'Included' },
      { label: 'Startup Manager', free: '—', pro: 'Included' },
      { label: 'Auto-Clean (every 7 days or monthly)', free: 'Within 2 GB', pro: 'Unlimited' },
      { label: 'AI Data (models & caches from AI apps)', free: 'Within 2 GB', pro: 'Unlimited' },
      { label: 'Smart alerts & menu bar widget', free: 'Included', pro: 'Included' },
      { label: 'System Monitor', free: 'Live, 1 min, top 3 apps', pro: '15 min, all apps, Quit' },
      { label: 'Scheduled Scans', free: '—', pro: 'Included' },
      { label: 'Price', free: '$0', pro: '$12.99 once' },
    ],
    faqTitle: 'Pricing questions',
    faq: [
      { q: 'Is Pro a subscription?', a: "No. It's a single $12.99 payment — no recurring billing, ever. You own the license." },
      { q: 'How many Macs can one license activate?', a: 'Each Pro license activates on one Mac. Getting a new Mac? Choose Deactivate License in the old app (or contact support) and activate it on the new one.' },
      { q: 'Can I get a refund?', a: 'Yes — a full 30-day, no-questions-asked refund on all Pro purchases. Send us a message on the Contact page (macdiskcleaner.com/contact) with your license key.' },
      { q: 'How do I pay?', a: 'The available payment options and the final amount are shown at the secure checkout before you pay.' },
      { q: 'What happens when I reach the free 2 GB?', a: 'Scanning and browsing stay free forever — you can always see everything MacDiskCleaner finds. Once you have cleaned up 2 GB in total, the app asks for Pro (or a license key) before it deletes anything more. The 2 GB is a lifetime allowance, not a monthly one.' },
      { q: 'Do I need to copy a license key after buying in the app?', a: 'No. When you buy from inside the app, Pro unlocks automatically once the payment completes. The key is also emailed to you as a backup, and you can enter it any time with “Enter license key” in the app.' },
    ],
  },
  es: {
    metaTitle: 'Precios de MacDiskCleaner: gratis y Pro por $12.99 sin suscripción',
    metaDescription:
      'Precios de MacDiskCleaner: analiza gratis y limpia hasta 2 GB; después, Pro por $12.99 una sola vez. Sin suscripción y con reembolso de 30 días.',
    breadcrumb: 'Precios',
    h1: 'Sencillo. Honesto.',
    h1Accent: 'Un solo precio.',
    lead: 'Sin suscripciones. Sin costes ocultos. Paga una vez por Pro o usa un plan gratuito de verdad, para siempre.',
    freeName: 'Gratis',
    freeSub: 'Gratis para siempre, sin prueba.',
    freeFeatures: [
      'Analiza todo tu Mac: nada oculto ni difuminado',
      'Duplicados, archivos grandes y antiguos, descargas y archivos basura, todo visible',
      'Limpieza gratuita de hasta 2 GB en total (de por vida)',
      'Análisis ilimitados',
      'Limpieza automática, alertas inteligentes y widget en la barra de menús',
      'Monitor del sistema en vivo',
      'Borrado seguro: todo va primero a la Papelera',
    ],
    proBadge: 'MEJOR OPCIÓN',
    proName: 'Pro',
    proSub: 'Pago único. Nunca una suscripción.',
    proFeatures: [
      'Limpieza ilimitada, sin el límite de 2 GB',
      'Elimina archivos grandes y restos de desarrollo (Xcode, node_modules)',
      'Desinstalador: elimina también los archivos residuales',
      'Limpiador de privacidad: historial, caché y cookies del navegador, miniaturas',
      'Limpieza automática ilimitada: cada 7 días o cada mes',
      'Gestor de inicio: quita ítems de inicio y asistentes en segundo plano',
      'Monitor completo: historial de 15 min, todas las apps, cerrar apps pesadas',
      'Análisis programados: escaneos automáticos en segundo plano',
      'Actualizaciones de por vida',
      'Soporte prioritario',
    ],
    proCta: 'Obtener Pro — $12.99',
    macsLabel: 'Macs por licencia',
    macsPro: '1 Mac',
    macsFamily: 'Hasta 5 Macs',
    familyFaq: { q: "¿Qué es el plan Familia?", a: "Familia es una licencia de pago único de $24.99 que se activa en hasta 5 Macs, con todo lo de Pro. Para cambiar un Mac, elige Desactivar licencia en el antiguo y actívala en el nuevo." },
    compareTitle: 'Gratis vs Pro de un vistazo',
    compareRows: [
      { label: 'Análisis y consulta de resultados', free: 'Ilimitado', pro: 'Ilimitado' },
      { label: 'Limpieza', free: '2 GB en total', pro: 'Ilimitada' },
      { label: 'Eliminar archivos grandes', free: 'Solo encontrar', pro: 'Ilimitado' },
      { label: 'Limpieza para desarrolladores (Xcode, node_modules…)', free: 'Solo encontrar', pro: 'Ilimitada' },
      { label: 'Desinstalador de apps', free: '—', pro: 'Incluido' },
      { label: 'Limpiador de privacidad', free: '—', pro: 'Incluido' },
      { label: 'Gestor de inicio', free: '—', pro: 'Incluido' },
      { label: 'Limpieza automática (cada 7 días o mensual)', free: 'Dentro de 2 GB', pro: 'Ilimitada' },
      { label: 'Datos de IA (modelos y cachés de apps de IA)', free: 'Dentro de 2 GB', pro: 'Ilimitado' },
      { label: 'Alertas inteligentes y widget de la barra de menús', free: 'Incluido', pro: 'Incluido' },
      { label: 'Monitor del sistema', free: 'En vivo, 1 min, 3 apps', pro: '15 min, todas las apps, Salir' },
      { label: 'Análisis programados', free: '—', pro: 'Incluido' },
      { label: 'Precio', free: '$0', pro: '$12.99 una vez' },
    ],
    faqTitle: 'Preguntas sobre precios',
    faq: [
      { q: '¿Pro es una suscripción?', a: 'No. Es un único pago de $12.99, sin cobros recurrentes. La licencia es tuya.' },
      { q: '¿En cuántos Mac puedo activar una licencia?', a: 'Cada licencia Pro se activa en un Mac. ¿Cambias de Mac? Elige «Desactivar licencia» en la app del Mac antiguo (o escribe a soporte) y actívala en el nuevo.' },
      { q: '¿Puedo pedir un reembolso?', a: 'Sí: reembolso completo durante 30 días, sin preguntas, en todas las compras de Pro. Escríbenos desde la página de Contacto (macdiskcleaner.com/contact) con tu clave de licencia.' },
      { q: '¿Cómo se paga?', a: 'Las opciones de pago disponibles y el importe final se muestran en el checkout seguro antes de pagar.' },
      { q: '¿Qué pasa cuando llego a los 2 GB gratuitos?', a: 'Analizar y ver los resultados sigue siendo gratis para siempre. Cuando hayas limpiado 2 GB en total, la app te pedirá Pro (o una clave de licencia) antes de borrar más. Los 2 GB son una cuota de por vida, no mensual.' },
      { q: '¿Tengo que copiar una clave tras comprar en la app?', a: 'No. Si compras desde la propia app, Pro se activa automáticamente al completarse el pago. También recibes la clave por correo como respaldo, y puedes introducirla cuando quieras con el botón «Enter license key» de la app.' },
    ],
  },
  de: {
    metaTitle: 'MacDiskCleaner Preise: Gratis & Pro für einmalig $12.99, kein Abo',
    metaDescription:
      'MacDiskCleaner Preise: gratis scannen und bis zu 2 GB aufräumen, danach Pro für einmalig $12.99. Kein Abo, 30 Tage Geld-zurück-Garantie.',
    breadcrumb: 'Preise',
    h1: 'Einfach. Ehrlich.',
    h1Accent: 'Ein Preis.',
    lead: 'Keine Abos. Keine versteckten Kosten. Einmal für Pro bezahlen – oder für immer eine wirklich kostenlose Version nutzen.',
    freeName: 'Gratis',
    freeSub: 'Für immer kostenlos – keine Testphase.',
    freeFeatures: [
      'Deinen ganzen Mac scannen – nichts versteckt oder verschwommen',
      'Duplikate, große & alte Dateien, Downloads und Datenmüll – alles sichtbar',
      'Kostenlos aufräumen bis insgesamt 2 GB (lebenslanges Kontingent)',
      'Unbegrenzt viele Scans',
      'Auto-Clean, intelligente Hinweise & Menüleisten-Widget',
      'Live-Systemmonitor',
      'Sicheres Löschen – alles landet zuerst im Papierkorb',
    ],
    proBadge: 'BESTES ANGEBOT',
    proName: 'Pro',
    proSub: 'Einmalzahlung. Niemals ein Abo.',
    proFeatures: [
      'Unbegrenzt aufräumen – keine 2-GB-Grenze',
      'Große Dateien & Entwickler-Müll entfernen (Xcode, node_modules)',
      'App-Deinstallation – entfernt auch Restdateien',
      'Datenschutz-Bereinigung – Browserverlauf, Cache, Cookies, Miniaturen',
      'Unbegrenztes Auto-Clean – alle 7 Tage oder monatlich',
      'Startobjekte-Manager – Anmeldeobjekte und Hintergrund-Helfer entfernen',
      'Voller Monitor – 15 Min Verlauf, alle Apps, schwere Apps beenden',
      'Geplante Scans – automatisches Scannen im Hintergrund',
      'Lebenslange Updates',
      'Bevorzugter Support',
    ],
    proCta: 'Pro holen – $12.99',
    macsLabel: 'Macs pro Lizenz',
    macsPro: '1 Mac',
    macsFamily: 'Bis zu 5 Macs',
    familyFaq: { q: "Was ist der Familien-Plan?", a: "Familie ist eine einmalige Lizenz für $24.99, die sich auf bis zu 5 Macs aktivieren lässt – mit allem aus Pro. Zum Tauschen wähle auf dem alten Mac „Lizenz deaktivieren“ und aktiviere sie auf dem neuen." },
    compareTitle: 'Gratis vs Pro im Überblick',
    compareRows: [
      { label: 'Scannen & Ergebnisse ansehen', free: 'Unbegrenzt', pro: 'Unbegrenzt' },
      { label: 'Aufräumen', free: '2 GB insgesamt', pro: 'Unbegrenzt' },
      { label: 'Große Dateien entfernen', free: 'Nur finden', pro: 'Unbegrenzt' },
      { label: 'Entwickler-Bereinigung (Xcode, node_modules …)', free: 'Nur finden', pro: 'Unbegrenzt' },
      { label: 'App-Deinstallation', free: '—', pro: 'Enthalten' },
      { label: 'Datenschutz-Bereinigung', free: '—', pro: 'Enthalten' },
      { label: 'Startobjekte-Manager', free: '—', pro: 'Enthalten' },
      { label: 'Auto-Clean (alle 7 Tage oder monatlich)', free: 'Innerhalb 2 GB', pro: 'Unbegrenzt' },
      { label: 'KI-Daten (Modelle & Caches von KI-Apps)', free: 'Innerhalb 2 GB', pro: 'Unbegrenzt' },
      { label: 'Intelligente Hinweise & Menüleisten-Widget', free: 'Enthalten', pro: 'Enthalten' },
      { label: 'Systemmonitor', free: 'Live, 1 Min, Top 3 Apps', pro: '15 Min, alle Apps, Beenden' },
      { label: 'Geplante Scans', free: '—', pro: 'Enthalten' },
      { label: 'Preis', free: '$0', pro: '$12.99 einmalig' },
    ],
    faqTitle: 'Fragen zu den Preisen',
    faq: [
      { q: 'Ist Pro ein Abo?', a: 'Nein. Es ist eine einmalige Zahlung von $12.99 – ohne wiederkehrende Abbuchung. Die Lizenz gehört dir.' },
      { q: 'Auf wie vielen Macs kann ich eine Lizenz aktivieren?', a: 'Jede Pro-Lizenz wird auf einem Mac aktiviert. Neuer Mac? Wähle in der App auf dem alten Mac „Lizenz deaktivieren“ (oder schreib dem Support) und aktiviere sie auf dem neuen.' },
      { q: 'Kann ich mein Geld zurückbekommen?', a: 'Ja – 30 Tage volle Rückerstattung ohne Rückfragen für alle Pro-Käufe. Schreib uns über die Kontaktseite (macdiskcleaner.com/contact) und gib deinen Lizenzschlüssel an.' },
      { q: 'Wie bezahle ich?', a: 'Die verfügbaren Zahlungsoptionen und der endgültige Betrag werden im sicheren Checkout angezeigt, bevor du bezahlst.' },
      { q: 'Was passiert, wenn die kostenlosen 2 GB erreicht sind?', a: 'Scannen und Ansehen bleiben für immer kostenlos. Sobald du insgesamt 2 GB aufgeräumt hast, fragt die App nach Pro (oder einem Lizenzschlüssel), bevor sie mehr löscht. Die 2 GB sind ein lebenslanges, kein monatliches Kontingent.' },
      { q: 'Muss ich nach dem Kauf in der App einen Schlüssel kopieren?', a: 'Nein. Wenn du direkt in der App kaufst, wird Pro nach Abschluss der Zahlung automatisch freigeschaltet. Den Schlüssel bekommst du zusätzlich per E-Mail und kannst ihn jederzeit über die Schaltfläche „Enter license key“ in der App eintragen.' },
    ],
  },
  fr: {
    metaTitle: 'Tarifs MacDiskCleaner : gratuit et Pro à $12.99, sans abonnement',
    metaDescription:
      'Tarifs MacDiskCleaner : analyse gratuite et 2 Go nettoyés sans frais, puis Pro à $12.99 une seule fois. Sans abonnement, remboursé sous 30 jours.',
    breadcrumb: 'Tarifs',
    h1: 'Simple. Honnête.',
    h1Accent: 'Un seul prix.',
    lead: 'Pas d’abonnement. Pas de frais cachés. Payez une fois pour Pro, ou utilisez une offre vraiment gratuite, pour toujours.',
    freeName: 'Gratuit',
    freeSub: 'Gratuit pour toujours, sans essai.',
    freeFeatures: [
      'Analyse de tout votre Mac — rien de masqué ni de flouté',
      'Doublons, gros et anciens fichiers, téléchargements et fichiers inutiles, tout est visible',
      'Nettoyage gratuit jusqu’à 2 Go au total (quota à vie)',
      'Analyses illimitées',
      'Nettoyage auto, alertes intelligentes et widget de barre des menus',
      'Moniteur système en direct',
      'Suppression sûre — tout passe d’abord par la Corbeille',
    ],
    proBadge: 'MEILLEUR CHOIX',
    proName: 'Pro',
    proSub: 'Paiement unique. Jamais d’abonnement.',
    proFeatures: [
      'Nettoyage illimité — plus de limite de 2 Go',
      'Supprimer gros fichiers et restes de dev (Xcode, node_modules)',
      'Désinstallateur — supprime aussi les fichiers résiduels',
      'Nettoyage de la confidentialité — historique, cache et cookies des navigateurs, vignettes',
      'Nettoyage auto illimité — tous les 7 jours ou chaque mois',
      'Éléments au démarrage — retirer les éléments d’ouverture et assistants en arrière-plan',
      'Moniteur complet — historique 15 min, toutes les apps, quitter les apps lourdes',
      'Analyses programmées — analyse automatique en arrière-plan',
      'Mises à jour à vie',
      'Assistance prioritaire',
    ],
    proCta: 'Passer à Pro — $12.99',
    macsLabel: 'Mac par licence',
    macsPro: '1 Mac',
    macsFamily: 'Jusqu’à 5 Mac',
    familyFaq: { q: "Qu’est-ce que l’offre Famille ?", a: "Famille est une licence à $24.99 en paiement unique, activable sur 5 Mac, avec tout ce qu’offre Pro. Pour changer de Mac, choisissez Désactiver la licence sur l’ancien puis activez-la sur le nouveau." },
    compareTitle: 'Gratuit vs Pro en un coup d’œil',
    compareRows: [
      { label: 'Analyse et consultation des résultats', free: 'Illimitées', pro: 'Illimitées' },
      { label: 'Nettoyage', free: '2 Go au total', pro: 'Illimité' },
      { label: 'Suppression des gros fichiers', free: 'Recherche seule', pro: 'Illimitée' },
      { label: 'Nettoyage développeur (Xcode, node_modules…)', free: 'Recherche seule', pro: 'Illimité' },
      { label: 'Désinstallateur', free: '—', pro: 'Inclus' },
      { label: 'Nettoyage de la confidentialité', free: '—', pro: 'Inclus' },
      { label: 'Éléments au démarrage', free: '—', pro: 'Inclus' },
      { label: 'Nettoyage auto (tous les 7 jours ou mensuel)', free: 'Dans la limite de 2 Go', pro: 'Illimité' },
      { label: 'Données IA (modèles et caches des apps d’IA)', free: 'Dans la limite de 2 Go', pro: 'Illimité' },
      { label: 'Alertes intelligentes et widget de barre des menus', free: 'Inclus', pro: 'Inclus' },
      { label: 'Moniteur système', free: 'En direct, 1 min, 3 apps', pro: '15 min, toutes les apps, Quitter' },
      { label: 'Analyses programmées', free: '—', pro: 'Inclus' },
      { label: 'Prix', free: '$0', pro: '$12.99 une fois' },
    ],
    faqTitle: 'Questions sur les tarifs',
    faq: [
      { q: 'Pro est-il un abonnement ?', a: 'Non. C’est un paiement unique de $12.99, sans facturation récurrente. La licence vous appartient.' },
      { q: 'Sur combien de Mac puis-je activer une licence ?', a: 'Chaque licence Pro s’active sur un Mac. Nouveau Mac ? Choisissez « Désactiver la licence » dans l’app de l’ancien Mac (ou contactez l’assistance), puis activez-la sur le nouveau.' },
      { q: 'Puis-je être remboursé ?', a: 'Oui — remboursement intégral pendant 30 jours, sans justification, sur tous les achats Pro. Écrivez-nous depuis la page Contact (macdiskcleaner.com/contact) en indiquant votre clé de licence.' },
      { q: 'Comment payer ?', a: 'Les options de paiement disponibles et le montant final s’affichent sur la page de paiement sécurisée, avant que vous ne validiez.' },
      { q: 'Que se passe-t-il quand j’atteins les 2 Go gratuits ?', a: 'L’analyse et la consultation restent gratuites pour toujours. Une fois 2 Go nettoyés au total, l’app demande Pro (ou une clé de licence) avant de supprimer davantage. Les 2 Go sont un quota à vie, pas mensuel.' },
      { q: 'Dois-je copier une clé après un achat dans l’app ?', a: 'Non. Si vous achetez depuis l’app, Pro se débloque automatiquement dès que le paiement est validé. La clé vous est aussi envoyée par e-mail et peut être saisie à tout moment via le bouton « Enter license key » de l’app.' },
    ],
  },
  ja: ja.pricingCopy,
  it: it.pricingCopy,
  'pt-br': ptBr.pricingCopy,
  ko: ko.pricingCopy,
  'zh-hant': zhHant.pricingCopy,
  tr: tr.pricingCopy,
  nl: nl.pricingCopy,
  ka: kaCopy.pricingCopy,
  ca: caCopy.pricingCopy,
  ms: msCopy.pricingCopy,
  sr: srCopy.pricingCopy,
  hr: hrCopy.pricingCopy,
  ru: ruCopy.pricingCopy,
  ro: roCopy.pricingCopy,
  he: heCopy.pricingCopy,
  th: thCopy.pricingCopy,
  id: idCopy.pricingCopy,
  sv: svCopy.pricingCopy,
  pl: plCopy.pricingCopy,
  ar: arCopy.pricingCopy,
  'zh-hans': zhHansCopy.pricingCopy,
}
