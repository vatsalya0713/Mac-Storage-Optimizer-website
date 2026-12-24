import type { DownloadsCopy } from '@/content/pages/downloads'

export const downloadsCopy: DownloadsCopy = {
  metaTitle: 'Hämta MacDiskCleaner för Mac — gratis, Apple Silicon och Intel',
  metaDescription: 'Hämta senaste MacDiskCleaner: en gratis, universell app för Mac med Apple Silicon och Intel på macOS 12+. Inget konto, verifierad SHA-256-kontrollsumma.',
  breadcrumb: 'Hämta',
  h1: 'En hämtning.',
  h1Accent: 'Alla Mac-datorer.',
  lead: 'MacDiskCleaner är en enda universell app, kompilerad för både Apple Silicon och Intel. Du behöver inte välja version. Den går snabbt på vilken Mac du än har.',
  versionLine: 'Version {version} · {size} MB · släppt {date}',
  whatsNew: 'Nyheter',
  verify: 'Verifiera kontrollsumman',
  recommended: 'REKOMMENDERAS · SIGNERAD OCH NOTARISERAD AV APPLE',
  dmgTitle: 'Hämta och installera i 3 steg',
  dmgText: 'Signerad med ett Apple Developer ID och notariserad av Apple. Öppna hämtningen, dra MacDiskCleaner till Appar och öppna den. Varken Terminal eller administratörslösenord behövs.',
  dmgButton: 'Hämta MacDiskCleaner',
  steps: [
    {
      title: 'Hämta',
      text: 'Klicka på knappen ovan. Den universella filen är ungefär 8 MB och fungerar på Apple Silicon och Intel.',
    },
    { title: 'Dra till Appar', text: 'Öppna den hämtade filen och dra MacDiskCleaner till mappen Appar.' },
    {
      title: 'Öppna den',
      text: 'Starta den från Appar eller Launchpad. macOS kan be dig bekräfta en gång att appen kommer från internet. Klicka på Öppna.',
    },
  ],
  trust: '<b>Notariserad av Apple.</b> Varje version kontrolleras av Apples notariseringstjänst innan den publiceras. Uppdateringar installeras inifrån appen och verifieras mot en publicerad kontrollsumma.',
  terminalTitle: 'Föredrar du Terminal?',
  terminalText: 'En rad hämtar den senaste versionen, kontrollerar den publicerade SHA-256-kontrollsumman, installerar den i Appar och öppnar den. Praktiskt när du ska ställa in många Mac-datorer.',
  terminalHint: 'Öppna Terminal (Appar → Verktyg), klistra in och tryck på Retur.',
  viewScript: 'Visa skriptet',
  reqTitle: 'Systemkrav',
  requirements: [
    'macOS 12 Monterey eller senare',
    'Processor: Apple Silicon (M1 eller nyare) eller Intel',
    'Ungefär 50 MB ledigt diskutrymme',
    'Inget konto eller registrering krävs',
  ],
  afterTitle: 'När du har installerat: din första skanning',
  afterSteps: [
    {
      title: 'Tillåt full skivtillgång (valfritt)',
      text: 'macOS döljer vissa mappar, till exempel Safari, Mail och en del appdata, tills du ger åtkomst. Appen visar en banderoll med knappen Open Settings (öppna inställningar). Inget laddas upp och du kan hoppa över det här steget.',
    },
    {
      title: 'Kör en skanning',
      text: 'Översikten och vyn Storage (lagring) visar vad som använder disken per kategori. Space Lens (utrymmeskarta) listar mappar efter storlek så att du ser vart utrymmet tog vägen.',
    },
    {
      title: 'Granska vad som hittades',
      text: 'Kontrollera dubbletter, stora och gamla filer, gamla hämtningar, skräp och utvecklardata. Varje objekt visar storlek och plats, så du bestämmer vad som ska bort.',
    },
    {
      title: 'Rensa säkert',
      text: 'Borttagna filer hamnar i papperskorgen först. Ångrat dig? Återställ dem från Recently Deleted (Senast raderade). Gratisversionen rensar upp till 2 GB totalt.',
    },
  ],
  faq: [
    {
      q: 'Är hämtningen gratis?',
      a: 'Ja. Hämtningen är gratis och gratisversionen går aldrig ut: skanna allt och rensa upp till 2 GB totalt utan kostnad. Pro är en valfri uppgradering för $12.99 som engångspris.',
    },
    {
      q: 'Vilken version behöver jag för en Mac med M-chip eller Intel?',
      a: 'Det finns bara en. Appen innehåller kod för både Apple Silicon och Intel, så samma hämtning körs inbyggt på båda.',
    },
    {
      q: 'Varnar macOS när jag öppnar den?',
      a: 'MacDiskCleaner är signerad med ett Apple Developer ID och notariserad av Apple, så du ser inga varningar om en oidentifierad utvecklare eller att appen inte kan kontrolleras. Första gången ber macOS dig bekräfta att du vill öppna en app som hämtats från internet. Det är standard för appar utanför App Store. Klicka på Öppna.',
    },
    {
      q: 'Hur uppdaterar jag MacDiskCleaner?',
      a: 'Appen söker automatiskt efter uppdateringar och installerar dem med ett klick, så du behöver aldrig hämta den från webbplatsen igen.',
    },
    {
      q: 'Hur avinstallerar jag den?',
      a: 'Avsluta appen och dra MacDiskCleaner från Appar till papperskorgen. Inställningarna finns i ~/Library/Application Support/MacStorageOptimizer och kan tas bort på samma sätt.',
    },
    {
      q: 'Är det säkert att hämta MacDiskCleaner?',
      a: 'Ja. Varje version är signerad med ett Apple Developer ID och notariserad av Apple, och dess SHA-256-kontrollsumma publiceras på sidan Säkerhet. Hämtningen innehåller bara appen: inga annonser, inga medföljande program och inget konto.',
    },
    {
      q: 'Behöver den full skivtillgång?',
      a: 'Nej, det är valfritt. Utan den skannar appen ändå dina användarmappar, men macOS döljer vissa platser, till exempel data från Safari och Mail. Du kan ge åtkomst senare via banderollen i appen eller i Systeminställningar › Integritet och säkerhet › Full skivtillgång.',
    },
    {
      q: 'Kan jag installera den på mer än en Mac?',
      a: 'Ja. Gratisversionen kan installeras på hur många Mac-datorer som helst. En Pro-licens ($12.99) aktiveras på en Mac och Familj ($24.99) på upp till fem.',
    },
  ],
}
