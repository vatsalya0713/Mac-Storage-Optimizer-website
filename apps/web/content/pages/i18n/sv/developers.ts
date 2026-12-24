import type { DevelopersCopy } from '@/content/pages/developers'

export const developersCopy: DevelopersCopy = {
  metaTitle: 'Rensa Mac för utvecklare: Xcode DerivedData, node_modules och cache',
  metaDescription: 'Rensa Xcode DerivedData, node_modules, CocoaPods, Cargo, Gradle och paketcache säkert på Mac. Appen känner igen projekt och rör aldrig källkod eller .git.',
  breadcrumb: 'För utvecklare',
  h1: 'Ta tillbaka disken från',
  h1Accent: 'byggskräpet.',
  lead: 'Xcode, Node, Gradle och andra verktyg fyller i det tysta en Mac med gigabyte av filer som går att återskapa. Fliken Developer (utvecklare) hittar dem, säger vilka som är säkra att bygga om och flyttar dem till papperskorgen, utan att någonsin röra din källkod.',
  findsTitle: 'Det här hittar den',
  findsLead: 'Sju verktygskedjor och allt som verktygen bygger om på egen hand.',
  colTool: 'Verktyg',
  colItems: 'Det som rensas',
  colRestore: 'Så kommer det tillbaka',
  targets: [
    {
      tool: 'Xcode',
      items: 'DerivedData, Archives, iOS/watchOS DeviceSupport, simulatorcache',
      restore: 'Byggs om vid nästa bygge eller när en enhet ansluts',
    },
    {
      tool: 'JavaScript / Node',
      items: 'node_modules, .next-byggcache, cache för npm, Yarn och pnpm',
      restore: 'npm install, yarn eller pnpm install',
    },
    {
      tool: 'Swift',
      items: '.build-mappar, cache för Swift Package Manager, CocoaPods Pods och cache',
      restore: 'swift build, pod install',
    },
    { tool: 'Rust', items: 'Cargos target-mappar och registercache', restore: 'cargo build' },
    {
      tool: 'Python',
      items: 'Virtuella miljöer (.venv, venv) och pip-cachen',
      restore: 'Återskapa med python -m venv och installera beroendena igen',
    },
    {
      tool: 'Java / Gradle / Android',
      items: 'Gradles byggresultat och Gradle-cachen',
      restore: 'Nästa Gradle-bygge',
    },
    {
      tool: 'Homebrew och Go',
      items: 'Homebrews hämtningar och Gos byggcache',
      restore: 'Hämtas igen vid behov',
    },
  ],
  safetyTitle: 'Byggd för att skydda ditt arbete',
  safety: [
    {
      title: 'Känner igen projekt, gissar inte sökvägar',
      text: 'En mapp som heter node_modules, target eller build listas bara när dess manifest (package.json, Cargo.toml, Podfile, build.gradle…) ligger precis bredvid. Källkod och .git-mappar kommer aldrig i fråga.',
    },
    {
      title: '”Safe to rebuild” (säkert att bygga om) eller ”Review first” (granska först)',
      text: 'Allt från ett projekt du rört de senaste två veckorna, Xcode-arkiv du kan ha släppt och DerivedData medan Xcode är öppet märks Review first och lämnas omarkerat.',
    },
    {
      title: 'Alltid papperskorgen först',
      text: 'Allt flyttas till papperskorgen i stället för att raderas, så du kan lägga tillbaka det. Dina verktyg återskapar resten automatiskt.',
    },
    {
      title: 'Snabbt och lokalt',
      text: 'Skanningen sker helt på din Mac. Inga filnamn eller sökvägar laddas upp någonstans.',
    },
  ],
  safetyLink: 'Så håller MacDiskCleaner dina filer säkra',
  guidesTitle: 'Rensningsguider för utvecklare',
  pricingTitle: 'Gratis att skanna, rimligt att behålla',
  pricingPoints: [
    'Skanna allt, alltid gratis',
    'Utvecklarrensning ingår i Pro: $12.99 en gång, ingen prenumeration',
    'Allt som tas bort hamnar i papperskorgen först',
    'Universell app: Apple Silicon och Intel',
  ],
  faq: [
    {
      q: 'Är det säkert att radera node_modules?',
      a: 'Ja. node_modules återskapas helt av npm, Yarn eller pnpm från din låsfil. MacDiskCleaner listar mappen bara när en package.json ligger bredvid, märker nyligen använda projekt med Review first och flyttar den till papperskorgen så att den går att få tillbaka.',
    },
    {
      q: 'Kan jag radera Xcode DerivedData?',
      a: 'Ja. DerivedData innehåller byggresultat och index som Xcode återskapar. Första bygget efteråt går långsammare. Avsluta Xcode först. MacDiskCleaner varnar om det är igång.',
    },
    {
      q: 'Ska jag radera Xcode-arkiv?',
      a: 'Bara de du inte längre behöver. Arkiven behövs för att tolka kraschloggar för versioner du har släppt, så MacDiskCleaner märker dem Review first och förvalt markeras de aldrig.',
    },
    {
      q: 'Rensar den Docker?',
      a: 'Den visar hur mycket plats Dockers avbilder, containrar och byggcache tar (skrivskyddat) och kommandot som frigör det. Den raderar aldrig Docker-data själv, eftersom det måste ske via Docker.',
    },
    {
      q: 'Rör den min källkod eller git-historik?',
      a: 'Nej. Den tar bara beroendemappar, byggresultat och verktygscache, och var och en kontrolleras mot en manifestfil bredvid. .git-mappar och källfiler kommer aldrig i fråga.',
    },
    {
      q: 'Är fliken Developer gratis?',
      a: 'Skanning är alltid gratis, så du kan se varje cache och byggmapp och hur stor den är. Att ta bort utvecklarfiler ingår i Pro ($12.99 som engångspris, ingen prenumeration).',
    },
  ],
}
