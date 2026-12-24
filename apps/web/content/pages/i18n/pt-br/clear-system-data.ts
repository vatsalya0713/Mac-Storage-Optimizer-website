import type { ClearSystemDataCopy } from '@/content/pages/clear-system-data'

export const clearSystemDataCopy: ClearSystemDataCopy = {
  metaTitle: 'Como limpar os Dados do Sistema no Mac com segurança (passo a passo, 2026)',
  metaDescription: 'O que os “Dados do Sistema” do Mac realmente contêm e como reduzi-los com segurança: instantâneos, caches, registros, backups do iPhone e Xcode, com os comandos exatos.',
  breadcrumb: 'Limpar os Dados do Sistema',
  h1: 'Reduza os “Dados do Sistema” do Mac',
  h1Accent: 'do jeito seguro.',
  lead: 'Dados do Sistema costuma ser a maior barra, e a menos explicada, na tela de armazenamento do Mac. Veja o que há de fato ali e como reduzir sem quebrar nada.',
  quickTitle: 'Resposta rápida',
  quick: 'Não dá para apagar os “Dados do Sistema” de uma vez, mas dá para reduzi-los: remova instantâneos locais antigos do Time Machine, limpe caches e registros de apps em ~/Library, apague backups antigos de iPhone e iPad, limpe o Xcode e outros dados de desenvolvimento e reinicie para eliminar os arquivos de swap temporários. Confira o resultado em Ajustes do Sistema → Geral → Armazenamento.',
  insideTitle: 'O que costuma haver em Dados do Sistema',
  inside: [
    { name: 'Instantâneos locais do Time Machine', where: 'Gerenciados pelo macOS; liste com tmutil' },
    { name: 'Caches de apps', where: '~/Library/Caches' },
    { name: 'Registros e relatórios de diagnóstico', where: '~/Library/Logs' },
    { name: 'Backups de iPhone e iPad', where: '~/Library/Application Support/MobileSync/Backup' },
    { name: 'Xcode, simuladores e outros dados de desenvolvimento', where: '~/Library/Developer' },
    { name: 'Restos de apps apagados', where: '~/Library/Application Support, ~/Library/Containers' },
    { name: 'Swap e arquivos temporários', where: 'Criados pelo macOS durante o uso; apagados ao reiniciar' },
  ],
  manualTitle: 'Passo a passo: reduzir os Dados do Sistema manualmente',
  manualLead: 'Siga de cima para baixo: os primeiros passos costumam liberar mais espaço. Encerre os apps antes de limpar os caches deles.',
  manual: [
    {
      title: '1. Veja o que o macOS mostra',
      text: 'Abra Ajustes do Sistema → Geral → Armazenamento e espere a barra terminar o cálculo. Anote o tamanho dos Dados do Sistema para comparar depois.',
    },
    {
      title: '2. Remova instantâneos locais antigos do Time Machine',
      text: 'Se você usa o Time Machine, o macOS mantém instantâneos locais no disco e os conta em Dados do Sistema. Liste-os e apague os que não precisa usando a data que aparece no nome (o macOS também os remove sozinho quando falta espaço).',
      code: "tmutil listlocalsnapshots /\nsudo tmutil deletelocalsnapshots 2026-10-01-120000",
    },
    {
      title: '3. Limpe os caches dos apps',
      text: 'No Finder, escolha Ir → Ir para Pasta…, digite ~/Library/Caches e mova para o Lixo as pastas dos apps que você mais usa (navegadores, Spotify, Slack, Adobe…). Os apps recriam o que precisam.',
    },
    {
      title: '4. Apague registros antigos',
      text: 'Vá até ~/Library/Logs e remova pastas de registros antigas e DiagnosticReports. Eles só servem para resolver problemas.',
    },
    {
      title: '5. Apague backups antigos de iPhone e iPad',
      text: 'Conecte o iPhone ou iPad, selecione-o na barra lateral do Finder, clique em “Gerenciar Backups” e apague os que não precisa mais. Sem o aparelho, abra ~/Library/Application Support/MobileSync/Backup e mova as pastas de backup antigas para o Lixo. Um backup completo pode ter dezenas de gigabytes.',
    },
    {
      title: '6. Limpe os dados do Xcode e dos simuladores (devs)',
      text: 'DerivedData e simuladores antigos podem ser removidos com segurança; o Xcode recria o que precisa.',
      code: "rm -rf ~/Library/Developer/Xcode/DerivedData\nxcrun simctl delete unavailable",
    },
    {
      title: '7. Remova restos de apps que você apagou',
      text: 'Procure em ~/Library/Application Support e ~/Library/Containers pastas com nome de apps que você não tem mais e mova-as para o Lixo.',
    },
    {
      title: '8. Esvazie o Lixo e reinicie',
      text: 'Nada é liberado até você esvaziar o Lixo. Depois, reiniciar apaga o swap e os arquivos temporários. Confira o Armazenamento de novo: o número dos Dados do Sistema pode levar alguns minutos para atualizar.',
    },
  ],
  avoidTitle: 'Não apague isto',
  avoid: [
    'Nada dentro de /System, /Library/Apple ou /private: o macOS protege essas pastas por um motivo.',
    'Suas Chaves (~/Library/Keychains) e Preferências (~/Library/Preferences).',
    'Os Containers de apps que você ainda usa: é ali que ficam os documentos e ajustes deles.',
  ],
  fastTitle: 'O jeito mais rápido: deixe o MacDiskCleaner encontrar',
  fast: [
    {
      title: 'Veja a divisão real',
      text: 'Uma análise lista os caches, registros, dados de desenvolvimento e restos de apps que formam os Dados do Sistema, com os tamanhos.',
    },
    {
      title: 'Escolha o que sai',
      text: 'Os itens seguros são identificados; o que precisa de atenção aparece como “Review first” (revise antes) e não vem selecionado.',
    },
    {
      title: 'Limpe com segurança',
      text: 'Tudo vai primeiro para o Lixo e os caminhos protegidos do sistema são bloqueados, então nada importante se perde.',
    },
  ],
  guideLink: 'Por que os Dados do Sistema são tão grandes (mais de 100 GB)? Leia a explicação completa',
  faq: [
    {
      q: 'O que são exatamente os “Dados do Sistema” no Mac?',
      a: 'É a categoria geral do Armazenamento para tudo o que não é Aplicativos, Documentos, Fotos, iCloud Drive ou outra categoria com nome: caches, registros, instantâneos locais do Time Machine, backups de aparelhos, dados de desenvolvimento, arquivos de suporte de apps e arquivos temporários.',
    },
    {
      q: 'Posso limpar os Dados do Sistema no Mac?',
      a: 'Não de uma vez, mas você pode reduzi-los com segurança removendo aquilo de que são feitos: instantâneos locais antigos, caches, registros, backups de aparelhos, dados de desenvolvimento e restos de apps. Nunca apague arquivos dentro de /System nem suas Chaves.',
    },
    {
      q: 'Por que meus Dados do Sistema passam de 100 GB?',
      a: 'Em geral há um ou dois culpados: instantâneos locais do Time Machine que não foram removidos, vários backups antigos de iPhone ou iPad, ou dados do Xcode e dos simuladores. Verifique esses três primeiro.',
    },
    {
      q: 'Reiniciar reduz os Dados do Sistema?',
      a: 'Sim, um pouco: reiniciar apaga o swap e alguns arquivos temporários e dá ao macOS a chance de remover instantâneos de que não precisa mais. Não remove caches, backups nem dados de desenvolvimento.',
    },
    {
      q: 'É seguro apagar ~/Library/Caches?',
      a: 'Limpar as pastas de cache de apps específicos é seguro: elas são recriadas sozinhas, embora o app possa abrir mais devagar na primeira vez. Encerre o app antes e mova as pastas para o Lixo em vez de apagá-las direto.',
    },
    {
      q: 'Por que os Dados do Sistema voltam a crescer?',
      a: 'Caches, registros e instantâneos se formam de novo conforme você usa o Mac. É normal; uma limpeza a cada um ou dois meses resolve, e o MacDiskCleaner Pro pode fazer análises agendadas.',
    },
  ],
  ctaTitle: 'Veja o que há de verdade nos seus Dados do Sistema',
}
