import type { DownloadsCopy } from '@/content/pages/downloads'

export const downloadsCopy: DownloadsCopy = {
  metaTitle: 'Baixar o MacDiskCleaner para Mac — Grátis, Apple Silicon e Intel',
  metaDescription: 'Baixe a versão mais recente do MacDiskCleaner: um app universal grátis para Macs Apple Silicon e Intel com macOS 12 ou posterior. Sem conta, com checksum SHA-256.',
  breadcrumb: 'Baixar',
  h1: 'Um download.',
  h1Accent: 'Todos os Macs.',
  lead: 'O MacDiskCleaner é um único app universal, compilado de forma nativa para Apple Silicon e Intel. Não há versão para escolher: ele é rápido em qualquer Mac.',
  versionLine: 'Versão {version} · {size} MB · lançada em {date}',
  whatsNew: 'Novidades',
  verify: 'Verificar checksum',
  recommended: 'RECOMENDADO · ASSINADO E AUTENTICADO PELA APPLE',
  dmgTitle: 'Baixe e instale em 3 passos',
  dmgText: 'Assinado com um Apple Developer ID e autenticado pela Apple. Abra o download, arraste o MacDiskCleaner para Aplicativos e abra: não precisa de Terminal nem de senha de administrador.',
  dmgButton: 'Baixar o MacDiskCleaner',
  steps: [
    {
      title: 'Baixar',
      text: 'Clique no botão acima. O arquivo universal tem cerca de 8 MB e funciona em Apple Silicon e Intel.',
    },
    {
      title: 'Arraste para Aplicativos',
      text: 'Abra o arquivo baixado e arraste o MacDiskCleaner para a pasta Aplicativos.',
    },
    {
      title: 'Abra o app',
      text: 'Abra por Aplicativos ou pelo Launchpad. O macOS pode pedir uma vez para confirmar um app vindo da internet: clique em Abrir.',
    },
  ],
  trust: '<b>Autenticado pela Apple.</b> Cada versão é verificada pelo serviço de autenticação da Apple antes de ser publicada. As atualizações são instaladas pelo próprio app e conferidas com um checksum publicado.',
  terminalTitle: 'Prefere o Terminal?',
  terminalText: 'Uma linha baixa a versão mais recente, confere o checksum SHA-256 publicado, instala em Aplicativos e abre. Útil para configurar vários Macs.',
  terminalHint: 'Abra o Terminal (Aplicativos → Utilitários), cole e pressione Return.',
  viewScript: 'Ver o script',
  reqTitle: 'Requisitos do sistema',
  requirements: [
    'macOS 12 Monterey ou posterior',
    'Apple Silicon (M1 ou mais novo) ou processador Intel',
    'Cerca de 50 MB livres no disco',
    'Sem conta nem cadastro',
  ],
  afterTitle: 'Depois de instalar: a primeira análise',
  afterSteps: [
    {
      title: 'Permita o Acesso Total ao Disco (opcional)',
      text: 'O macOS esconde algumas pastas, como as do Safari, do Mail e de dados de apps, até você permitir o acesso. O app mostra um aviso com o botão “Open Settings” (abrir ajustes). Nada é enviado, e você pode pular este passo.',
    },
    {
      title: 'Faça uma análise',
      text: 'As telas Dashboard (painel) e Storage (armazenamento) mostram o que usa o disco, por categoria. O Space Lens lista as pastas por tamanho para você ver aonde foi o espaço.',
    },
    {
      title: 'Confira o que foi encontrado',
      text: 'Veja duplicados, arquivos grandes e antigos, downloads velhos, lixo e dados de desenvolvimento. Cada item mostra tamanho e local: você decide o que sai.',
    },
    {
      title: 'Limpe com segurança',
      text: 'Os arquivos removidos vão primeiro para o Lixo. Mudou de ideia? Restaure em “Recently Deleted” (apagados recentemente). A versão grátis limpa até 2 GB no total.',
    },
  ],
  faq: [
    {
      q: 'O download é grátis?',
      a: 'Sim. O download é grátis e a versão grátis não expira: analise tudo e limpe até 2 GB no total sem pagar. O Pro é uma melhoria opcional de $12.99, paga uma vez.',
    },
    {
      q: 'Qual versão preciso para um Mac série M ou Intel?',
      a: 'Só existe uma. O app é universal, com código nativo para Apple Silicon e Intel, então o mesmo download roda de forma nativa nos dois.',
    },
    {
      q: 'O macOS vai mostrar um aviso ao abrir?',
      a: 'O MacDiskCleaner é assinado com um Apple Developer ID e autenticado pela Apple, então os avisos de “desenvolvedor não identificado” ou “não pode ser verificado” não aparecem. Na primeira vez, o macOS pede para confirmar a abertura de um app baixado da internet, o que é normal para apps de fora da App Store. Clique em Abrir.',
    },
    {
      q: 'Como atualizo o MacDiskCleaner?',
      a: 'O app busca atualizações sozinho e as instala com um clique, então você não precisa baixar de novo pelo site.',
    },
    {
      q: 'Como desinstalo?',
      a: 'Encerre o app e arraste o MacDiskCleaner de Aplicativos para o Lixo. Os ajustes ficam em ~/Library/Application Support/MacStorageOptimizer e podem ser removidos do mesmo jeito.',
    },
    {
      q: 'É seguro baixar o MacDiskCleaner?',
      a: 'Sim. Cada versão é assinada com um Apple Developer ID e autenticada pela Apple, e o checksum SHA-256 está na página de Segurança. O download contém só o app: sem anúncios, sem programas extras e sem conta.',
    },
    {
      q: 'Precisa de Acesso Total ao Disco?',
      a: 'Não, é opcional. Sem ele, o app ainda analisa suas pastas de usuário, mas o macOS esconde alguns locais, como os dados do Safari e do Mail. Você pode permitir depois pelo aviso no app ou em Ajustes do Sistema › Privacidade e Segurança › Acesso Total ao Disco.',
    },
    {
      q: 'Posso instalar em mais de um Mac?',
      a: 'Sim. A versão grátis pode ser instalada em quantos Macs você quiser. Uma licença Pro ($12.99) é ativada em um Mac, e o plano Família ($24.99), em até cinco.',
    },
  ],
}
