import type { ClearSystemDataCopy } from '@/content/pages/clear-system-data'

export const clearSystemDataCopy: ClearSystemDataCopy = {
  metaTitle: '如何清理 Mac 的系统数据（安全分步指南，2026）',
  metaDescription: 'Mac 的“系统数据”到底包含什么，如何安全减少：快照、缓存、日志、iPhone 备份、Xcode，附具体命令。',
  breadcrumb: '清理系统数据',
  h1: '清理 Mac 的“系统数据”，',
  h1Accent: '用安全的方法。',
  lead: '在 Mac 的储存空间视图中，“系统数据”往往是最大、也最少被解释的一项。这里告诉你它到底包含什么，以及如何在不损坏任何东西的前提下缩小它。',
  quickTitle: '快速解答',
  quick: '“系统数据”无法作为一个整体删除，但可以缩小：移除旧的时间机器本地快照，清除 ~/Library 中的 App 缓存和日志，删除旧的 iPhone/iPad 备份，清除 Xcode 等开发数据，然后重新启动以清掉临时交换文件。在系统设置 → 通用 → 储存空间中查看结果。',
  insideTitle: '“系统数据”里通常有什么',
  inside: [
    { name: '时间机器本地快照', where: '由 macOS 管理；可用 tmutil 列出' },
    { name: 'App 缓存', where: '~/Library/Caches' },
    { name: '日志和诊断报告', where: '~/Library/Logs' },
    { name: 'iPhone 和 iPad 备份', where: '~/Library/Application Support/MobileSync/Backup' },
    { name: 'Xcode、模拟器和其他开发数据', where: '~/Library/Developer' },
    { name: '已删除 App 的残留', where: '~/Library/Application Support, ~/Library/Containers' },
    { name: '交换文件和临时文件', where: '由 macOS 在运行时创建；重新启动后清除' },
  ],
  manualTitle: '分步操作：手动减少系统数据',
  manualLead: '从上往下操作，前几步通常释放的空间最多。清除 App 缓存前先退出该 App。',
  manual: [
    { title: '1. 看看 macOS 显示什么', text: '打开系统设置 → 通用 → 储存空间，等待计算完成。记下“系统数据”的大小，方便之后对比。' },
    {
      title: '2. 移除旧的时间机器本地快照',
      text: '如果你使用时间机器，macOS 会在磁盘上保留本地快照，并计入“系统数据”。先列出快照，再用名称中的日期部分删除不需要的（空间不足时 macOS 也会自动移除它们）。',
      code: "tmutil listlocalsnapshots /\nsudo tmutil deletelocalsnapshots 2026-10-01-120000",
    },
    {
      title: '3. 清除 App 缓存',
      text: '在访达中选择前往 → 前往文件夹…，输入 ~/Library/Caches，将你常用 App（浏览器、Spotify、Slack、Adobe 等）的文件夹移到废纸篓。App 会重新创建所需的内容。',
    },
    { title: '4. 删除旧日志', text: '前往 ~/Library/Logs，移除旧的日志文件夹和 DiagnosticReports。它们只在排查问题时有用。' },
    {
      title: '5. 删除旧的 iPhone 和 iPad 备份',
      text: '连接 iPhone 或 iPad，在访达边栏中选择它，点按“管理备份”，删除不再需要的备份。如果没有设备，请打开 ~/Library/Application Support/MobileSync/Backup，将旧的备份文件夹移到废纸篓。一份完整备份可能有几十 GB。',
    },
    {
      title: '6. 清除 Xcode 和模拟器数据（开发者）',
      text: 'DerivedData 和旧模拟器可以安全移除；Xcode 会重新创建所需的内容。',
      code: "rm -rf ~/Library/Developer/Xcode/DerivedData\nxcrun simctl delete unavailable",
    },
    {
      title: '7. 移除已删除 App 的残留',
      text: '在 ~/Library/Application Support 和 ~/Library/Containers 中查找以已删除 App 命名的文件夹，将它们移到废纸篓。',
    },
    { title: '8. 清倒废纸篓并重新启动', text: '清倒废纸篓之前，空间不会真正释放。之后重新启动会清除交换文件和临时文件。再次查看“储存空间”，“系统数据”的数字可能要几分钟才会更新。' },
  ],
  avoidTitle: '不要删除这些',
  avoid: [
    '/System、/Library/Apple 或 /private 中的任何内容，macOS 保护它们是有原因的。',
    '你的钥匙串（~/Library/Keychains）和偏好设置（~/Library/Preferences）。',
    '仍在使用的 App 的容器（Containers），它们的文稿和设置就保存在里面。',
  ],
  fastTitle: '更快的方法：让 MacDiskCleaner 来找',
  fast: [
    { title: '看清实际构成', text: '一次扫描即可列出构成“系统数据”的缓存、日志、开发数据和 App 残留，并显示大小。' },
    { title: '选择要移除的内容', text: '安全的项目会有标注；需要再确认的项目标为 “Review first”（请先查看），且不会预先选中。' },
    { title: '安全清理', text: '所有内容都会先移到废纸篓，受保护的系统路径会被拦截，重要内容不会丢失。' },
  ],
  guideLink: '系统数据为什么这么大（100 GB 以上）？阅读完整解释',
  faq: [
    {
      q: 'Mac 上的“系统数据”到底是什么？',
      a: '它是“储存空间”里的兜底类别，凡是不属于应用程序、文稿、照片、iCloud 云盘或其他类别的内容都归在这里：缓存、日志、时间机器本地快照、设备备份、开发数据、App 支持文件和临时文件。',
    },
    {
      q: '可以清除 Mac 的系统数据吗？',
      a: '不能一次全部清除，但可以通过移除其中的内容来安全减少：旧的本地快照、缓存、日志、设备备份、开发数据和 App 残留。切勿删除 /System 中的文件或你的钥匙串。',
    },
    { q: '为什么我的系统数据超过 100 GB？', a: '通常是一两个原因造成的：没有清除的时间机器本地快照、多个旧的 iPhone/iPad 备份，或 Xcode 和模拟器数据。先检查这三项。' },
    { q: '重新启动能减少系统数据吗？', a: '能减少一点：重新启动会清除交换文件和部分临时文件，也让 macOS 有机会清除不再需要的快照。但不会移除缓存、备份或开发数据。' },
    {
      q: '删除 ~/Library/Caches 安全吗？',
      a: '清除单个 App 的缓存文件夹是安全的，它们会自动重建，只是 App 第一次打开时可能会慢一些。请先退出 App，并将文件夹移到废纸篓，而不是直接抹掉。',
    },
    { q: '为什么系统数据总是又变大？', a: '使用 Mac 时，缓存、日志和快照会不断重新生成。这是正常现象；每一两个月清理一次就能控制住，MacDiskCleaner Pro 还可以定时扫描。' },
  ],
  ctaTitle: '看看你的系统数据里到底有什么',
}
