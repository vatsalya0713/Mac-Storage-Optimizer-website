import type { HelpCopy } from '@/content/pages/help'

export const helpCopy: HelpCopy = {
  metaTitle: 'MacDiskCleaner Help — Installatie, opschonen, Auto-Clean en licenties',
  metaDescription: 'Hoe je MacDiskCleaner instelt, veilig opschoont, Auto-Clean, meldingen en de menubalkwidget gebruikt, je Pro-licentie activeert of verhuist en hulp krijgt.',
  breadcrumb: 'Help',
  h1: 'MacDiskCleaner',
  h1Accent: 'Helpcentrum',
  lead: 'Snelle antwoorden over beginnen, veilig opschonen, Auto-Clean, je Pro-licentie en het oplossen van veelvoorkomende problemen.',
  topicsTitle: 'Bekijk per onderwerp',
  topics: [
    {
      id: 'start',
      title: 'Aan de slag',
      summary: 'Installeren, je eerste scan en Volledige schijftoegang.',
      items: [
        {
          q: 'Hoe installeer ik MacDiskCleaner?',
          a: 'Download de app op macdiskcleaner.com, open het bestand en sleep MacDiskCleaner naar je map Apps. Open de app daar; vraagt macOS of je een app van internet wilt openen, klik dan op Open.',
        },
        {
          q: 'Hoe doe ik mijn eerste scan?',
          a: 'Klik in het Dashboard op “Scan” (scannen) en kies waar je naar wilt zoeken. Scannen is gratis en onbeperkt, en er wordt niets verwijderd totdat jij kiest om op te schonen.',
        },
        {
          q: 'Moet ik Volledige schijftoegang toestaan?',
          a: 'Het is optioneel. Zonder deze toegang verbergt macOS sommige mappen (Mail, Berichten, Safari en bepaalde appdata) en zijn de resultaten minder volledig. Open Systeeminstellingen → Privacy en beveiliging → Volledige schijftoegang, zet MacDiskCleaner aan, stop daarna de app en open hem opnieuw.',
        },
      ],
    },
    {
      id: 'cleaning',
      title: 'Veilig opschonen',
      summary: 'Wat er wordt verwijderd en hoe je het ongedaan maakt.',
      items: [
        {
          q: 'Waar gaan verwijderde bestanden heen?',
          a: 'Alles wat MacDiskCleaner verwijdert gaat eerst naar de prullenmand. Open “Recently Deleted” (recent verwijderd) in de navigatiekolom om te zien wat er is verwijderd en om iets terug te zetten, zolang de prullenmand niet is geleegd.',
        },
        {
          q: 'Hoe leeg ik de prullenmand?',
          a: 'Open “Trash” (prullenmand) in de navigatiekolom om te zien hoeveel ruimte hij inneemt en wat erin zit. Klik daarna op “Empty Trash” (leeg prullenmand) en bevestig. Legen wist de bestanden voorgoed, dus kijk eerst in “Recently Deleted” als je misschien iets terug wilt.',
        },
        {
          q: 'Kan ik voorkomen dat MacDiskCleaner een map aanraakt?',
          a: 'Ja. Voeg de map in Settings (Instellingen) toe aan “Never touch these folders” (raak deze mappen nooit aan). De map komt niet in de resultaten en de app kan hem nooit verwijderen.',
        },
        {
          q: 'Is het veilig om caches te wissen?',
          a: 'Ja. Apps maken hun caches opnieuw als ze die nodig hebben. MacDiskCleaner raakt de systeemmappen van macOS nooit aan; hooguit opent een app na het opschonen de eerste keer iets trager.',
        },
      ],
    },
    {
      id: 'auto',
      title: 'Auto-Clean, meldingen en menubalk',
      summary: 'Automatisch opschonen, meldingen en de widget.',
      items: [
        {
          q: 'Hoe werkt Auto-Clean?',
          a: 'Zet het aan via Settings → Auto-Clean (Instellingen → Automatisch opschonen) en kies elke 7 dagen of elke maand. Het verplaatst appcaches, logs en oude tijdelijke bestanden uit je thuismap naar de prullenmand. Geopende apps en alles wat de laatste dag is gewijzigd worden overgeslagen, en documenten, foto’s en reservekopieën worden nooit aangeraakt. In de gratis versie gaat het van je gratis opschoontegoed af; met Pro is er geen limiet.',
        },
        {
          q: 'Wat zijn slimme meldingen?',
          a: 'Korte meldingen als je opstartschijf bijna vol is, het geheugen opraakt, een app de CPU minutenlang bezet houdt of je Mac warm wordt. Zet ze allemaal uit, of alleen één soort, via Settings → Alerts & Menu Bar (Instellingen → Meldingen en menubalk).',
        },
        {
          q: 'Wat toont de menubalkwidget en hoe verberg ik hem?',
          a: 'Klik op het symbool voor schijf, CPU, geheugen, batterij, netwerk en de drie apps die het meest verbruiken, plus de knop “Clean” (opschonen) en “Scan” (scannen) met één klik. Kies in Settings → Menu bar (Instellingen → Menubalk) wat er naast het symbool staat (vrije ruimte, CPU, geheugen, batterij of alleen het symbool) of zet de widget uit. Zware apps stoppen vanuit het paneel hoort bij Pro.',
        },
        {
          q: 'Wat is AI Data (AI-data)?',
          a: 'Het vindt AI-modellen, datasets en caches die zijn gedownload door apps zoals Hugging Face, Ollama, LM Studio, Whisper, GPT4All, Jan en DiffusionBee, vaak tientallen gigabytes. Elke kaart vertelt hoe modellen terugkomen, geopende apps worden overgeslagen en alles gaat eerst naar de prullenmand. De modellen van Apple zelf worden getoond, maar alleen macOS kan die verwijderen.',
        },
        {
          q: 'Wat is het verschil tussen de gratis monitor en die van Pro?',
          a: 'Iedereen ziet live CPU, geheugen, schijf, netwerk en batterij, met de laatste minuut aan geschiedenis en de top drie van apps. Pro voegt 5 en 15 minuten geschiedenis toe, alle geopende apps, sorteren op geheugen of schijf en het stoppen van zware apps.',
        },
      ],
    },
    {
      id: 'pro',
      title: 'Pro en licenties',
      summary: 'Je licentie kopen, activeren en verhuizen.',
      items: [
        {
          q: 'Wat zit er in de gratis versie?',
          a: 'Je hele Mac scannen, alle resultaatschermen, Auto-Clean, slimme meldingen, de menubalkwidget en de live monitor, plus tot 2 GB opschonen in totaal. Pro kost eenmalig $12.99, haalt de limiet weg en voegt apps verwijderen, privacy opschonen, opstartbeheer, de volledige monitor en geplande scans toe.',
        },
        {
          q: 'Ik heb betaald. Hoe ontgrendel ik Pro?',
          a: 'Heb je in de app gekocht, dan wordt Pro binnen enkele seconden vanzelf ontgrendeld. Je licentiesleutel krijg je ook per e-mail: klik op het sleutelsymbool in de navigatiekolom (of Settings → License → Enter Key, dus Instellingen → Licentie → Sleutel invoeren) en plak hem.',
        },
        {
          q: 'Hoe verhuis ik mijn licentie naar een nieuwe Mac?',
          a: 'Open op de oude Mac Settings → License → Manage… (Instellingen → Licentie → Beheer) en kies “Deactivate on This Mac” (op deze Mac deactiveren). Voer daarna dezelfde sleutel in op de nieuwe Mac. Is de oude Mac weg, mail dan support en we maken de sleutel vrij.',
        },
        {
          q: 'Kan ik mijn geld terugkrijgen?',
          a: 'Ja, binnen 30 dagen na aankoop. Stuur ons een bericht via de contactpagina (macdiskcleaner.com/contact) met het e-mailadres waarmee je hebt gekocht.',
        },
      ],
    },
    {
      id: 'trouble',
      title: 'Problemen oplossen',
      summary: 'Veelvoorkomende problemen en snelle oplossingen.',
      items: [
        {
          q: 'Het betaalvenster ging niet open.',
          a: 'Controleer of je de nieuwste versie hebt (MacDiskCleaner → Check for Updates…, dus Zoek naar updates). In het betaalvenster kun je ook op “Open in Browser” (open in browser) klikken. Na betaling wordt Pro automatisch ontgrendeld, of je voert de sleutel uit je e-mail in.',
        },
        {
          q: 'Een map lijkt leeg of de resultaten lijken klein.',
          a: 'Waarschijnlijk verbergt macOS beveiligde mappen. Sta Volledige schijftoegang toe (zie Aan de slag) en scan opnieuw.',
        },
        {
          q: 'Hoe werk ik de app bij?',
          a: 'Kies MacDiskCleaner → Check for Updates… (Zoek naar updates) in de menubalk, of zet automatisch zoeken aan via Settings → Updates (Instellingen → Updates).',
        },
        {
          q: 'Mijn update blijft op ‘Installing’ staan. Wat kan ik doen?',
          a: 'Dit kan gebeuren in versie 1.2.0 tot en met 1.2.2. Druk op Option-Command-Esc, kies MacDiskCleaner en klik op Forceer stop. Daarna wordt de update vanzelf voltooid.',
        },
        {
          q: 'Hoe verwijder ik MacDiskCleaner?',
          a: 'Stop de app en sleep hem van Apps naar de prullenmand. De instellingen en scangeschiedenis staan in ~/Library/Application Support/MacStorageOptimizer, als je die ook wilt verwijderen.',
        },
      ],
    },
    {
      id: 'privacy',
      title: 'Privacy',
      summary: 'Wat er op je Mac blijft.',
      items: [
        {
          q: 'Uploadt MacDiskCleaner mijn bestanden?',
          a: 'Nee. Scannen en zoeken naar dubbele bestanden gebeurt op je Mac. Bestandsnamen, paden en inhoud worden nooit ergens naartoe gestuurd.',
        },
        {
          q: 'Wat stuurt de anonieme gebruikstelling?',
          a: 'Eén keer per dag: een anonieme installatie-ID, de versie van de app en macOS, de taal van de app en of je Gratis of Pro gebruikt. Zet het uit via Settings → Privacy → “Share anonymous usage count” (anonieme gebruikstelling delen).',
        },
      ],
    },
  ],
  contactTitle: 'Nog hulp nodig?',
  contactText: 'Schrijf ons en je krijgt antwoord van een echt mens, meestal binnen één werkdag.',
  contactButton: 'Contact met support',
  guidesLink: 'Lees de opslaggidsen',
}
