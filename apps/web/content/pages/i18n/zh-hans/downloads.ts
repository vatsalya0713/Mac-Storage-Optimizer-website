import type { DownloadsCopy } from '@/content/pages/downloads'

export const downloadsCopy: DownloadsCopy = {
  metaTitle: '下载 MacDiskCleaner Mac 版 — 免费，支持 Apple 芯片和 Intel',
  metaDescription: '下载最新版 MacDiskCleaner：一个免费的通用 App，适用于运行 macOS 12 及以上版本的 Apple 芯片和 Intel Mac。无需账户，附 SHA-256 校验和。',
  breadcrumb: '下载',
  h1: '一个下载，',
  h1Accent: '适用所有 Mac。',
  lead: 'MacDiskCleaner 是一个通用 App，为 Apple 芯片和 Intel 原生编译。不用挑选版本，在哪台 Mac 上都运行飞快。',
  versionLine: '版本 {version} · {size} MB · 发布于 {date}',
  whatsNew: '更新内容',
  verify: '核对校验和',
  recommended: '推荐 · 已由 APPLE 签名并公证',
  dmgTitle: '3 步下载并安装',
  dmgText: '使用 Apple Developer ID 签名，并经 Apple 公证。打开下载文件，将 MacDiskCleaner 拖到“应用程序”再打开即可，不需要终端或管理员密码。',
  dmgButton: '下载 MacDiskCleaner',
  steps: [
    { title: '下载', text: '点按上方的按钮。通用文件约 8 MB，适用于 Apple 芯片和 Intel。' },
    { title: '拖到“应用程序”', text: '打开下载的文件，将 MacDiskCleaner 拖到“应用程序”文件夹上。' },
    { title: '打开它', text: '从“应用程序”或启动台打开。macOS 可能会请你确认一次来自互联网的 App，点按“打开”。' },
  ],
  trust: '<b>已由 Apple 公证。</b>每个版本在发布前都会经过 Apple 公证服务检查。更新在 App 内安装，并与公布的校验和核对。',
  terminalTitle: '更喜欢用终端？',
  terminalText: '一行命令即可下载最新版本、核对公布的 SHA-256 校验和、安装到“应用程序”并打开。适合设置多台 Mac。',
  terminalHint: '打开终端（应用程序 → 实用工具），粘贴，按 Return 键。',
  viewScript: '查看脚本',
  reqTitle: '系统要求',
  requirements: ['macOS 12 Monterey 或更高版本', 'Apple 芯片（M1 或更新机型）或 Intel 处理器', '约 50 MB 可用磁盘空间', '无需账户或注册'],
  afterTitle: '安装之后：第一次扫描',
  afterSteps: [
    {
      title: '允许“完全磁盘访问权限”（可选）',
      text: '在你允许访问之前，macOS 会隐藏部分文件夹，例如 Safari、邮件和一些 App 数据。App 会显示带有 Open Settings（打开设置）按钮的横幅。不会上传任何内容，你也可以跳过这一步。',
    },
    { title: '运行扫描', text: '仪表盘和 Storage（储存空间）视图按类别显示磁盘用量。Space Lens（空间透镜）按大小列出文件夹，让你看清空间去了哪里。' },
    { title: '查看找到的内容', text: '查看重复文件、大文件和旧文件、旧下载、垃圾和开发数据。每一项都显示大小和位置，由你决定移除什么。' },
    { title: '安全清理', text: '移除的文件会先进入废纸篓。改变主意了？从 Recently Deleted（最近删除）中恢复即可。免费版累计可清理 2 GB。' },
  ],
  faq: [
    { q: '下载是免费的吗？', a: '是的。下载免费，免费版也不会过期：扫描全部内容，并累计免费清理最多 2 GB。Pro 是可选的升级，一次付款 $12.99。' },
    { q: 'M 系列或 Intel Mac 分别需要哪个版本？', a: '只有一个版本。这个 App 是通用二进制文件，包含 Apple 芯片和 Intel 的原生代码，同一个下载在两者上都原生运行。' },
    {
      q: '打开时 macOS 会发出警告吗？',
      a: 'MacDiskCleaner 使用 Apple Developer ID 签名并经 Apple 公证，因此你不会看到“身份不明的开发者”或“无法检查”之类的警告。首次打开时，macOS 会请你确认打开从互联网下载的 App，这对 App Store 以外的 App 来说很正常。点按“打开”即可。',
    },
    { q: '如何更新 MacDiskCleaner？', a: 'App 会自动检查更新，并可在 App 内一键安装，因此无需再到网站下载。' },
    {
      q: '如何卸载它？',
      a: '退出 App，将 MacDiskCleaner 从“应用程序”拖到废纸篓。它的设置位于 ~/Library/Application Support/MacStorageOptimizer，可以用同样的方法移除。',
    },
    {
      q: '下载 MacDiskCleaner 安全吗？',
      a: '安全。每个版本都使用 Apple Developer ID 签名并经 Apple 公证，SHA-256 校验和公布在安全性页面。下载内容只有 App 本身：没有广告，没有捆绑软件，也不需要账户。',
    },
    {
      q: '需要“完全磁盘访问权限”吗？',
      a: '不需要，这是可选的。没有它，App 仍会扫描你的用户文件夹，但 macOS 会隐藏部分位置，例如 Safari 和邮件数据。之后可以通过 App 内的横幅，或在系统设置 › 隐私与安全性 › 完全磁盘访问权限中允许访问。',
    },
    { q: '可以安装在多台 Mac 上吗？', a: '可以。免费版可安装在任意数量的 Mac 上。Pro 授权（$12.99）可在一台 Mac 上激活，家庭版（$24.99）最多五台。' },
  ],
}
