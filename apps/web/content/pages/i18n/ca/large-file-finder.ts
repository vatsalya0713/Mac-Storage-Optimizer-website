import type { ToolCopy } from '@/content/pages/tools/types'

export const largeFileFinderCopy: ToolCopy = {
  metaTitle: "Cercador d'arxius grans per al Mac | MacDiskCleaner",
  metaDescription: "Troba en segons els arxius més grans del Mac: filtra per 100 MB, 500 MB, 1 GB o 5 GB, mira els antics i trasllada'ls a la paperera amb seguretat.",
  keywords: [
    'arxius grans mac',
    'trobar arxius grans mac',
    'com trobar arxius grans al mac',
    'arxius més grans del mac',
    'cercar arxius per mida mac',
    'eliminar arxius grans mac',
    'arxius antics mac',
  ],
  breadcrumb: "Cercador d'arxius grans",
  h1: 'Troba els arxius més grans',
  h1Accent: 'amagats al Mac.',
  lead: 'El que més omple un Mac són vídeos antics, imatges de disc, arxius comprimits i descàrregues oblidades. MacDiskCleaner llista tots els arxius grans per mida i els que no has obert en mesos, perquè alliberis gigabytes en pocs clics.',
  heroPoints: ['Anàlisi gratuïta', 'Filtres de mida fins a 5 GB', "Cercador d'arxius antics", 'Eliminació amb la paperera'],
  imageAlt: "El cercador d'arxius grans de MacDiskCleaner llista els arxius més grans del Mac per mida",
  whatIsTitle: "Què és un cercador d'arxius grans?",
  whatIsText: "Un cercador d'arxius grans analitza el Mac i llista els arxius que superen una mida triada, els més grans primer, amb la ubicació. Com que uns quants arxius grans solen ocupar més que milers de petits, és la manera més ràpida d'alliberar espai.",
  featuresTitle: 'Arxius grans en segons',
  featuresLead: 'Mira primer els arxius que val la pena eliminar.',
  features: [
    {
      title: 'Filtres de mida',
      text: 'Mostra els arxius de més de 100 MB, 500 MB, 1 GB o 5 GB, els més grans primer.',
    },
    { title: 'Arxius antics', text: 'Arxius que fa temps que no obres, de 30 dies a 1 any, tu tries.' },
    {
      title: 'Cerca amb paraules normals',
      text: "Escriu “vídeos de més de 2 GB” o “zip de més d’un any” i obtén la llista a l'instant.",
    },
    {
      title: 'Mapa Space Lens',
      text: "Mira on són els arxius grans dins les carpetes, en un mapa de colors segons l'espai que ocupen.",
    },
    { title: 'Obre o mostra', text: "Obre un arxiu o mostra'l al Finder abans de decidir eliminar-lo." },
    {
      title: 'Primer a la paperera',
      text: 'Els arxius eliminats van a la paperera, així que ho pots recuperar tot fins que la buidis.',
    },
  ],
  stepsTitle: 'Troba i elimina arxius grans en tres passos',
  steps: [
    { title: 'Analitza', text: "Analitza la carpeta d'inici o les carpetes que triïs." },
    {
      title: 'Filtra',
      text: 'Tria una mida per veure primer els arxius més grans o passa a Old Files (arxius antics).',
    },
    { title: 'Elimina', text: "Trasllada a la paperera el que no necessites i recupera l'espai." },
  ],
  compareTitle: 'MacDiskCleaner i altres maneres de trobar arxius grans',
  compareLead: 'Com troben els arxius grans les apps que més es comparen.',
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
    { label: "Cercador d'arxius grans i antics", values: [true, true, false, 'Manualment, amb el mapa'] },
    { label: 'Mapa visual de carpetes', values: [true, true, false, true] },
    { label: "Cercador d'arxius duplicats", values: [true, true, false, false] },
    { label: 'Neteja de brossa i memòria cau', values: [true, true, true, false] },
    {
      label: 'Opció gratuïta',
      values: [
        'Anàlisi completa + 2 GB de neteja, sense límit de temps',
        'Prova de 7 dies',
        'Totalment gratuït',
        'La prova analitza, però no elimina',
      ],
    },
  ],
  faq: [
    {
      q: 'Com trobo arxius grans al Mac?',
      a: "Al Finder, prem ⌘F, tria Tipus → Altres… → Mida de l'arxiu i indica “és més gran que” 1 GB. També pots revisar els arxius grans a Configuració del Sistema → General → Emmagatzematge → Documents. MacDiskCleaner llista tots els arxius grans del Mac en un sol lloc, els més grans primer.",
    },
    {
      q: 'Quins arxius grans es poden eliminar amb seguretat?',
      a: "Normalment són segurs: instal·ladors antics (.dmg, .pkg), arxius comprimits ja descomprimits, vídeos descarregats que ja has vist i còpies antigues de l'iPhone. Evita els arxius de les carpetes del sistema i de dins dels paquets d'apps; MacDiskCleaner te'ls bloqueja.",
    },
    {
      q: "El cercador d'arxius grans és gratuït?",
      a: "Sí, trobar-los és gratuït. Analitzar i veure els arxius grans i antics és gratuït, sense límit de temps. Traslladar arxius grans a la paperera des d'aquesta llista forma part de Pro ($12.99 una vegada); els arxius antics compten dins dels 2 GB de neteja gratuïta.",
    },
    {
      q: "Puc desfer l'eliminació d'un arxiu gran?",
      a: "Sí. MacDiskCleaner trasllada els arxius a la paperera. Fes servir Put Back (torna'l al lloc) a la pantalla Recently Deleted o Treu de la paperera al Finder, mentre no la buidis.",
    },
    {
      q: 'Per què no veig algunes carpetes?',
      a: "El macOS protegeix algunes carpetes fins que dones l'accés complet al disc. Permet-lo a Configuració del Sistema → Privacitat i seguretat → Accés complet al disc perquè s'incloguin Escriptori, Documents i Descàrregues.",
    },
  ],
  related: [
    { href: '/blog/find-delete-large-files-mac', label: 'Com trobar i eliminar arxius grans al Mac' },
    { href: '/disk-space-analyzer-mac', label: "Analitzador d'espai del disc per al Mac" },
    { href: '/duplicate-file-finder-mac', label: 'Cercador de duplicats per al Mac' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Mac gairebé sense espai? Com solucionar-ho' },
  ],
  ctaTitle: 'Troba els teus arxius més grans',
  ctaText: "Descarrega'l gratis i mira en segons els arxius més grans del Mac.",
}
