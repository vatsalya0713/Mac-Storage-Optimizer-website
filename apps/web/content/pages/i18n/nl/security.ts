import type { SecurityCopy } from '@/content/pages/security'

export const securityCopy: SecurityCopy = {
  metaTitle: 'Is MacDiskCleaner veilig? Zo beschermt het je bestanden en privacy',
  metaDescription: 'MacDiskCleaner verplaatst alles naar de prullenmand, blokkeert beschermde systeempaden, scant lokaal zonder uploads en publiceert een checksum per versie.',
  breadcrumb: 'Veiligheid en privacy',
  h1: 'Gemaakt om',
  h1Accent: 'te vertrouwen.',
  lead: 'Een cleaner is alleen nuttig als je hem je bestanden toevertrouwt. Zo beschermt MacDiskCleaner ze precies.',
  promises: [
    {
      title: 'Alles gaat eerst naar de prullenmand',
      text: 'Geen enkel bestand wordt direct gewist. Opschonen gebruikt de prullenmand van macOS, dus wat je verwijdert kun je terugzetten tot je die leegt.',
    },
    {
      title: 'Beschermde paden zijn verboden terrein',
      text: 'Systeemmappen, je sleutelhangers, voorkeuren en privacydatabases staan op een vaste blokkeerlijst. Elke verwijdering wordt er vlak van tevoren mee vergeleken, vanuit welk scherm je ook klikt.',
    },
    {
      title: 'Je keurt elke verwijdering goed',
      text: 'Er wordt niets verwijderd zonder dat je het ziet. Recent gebruikte projecten, Xcode-archieven en dergelijke krijgen het label “Review first” (eerst bekijken) en worden niet geselecteerd.',
    },
    {
      title: 'Scannen gebeurt op je Mac',
      text: 'Namen, paden en inhoud van bestanden worden lokaal geanalyseerd en nooit geüpload. De app gebruikt het netwerk alleen voor licentieactivering, afrekenen, de updatecontrole en, in de gratis versie, het totaal aan opgeschoonde ruimte (een getal, zonder bestandsgegevens).',
    },
    {
      title: 'Je kiest wat er wordt gescand',
      text: 'Kies je hele thuismap of alleen de mappen die je wilt. Resultaten worden alleen op je Mac bewaard en kun je altijd wissen.',
    },
    {
      title: 'Gecontroleerde updates',
      text: 'Elke versie heeft een gepubliceerde SHA-256-checksum. De ingebouwde updater weigert een download die daar niet mee overeenkomt.',
    },
  ],
  sizeTitle: 'Waarom is de download maar {size} MB?',
  sizeText: "Omdat de app echt native is. MacDiskCleaner is geschreven in Swift en SwiftUI, Apples eigen talen voor macOS, en gebruikt rechtstreeks de ingebouwde API's voor bestanden en de prullenmand. Er zit geen browserengine of runtime in, dus een kleine download is precies wat je van een gericht, native Mac-hulpmiddel mag verwachten.",
  verifyTitle: 'Controleer je download',
  verifyText: 'Versie {version}. Vergelijk deze checksum met je bestand via de Terminal-opdracht hieronder.',
  notarizedNote: 'MacDiskCleaner wordt rechtstreeks via deze website verspreid, ondertekend met een Apple Developer ID en door Apple genotariseerd: elke versie wordt vóór publicatie door Apples notarisatiedienst gecontroleerd, zodat macOS hem herkent als afkomstig van een geïdentificeerde ontwikkelaar. Updates installeer je vanuit de app, en elke download wordt vergeleken met zijn SHA-256-checksum.',
  faq: [
    {
      q: 'Kan MacDiskCleaner systeembestanden verwijderen?',
      a: 'Nee. Systeemmappen, sleutelhangers, voorkeuren en privacydatabases staan op een blokkeerlijst die vlak vóór elke verwijdering wordt gecontroleerd. Ze kunnen dus nooit worden verwijderd, ook niet per ongeluk.',
    },
    {
      q: 'Kan ik een opschoning ongedaan maken?',
      a: 'Ja. Alles gaat naar de prullenmand. Open die en gebruik Zet terug, zolang je hem niet hebt geleegd.',
    },
    {
      q: 'Is Volledige schijftoegang nodig?',
      a: 'Dat is optioneel. Zonder toegang slaan scans mappen over die macOS beschermt (zoals gegevens van Mail en Safari). Met toegang worden die ook bekeken. Je kunt dit altijd toestaan of intrekken via Systeeminstellingen → Privacy en beveiliging → Volledige schijftoegang.',
    },
    {
      q: 'Welke gegevens verlaten mijn Mac?',
      a: 'Alleen je licentiesleutel en een gehasht hardware-ID bij activering, de totale opgeschoonde ruimte in de gratis versie (één getal), de afrekenpagina als je koopt en een versiecontrole voor updates. Namen, paden of inhoud van bestanden worden nooit verstuurd.',
    },
  ],
}
