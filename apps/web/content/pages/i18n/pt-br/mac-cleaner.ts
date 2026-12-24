import type { MacCleanerCopy } from '@/content/pages/mac-cleaner'

export const macCleanerCopy: MacCleanerCopy = {
  metaTitle: 'Limpador de Mac — Libere espaço com segurança no macOS | MacDiskCleaner',
  metaDescription: 'Um limpador de Mac que mostra o que remove: lixo, caches, duplicados, arquivos grandes e restos de apps. Análise grátis, $12.99 uma vez, sem assinatura.',
  keywords: [
    'limpador de mac',
    'app para limpar mac',
    'melhor limpador de mac',
    'melhor programa para limpar mac',
    'programa para limpar mac',
    'limpar mac',
    'limpador de mac download',
    'limpador de mac seguro',
    'limpar macbook',
    'remover arquivos inúteis mac',
  ],
  breadcrumb: 'Limpeza do Mac',
  h1: 'O limpador de Mac que',
  h1Accent: 'mostra o que remove.',
  lead: 'O MacDiskCleaner encontra arquivos inúteis, caches, duplicados, arquivos grandes e restos de apps que lotam o Mac, e deixa você conferir cada item antes de ele ir para o Lixo.',
  heroPoints: ['Análise grátis', 'Sem assinatura', 'Primeiro no Lixo', 'Apple Silicon e Intel'],
  heroImageAlt: 'App MacDiskCleaner mostrando o uso do armazenamento e o espaço que pode ser liberado',
  whatIsTitle: 'O que é um limpador de Mac?',
  whatIsText: 'É um app que encontra arquivos de que você não precisa mais – caches, registros, duplicados, arquivos grandes esquecidos, downloads antigos e restos de apps apagados – e os remove para liberar espaço. Um bom limpador mostra exatamente o que encontrou, move os arquivos para o Lixo em vez de apagá-los e nunca toca em arquivos do sistema.',
  cleansTitle: 'O que o MacDiskCleaner limpa',
  cleansLead: 'Uma análise cobre os lugares onde o espaço do Mac realmente vai parar.',
  cleans: [
    {
      title: 'Arquivos inúteis e caches',
      text: 'Caches de apps, registros, relatórios de falhas e arquivos temporários que se acumulam em meses de uso normal.',
    },
    {
      title: 'Arquivos duplicados',
      text: 'Cópias idênticas encontradas comparando o conteúdo, não só os nomes, com o original já escolhido para ficar.',
    },
    {
      title: 'Arquivos grandes e antigos',
      text: 'Arquivos acima de 100 MB e os que você não abre há muito tempo, ordenados por tamanho: os maiores ganhos primeiro.',
    },
    {
      title: 'Downloads acumulados',
      text: 'Instaladores antigos (.dmg, .pkg), arquivos compactados e downloads esquecidos, seguros para conferir e remover.',
    },
    {
      title: 'Arquivos de desenvolvimento',
      text: 'DerivedData do Xcode, caches de simuladores, node_modules, Cargo, Gradle e caches de pacotes, marcados como seguros ou para revisar antes.',
    },
    {
      title: 'Restos de apps',
      text: 'Desinstale apps junto com os arquivos de suporte, caches e preferências que eles deixam.',
      pro: true,
    },
    {
      title: 'Rastros de privacidade',
      text: 'Histórico, cache e cookies do navegador, e cache de miniaturas da Visualização Rápida.',
      pro: true,
    },
    {
      title: 'Itens de inicialização',
      text: 'Veja e remova os apps que abrem toda vez que você inicia a sessão.',
      pro: true,
    },
    { title: 'Space Lens', text: 'Navegue pelas pastas por tamanho e veja exatamente para onde vai o espaço.' },
  ],
  bestTitle: 'Como escolher o melhor limpador de Mac',
  bestLead: 'O melhor limpador de Mac é aquele em que você confia para cuidar dos seus arquivos. Confira estes cinco pontos antes de instalar qualquer um.',
  criteria: [
    {
      title: 'Mostra tudo antes de apagar',
      text: 'Você deve ver cada arquivo, o tamanho e o local, e nada deve ser removido automaticamente.',
    },
    {
      title: 'Usa o Lixo',
      text: 'Os arquivos devem ir primeiro para o Lixo do macOS, para que um engano possa ser desfeito com Colocar de Volta.',
    },
    {
      title: 'Fica longe dos arquivos do sistema',
      text: 'Pastas do sistema, Chaves e Preferências devem estar bloqueadas, não importa onde você clique.',
    },
    {
      title: 'Funciona localmente',
      text: 'Nomes e conteúdo dos seus arquivos nunca devem ser enviados para análise.',
    },
    {
      title: 'O preço é claro',
      text: 'Procure uma versão grátis que resolva algo de verdade e um preço que você entenda, não um teste que vira assinatura anual.',
    },
  ],
  compareTitle: 'MacDiskCleaner e outros limpadores de Mac',
  compareLead: 'Um olhar honesto sobre os limpadores mais comparados.',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX', 'DaisyDisk'],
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
    { label: 'Limpeza de lixo e cache', values: [true, true, true, false] },
    { label: 'Localizador de duplicados', values: [true, true, false, false] },
    { label: 'Localizador de arquivos grandes e antigos', values: [true, true, false, 'Manualmente, pelo mapa'] },
    { label: 'Desinstalador de apps (remove restos)', values: ['Pro', true, false, false] },
    { label: 'Limpeza de desenvolvimento (Xcode, node_modules…)', values: [true, 'Em parte', false, false] },
    { label: 'Verificação de malware', values: [false, true, false, false] },
  ],
  tableNote: 'Os preços dos concorrentes são valores de tabela aproximados e variam por região e promoção. Veja o preço atual no site de cada empresa.',
  compareLinks: [
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Melhores limpadores de Mac em 2026' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner ou CleanMyMac' },
    { href: '/vs/onyx', label: 'MacDiskCleaner ou OnyX' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner ou DaisyDisk' },
  ],
  freeTitle: 'Grátis, sem prazo',
  freeFeatures: [
    'Analise o Mac inteiro quantas vezes quiser',
    'Veja todos os resultados: nada escondido ou borrado',
    'Limpe até 2 GB no total de graça',
    'Sem conta, sem teste, sem cartão de crédito',
  ],
  freeLink: 'Limpador de Mac grátis: o que está incluído',
  proTitle: 'Pro — $12.99 uma vez',
  proFeatures: [
    'Limpeza ilimitada',
    'Desinstalador de apps com remoção de restos',
    'Limpeza de privacidade e gerenciador de inicialização',
    'Análises agendadas e atualizações vitalícias',
  ],
  proLink: 'Ver preços',
  howTitle: 'Limpe o Mac em três passos',
  steps: [
    {
      title: 'Analise',
      text: 'Escolha uma análise rápida ou profunda da sua Pasta Pessoal, ou selecione pastas específicas.',
    },
    {
      title: 'Revise',
      text: 'Os resultados são agrupados por tipo, com tamanhos e locais. Selecione o que quer remover.',
    },
    {
      title: 'Limpe',
      text: 'Os arquivos selecionados vão para o Lixo, então você pode colocar tudo de volta até esvaziá-lo.',
    },
  ],
  duplicatesImageAlt: 'Localizador de duplicados do MacDiskCleaner agrupando arquivos idênticos',
  cleanupImageAlt: 'Tela de limpeza do MacDiskCleaner com arquivos inúteis e caches para remover',
  safetyTitle: 'Feito para você confiar seus arquivos a ele',
  safetyText: 'Toda limpeza passa primeiro pelo Lixo. Pastas do sistema, Chaves e Preferências ficam em uma lista de bloqueio fixa, conferida antes de cada exclusão. A análise roda inteiramente no seu Mac: nomes, caminhos e conteúdos dos arquivos nunca são enviados.',
  safetyLink: 'Como o MacDiskCleaner protege seus arquivos',
  faq: [
    {
      q: 'Qual é o melhor limpador de Mac?',
      a: 'Depende do que você precisa. Para liberar espaço sem assinatura, o MacDiskCleaner encontra arquivos inúteis, duplicados, arquivos grandes e dados de desenvolvimento por $12.99, pagos uma única vez, e tem uma versão grátis. O CleanMyMac é o pacote mais completo, com verificação de malware, mas é vendido principalmente por assinatura anual. O OnyX é grátis, porém voltado a usuários técnicos, e o DaisyDisk ($9.99) é o melhor para explorar visualmente o uso do disco.',
    },
    {
      q: 'Preciso de um limpador de Mac?',
      a: 'Não no dia a dia: o macOS cuida sozinho da maioria dos arquivos temporários. Um limpador é útil quando o armazenamento está acabando ou quando você quer achar rápido duplicados, arquivos grandes esquecidos, downloads antigos e restos de apps apagados, difíceis de localizar manualmente.',
    },
    {
      q: 'É seguro usar um limpador de Mac?',
      a: 'Sim, se ele mostra o que vai remover, move os arquivos para o Lixo em vez de apagá-los de vez e bloqueia os arquivos do sistema. O MacDiskCleaner faz as três coisas: você aprova cada exclusão, tudo vai primeiro para o Lixo, e pastas do sistema, Chaves e Preferências nunca podem ser removidas.',
    },
    {
      q: 'Existe um limpador de Mac grátis?',
      a: 'Sim. O MacDiskCleaner é grátis para baixar e analisar, sem limite de tempo, e você pode limpar até 2 GB no total de graça. O OnyX também é grátis, mas é uma caixa de ferramentas de manutenção, não um limpador guiado.',
    },
    {
      q: 'O macOS tem um limpador integrado?',
      a: 'Em parte. Ajustes do Sistema → Geral → Armazenamento oferece recomendações como armazenar no iCloud, otimizar o armazenamento e esvaziar o Lixo automaticamente, e permite revisar arquivos grandes em Documentos. Ele não encontra arquivos duplicados em todo o Mac nem limpa caches de apps e arquivos de desenvolvimento.',
    },
    {
      q: 'Um limpador deixa o Mac mais rápido?',
      a: 'Ajuda mais quando o disco de inicialização está quase cheio, porque o macOS precisa de espaço livre para memória virtual, atualizações e caches. Se você já tem bastante espaço, limpar arquivos não vai acelerar o Mac de forma perceptível: remover itens de início desnecessários costuma ajudar mais.',
    },
    {
      q: 'Quais Macs são compatíveis com o MacDiskCleaner?',
      a: 'Qualquer Mac com macOS 12 Monterey ou posterior, com Apple Silicon (M1 e mais novos) ou Intel: MacBook Air, MacBook Pro, iMac, Mac mini, Mac Studio e Mac Pro.',
    },
    {
      q: 'O MacDiskCleaner é uma assinatura?',
      a: 'Não. O Pro é um pagamento único de $12.99, com atualizações vitalícias e reembolso em até 30 dias. Uma licença ativa um Mac, e você pode transferi-la para um Mac novo.',
    },
    {
      q: 'O MacDiskCleaner remove vírus ou malware?',
      a: 'Não. Ele é um limpador de armazenamento e não verifica malware. O macOS já inclui sua própria proteção integrada (XProtect).',
    },
  ],
  guides: [
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Como limpar arquivos inúteis no Mac' },
    {
      href: '/blog/mac-running-out-of-storage-fix-guide',
      label: 'Mac sem espaço de armazenamento? Como resolver',
    },
    { href: '/clear-system-data-mac', label: 'Como limpar os Dados do Sistema no Mac' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Os melhores limpadores de Mac grátis em 2026' },
  ],
  ctaTitle: 'Teste o limpador de Mac grátis',
  ctaText: 'Baixe, analise e veja exatamente o que pode ser limpo, sem criar conta.',
}
