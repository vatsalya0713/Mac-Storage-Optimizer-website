import type { ToolCopy } from '@/content/pages/tools/types'

export const macSystemMonitorCopy: ToolCopy = {
  metaTitle: 'Systemövervakning för Mac: processor och minne | MacDiskCleaner',
  metaDescription: 'Gratis systemövervakning för Mac: processor, minnestryck, disk, nätverk, batterihälsa och temperatur i realtid, plus en widget i menyraden med smarta notiser.',
  keywords: [
    'systemövervakning mac',
    'cpu övervakning mac',
    'systemövervakning menyrad mac',
    'alternativ till aktivitetskontroll mac',
    'kontrollera batterihälsa mac',
    'temperatur mac visa',
    'minnesövervakning mac',
    'gratis prestandaövervakning mac',
  ],
  breadcrumb: 'Systemövervakning',
  h1: 'Se vad din Mac gör,',
  h1Accent: 'med en blick.',
  lead: 'MacDiskCleaners övervakning visar processor, minnestryck, disk, nätverk, batterihälsa och temperatur i realtid, rangordnar apparna som använder mest och varnar innan din Mac blir långsam eller full, direkt från menyraden.',
  heroPoints: ['Gratis', 'Widget i menyraden', 'Smarta notiser', 'Apple silicon och Intel'],
  imageAlt: 'Övervakningsskärmen i MacDiskCleaner med processor, minne, disk, nätverk, batteri och tyngsta appar i realtid',
  whatIsTitle: 'Varför ha systemövervakning på en Mac?',
  whatIsText: 'Aktivitetskontroll visar varje process, och det är mycket att läsa när du bara vill veta varför fläkten låter eller datorn är seg. En systemövervakning samlar de viktiga siffrorna på en skärm (processor, minnestryck, växling, diskaktivitet, batteri och temperatur), pekar ut appen bakom och säger till när något behöver din uppmärksamhet.',
  featuresTitle: 'Allt som betyder något, på en skärm',
  featuresLead: 'Siffror i realtid, apparna bakom dem och en notis när det gäller.',
  features: [
    {
      title: 'Processor och minne i realtid',
      text: 'Processor uppdelad i användare och system, minne uppdelat i app, fast och komprimerat, plus minnestryck och växling.',
    },
    {
      title: 'Disk och nätverk',
      text: 'Läsning och skrivning på disk samt hämtning och sändning i nätverket, uppdaterat varannan sekund (2 s).',
    },
    { title: 'Batterihälsa', text: 'Laddning, laddningsstatus, antal cykler och batterihälsa på ett kort.' },
    { title: 'Temperaturläge', text: 'Normal, varm eller het med en blick, med en notis när din Mac går varm.' },
    {
      title: 'Tyngsta apparna',
      text: 'Apparna som använder mest processor, minne eller disk. Gratis visar de 3 främsta; Pro visar alla och låter dig avsluta dem.',
      pro: true,
    },
    {
      title: 'Widget i menyraden och notiser',
      text: 'Ledigt utrymme, processor, minne eller batteri bredvid klockan, plus notiser om lite minne, en app som belastar processorn, en varm Mac och en nästan full disk.',
    },
  ],
  stepsTitle: 'Ta reda på varför din Mac är långsam i tre steg',
  steps: [
    { title: 'Öppna Monitor (övervakning)', text: 'Eller klicka på symbolen i menyraden för snabbvyn.' },
    {
      title: 'Hitta orsaken',
      text: 'Högt minnestryck, en upptagen processor eller en varm Mac, och appen bakom det.',
    },
    {
      title: 'Åtgärda',
      text: 'Avsluta appen, frigör diskutrymme för växling eller ta bort startobjekt du inte behöver.',
    },
  ],
  compareTitle: 'Systemövervakning: MacDiskCleaner jämfört med andra Mac-appar',
  compareLead: 'En ärlig titt på apparna som jämförs oftast.',
  rows: [
    {
      label: 'Pris',
      values: ['Gratisversion + Pro för $12.99 en gång', 'Prenumeration (från ca $39.95/år)', 'Gratis', '$9.99 en gång'],
    },
    { label: 'Minnestryck i realtid', values: [true, true, false, false] },
    { label: 'Appar som använder mest minne', values: [true, true, false, false] },
    { label: 'Notiser vid lite minne', values: [true, true, false, false] },
    { label: 'Ingen prenumeration', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Finns det en gratis systemövervakning för Mac?',
      a: 'Ja. MacDiskCleaners övervakning, widget i menyraden och smarta notiser är gratis. Pro ($12.99 en gång) lägger till 15 minuters historik, alla appar i listan och att avsluta appar från övervakningen.',
    },
    {
      q: 'Hur kontrollerar jag batterihälsan på en Mac?',
      a: 'Öppna Systeminställningar → Batteri och klicka på infoknappen bredvid Batterihälsa, eller öppna Monitor (övervakning) i MacDiskCleaner för att se laddning, antal cykler och hälsa tillsammans.',
    },
    {
      q: 'Hur ser jag processor och minne i menyraden?',
      a: 'Slå på widgeten i MacDiskCleaners Settings ▸ Alerts & Menu Bar (Inställningar → Notiser och menyrad) och välj ledigt utrymme, processor, minne eller batteri bredvid symbolen.',
    },
    {
      q: 'Varför går min Mac varm?',
      a: 'Oftast håller en app processorn upptagen: en webbläsarflik, en videoexport eller ett hjälpprogram som hängt sig. Övervakningen visar den tyngsta appen. Avsluta eller starta om den så svalnar datorn normalt.',
    },
    {
      q: 'Gör övervakningen min Mac långsam?',
      a: 'Nej. Den läser systemets räknare varannan sekund (2 s), vilket använder en försvinnande liten del av processorn.',
    },
  ],
  related: [
    { href: '/blog/see-ram-usage-mac-menu-bar', label: 'Se RAM-användning i menyraden' },
    { href: '/blog/find-app-slowing-down-mac', label: 'Vilken app gör min Mac långsam?' },
    { href: '/blog/what-is-draining-battery-mac', label: 'Vad drar batteri på min MacBook?' },
    { href: '/blog/activity-monitor-alternative-mac', label: 'Alternativ till Aktivitetskontroll' },
    { href: '/blog/mac-menu-bar-system-monitor', label: 'Guide till systemövervakning i menyraden' },
    { href: '/mac-memory-cleaner', label: 'Rensa minne på Mac' },
    { href: '/blog/speed-up-mac', label: 'Så gör du en långsam Mac snabbare' },
    { href: '/blog/how-to-free-up-memory-on-mac', label: 'Så frigör du minne på Mac' },
  ],
  ctaTitle: 'Få veta varför din Mac blir långsam',
  ctaText: 'Hämta gratis och slå på widgeten i menyraden. Inget konto behövs.',
}
