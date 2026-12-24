import type { ToolCopy } from '@/content/pages/tools/types'

export const duplicateFinderCopy: ToolCopy = {
  metaTitle: 'Localizador de arquivos duplicados para Mac | MacDiskCleaner',
  metaDescription: 'Encontre arquivos duplicados no Mac comparando o conteúdo, não só os nomes. Uma cópia é sempre mantida; o resto vai para o Lixo. Análise grátis.',
  keywords: [
    'localizador de arquivos duplicados mac',
    'encontrar arquivos duplicados mac',
    'remover arquivos duplicados mac',
    'apagar arquivos duplicados mac',
    'localizar duplicados mac grátis',
    'limpar duplicados mac',
    'fotos e arquivos duplicados mac',
  ],
  breadcrumb: 'Localizador de arquivos duplicados',
  h1: 'Encontre arquivos duplicados no Mac',
  h1Accent: 'e fique com uma só cópia.',
  lead: 'O MacDiskCleaner compara o conteúdo dos arquivos para achar cópias exatas em qualquer lugar do Mac (downloads, documentos, fotos, vídeos e arquivos compactados) e já deixa definida a melhor cópia para manter, então você só remove as extras.',
  heroPoints: ['Comparação pelo conteúdo', 'Uma cópia sempre mantida', 'Análise grátis', 'Primeiro para o Lixo'],
  imageAlt: 'Localizador de duplicados do MacDiskCleaner agrupando arquivos idênticos, com a cópia a manter marcada',
  whatIsTitle: 'O que é um localizador de arquivos duplicados?',
  whatIsText: 'É um app que procura arquivos com exatamente o mesmo conteúdo, mesmo com nomes ou pastas diferentes, e os agrupa para você apagar as cópias extras. Como compara o conteúdo, e não só o nome ou o tamanho, dois arquivos diferentes nunca são tratados como iguais.',
  featuresTitle: 'Duplicados, tratados com cuidado',
  featuresLead: 'Feito para proteger a cópia de que você realmente precisa.',
  features: [
    {
      title: 'Comparação do conteúdo',
      text: 'Os arquivos são comparados por uma impressão digital do conteúdo, então arquivos diferentes com o mesmo nome nunca são marcados.',
    },
    {
      title: 'Mantenha a cópia certa',
      text: 'Em cada grupo, uma cópia é marcada como “Keep” (manter) e não pode ser selecionada, então você não apaga todas por engano.',
    },
    {
      title: 'Veja quanto você recupera',
      text: 'Cada grupo mostra quanto espaço é liberado ao remover as cópias extras, para você saber onde vale a pena.',
    },
    {
      title: 'Qualquer tipo de arquivo',
      text: 'Fotos, vídeos, músicas, PDFs, instaladores e arquivos compactados, em qualquer lugar das pastas analisadas.',
    },
    { title: 'Abrir ou mostrar', text: 'Abra qualquer cópia ou mostre-a no Finder antes de decidir.' },
    {
      title: 'Primeiro o Lixo',
      text: 'As cópias extras vão para o Lixo e podem ser colocadas de volta até você esvaziá-lo.',
    },
  ],
  stepsTitle: 'Remova arquivos duplicados em três passos',
  steps: [
    { title: 'Analise', text: 'Analise sua Pasta Pessoal ou escolha as pastas a verificar.' },
    { title: 'Revise os grupos', text: 'Cada grupo mostra todas as cópias, o local delas e qual será mantida.' },
    { title: 'Remova as extras', text: 'Mova as cópias extras para o Lixo e recupere o espaço.' },
  ],
  compareTitle: 'MacDiskCleaner x outros localizadores de duplicados',
  compareLead: 'Como os apps mais comparados lidam com duplicados.',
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
    {
      label: 'Opção grátis',
      values: [
        'Análise completa + 2 GB de limpeza, sem prazo',
        'Teste de 7 dias',
        'Totalmente grátis',
        'O teste analisa, mas não apaga',
      ],
    },
    { label: 'Localizador de duplicados', values: [true, true, false, false] },
    { label: 'Localizador de arquivos grandes e antigos', values: [true, true, false, 'Manualmente, pelo mapa'] },
    { label: 'Limpeza de lixo e cache', values: [true, true, true, false] },
    { label: 'Limpeza de desenvolvimento (Xcode, node_modules…)', values: [true, 'Em parte', false, false] },
  ],
  faq: [
    {
      q: 'Como encontro arquivos duplicados no Mac?',
      a: 'O macOS não tem um localizador integrado de arquivos duplicados (o Fotos só combina fotos duplicadas dentro da própria fototeca). O jeito mais rápido é usar um app como o MacDiskCleaner, que compara o conteúdo dos arquivos nas pastas escolhidas e agrupa as cópias.',
    },
    {
      q: 'É seguro apagar arquivos duplicados?',
      a: 'Sim, desde que uma cópia seja mantida e os arquivos sejam mesmo idênticos. O MacDiskCleaner só agrupa arquivos com o mesmo conteúdo, sempre mantém uma cópia e move as outras para o Lixo, de onde podem voltar.',
    },
    {
      q: 'Existe um localizador de duplicados grátis para Mac?',
      a: 'Sim. O MacDiskCleaner encontra duplicados de graça, sem limite de tempo, e você pode remover até 2 GB no total sem pagar. O Pro ($12.99 uma vez) tira esse limite.',
    },
    {
      q: 'Ele encontra fotos duplicadas?',
      a: 'Ele encontra arquivos de imagem e vídeo idênticos nas suas pastas. Para fotos guardadas no app Fotos, use o álbum de duplicados do próprio Fotos, que as combina com segurança dentro da fototeca.',
    },
    {
      q: 'Qual cópia é mantida?',
      a: 'O MacDiskCleaner sugere a cópia a manter, em geral a que está no local mais lógico, como Documentos em vez de Downloads, e você escolhe quais das outras remover.',
    },
    {
      q: 'Arquivos com o mesmo nome contam como duplicados?',
      a: 'Não. Dois arquivos só são agrupados se o conteúdo for idêntico. Arquivos com o mesmo nome e conteúdo diferente não são tocados.',
    },
  ],
  related: [
    { href: '/blog/find-duplicate-files-mac', label: 'Como encontrar arquivos duplicados no MacBook' },
    { href: '/blog/duplicate-photos-mac', label: 'Como remover fotos duplicadas no Mac' },
    { href: '/large-file-finder-mac', label: 'Encontrar arquivos grandes no Mac' },
    { href: '/disk-space-analyzer-mac', label: 'Analisador de espaço em disco para Mac' },
    { href: '/mac-cleaner', label: 'App limpador de Mac' },
  ],
  ctaTitle: 'Encontre as cópias de que você não precisa',
  ctaText: 'Baixe grátis, analise o Mac e veja quanto espaço os duplicados ocupam.',
}
