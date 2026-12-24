import type { ToolCopy } from '@/content/pages/tools/types'

export const macSystemMonitorCopy: ToolCopy = {
  metaTitle: 'Monitor do sistema Mac grátis: CPU e memória | MacDiskCleaner',
  metaDescription: 'Monitor do sistema grátis para Mac: CPU, pressão de memória, disco, rede, saúde e temperatura da bateria, apps mais ativos e widget com alertas.',
  keywords: [
    'monitor do sistema mac',
    'monitor de cpu mac',
    'monitor do sistema barra de menus mac',
    'alternativa ao monitor de atividade mac',
    'verificar saúde da bateria mac',
    'monitor de temperatura mac',
    'monitor de memória mac',
    'monitor de desempenho mac grátis',
  ],
  breadcrumb: 'Monitor do sistema',
  h1: 'Veja o que seu Mac está fazendo,',
  h1Accent: 'num relance.',
  lead: 'O monitor do MacDiskCleaner mostra ao vivo CPU, pressão de memória, disco, rede, saúde da bateria e temperatura, ordena os apps que mais consomem e avisa, direto da barra de menus, antes que o Mac fique lento ou cheio.',
  heroPoints: ['Grátis', 'Widget da barra de menus', 'Alertas inteligentes', 'Apple Silicon e Intel'],
  imageAlt: 'Tela do monitor do MacDiskCleaner com CPU, memória, disco, rede, bateria e principais apps ao vivo',
  whatIsTitle: 'Por que usar um monitor do sistema no Mac?',
  whatIsText: 'O Monitor de Atividade mostra todos os processos, o que é muita coisa para ler quando você só quer saber por que a ventoinha está barulhenta ou o Mac parece lento. Um monitor do sistema reúne em uma tela os números que importam (CPU, pressão de memória, swap, atividade do disco, bateria e temperatura), aponta o app por trás deles e avisa quando algo precisa de atenção.',
  featuresTitle: 'Tudo o que importa, em uma só tela',
  featuresLead: 'Números ao vivo, os apps por trás deles e um aviso quando faz diferença.',
  features: [
    {
      title: 'CPU e memória, ao vivo',
      text: 'CPU dividida entre usuário e sistema, memória dividida entre apps, residente e comprimida, além de pressão de memória e swap.',
    },
    {
      title: 'Disco e rede',
      text: 'Leitura e gravação do disco, download e upload da rede, atualizados a cada 2 segundos.',
    },
    {
      title: 'Saúde da bateria',
      text: 'Carga, estado de carregamento, contagem de ciclos e saúde da bateria em um só cartão.',
    },
    {
      title: 'Temperatura',
      text: '“Normal”, “Warm” (morno) ou “Hot” (quente) num relance, com um alerta quando o Mac esquenta demais.',
    },
    {
      title: 'Principais apps',
      text: 'Os apps que mais usam CPU, memória ou disco. A versão grátis mostra os 3 primeiros; o Pro mostra todos e permite encerrá-los.',
      pro: true,
    },
    {
      title: 'Widget e alertas na barra de menus',
      text: 'Espaço livre, CPU, memória ou bateria ao lado do relógio, e alertas de memória baixa, app sobrecarregando a CPU, Mac quente e disco quase cheio.',
    },
  ],
  stepsTitle: 'Descubra por que o Mac está lento em três passos',
  steps: [
    { title: 'Abra o monitor', text: 'Ou clique no ícone da barra de menus para a visão rápida.' },
    {
      title: 'Identifique a causa',
      text: 'Pressão de memória alta, CPU ocupada ou Mac quente, e o app por trás disso.',
    },
    {
      title: 'Resolva',
      text: 'Encerre o app, libere espaço em disco para o swap ou remova itens de início de que não precisa.',
    },
  ],
  compareTitle: 'Monitoramento do sistema: MacDiskCleaner x outros apps para Mac',
  compareLead: 'Um olhar honesto sobre os apps mais comparados.',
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
    { label: 'Pressão de memória ao vivo', values: [true, true, false, false] },
    { label: 'Apps que mais usam memória', values: [true, true, false, false] },
    { label: 'Alertas de memória baixa', values: [true, true, false, false] },
    { label: 'Sem assinatura', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Existe um monitor do sistema grátis para Mac?',
      a: 'Sim. O monitor, o widget da barra de menus e os alertas inteligentes do MacDiskCleaner são grátis. O Pro ($12.99 uma vez) adiciona 15 minutos de histórico, todos os apps na lista e encerrar apps pelo monitor.',
    },
    {
      q: 'Como verifico a saúde da bateria no Mac?',
      a: 'Abra Ajustes do Sistema ▸ Bateria e clique no botão de informações ao lado da saúde da bateria, ou abra o monitor do MacDiskCleaner para ver carga, ciclos e saúde juntos.',
    },
    {
      q: 'Como vejo CPU e memória na barra de menus?',
      a: 'Ative o widget no MacDiskCleaner em Settings ▸ Alerts & Menu Bar (Ajustes ▸ Alertas e barra de menus) e escolha mostrar espaço livre, CPU, memória ou bateria ao lado do ícone.',
    },
    {
      q: 'Por que meu Mac está esquentando?',
      a: 'Em geral um app mantém a CPU ocupada: uma aba do navegador, a exportação de um vídeo ou um processo travado. O monitor mostra o app principal; encerrá-lo ou reiniciá-lo normalmente esfria o Mac.',
    },
    {
      q: 'O monitor deixa meu Mac lento?',
      a: 'Não. Ele lê os contadores do sistema a cada 2 segundos, o que usa uma fração mínima da CPU.',
    },
  ],
  related: [
    { href: '/blog/see-ram-usage-mac-menu-bar', label: 'Ver o uso da RAM na barra de menus' },
    { href: '/blog/find-app-slowing-down-mac', label: 'Qual app está deixando meu Mac lento?' },
    { href: '/blog/what-is-draining-battery-mac', label: 'O que está gastando a bateria do MacBook?' },
    { href: '/blog/activity-monitor-alternative-mac', label: 'Alternativa ao Monitor de Atividade' },
    { href: '/blog/mac-menu-bar-system-monitor', label: 'Guia do monitor do sistema na barra de menus' },
    { href: '/mac-memory-cleaner', label: 'Limpador de memória para Mac' },
    { href: '/blog/speed-up-mac', label: 'Como acelerar um Mac lento' },
    { href: '/blog/how-to-free-up-memory-on-mac', label: 'Como liberar memória no Mac' },
  ],
  ctaTitle: 'Saiba por que seu Mac fica lento',
  ctaText: 'Baixe grátis e ative o widget da barra de menus. Sem criar conta.',
}
