import type { HelpCopy } from '@/content/pages/help'

export const helpCopy: HelpCopy = {
  metaTitle: 'MacDiskCleaner 帮助：设置、清理、Auto-Clean、授权与支持',
  metaDescription: '了解如何设置 MacDiskCleaner、安全清理、使用 Auto-Clean、智能提醒和菜单栏小组件、激活或转移 Pro 授权，以及获取支持。',
  breadcrumb: '帮助',
  h1: 'MacDiskCleaner',
  h1Accent: '帮助中心',
  lead: '快速解答入门、安全清理、Auto-Clean、Pro 授权和常见问题。',
  topicsTitle: '按主题浏览',
  topics: [
    {
      id: 'start',
      title: '开始使用',
      summary: '安装、首次扫描和“完全磁盘访问权限”。',
      items: [
        {
          q: '如何安装 MacDiskCleaner？',
          a: '从 macdiskcleaner.com 下载，打开下载的文件，将 MacDiskCleaner 拖到“应用程序”文件夹。从“应用程序”打开它；如果 macOS 询问是否打开从互联网下载的 App，点按“打开”。',
        },
        { q: '如何进行第一次扫描？', a: '在仪表盘点按 Scan（扫描），选择要查找的内容。扫描免费且不限次数，在你选择清理之前不会移除任何内容。' },
        {
          q: '需要允许“完全磁盘访问权限”吗？',
          a: '这是可选的。没有它，macOS 会隐藏部分文件夹（邮件、信息、Safari 和一些 App 数据），结果会不够完整。要允许访问，请打开系统设置 → 隐私与安全性 → 完全磁盘访问权限，打开 MacDiskCleaner，然后退出并重新打开 App。',
        },
      ],
    },
    {
      id: 'cleaning',
      title: '安全清理',
      summary: '会移除什么，以及如何撤销。',
      items: [
        {
          q: '移除的文件去了哪里？',
          a: 'MacDiskCleaner 移除的所有内容都会先进入废纸篓。在边栏打开 Recently Deleted（最近删除），可以查看移除了什么并放回项目，前提是废纸篓还没有清倒。',
        },
        {
          q: '如何清倒废纸篓？',
          a: '在边栏打开 Trash（废纸篓），查看它占用多少空间和里面有什么，然后点按 Empty Trash（清倒废纸篓）并确认。清倒会永久抹掉文件，如果可能还需要某些内容，请先查看 Recently Deleted。',
        },
        {
          q: '可以让 MacDiskCleaner 不碰某个文件夹吗？',
          a: '可以。在 Settings（设置）中，将文件夹添加到 “Never touch these folders”（绝不碰这些文件夹）。它不会出现在结果中，App 也绝不能移除它。',
        },
        { q: '清理缓存安全吗？', a: '安全。App 会在需要时重建缓存。MacDiskCleaner 绝不碰 macOS 系统文件夹，清理后 App 第一次启动可能只是稍慢一点。' },
      ],
    },
    {
      id: 'auto',
      title: 'Auto-Clean、提醒与菜单栏',
      summary: '自动清理、通知和小组件。',
      items: [
        {
          q: 'Auto-Clean 如何运作？',
          a: '在 Settings → Auto-Clean（设置 → 自动清理）中打开，选择每 7 天或每月一次。它会把个人文件夹中的 App 缓存、日志和旧临时文件移到废纸篓。它会跳过正在打开的 App 和过去一天内更改过的内容，绝不碰文稿、照片或备份。在免费版中会使用你的免费清理额度；Pro 没有限制。',
        },
        {
          q: '什么是智能提醒？',
          a: '当启动磁盘快满、内存不足、某个 App 让 CPU 持续忙碌数分钟，或 Mac 过热时发送的简短通知。可在 Settings → Alerts & Menu Bar（设置 → 提醒与菜单栏）中全部关闭，或只关闭某一种。',
        },
        {
          q: '菜单栏小组件显示什么？如何隐藏？',
          a: '点按图标可查看磁盘、CPU、内存、电池、网络和占用最多的三个 App，还有 Clean（清理）按钮和一键 Scan（扫描）。在 Settings → Menu bar（设置 → 菜单栏）中选择图标旁显示的内容（可用空间、CPU、内存、电池或仅图标），或关闭小组件。从面板退出高占用 App 属于 Pro 功能。',
        },
        {
          q: '什么是 AI Data（AI 数据）？',
          a: '它会找出 Hugging Face、Ollama、LM Studio、Whisper、GPT4All、Jan 和 DiffusionBee 等 App 下载的 AI 模型、数据集和缓存，通常有几十 GB。每张卡片会说明如何重新获取模型，正在打开的 App 会被跳过，所有内容都会先移到废纸篓。Apple 自己的模型会显示出来，但只有 macOS 能移除。',
        },
        {
          q: '免费版和 Pro 的监视器有什么区别？',
          a: '所有人都能看到实时的 CPU、内存、磁盘、网络和电池数据，以及最近一分钟的历史记录和占用最多的三个 App。Pro 增加 5 分钟和 15 分钟历史记录、所有打开的 App、按内存或磁盘排序，以及退出高占用 App。',
        },
      ],
    },
    {
      id: 'pro',
      title: 'Pro 与授权',
      summary: '购买、激活和转移授权。',
      items: [
        {
          q: '免费版包含什么？',
          a: '扫描整台 Mac、所有结果界面、Auto-Clean、智能提醒、菜单栏小组件和实时监视器，以及累计最多 2 GB 的清理。Pro 一次付款 $12.99，取消限制，并增加 App 卸载器、隐私清理、启动项管理、完整监视器和定时扫描。',
        },
        {
          q: '我已付款，如何解锁 Pro？',
          a: '如果是在 App 内购买，Pro 会在几秒内自动解锁。授权密钥也会发送到你的邮箱：点按边栏中的钥匙图标（或 Settings → License → Enter Key，即“设置 → 授权 → 输入密钥”），然后粘贴。',
        },
        {
          q: '如何将授权转移到新 Mac？',
          a: '在旧 Mac 上打开 Settings → License → Manage…（设置 → 授权 → 管理），选择 Deactivate on This Mac（在这台 Mac 上停用），然后在新 Mac 上输入同一个密钥。如果旧 Mac 已不在，请发邮件联系支持，我们会释放密钥。',
        },
        { q: '可以退款吗？', a: '可以，购买后 30 天内均可。请用购买时使用的邮箱地址，在联系页面（macdiskcleaner.com/contact）给我们留言。' },
      ],
    },
    {
      id: 'trouble',
      title: '故障排除',
      summary: '常见问题与快速解决方法。',
      items: [
        {
          q: '结账窗口没有打开。',
          a: '请确认你使用的是最新版本（MacDiskCleaner → Check for Updates…，即“检查更新”）。在结账窗口中也可以点按 Open in Browser（在浏览器中打开）。付款后 Pro 会自动解锁，你也可以输入邮件中的密钥。',
        },
        { q: '文件夹显示为空，或结果看起来很少。', a: '可能是 macOS 隐藏了受保护的文件夹。请允许“完全磁盘访问权限”（见“开始使用”），然后重新扫描。' },
        {
          q: '如何更新 App？',
          a: '在菜单栏中选择 MacDiskCleaner → Check for Updates…（检查更新），或在 Settings → Updates（设置 → 更新）中打开自动检查更新。',
        },
        {
          q: '更新一直停在“Installing”，该怎么办？',
          a: '1.2.0 至 1.2.2 版可能会出现这种情况。按 Option-Command-Esc，选择 MacDiskCleaner，然后点按“强制退出”。之后更新会自动完成。',
        },
        {
          q: '如何卸载 MacDiskCleaner？',
          a: '退出 App，再从“应用程序”拖到废纸篓。如果也想移除设置和扫描历史记录，它们位于 ~/Library/Application Support/MacStorageOptimizer。',
        },
      ],
    },
    {
      id: 'privacy',
      title: '隐私',
      summary: '哪些内容只留在你的 Mac 上。',
      items: [
        { q: 'MacDiskCleaner 会上传我的文件吗？', a: '不会。扫描和重复文件检查都在你的 Mac 上进行。文件名、路径和内容绝不会发送到任何地方。' },
        {
          q: '匿名使用统计会发送什么？',
          a: '每天一次：匿名安装 ID、App 和 macOS 版本、App 语言，以及你使用的是免费版还是 Pro。可在 Settings → Privacy → “Share anonymous usage count”（设置 → 隐私 → 共享匿名使用统计）中关闭。',
        },
      ],
    },
  ],
  contactTitle: '还需要帮助？',
  contactText: '写信给我们，会有真人回复，通常在一个工作日内。',
  contactButton: '联系支持',
  guidesLink: '阅读储存空间指南',
}
