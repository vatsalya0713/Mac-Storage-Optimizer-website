import type { ToolCopy } from '@/content/pages/tools/types'

export const macUninstallerCopy: ToolCopy = {
  metaTitle: 'Desinstalador para Mac: remova apps e arquivos restantes | MacDiskCleaner',
  metaDescription: 'Desinstale apps do Mac por completo: o MacDiskCleaner encontra caches, preferências, contêineres e arquivos de suporte que um app deixa e remove tudo junto.',
  keywords: [
    'desinstalador mac',
    'desinstalar apps mac completamente',
    'desinstalador de aplicativos mac',
    'remover restos de apps mac',
    'como desinstalar completamente um app no mac',
    'apagar application support mac',
    'remover aplicativos mac',
  ],
  breadcrumb: 'Desinstalador para Mac',
  h1: 'Desinstale apps do Mac',
  h1Accent: 'e tudo o que eles deixam para trás.',
  lead: 'Arrastar um app para o Lixo deixa caches, preferências e arquivos de suporte no Mac. O MacDiskCleaner encontra esses restos, mostra cada um com o tamanho e os remove junto com o app.',
  heroPoints: [
    'Encontra os arquivos restantes',
    'Mostra cada arquivo antes',
    'Primeiro para o Lixo',
    'Apple Silicon e Intel',
  ],
  imageAlt: 'Desinstalador do MacDiskCleaner mostrando um app com versão, data da última abertura e arquivos restantes agrupados em Application Support, Caches, Preferences e Logs',
  whatIsTitle: 'O que é um desinstalador para Mac?',
  whatIsText: 'É um app que remove outro app junto com os arquivos que ele criou fora do próprio pacote: em Application Support, Caches, Preferences, Containers, Group Containers e Logs. Arrastar um app para o Lixo remove só o app, então esses restos podem somar gigabytes com o tempo.',
  featuresTitle: 'Uma desinstalação limpa, arquivo por arquivo',
  featuresLead: 'Veja quanto um app realmente ocupa antes de removê-lo.',
  features: [
    {
      title: 'Tamanho completo do app',
      text: 'Cada app mostra o total “app + dados”, para você saber quanto vai recuperar de fato.',
    },
    {
      title: 'Localizador de restos',
      text: 'Arquivos em Application Support, Caches, Preferences, Containers, Group Containers e Logs, associados pelo nome do app e pelo identificador do pacote.',
    },
    {
      title: 'Escolha o que sai',
      text: 'Os restos são agrupados por tipo, com local e tamanho. Desmarque o que quiser manter, ou remova só os restos para redefinir um app.',
    },
    {
      title: 'Encontre apps que você não usa',
      text: 'Filtre por “Unused” (não abertos há 90 dias) ou “Large” (1 GB ou mais), ordene por nome ou tamanho e veja quando cada app foi aberto pela última vez.',
    },
    {
      title: 'Primeiro o Lixo',
      text: 'O app e seus arquivos vão para o Lixo e podem ser colocados de volta até você esvaziá-lo.',
    },
    {
      title: 'Apps da Apple protegidos',
      text: 'Os apps integrados da Apple não aparecem na lista, então não podem ser removidos por engano. Cada arquivo também passa pela mesma verificação de segurança do resto do app.',
    },
  ],
  stepsTitle: 'Desinstale um app por completo em três passos',
  steps: [
    {
      title: 'Escolha o app',
      text: 'Abra o “Uninstaller” (desinstalador) e escolha um app. Use “Unused”, “Large” ou o campo de busca para achar os que vale a pena remover.',
    },
    {
      title: 'Revise os restos',
      text: 'Veja a versão do app, o local, a data da última abertura e cada arquivo de suporte, cache e preferência que ele guarda, agrupados por tipo.',
    },
    {
      title: 'Desinstale',
      text: 'Clique em “Uninstall…” (desinstalar) e confirme. O app e os arquivos selecionados vão juntos para o Lixo.',
    },
  ],
  compareTitle: 'MacDiskCleaner x outras formas de desinstalar',
  compareLead: 'Como os apps mais comparados lidam com a desinstalação.',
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
    { label: 'Desinstalador de apps (remove restos)', values: ['Pro', true, false, false] },
    { label: 'Mostra cada resto antes de remover', values: [true, true, false, false] },
    { label: 'Limpeza de lixo e cache', values: [true, true, true, false] },
    { label: 'Localizador de duplicados', values: [true, true, false, false] },
    { label: 'Verificação de malware', values: [false, true, false, false] },
  ],
  faq: [
    {
      q: 'Como desinstalo um app por completo no Mac?',
      a: 'Encerre o app, arraste-o de Aplicativos para o Lixo e depois remova os restos de ~/Library: Application Support, Caches, Preferences, Containers, Group Containers e Logs. O desinstalador do MacDiskCleaner encontra esses arquivos para você e os remove com o app em um só passo.',
    },
    {
      q: 'Arrastar um app para o Lixo o desinstala?',
      a: 'Isso remove o app, mas não os arquivos que ele criou na sua pasta Biblioteca. Caches, preferências e arquivos de suporte ficam no Mac até você apagá-los.',
    },
    {
      q: 'O desinstalador é grátis?',
      a: 'O desinstalador faz parte do Pro ($12.99 uma vez). Na versão grátis, o painel ainda mostra quantos apps você tem e quanto espaço eles ocupam junto com os dados.',
    },
    {
      q: 'Posso desinstalar os apps integrados da Apple?',
      a: 'Não. Apps que fazem parte do macOS, como o Safari, são protegidos pelo sistema, e o MacDiskCleaner não os remove.',
    },
    {
      q: 'Quais apps o desinstalador encontra?',
      a: 'Os apps da pasta Aplicativos e da sua pasta Aplicativos pessoal, incluindo os que estão uma pasta abaixo. Os apps da própria Apple são ignorados, e o MacDiskCleaner não pode desinstalar a si mesmo enquanto está aberto.',
    },
    {
      q: 'Posso redefinir um app sem desinstalá-lo?',
      a: 'Sim. Desmarque o próprio app, deixe os restos selecionados e clique em “Remove Selected…” (remover selecionados). O app continua instalado e começa do zero, como na primeira abertura.',
    },
    {
      q: 'E se eu remover algo por engano?',
      a: 'Tudo vai primeiro para o Lixo. Abra o Lixo no Finder, selecione os itens e escolha Colocar de Volta.',
    },
    {
      q: 'É seguro apagar os arquivos restantes?',
      a: 'De um app que você já removeu, sim: são os caches, ajustes e dados dele. Se você talvez reinstale o app e quer manter os ajustes, desmarque as pastas Preferences e Application Support antes de desinstalar.',
    },
  ],
  related: [
    { href: '/blog/how-to-delete-files-mac-wont-delete', label: 'Arquivos que não são apagados no Mac' },
    { href: '/blog/how-to-uninstall-apps-on-mac', label: 'Como desinstalar apps no Mac' },
    { href: '/mac-cleaner', label: 'App limpador de Mac' },
    { href: '/mac-optimizer', label: 'Otimizador de armazenamento para Mac' },
  ],
  ctaTitle: 'Remova apps por completo',
  ctaText: 'Baixe grátis e veja quanto espaço cada app e seus restos realmente ocupam.',
}
