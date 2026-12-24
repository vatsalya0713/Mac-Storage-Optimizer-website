import type { ComparisonCopy } from '@/content/pages/vs'

export const vsCleanMyMac: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner 与 CleanMyMac 对比（2026）：$12.99 买断还是订阅',
  metaDescription: 'MacDiskCleaner 与 CleanMyMac 对比，并以 OnyX 作参考：订阅与买断价格、免费版、功能、恶意软件工具和安全性。',
  breadcrumb: 'vs. CleanMyMac',
  h1: 'MacDiskCleaner 与 CleanMyMac 对比',
  lead: '两款热门的 Mac 清理工具，价格模式却大不相同：一个是年度订阅，一个是 $12.99 一次买断；另以免费的 OnyX 作参考。这里是客观的并排对比，帮你选对工具。',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX'],
  rows: [
    { label: '价格', values: ['免费版 + $12.99 一次买断 Pro', '订阅（约 $39.95/年起）或价格更高的一次性授权', '免费版'] },
    { label: '免费选项', values: ['永久免费：完整扫描 + 2 GB 清理', '7 天试用，之后需付费方案', '完全免费'] },
    { label: '垃圾和缓存清理', values: [true, true, true] },
    { label: '重复文件查找', values: [true, true, false] },
    { label: '大文件和旧文件查找', values: [true, true, false] },
    { label: 'App 卸载器（移除残留）', values: ['Pro', true, false] },
    { label: '开发数据清理（Xcode、node_modules 等）', values: [true, '部分支持', false] },
    { label: '恶意软件扫描', values: [false, true, false] },
    { label: '高级系统维护脚本', values: [false, '部分', true] },
    { label: '引导式、适合新手的界面', values: [true, true, false] },
    { label: '先将文件移到废纸篓', values: [true, true, '取决于具体任务'] },
  ],
  tableNote: '竞品价格为大致标价，会因地区和促销而异。当前价格请查看各厂商网站。',
  differencesTitle: '主要区别',
  differences: [
    {
      title: '价格模式',
      text: 'CleanMyMac 主要以年度订阅销售；它的一次性授权只涵盖当前的主要版本。OnyX 免费。MacDiskCleaner 有不会过期的免费版，以及 $12.99 一次买断、包含终身更新的 Pro。',
    },
    {
      title: '功能范围',
      text: 'CleanMyMac 是最全面的套件，除清理外还有恶意软件扫描、性能工具和 App 更新功能。MacDiskCleaner 专注于储存空间：垃圾、重复文件、大文件和旧文件、开发缓存、卸载和隐私。OnyX 是面向有经验用户的维护工具箱。',
    },
    {
      title: '易用性',
      text: 'CleanMyMac 和 MacDiskCleaner 会引导你，并在移除前说明每个项目是什么。OnyX 提供强大的系统任务，但说明很少，因此适合清楚自己在做什么的人。',
    },
  ],
  verdictTitle: '应该选哪一个？',
  verdicts: [
    { name: 'MacDiskCleaner', text: '如果你想要专注、无需订阅的储存空间清理工具，它最合适：真正能用的免费版，之后一次付款 $12.99。' },
    { name: 'CleanMyMac', text: '如果你想要最全面的一体化功能（包括恶意软件扫描），并且不介意年费，它最合适。' },
    { name: 'OnyX', text: '如果你懂技术，想要免费的手动维护工具，并且不需要查找重复文件或大文件，它最合适。' },
  ],
  faq: [
    {
      q: 'CleanMyMac 比 OnyX 更好吗？',
      a: '它们做的事情不同。CleanMyMac 是带恶意软件扫描的引导式付费一体化清理工具；OnyX 是面向高级用户的免费维护工具。如果你主要是想找回磁盘空间，像 MacDiskCleaner 这样专注的清理工具只需一次付款 $12.99 就能满足。',
    },
    {
      q: 'CleanMyMac 有免费的替代品吗？',
      a: '有。OnyX 完全免费，但偏技术。MacDiskCleaner 有不限时间的免费版：扫描全部内容并清理最多 2 GB，如有需要再一次付款 $12.99 升级。',
    },
    { q: 'CleanMyMac 是订阅制吗？', a: '主要是。MacPaw 以年度订阅销售 CleanMyMac，也提供一次性授权，但只包含当前主要版本的更新。' },
    { q: '可以同时使用 MacDiskCleaner 和 OnyX 吗？', a: '可以。许多人偶尔用 OnyX 运行维护脚本，用 MacDiskCleaner 找出并安全移除真正占用空间的文件。' },
  ],
  ctaTitle: '决定之前，先试试 MacDiskCleaner',
  ctaText: '免费下载，无需账户。看看它在你的 Mac 上到底能找到什么。',
  related: [
    { href: '/vs/onyx', label: 'MacDiskCleaner 与 OnyX 详细对比' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner 与 DaisyDisk 对比' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: '最好的免费 Mac 清理工具' },
  ],
}

export const vsDaisyDisk: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner 与 DaisyDisk 对比（2026）：磁盘地图还是引导式清理',
  metaDescription: 'DaisyDisk（$9.99）绘制磁盘地图，由你手动删除；MacDiskCleaner 为你找出垃圾、重复文件和大文件，还有免费版。',
  breadcrumb: 'vs. DaisyDisk',
  h1: 'MacDiskCleaner 与 DaisyDisk 对比',
  lead: 'DaisyDisk 会绘制漂亮的磁盘地图，然后由你决定删除什么。MacDiskCleaner 会主动为你寻找垃圾、重复文件和大文件，并且有真正免费的版本。',
  columns: ['MacDiskCleaner', 'DaisyDisk'],
  rows: [
    { label: '价格', values: ['免费版 + $12.99 一次买断 Pro', '$9.99 一次买断'] },
    { label: '免费选项', values: ['扫描全部内容 + 清理最多 2 GB', '试用版可扫描但不能删除'] },
    { label: '交互式可视磁盘地图', values: [false, true] },
    { label: '文件夹大小浏览', values: ['Space Lens', true] },
    { label: '垃圾和缓存清理', values: [true, false] },
    { label: '重复文件查找', values: [true, false] },
    { label: '大文件和旧文件查找', values: [true, '通过地图手动查找'] },
    { label: 'App 卸载器（移除残留）', values: ['Pro', false] },
    { label: '开发数据清理（Xcode、node_modules 等）', values: [true, false] },
    { label: '删除前可查看文件', values: [true, true] },
  ],
  tableNote: 'DaisyDisk 价格来自开发者网站；一个授权最多可用于五台个人 Mac。',
  differencesTitle: '主要区别',
  differences: [
    {
      title: '探索与查找',
      text: '想看空间去了哪里，DaisyDisk 是最好的方式：它的旭日图可以深入任何文件夹。MacDiskCleaner 则会搜索特定类型的浪费（重复文件、缓存、旧下载、开发数据），并为你列出来。',
    },
    {
      title: '清理',
      text: '在 DaisyDisk 中，你要自己收集项目并删除。MacDiskCleaner 会建议哪些内容安全，将有风险的标为 “Review first”（请先查看），并把所有内容移到废纸篓。',
    },
    { title: '免费使用', text: 'DaisyDisk 的试用版可以扫描，但不能删除。MacDiskCleaner 的免费版可以扫描全部内容，并累计清理最多 2 GB，没有时间限制。' },
  ],
  deepDive: {
    title: 'DaisyDisk 和 MacDiskCleaner 的实际使用',
    sections: [
      {
        h: 'DaisyDisk 如何运作',
        p: [
          '选择一个磁盘，DaisyDisk 会扫描并绘制旭日图。每一圈代表一层文件夹，每一段的大小代表它占用的空间，因此过大的文件夹一眼就能看到。点按可深入查看，把不再需要的内容拖到底部的收集区，完成后删除收集的项目。',
          '它是出色的探索方式。但所有决定都由你来做：DaisyDisk 会显示某个文件夹有 40 GB，却不会告诉你里面的内容能否安全移除。',
        ],
      },
      {
        h: 'MacDiskCleaner 如何运作',
        p: [
          'MacDiskCleaner 从通常会填满 Mac 的浪费类型入手，直接寻找它们。重复文件按内容匹配，因此改过名的副本也能找到。大文件和旧文件、被遗忘的下载、垃圾和缓存，以及 Xcode DerivedData、模拟器和 node_modules 等开发数据，都有各自的列表，并显示大小和位置。',
          '移除内容时会先进入废纸篓，并可从 Recently Deleted（最近删除）中恢复。想逐个文件夹查看时，Space Lens（空间透镜）会按大小列出文件夹，不过它不是旭日图。',
        ],
      },
      {
        h: '各自的不足',
        p: [
          'DaisyDisk 无法告诉你哪两张照片完全相同，或哪些缓存会自动重建，因此你需要了解自己在看什么。MacDiskCleaner 没有 DaisyDisk 那样的可视地图，免费版累计清理 2 GB 后停止清理；扫描始终免费。',
        ],
      },
      {
        h: '系统数据呢？',
        p: [
          '两款 App 都会显示较大的“系统数据”或“隐藏”用量，而且无法直接打开。它通常由缓存、日志、时间机器本地快照和 App 支持文件组成。不要用任何一款 App 盲目删除系统文件夹；我们的系统数据清理指南说明了哪些可以安全移除以及如何操作。',
        ],
      },
    ],
  },
  verdictTitle: '应该选哪一个？',
  verdicts: [
    { name: 'MacDiskCleaner', text: '如果你希望由 App 为你找出浪费（重复文件、垃圾、开发缓存）并安全移除，它最合适。' },
    { name: 'DaisyDisk', text: '如果你喜欢以可视化方式探索磁盘，并愿意手动决定一切，它最合适。' },
  ],
  faq: [
    { q: 'DaisyDisk 有什么不同？', a: 'DaisyDisk 的强项是交互式的磁盘旭日图：以可视化方式浏览文件夹，再手动删除。它不会自动搜索重复文件、垃圾文件或 App 残留。' },
    { q: '可以两个都用吗？', a: '当然。有些人用 DaisyDisk 探索储存空间，用 MacDiskCleaner 自动检测重复文件和垃圾，并通过废纸篓安全移除。' },
    {
      q: 'MacDiskCleaner 有可视化的空间分布吗？',
      a: '有：Storage（储存空间）视图按类别显示用量，Space Lens 按大小列出文件夹，可以深入查看。它不是 DaisyDisk 那样的旭日图。',
    },
    { q: 'DaisyDisk 免费吗？', a: 'DaisyDisk 有可以扫描磁盘的免费试用版，但删除文件需要 $9.99 的授权。' },
    {
      q: 'DaisyDisk 能找到重复文件吗？',
      a: '不能。DaisyDisk 显示文件夹和文件占用多少空间，但不会比对文件内容。MacDiskCleaner 的重复文件查找按内容匹配，因此名称不同的副本也能找到。',
    },
    {
      q: 'DaisyDisk 和 MacDiskCleaner 哪个更好？',
      a: '取决于你的使用方式。如果想以可视化方式探索磁盘并自己决定一切，DaisyDisk 很出色。如果希望 App 为你找出重复文件、垃圾、旧下载和开发数据，MacDiskCleaner 更合适，而且可以免费试用。',
    },
  ],
  ctaTitle: '让 MacDiskCleaner 为你找出浪费的空间',
  ctaText: '免费下载，一次扫描找出重复文件、垃圾和大文件。',
  related: [
    { href: '/blog/find-delete-large-files-mac', label: '如何在 Mac 上查找大文件' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: '最好的 Mac 储存空间清理 App' },
    { href: '/clear-system-data-mac', label: '如何清理 Mac 的系统数据' },
  ],
}

export const vsOnyx: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner 与 OnyX 对比（2026）：哪款免费 Mac 清理工具适合你？',
  metaDescription: 'OnyX 与 MacDiskCleaner 对比：面向高级用户的免费维护工具箱，与能查找重复文件和大文件、带免费版的引导式清理工具。',
  breadcrumb: 'vs. OnyX',
  h1: 'MacDiskCleaner 与 OnyX 对比',
  lead: 'OnyX 是免费而强大的维护工具，适合懂技术的用户。MacDiskCleaner 有引导，适合新手，并能找出 OnyX 不会查找的重复文件和大文件。',
  columns: ['MacDiskCleaner', 'OnyX'],
  rows: [
    { label: '价格', values: ['免费版 + $12.99 一次买断 Pro', '免费版'] },
    { label: '垃圾和缓存清理', values: [true, true] },
    { label: '重复文件查找', values: [true, false] },
    { label: '大文件和旧文件查找', values: [true, false] },
    { label: '文件夹大小浏览', values: ['Space Lens', false] },
    { label: 'App 卸载器（移除残留）', values: ['Pro', false] },
    { label: '开发数据清理（Xcode、node_modules 等）', values: [true, false] },
    { label: '启动项管理', values: ['Pro', false] },
    { label: '维护脚本、重建 Spotlight（聚焦）/Launch Services', values: [false, true] },
    { label: '隐藏的 macOS 设置', values: [false, true] },
    { label: '一个版本适用于所有近期的 macOS', values: [true, '每个 macOS 版本需单独的版本'] },
    { label: '先显示将要移除的内容', values: [true, '部分支持'] },
  ],
  tableNote: 'OnyX 由 Titanium Software 开发，并为每个主要的 macOS 版本发布专用版本。',
  differencesTitle: '主要区别',
  differences: [
    { title: '用途', text: 'OnyX 是维护工具箱：运行维护脚本、重建数据库和索引、清除缓存，并开放隐藏设置。MacDiskCleaner 则是为了回答“什么在占用我的空间？”，并安全地移除它。' },
    { title: '查找空间', text: 'MacDiskCleaner 会扫描重复文件、大文件和旧文件、旧下载、开发缓存和 App 残留，并显示各自的大小。OnyX 没有重复文件或大文件查找功能。' },
    { title: '适合谁', text: 'OnyX 假定你知道每个任务的作用。MacDiskCleaner 会解释每个项目，将有风险的标为 “Review first”（请先查看），并把所有内容移到废纸篓。' },
  ],
  deepDive: {
    title: 'OnyX 和 MacDiskCleaner 的实际使用',
    sections: [
      {
        h: 'OnyX 擅长什么',
        p: [
          '当 macOS 本身出问题时，OnyX 最能发挥作用。如果“聚焦”找不到文件，可以重建索引。如果“打开方式”菜单出现重复的 App，可以重建 Launch Services 数据库。它还可以运行 macOS 维护任务、清除系统和用户缓存，并更改系统设置中没有开关的访达、程序坞和截屏隐藏设置。',
          '由于 OnyX 每次只针对一个 macOS 版本，请下载与系统匹配的版本。首次启动时，它会提议检查启动磁盘的结构，有些任务会要求输入管理员密码或重新启动。',
        ],
      },
      {
        h: 'MacDiskCleaner 擅长什么',
        p: [
          'MacDiskCleaner 回答的是另一个问题：什么填满了我的磁盘，哪些可以安全移除？一次扫描按类别显示用量，Space Lens（空间透镜）按大小列出文件夹。各个独立的视图分别查找重复文件（按内容匹配，而不只是名称）、大文件和旧文件、被遗忘的下载、垃圾和缓存，以及 Xcode DerivedData、模拟器和 node_modules 文件夹等开发数据。',
          '移除之前，每个项目都会显示大小和位置；移除的文件先进入废纸篓，改变主意时可从 Recently Deleted（最近删除）中恢复。',
        ],
      },
      {
        h: '关于清理缓存',
        p: [
          '两款 App 都能清除缓存，但使用 Mac 时缓存会重新生成。清除后能暂时释放空间，之后 App 第一次启动可能会稍慢。在大多数 Mac 上，效果最大的是其他地方：重复的照片和视频、旧安装包和磁盘映像、大型下载以及开发构建数据。MacDiskCleaner 的重点正是这些。',
        ],
      },
      {
        h: '可以两个都用吗？',
        p: ['可以，它们不会冲突。合理的做法是在储存空间不足时使用 MacDiskCleaner，把 OnyX 留给 macOS 某些功能不正常时偶尔的维护。只要避免同时在两款 App 中清理缓存即可。'],
      },
    ],
  },
  verdictTitle: '应该选哪一个？',
  verdicts: [
    { name: 'MacDiskCleaner', text: '如果你的目标是安全地找回磁盘空间，并希望有引导式扫描和不会过期的免费版，它最合适。' },
    { name: 'OnyX', text: '如果你想要免费的手动系统维护和自定设置，并且熟悉技术选项，它最合适。' },
  ],
  faq: [
    { q: '使用 OnyX 安全吗？', a: 'OnyX 是历史悠久、知名的免费工具。按设计用途使用是安全的，但它假定你了解每个任务，没有引导式的“这些可以安全清理”视图。' },
    { q: 'OnyX 能找到重复文件或大文件吗？', a: '不能。OnyX 专注于维护、缓存清理和设置。要查找重复文件和大文件，需要 MacDiskCleaner 这样的其他工具。' },
    { q: 'OnyX 免费吗？', a: '是的，OnyX 免费。请只从开发者 Titanium Software 下载，并选择与你的 macOS 匹配的版本。' },
    {
      q: '既然 OnyX 免费，为什么要为 MacDiskCleaner Pro 付费？',
      a: '你可能并不需要：免费版可以扫描全部内容，并清理最多 2 GB。Pro（一次付款 $12.99）取消上限，并增加引导式卸载器、隐私清理、启动项管理和定时扫描。',
    },
    {
      q: 'OnyX 能在最新的 macOS 上运行吗？',
      a: 'OnyX 为每个主要的 macOS 版本发布单独的版本，新版本可能在 Apple 推出新 macOS 之后一段时间才会出现。请在开发者网站上查看与你的 Mac 匹配的版本。MacDiskCleaner 是一个 App，适用于 macOS 12 Monterey 及更高版本。',
    },
    {
      q: '可以在同一台 Mac 上使用 OnyX 和 MacDiskCleaner 吗？',
      a: '可以，它们不会冲突：用 MacDiskCleaner 找出并移除占用空间的内容，用 OnyX 偶尔进行系统维护。避免同时在两款 App 中清理缓存。',
    },
  ],
  ctaTitle: '看看 OnyX 无法显示的内容',
  ctaText: '免费下载，一次扫描找出重复文件、大文件和残留。',
  related: [
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: '最好的免费 Mac 清理工具' },
    { href: '/blog/how-to-clean-junk-files-mac', label: '如何清理 Mac 上的垃圾文件' },
  ],
}
