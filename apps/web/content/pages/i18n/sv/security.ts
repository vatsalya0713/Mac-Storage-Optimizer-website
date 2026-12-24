import type { SecurityCopy } from '@/content/pages/security'

export const securityCopy: SecurityCopy = {
  metaTitle: 'Är MacDiskCleaner säker? Så skyddas dina filer och din integritet',
  metaDescription: 'MacDiskCleaner flyttar allt till papperskorgen, spärrar skyddade systemsökvägar, skannar lokalt utan uppladdning och publicerar en kontrollsumma för varje version.',
  breadcrumb: 'Säkerhet och integritet',
  h1: 'Byggd för att',
  h1Accent: 'vara säker att lita på.',
  lead: 'En rensare är bara användbar om du kan anförtro den dina filer. Så här skyddar MacDiskCleaner dem.',
  promises: [
    {
      title: 'Allt hamnar i papperskorgen först',
      text: 'Ingen fil raderas direkt. Rensningen använder macOS papperskorg, så allt du tar bort kan läggas tillbaka tills du tömmer den.',
    },
    {
      title: 'Skyddade sökvägar är förbjudna',
      text: 'Systemmappar, nyckelringar, inställningar och integritetsdatabaser finns på en fast spärrlista. Varje radering kontrolleras mot den precis innan den sker, vilken skärm du än klickade på.',
    },
    {
      title: 'Du godkänner varje radering',
      text: 'Inget tas bort utan att du ser det. Nyligen använda projekt, Xcode-arkiv och liknande märks ”Review first” (granska först) och lämnas omarkerade.',
    },
    {
      title: 'Skanningen stannar på din Mac',
      text: 'Filnamn, sökvägar och innehåll analyseras lokalt och laddas aldrig upp. De enda nätverksanropen är licensaktivering, kassan, uppdateringskontrollen och, i gratisplanen, summan av rensat utrymme (en siffra, inga fildetaljer).',
    },
    {
      title: 'Du väljer vad som skannas',
      text: 'Välj hela hemmappen eller bara de mappar du vill. Resultaten sparas bara på din Mac och kan rensas när som helst.',
    },
    {
      title: 'Verifierade uppdateringar',
      text: 'Varje version publicerar en SHA-256-kontrollsumma. Den inbyggda uppdateraren vägrar installera en hämtning som inte stämmer med den.',
    },
  ],
  sizeTitle: 'Varför är hämtningen bara {size} MB?',
  sizeText: 'För att den är en äkta Mac-app. MacDiskCleaner är skriven i Swift och SwiftUI, Apples egna språk för macOS, och använder systemets fil- och papperskorgsfunktioner direkt. Det finns ingen inbäddad webbläsarmotor och ingen medföljande körmiljö, så en liten hämtning är precis vad ett fokuserat Mac-verktyg ska vara.',
  verifyTitle: 'Verifiera din hämtning',
  verifyText: 'Version {version}. Jämför den här kontrollsumman med din fil med hjälp av kommandot i Terminal nedan.',
  notarizedNote: 'MacDiskCleaner distribueras direkt från den här webbplatsen, signerad med ett Apple Developer ID och notariserad av Apple. Varje version kontrolleras av Apples notariseringstjänst före publicering, så macOS känner igen den som en app från en identifierad utvecklare. Uppdateringar installeras inifrån appen och varje hämtning kontrolleras mot sin SHA-256-kontrollsumma.',
  faq: [
    {
      q: 'Kan MacDiskCleaner radera systemfiler?',
      a: 'Nej. Systemmappar, nyckelringar, inställningar och integritetsdatabaser finns på en spärrlista som kontrolleras omedelbart före varje radering, så de kan aldrig tas bort, inte ens av misstag.',
    },
    {
      q: 'Kan jag ångra en rensning?',
      a: 'Ja. Allt flyttas till papperskorgen, så du kan öppna den och använda Lägg tillbaka tills du tömmer den.',
    },
    {
      q: 'Behöver den full skivtillgång?',
      a: 'Det är valfritt. Utan den hoppar skanningen över mappar som macOS skyddar (till exempel data från Mail och Safari). Med den syns även de. Du kan ge eller återkalla åtkomsten när som helst i Systeminställningar → Integritet och säkerhet → Full skivtillgång.',
    },
    {
      q: 'Vilka data lämnar min Mac?',
      a: 'Bara licensnyckeln och ett hashat maskinvaru-id vid aktivering, den totala mängden rensat utrymme i gratisplanen (en enda siffra), betalningssidan när du köper och en versionskontroll för uppdateringar. Inga filnamn, sökvägar eller innehåll skickas någonsin.',
    },
  ],
}
