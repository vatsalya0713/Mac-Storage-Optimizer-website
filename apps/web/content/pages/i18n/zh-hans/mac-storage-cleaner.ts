import type { ToolCopy } from '@/content/pages/tools/types'

export const macStorageCleanerCopy: ToolCopy = {
  metaTitle: 'Mac 储存空间清理：为任何 MacBook 释放空间 | MacDiskCleaner',
  metaDescription: '适用于 MacBook Air、MacBook Pro 和 iMac 的免费 Mac 储存空间清理工具：找出缓存、重复文件、大文件和旧备份，再安全移到废纸篓。',
  keywords: [
    'mac 储存空间清理',
    'macbook 储存空间清理',
    'mac 储存空间清理 免费',
    'macbook 清理内存空间 免费',
    'mac 储存空间清理软件',
    'mac 磁盘清理',
    '清理 mac 储存空间',
    'macbook 释放储存空间',
    'macbook air 清理储存空间',
    'macbook pro 清理储存空间',
  ],
  breadcrumb: 'Mac 储存空间清理',
  h1: '清理之前',
  h1Accent: '先让你看清一切的 Mac 储存空间清理工具。',
  lead: 'MacDiskCleaner 扫描你的 MacBook、iMac 或 Mac mini，准确显示什么填满了磁盘：App 缓存、旧下载、重复文件、被遗忘的 iPhone 备份、邮件附件和超过 1 GB 的文件。由你选择移除什么，每个项目都会移到废纸篓，方便放回。',
  heroPoints: ['免费下载', '无限次扫描', '先移到废纸篓，可撤销', '无需订阅'],
  imageAlt: 'MacDiskCleaner Mac 储存空间清理，显示 MacBook 上可清理的缓存、重复文件和大文件',
  stats: [
    { value: '2 GB', label: '免费清理，没有时间限制' },
    { value: '$12.99', label: 'Pro 一次买断，无需订阅' },
    { value: 'macOS 12+', label: '从 Monterey 到最新的 macOS' },
    { value: 'M1+ 和 Intel', label: '一个通用 App' },
  ],
  whatIsTitle: '什么是 Mac 储存空间清理工具？',
  whatIsText: 'Mac 储存空间清理工具是一种 App，用来找出 Mac 磁盘上不再需要的文件（缓存、日志、旧下载、重复文件、被遗忘的大文件和旧设备备份），并将其移除以释放空间。安全的工具会先列出每个项目，绝不碰 macOS 系统文件，并把你选择的内容移到废纸篓，而不是直接删除。MacDiskCleaner 全都做到了，而且扫描始终免费。',
  featuresTitle: 'MacBook 储存空间清理工具该做的一切',
  featuresLead: '一次扫描，涵盖所有藏着空间的地方，没有你的同意就不会移除任何内容。',
  features: [
    { title: '垃圾和缓存清理', text: '需要时会自动重建的 App 缓存、日志和临时文件，分组显示，让你看清每个 App 保留了什么。' },
    { title: '重复文件查找', text: '比对文件内容而不只是名称，每个文件始终保留一份。' },
    { title: '大文件和旧文件', text: '超过 100 MB、500 MB、1 GB 或 5 GB 的文件，以及几个月没有打开的文件。移除大文件属于 Pro 功能。', pro: true },
    { title: 'Space Lens（空间透镜）地图', text: '文件夹的彩色地图，一眼看出什么占用空间最多。' },
    { title: 'iPhone 备份和邮件附件', text: '找出旧的 iPhone 和 iPad 备份以及“邮件”保存的附件，它们是 MacBook 上最大的两类隐藏占用。' },
    { title: 'Auto-Clean（自动清理）', text: '每 7 天或每月将缓存、日志和旧临时文件移到废纸篓。免费用户在 2 GB 额度内使用。' },
    {
      title: '开发数据清理',
      text: 'Xcode DerivedData、node_modules 和构建文件夹，标注为 “Safe to rebuild”（可安全重建）或 “Review first”（请先查看）。',
      pro: true,
    },
    { title: '储存空间提醒', text: '启动磁盘快满时通知你，赶在 macOS 开始警告之前。' },
    { title: '用日常语言查找任何文件', text: '输入 “超过 1 GB 且早于 6 个月的视频”即可得到列表。免费。' },
  ],
  highlights: {
    title: '典型 MacBook 的储存空间藏在哪里',
    lead: '每台 Mac 的大小差别很大。以下是我们常见的范围，扫描会显示你的真实数字。',
    items: [
      {
        title: 'App 缓存',
        size: '通常 2–10 GB',
        text: '浏览器、Spotify、Slack、Adobe App 和游戏的缓存会连续增长数月。清除是安全的，App 会重建所需的内容。',
      },
      { title: '“下载”文件夹', size: '通常 5–30 GB', text: '只打开过一次、之后再没移动过的安装包、ZIP 文件、视频和 PDF。' },
      { title: 'iPhone 和 iPad 备份', size: '可能有几十 GB', text: '旧手机的每份本地备份都会留在 Mac 上，直到你删除它。' },
      { title: '重复文件', size: '通常 1–15 GB', text: '同样的照片、视频和文稿在不同文件夹中存了两份。' },
      { title: '大文件和被遗忘的文件', size: '超过 1 GB 的文件', text: '不再需要的旧屏幕录制、磁盘映像和项目导出文件。' },
      { title: '开发和 AI 数据', size: '可能达到 20–100 GB', text: '用于编程的 Mac 上的 Xcode 数据、node_modules、模拟器和下载的 AI 模型。' },
    ],
  },
  stepsTitle: '三步清理 Mac 的储存空间',
  steps: [
    { title: '扫描', text: '打开 MacDiskCleaner，按下 Scan（扫描）。它只在你的 Mac 上读取磁盘，不上传任何内容。' },
    { title: '查看', text: '每个项目都列出大小、位置和被找到的原因。勾选要移除的内容。' },
    { title: '清理', text: '所选文件会移到废纸篓。改变主意了？从废纸篓放回即可。' },
  ],
  guide: {
    title: 'Mac 储存空间清理指南：如何安全地为 MacBook 释放空间',
    lead: '大多数 Mac 储存空间问题都来自少数几个文件夹。这里告诉你什么真正在占用空间、哪些可以安全移除，以及如何选择值得信赖的清理工具。',
    sections: [
      {
        h: '为什么 MacBook 储存空间满得这么快',
        p: [
          '许多 MacBook Air 和 MacBook Pro 机型出厂为 256 GB 或 512 GB，macOS 本身及其更新就会占用不少。其余的在不知不觉中填满：App 保留缓存，“信息”和“邮件”保存每个附件，“照片”保留原件，而每份 iPhone 本地备份可能和手机本身一样大。',
          'macOS 需要可用空间才能运行。它使用磁盘进行内存交换、更新和存放临时文件，因此磁盘快满时，Mac 不只是空间不够，还会变慢。',
        ],
      },
      {
        h: 'Mac 储存空间清理工具该移除什么，不该碰什么',
        p: ['好的清理工具针对可以安全移除、或你显然不再需要的文件：'],
        list: ['App 会自行重建的缓存和日志', '同一文件的重复副本，始终保留一份', '旧下载、安装包和磁盘映像', '不再需要的旧 iPhone 和 iPad 备份', '经你查看后，几个月没有打开的大文件'],
        after: ['它绝不应删除 macOS 系统文件、未经询问删除你的文稿，或删除“照片”图库中的任何内容。MacDiskCleaner 会跳过受保护的系统文件夹，并把清理的所有内容先移到废纸篓。'],
      },
      {
        h: 'Mac 储存空间清理工具与内置的储存空间设置',
        p: [
          'macOS 的系统设置中有“储存空间”页面（通用 → 储存空间），提供“储存在 iCloud 中”和“自动清倒废纸篓”等建议。这是不错的起点，但它不会查找重复文件、不会按 App 显示缓存，也不会列出散落在各个文件夹中、被遗忘的大文件。清理工具补上了这些细节，MacDiskCleaner 还会在移除前解释每个项目。',
        ],
      },
      {
        h: '储存空间清理还是内存清理？',
        p: [
          '储存空间是存放文件的磁盘。内存（RAM）是打开的 App 当前使用的空间。储存空间清理工具释放磁盘空间；内存清理工具显示哪些 App 在使用内存，并帮你退出占用高的。MacDiskCleaner 两者兼顾：这里介绍的储存空间清理，以及菜单栏中免费的 Mac 内存清理。',
        ],
      },
      {
        h: '如何为 MacBook 选择安全的储存空间清理工具',
        p: ['安装任何清理工具之前，请检查以下几点：'],
        list: [
          '由 Apple 签名并公证，macOS 打开时不会发出警告',
          '移除前显示每个文件，不把任何内容藏在付费墙后面',
          '将文件移到废纸篓，而不是立即删除',
          '在你的 Mac 上扫描，不上传任何文件或文件名',
          '价格清楚：有免费版，或事先就能看到的一次性价格',
        ],
      },
      {
        h: 'MacBook 应该保留多少可用空间？',
        p: [
          '至少保留磁盘的 10–15%，在 256 GB 的 MacBook 上约为 20 GB。低于这个水平，macOS 更新可能失败，交换也会拖慢一切。磁盘快满时 MacDiskCleaner 可以提醒你，Auto-Clean 则能防止缓存再次堆积。',
        ],
      },
    ],
    ctaTitle: '看看什么填满了你的 Mac',
    ctaText: '扫描免费，移除任何内容之前都会显示每个文件。',
  },
  compareTitle: 'MacDiskCleaner 与其他 Mac 储存空间清理工具对比',
  compareLead: '大家最常比较的储存空间清理工具表现如何。',
  rows: [
    { label: '价格', values: ['免费版 + $12.99 一次买断 Pro', '订阅（约 $39.95/年起）', '免费版', '$9.99 一次买断'] },
    { label: '垃圾和缓存清理', values: [true, true, true, false] },
    { label: '重复文件查找', values: [true, true, false, false] },
    { label: '大文件和旧文件查找', values: [true, true, false, '通过地图手动查找'] },
    { label: '可视文件夹地图', values: [true, true, false, true] },
    { label: '无需订阅', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: '最好的 Mac 储存空间清理工具是哪一款？',
      a: '最好的工具会在移除前显示每个文件，将文件移到废纸篓，跳过系统文件，并且价格清楚。MacDiskCleaner 全都做到了，有免费版和一次付款 $12.99 的 Pro。CleanMyMac 是更全面的付费套件，DaisyDisk 是可视磁盘地图，OnyX 是免费的维护工具。',
    },
    {
      q: '有免费的 MacBook 储存空间清理工具吗？',
      a: '有。MacDiskCleaner 可免费下载：扫描不限次数，并可累计免费清理最多 2 GB，无需账户，也不是试用。Pro 一次付款 $12.99，清理不再受限，并增加移除大文件、开发数据清理和 App 卸载器。',
    },
    {
      q: '在 Mac 上使用储存空间清理工具安全吗？',
      a: '只要 App 会显示每个项目，并将文件移到废纸篓，就是安全的。MacDiskCleaner 绝不碰 macOS 系统文件夹，会说明每个文件被找到的原因，清理的所有内容都可以从废纸篓放回。',
    },
    {
      q: 'MacBook 能释放多少空间？',
      a: '取决于你如何使用 Mac。许多 MacBook 通过清理缓存、下载内容、重复文件和旧 iPhone 备份能释放 10–30 GB，用于编程或视频的 Mac 往往能释放更多。清理之前，扫描会显示你的准确数字。',
    },
    {
      q: '能在 M1 或更新的 MacBook Air 和 MacBook Pro 上使用吗？',
      a: '可以。MacDiskCleaner 是一个通用 App，包含 Apple 芯片和 Intel 的原生代码，可在 macOS 12 Monterey 或更高版本上运行，适用于 MacBook Air、MacBook Pro、iMac、Mac mini 和 Mac Studio。',
    },
    {
      q: '储存空间清理工具和内存清理工具有什么区别？',
      a: '储存空间清理工具释放保存文件的磁盘空间。内存清理工具处理的是 RAM，也就是打开的 App 使用的内存。MacDiskCleaner 两者都有：储存空间清理，以及菜单栏中免费的内存监视。',
    },
    {
      q: '为什么我 Mac 上的系统数据这么大？',
      a: '系统数据包含缓存、日志、时间机器快照、iPhone 备份和 App 数据。储存空间清理工具可以清除其中的缓存、日志和备份；macOS 需要空间时，快照会自行缩小。我们的系统数据指南会逐一解释。',
    },
    {
      q: '使用 iCloud 还需要储存空间清理工具吗？',
      a: '往往需要。iCloud 可以只在线上保留文件，但缓存、下载内容、重复文件、iPhone 备份和 App 数据仍然留在 Mac 上。清理工具能找出这些，iCloud 不能。',
    },
  ],
  related: [
    { href: '/blog/macbook-storage-cleaner', label: 'MacBook 储存空间清理：分步指南' },
    { href: '/mac-memory-cleaner', label: 'Mac 内存清理' },
    { href: '/disk-space-analyzer-mac', label: 'Mac 磁盘空间分析' },
    { href: '/clear-system-data-mac', label: '清理 Mac 的系统数据' },
    { href: '/large-file-finder-mac', label: 'Mac 大文件查找' },
    { href: '/duplicate-file-finder-mac', label: 'Mac 重复文件查找' },
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: '2026 年最好的 Mac 清理软件' },
    { href: '/blog/is-256gb-enough-macbook', label: 'MacBook 256 GB 够用吗？' },
  ],
  ctaTitle: '今天就为 Mac 释放空间',
  ctaText: '下载免费的 Mac 储存空间清理工具，几分钟完成扫描，移除任何内容之前先看到每个文件。',
}
