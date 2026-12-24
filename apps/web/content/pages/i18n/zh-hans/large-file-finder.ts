import type { ToolCopy } from '@/content/pages/tools/types'

export const largeFileFinderCopy: ToolCopy = {
  metaTitle: 'Mac 大文件查找：快速找出大文件 | MacDiskCleaner',
  metaDescription: '几秒内找出 Mac 上最大的文件：按 100 MB、500 MB、1 GB 或 5 GB 筛选，发现从不打开的旧文件，并安全移到废纸篓。',
  keywords: ['mac 大文件查找', 'mac 查找大文件', 'mac 怎么找大文件', 'mac 最大的文件', 'mac 按大小搜索文件', 'mac 删除大文件', 'mac 旧文件'],
  breadcrumb: '大文件查找',
  h1: '找出藏在 Mac 上的',
  h1Accent: '最大文件。',
  lead: '填满 Mac 的通常是旧视频、磁盘映像、压缩包和被遗忘的下载。MacDiskCleaner 按大小列出每个大文件，以及几个月没有打开的文件，让你点按几下就能清出数 GB。',
  heroPoints: ['免费扫描', '大小筛选最高 5 GB', '旧文件查找', '先移到废纸篓'],
  imageAlt: 'MacDiskCleaner 大文件查找，按大小列出 Mac 上最大的文件',
  whatIsTitle: '什么是大文件查找工具？',
  whatIsText: '大文件查找工具会扫描 Mac，列出超过你所选大小的文件，最大的在前，并显示位置。少数几个大文件往往比成千上万个小文件更占空间，因此这是释放储存空间最快的方法。',
  featuresTitle: '几秒找到大文件',
  featuresLead: '先看到最值得移除的文件。',
  features: [
    { title: '大小筛选', text: '显示超过 100 MB、500 MB、1 GB 或 5 GB 的文件，最大的在前。' },
    { title: '旧文件', text: '很久没有打开的文件，从 30 天到 1 年，由你选择。' },
    {
      title: '用日常语言搜索',
      text: '输入 “超过 2 GB 的视频”或 “超过一年的 zip”，马上得到列表。',
    },
    { title: 'Space Lens（空间透镜）地图', text: '用彩色地图查看大文件在文件夹中的位置，方块大小代表占用的空间。' },
    { title: '打开或显示', text: '决定移除之前，可以打开文件或在访达中显示。' },
    { title: '先移到废纸篓', text: '移除的文件会移到废纸篓，在清倒之前都可以放回。' },
  ],
  stepsTitle: '三步找出并移除大文件',
  steps: [
    { title: '扫描', text: '扫描个人文件夹或你选择的文件夹。' },
    { title: '筛选', text: '选择大小，先看最大的文件，或切换到 Old Files（旧文件）。' },
    { title: '移除', text: '将不需要的内容移到废纸篓，找回空间。' },
  ],
  compareTitle: 'MacDiskCleaner 与其他查找大文件的方法对比',
  compareLead: '大家最常比较的 App 如何查找大文件。',
  rows: [
    { label: '价格', values: ['免费版 + $12.99 一次买断 Pro', '订阅（约 $39.95/年起）', '免费版', '$9.99 一次买断'] },
    { label: '大文件和旧文件查找', values: [true, true, false, '通过地图手动查找'] },
    { label: '可视文件夹地图', values: [true, true, false, true] },
    { label: '重复文件查找', values: [true, true, false, false] },
    { label: '垃圾和缓存清理', values: [true, true, true, false] },
    { label: '免费选项', values: ['完整扫描 + 2 GB 清理，没有时间限制', '7 天试用', '完全免费', '试用版可扫描但不能删除'] },
  ],
  faq: [
    {
      q: '如何在 Mac 上查找大文件？',
      a: '在访达中按 ⌘F，选择种类 → 其他 → 文件大小，将“大于”设为 1 GB。在系统设置 → 通用 → 储存空间 → 文稿中也能看到大文件。MacDiskCleaner 会在一处列出整台 Mac 上的所有大文件，最大的在前。',
    },
    {
      q: '哪些大文件可以安全删除？',
      a: '旧安装包（.dmg、.pkg）、已解压的压缩包、看过的下载视频和旧的 iPhone 备份通常是安全的。避免碰系统文件夹和 App 包内的文件，MacDiskCleaner 会为你拦截这些。',
    },
    { q: '大文件查找免费吗？', a: '免费，查找是免费的。扫描并列出大文件和旧文件免费，没有时间限制。从列表中将大文件移到废纸篓属于 Pro（一次付款 $12.99）；旧文件计入免费的 2 GB 清理额度。' },
    {
      q: '可以撤销删除大文件吗？',
      a: '可以。MacDiskCleaner 会将文件移到废纸篓。在清倒之前，可在 Recently Deleted（最近删除）界面使用 Put Back（放回），或在访达的废纸篓中使用“放回原处”。',
    },
    { q: '为什么看不到某些文件夹？', a: '在你允许“完全磁盘访问权限”之前，macOS 会保护部分文件夹。请在系统设置 → 隐私与安全性 → 完全磁盘访问权限中允许访问，以包含桌面、文稿和下载。' },
  ],
  related: [
    { href: '/blog/find-delete-large-files-mac', label: '如何在 Mac 上查找并删除大文件' },
    { href: '/disk-space-analyzer-mac', label: 'Mac 磁盘空间分析' },
    { href: '/duplicate-file-finder-mac', label: 'Mac 重复文件查找' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Mac 储存空间不足？解决方法' },
  ],
  ctaTitle: '找出你最大的文件',
  ctaText: '免费下载，几秒内看到 Mac 上最大的文件。',
}
