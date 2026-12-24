import type { ToolCopy } from '@/content/pages/tools/types'

export const largeFileFinderCopy: ToolCopy = {
  metaTitle: 'Localizador de arquivos grandes para Mac | MacDiskCleaner',
  metaDescription: 'Encontre os maiores arquivos do Mac em segundos: filtre por 100 MB, 500 MB, 1 GB ou 5 GB, ache arquivos antigos que você nunca abre e mova-os para o Lixo.',
  keywords: [
    'localizador de arquivos grandes mac',
    'encontrar arquivos grandes mac',
    'achar arquivos grandes no mac',
    'maiores arquivos do mac',
    'buscar arquivos por tamanho mac',
    'apagar arquivos grandes mac',
    'arquivos antigos mac',
  ],
  breadcrumb: 'Localizador de arquivos grandes',
  h1: 'Encontre os maiores arquivos',
  h1Accent: 'escondidos no seu Mac.',
  lead: 'Vídeos antigos, imagens de disco, arquivos compactados e downloads esquecidos são o que costuma encher um Mac. O MacDiskCleaner lista todos os arquivos grandes por tamanho, e os que você não abre há meses, para liberar gigabytes em poucos cliques.',
  heroPoints: ['Análise grátis', 'Filtros de tamanho até 5 GB', 'Localizador de arquivos antigos', 'Primeiro para o Lixo'],
  imageAlt: 'Localizador de arquivos grandes do MacDiskCleaner listando os maiores arquivos de um Mac por tamanho',
  whatIsTitle: 'O que é um localizador de arquivos grandes?',
  whatIsText: 'É um app que analisa o Mac e lista os arquivos acima do tamanho que você escolher, do maior para o menor, com o local de cada um. Como poucos arquivos grandes costumam ocupar mais espaço que milhares de pequenos, é o jeito mais rápido de liberar armazenamento.',
  featuresTitle: 'Arquivos grandes, encontrados em segundos',
  featuresLead: 'Veja primeiro os arquivos que vale a pena remover.',
  features: [
    {
      title: 'Filtros de tamanho',
      text: 'Mostre arquivos com mais de 100 MB, 500 MB, 1 GB ou 5 GB, do maior para o menor.',
    },
    {
      title: 'Arquivos antigos',
      text: 'Arquivos que você não abre há muito tempo, de 30 dias a 1 ano: você escolhe.',
    },
    {
      title: 'Busca em palavras comuns',
      text: 'Digite “vídeos com mais de 2 GB” ou “zips com mais de um ano” e veja a lista na hora.',
    },
    {
      title: 'Mapa do Space Lens',
      text: 'Veja em que pastas estão os arquivos grandes em um mapa colorido pelo espaço usado.',
    },
    { title: 'Abrir ou mostrar', text: 'Abra um arquivo ou mostre-o no Finder antes de decidir removê-lo.' },
    {
      title: 'Primeiro o Lixo',
      text: 'Os arquivos removidos vão para o Lixo e podem ser colocados de volta até você esvaziá-lo.',
    },
  ],
  stepsTitle: 'Encontre e remova arquivos grandes em três passos',
  steps: [
    { title: 'Analise', text: 'Analise sua Pasta Pessoal ou uma pasta que você escolher.' },
    {
      title: 'Filtre',
      text: 'Escolha um tamanho e veja os maiores primeiro, ou mude para “Old Files” (arquivos antigos).',
    },
    { title: 'Remova', text: 'Mova o que não precisa para o Lixo e recupere o espaço.' },
  ],
  compareTitle: 'MacDiskCleaner x outras formas de encontrar arquivos grandes',
  compareLead: 'Como os apps mais comparados encontram arquivos grandes.',
  rows: [
    {
      label: 'Preço',
      values: [
        'Versão grátis + Pro por $12.99, uma vez',
        'Assinatura (a partir de cerca de $39.95/ano)',
        'Grátis',
        '$9.99, uma vez',
      ],
    },
    { label: 'Localizador de arquivos grandes e antigos', values: [true, true, false, 'Manualmente, pelo mapa'] },
    { label: 'Mapa visual das pastas', values: [true, true, false, true] },
    { label: 'Localizador de duplicados', values: [true, true, false, false] },
    { label: 'Limpeza de lixo e cache', values: [true, true, true, false] },
    {
      label: 'Opção grátis',
      values: [
        'Análise completa + 2 GB de limpeza, sem prazo',
        'Teste de 7 dias',
        'Totalmente grátis',
        'O teste analisa, mas não apaga',
      ],
    },
  ],
  faq: [
    {
      q: 'Como encontro arquivos grandes no meu Mac?',
      a: 'No Finder, pressione ⌘F, escolha Tipo → Outro → Tamanho do Arquivo e defina um valor maior que 1 GB. Em Ajustes do Sistema → Geral → Armazenamento → Documentos também dá para ver arquivos grandes. O MacDiskCleaner lista em um só lugar todos os arquivos grandes do Mac, do maior para o menor.',
    },
    {
      q: 'Quais arquivos grandes são seguros para apagar?',
      a: 'Instaladores antigos (.dmg, .pkg), arquivos compactados que você já extraiu, vídeos baixados já assistidos e backups antigos de iPhone costumam ser seguros. Evite arquivos dentro de pastas do sistema e de apps: o MacDiskCleaner os bloqueia para você.',
    },
    {
      q: 'O localizador de arquivos grandes é grátis?',
      a: 'Sim, encontrar é grátis. Analisar e listar arquivos grandes e antigos não custa nada e não tem limite de tempo. Mover arquivos grandes para o Lixo pela lista faz parte do Pro ($12.99 uma vez); arquivos antigos contam na limpeza grátis de 2 GB.',
    },
    {
      q: 'Posso desfazer a exclusão de um arquivo grande?',
      a: 'Sim. O MacDiskCleaner move os arquivos para o Lixo. Restaure-os na tela “Recently Deleted” (apagados recentemente) ou no Lixo do Finder enquanto não esvaziá-lo.',
    },
    {
      q: 'Por que não vejo algumas pastas?',
      a: 'O macOS protege algumas pastas até você permitir o Acesso Total ao Disco. Conceda-o em Ajustes do Sistema → Privacidade e Segurança → Acesso Total ao Disco para incluir Mesa, Documentos e Downloads.',
    },
  ],
  related: [
    { href: '/blog/find-delete-large-files-mac', label: 'Como encontrar e apagar arquivos grandes no Mac' },
    { href: '/disk-space-analyzer-mac', label: 'Analisador de espaço em disco para Mac' },
    { href: '/duplicate-file-finder-mac', label: 'Localizador de arquivos duplicados para Mac' },
    {
      href: '/blog/mac-running-out-of-storage-fix-guide',
      label: 'Mac sem espaço de armazenamento? Como resolver',
    },
  ],
  ctaTitle: 'Encontre seus maiores arquivos',
  ctaText: 'Baixe grátis e veja os maiores arquivos do Mac em segundos.',
}
