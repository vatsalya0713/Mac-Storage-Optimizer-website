import type { FreeMacCleanerCopy } from '@/content/pages/free-mac-cleaner'

export const freeMacCleanerCopy: FreeMacCleanerCopy = {
  metaTitle: '免费 Mac 清理工具：清除垃圾和重复文件，不是试用',
  metaDescription: '真正免费的 Mac 清理工具：永久免费扫描全部内容，累计可清理 2 GB 垃圾、重复文件和旧下载。没有试用期，无需账户和银行卡。',
  breadcrumb: '免费 Mac 清理工具',
  h1: '一款真正免费的',
  h1Accent: 'Mac 清理工具。',
  lead: '没有试用期，不需要信用卡。清除垃圾文件、查找重复文件、找出占用空间的大文件，下载后不到一分钟就能开始扫描。',
  freeLabel: '永久免费包含',
  freeFeatures: [
    '扫描整台 Mac，所有结果都可见，不模糊',
    '重复文件、大文件、旧文件、下载内容和垃圾',
    '累计免费清理最多 2 GB（终身额度）',
    '安全删除：所有内容先移到废纸篓',
    '无需账户、没有试用期、不需要信用卡',
  ],
  proLabel: 'Pro 解锁（一次付款 $12.99）',
  proFeatures: ['无限清理，没有 2 GB 上限', '能移除残留文件的 App 卸载器', '隐私清理和启动项管理', '自动定时扫描'],
  proLink: '查看完整价格',
  howTitle: '免费版如何运作',
  howLead: '三个步骤，无需账户，也没有试用倒计时。',
  steps: [
    { title: '1. 扫描', text: '点按一下扫描整台 Mac，或只扫描你选择的文件夹。' },
    { title: '2. 查看', text: '每个结果都列出大小和位置。由你决定移除什么。' },
    { title: '3. 清理', text: '所选项目会先移到废纸篓，因此仍然可以放回。' },
  ],
  compareTitle: '在比较免费的 Mac 清理工具？',
  compareLead: '与大家常考虑的工具进行客观的并排对比：',
  compareLinks: [
    { href: '/mac-cleaner', label: '如何选择最好的 Mac 清理工具' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: '2026 年最好的免费 Mac 清理工具' },
    { href: '/vs/onyx', label: 'MacDiskCleaner 与 OnyX 对比' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner 与 CleanMyMac 对比' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner 与 DaisyDisk 对比' },
  ],
  faq: [
    { q: 'MacDiskCleaner 真的免费，还是只是试用？', a: '没有试用期，也不会过期。扫描和查看永久免费，并且可以累计免费清理 2 GB，这是永久额度，不是限时优惠。' },
    {
      q: '有什么限制？',
      a: '唯一的限制是 2 GB 的终身清理额度：你可以随时扫描，查看每个重复文件、大文件和垃圾项目，但累计删除 2 GB 后，App 会在移除更多内容前要求 Pro（或授权密钥）。Pro 取消上限，并增加 App 卸载器、隐私清理、启动项管理和定时扫描。',
    },
    {
      q: '能在我的 MacBook 或 iMac 上使用吗？',
      a: '可以。支持 macOS 12 Monterey 及更高版本，适用于 Apple 芯片（M1 及更新机型）和 Intel Mac：MacBook Air、MacBook Pro、iMac、Mac mini、Mac Studio 和 Mac Pro。',
    },
    {
      q: '使用免费的 Mac 清理工具安全吗？',
      a: '只要清理工具会显示将要移除的内容，并把文件移到废纸篓而不是直接抹掉，就是安全的。MacDiskCleaner 的免费版和 Pro 都做到了这两点，并且绝不会碰系统文件夹、你的钥匙串或偏好设置。',
    },
    { q: '免费版会上传我的数据吗？', a: '不会。扫描和分析完全在你的 Mac 上进行。无论免费版还是 Pro，文件名、路径和内容都不会发送到服务器。' },
    {
      q: '以后升级会丢失什么吗？',
      a: '不会。Pro 只会增加功能：已清理的空间保持不变，扫描结果也会保留。Pro 取消 2 GB 上限，并解锁所有工具：大文件和开发数据清理、App 卸载器、隐私清理、启动项管理和定时扫描。',
    },
  ],
}
