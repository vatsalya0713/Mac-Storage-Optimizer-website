import type { ToolCopy } from '@/content/pages/tools/types'

export const duplicateFinderCopy: ToolCopy = {
  metaTitle: 'Cercador de duplicats per al Mac: elimina còpies | MacDiskCleaner',
  metaDescription: 'Troba arxius duplicats al Mac comparant el contingut, no només els noms. Sempre queda una còpia i les sobreres van a la paperera. Anàlisi gratuïta.',
  keywords: [
    'arxius duplicats mac',
    'trobar arxius duplicats mac',
    'com trobar duplicats al mac',
    'eliminar arxius duplicats mac',
    'cercador de duplicats mac gratis',
    'eliminar duplicats mac',
    'fotos duplicades mac',
  ],
  breadcrumb: "Cercador d'arxius duplicats",
  h1: 'Troba duplicats al Mac',
  h1Accent: "i conserva'n una còpia.",
  lead: 'MacDiskCleaner compara el contingut per trobar còpies exactes a qualsevol lloc del Mac (descàrregues, documents, fotos, vídeos i arxius comprimits) i conserva la millor, de manera que només elimines les sobreres.',
  heroPoints: ['Comparació de contingut', 'Sempre queda una còpia', 'Anàlisi gratuïta', 'Eliminació amb la paperera'],
  imageAlt: 'El cercador de duplicats de MacDiskCleaner agrupa arxius iguals amb la còpia que es conserva marcada',
  whatIsTitle: "Què és un cercador d'arxius duplicats?",
  whatIsText: 'Un cercador de duplicats busca arxius amb exactament el mateix contingut, encara que tinguin noms o carpetes diferents, i els agrupa perquè puguis eliminar les còpies sobreres. Comparar el contingut, i no només el nom o la mida, vol dir que dos arxius diferents no es tracten mai com a iguals.',
  featuresTitle: 'Duplicats, tractats amb cura',
  featuresLead: 'Fet per protegir la còpia que necessites.',
  features: [
    {
      title: 'Compara el contingut',
      text: 'Els arxius es comparen amb una empremta digital del contingut, així que arxius diferents amb el mateix nom no es marquen mai.',
    },
    {
      title: 'Conserva la còpia correcta',
      text: 'En cada grup hi ha una còpia marcada com a Keep (conserva) que no es pot seleccionar, així que no ho pots eliminar tot per accident.',
    },
    {
      title: 'Mira quant guanyes',
      text: 'Cada grup mostra quant espai recuperes en eliminar les còpies sobreres, i així saps on val la pena.',
    },
    {
      title: "Qualsevol tipus d'arxiu",
      text: 'Fotos, vídeos, música, PDF, instal·ladors i arxius comprimits, a qualsevol lloc de les carpetes analitzades.',
    },
    { title: 'Obre o mostra', text: 'Obre qualsevol còpia o mostra-la al Finder abans de decidir.' },
    {
      title: 'Primer a la paperera',
      text: 'Les còpies sobreres van a la paperera, així que ho pots recuperar tot fins que la buidis.',
    },
  ],
  stepsTitle: 'Elimina duplicats en tres passos',
  steps: [
    { title: 'Analitza', text: "Analitza la carpeta d'inici o tria les carpetes que vols comprovar." },
    { title: 'Revisa els grups', text: 'Cada grup mostra totes les còpies, on són i quina es conserva.' },
    { title: 'Elimina les sobreres', text: "Trasllada les còpies sobreres a la paperera i recupera l'espai." },
  ],
  compareTitle: 'MacDiskCleaner i altres cercadors de duplicats',
  compareLead: 'Com tracten els duplicats les apps que més es comparen.',
  rows: [
    {
      label: 'Preu',
      values: [
        'Versió gratuïta + Pro $12.99 una vegada',
        "Subscripció (des d'uns $39.95 l'any)",
        'Gratuït',
        '$9.99 una vegada',
      ],
    },
    {
      label: 'Opció gratuïta',
      values: [
        'Anàlisi completa + 2 GB de neteja, sense límit de temps',
        'Prova de 7 dies',
        'Totalment gratuït',
        'La prova analitza, però no elimina',
      ],
    },
    { label: "Cercador d'arxius duplicats", values: [true, true, false, false] },
    { label: "Cercador d'arxius grans i antics", values: [true, true, false, 'Manualment, amb el mapa'] },
    { label: 'Neteja de brossa i memòria cau', values: [true, true, true, false] },
    { label: 'Neteja per a desenvolupadors (Xcode, node_modules…)', values: [true, 'Parcial', false, false] },
  ],
  faq: [
    {
      q: 'Com trobo arxius duplicats al Mac?',
      a: "El macOS no té un cercador d'arxius duplicats integrat (Fotos només fusiona els de la seva fototeca). El més ràpid és un cercador com MacDiskCleaner, que compara el contingut dels arxius de les carpetes que triïs i agrupa les còpies.",
    },
    {
      q: 'És segur eliminar arxius duplicats?',
      a: 'Sí, si en queda una còpia i els arxius són realment iguals. MacDiskCleaner només agrupa arxius amb el mateix contingut, sempre en deixa una còpia i trasllada les altres a la paperera perquè les puguis recuperar.',
    },
    {
      q: 'Hi ha un cercador de duplicats gratuït per al Mac?',
      a: 'Sí. MacDiskCleaner troba duplicats gratis, sense límit de temps, i en pots eliminar gratis fins a 2 GB en total. Pro ($12.99 una vegada) treu el límit.',
    },
    {
      q: 'Troba fotos duplicades?',
      a: "Troba imatges i vídeos idèntics a les teves carpetes. Per a les fotos de l'app Fotos, fes servir el seu àlbum Duplicats, que les fusiona amb seguretat dins la fototeca.",
    },
    {
      q: 'Quina còpia es conserva?',
      a: "MacDiskCleaner et proposa quina conservar, normalment la que és al lloc més adequat, per exemple a Documents i no a Descàrregues, i tu tries quines de les altres se'n van.",
    },
    {
      q: 'Dos arxius amb el mateix nom compten com a duplicats?',
      a: "No. Dos arxius només s'agrupen si el contingut és igual. Els que tenen el mateix nom però un contingut diferent no es toquen.",
    },
  ],
  related: [
    { href: '/blog/find-duplicate-files-mac', label: 'Com trobar arxius duplicats al MacBook' },
    { href: '/blog/duplicate-photos-mac', label: 'Com eliminar fotos duplicades al Mac' },
    { href: '/large-file-finder-mac', label: 'Trobar arxius grans al Mac' },
    { href: '/disk-space-analyzer-mac', label: "Analitzador d'espai del disc per al Mac" },
    { href: '/mac-cleaner', label: 'App de neteja per al Mac' },
  ],
  ctaTitle: 'Troba les còpies que no necessites',
  ctaText: "Descarrega'l gratis, analitza el Mac i mira quant espai ocupen els duplicats.",
}
