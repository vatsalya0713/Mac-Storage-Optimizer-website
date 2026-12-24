import type { DevelopersCopy } from '@/content/pages/developers'

export const developersCopy: DevelopersCopy = {
  metaTitle: '面向开发者的 Mac 清理：Xcode DerivedData、node_modules 与缓存',
  metaDescription: '安全清理 Mac 上的 Xcode DerivedData、node_modules、CocoaPods、Cargo、Gradle 和软件包缓存。能识别项目，绝不碰源代码或 .git。',
  breadcrumb: '面向开发者',
  h1: '从构建垃圾手里',
  h1Accent: '夺回你的磁盘。',
  lead: 'Xcode、Node、Gradle 等工具会悄悄用数 GB 可重新生成的文件填满 Mac。Developer（开发者）标签页会找出它们，告诉你哪些可以安全重建，并移到废纸篓，绝不碰你的源代码。',
  findsTitle: '能找到什么',
  findsLead: '七种工具链，涵盖工具会自行重建的所有产物。',
  colTool: '工具链',
  colItems: '清理内容',
  colRestore: '如何恢复',
  targets: [
    { tool: 'Xcode', items: 'DerivedData、Archives、iOS/watchOS DeviceSupport、模拟器缓存', restore: '下次构建或连接设备时重建' },
    {
      tool: 'JavaScript / Node',
      items: 'node_modules、.next 构建缓存、npm、Yarn 和 pnpm 缓存',
      restore: 'npm install、yarn 或 pnpm install',
    },
    {
      tool: 'Swift',
      items: '.build 文件夹、Swift Package Manager 缓存、CocoaPods 的 Pods 和缓存',
      restore: 'swift build, pod install',
    },
    { tool: 'Rust', items: 'Cargo 的 target 文件夹和 registry 缓存', restore: 'cargo build' },
    { tool: 'Python', items: '虚拟环境（.venv、venv）和 pip 缓存', restore: '用 python -m venv 重新创建，再安装依赖' },
    { tool: 'Java / Gradle / Android', items: 'Gradle 构建输出和 Gradle 缓存', restore: '下次 Gradle 构建时' },
    { tool: 'Homebrew 和 Go', items: 'Homebrew 下载内容和 Go 构建缓存', restore: '需要时重新获取' },
  ],
  safetyTitle: '为保护你的工作成果而设计',
  safety: [
    {
      title: '识别项目，而不是猜路径',
      text: '只有当清单文件（package.json、Cargo.toml、Podfile、build.gradle 等）就在旁边时，才会列出 node_modules、target 或 build 文件夹。源代码和 .git 文件夹绝不会被列入。',
    },
    {
      title: '“Safe to rebuild”（可安全重建）与 “Review first”（请先查看）',
      text: '过去两周内动过的项目、可能已发布的 Xcode Archives，以及 Xcode 打开时的 DerivedData，都会标为 “Review first”，且不会预先选中。',
    },
    { title: '始终先移到废纸篓', text: '所有内容都是移到废纸篓，而不是直接抹掉，因此可以放回。其余的由你的工具自动重新生成。' },
    { title: '快速且仅在本机', text: '扫描完全在你的 Mac 上进行。不会上传任何文件名或路径。' },
  ],
  safetyLink: 'MacDiskCleaner 如何保护你的文件',
  guidesTitle: '开发者清理指南',
  pricingTitle: '扫描免费，买断划算',
  pricingPoints: ['扫描全部内容，永久免费', '开发数据清理属于 Pro：$12.99 一次付款，无需订阅', '每次移除都会先移到废纸篓', '通用 App：支持 Apple 芯片和 Intel'],
  faq: [
    {
      q: '删除 node_modules 安全吗？',
      a: '安全。npm、Yarn 或 pnpm 会根据锁定文件完整重建 node_modules。MacDiskCleaner 只在旁边有 package.json 时才会列出它，将最近用过的项目标为 “Review first”，并移到废纸篓，方便恢复。',
    },
    {
      q: '可以删除 Xcode 的 DerivedData 吗？',
      a: '可以。DerivedData 保存的是 Xcode 会重新创建的构建产物和索引；之后的第一次构建会慢一些。请先退出 Xcode，如果它正在运行，MacDiskCleaner 会提醒你。',
    },
    {
      q: '应该删除 Xcode Archives 吗？',
      a: '只删除不再需要的。对已发布的版本进行崩溃日志符号化时需要 Archives，因此 MacDiskCleaner 将它们标为 “Review first”，绝不会预先选中。',
    },
    { q: '会清理 Docker 吗？', a: '它会显示 Docker 镜像、容器和构建缓存占用的空间（只读），并给出回收空间的命令。它绝不会自行删除 Docker 数据，因为这必须通过 Docker 完成。' },
    { q: '会碰我的源代码或 git 历史记录吗？', a: '不会。它只针对依赖文件夹、构建输出和工具缓存，并逐一对照同级的清单文件确认。.git 文件夹和源文件绝不会被列入。' },
    { q: 'Developer 标签页免费吗？', a: '扫描始终免费，你可以看到每个缓存和构建文件夹及其大小。移除开发文件属于 Pro（一次付款 $12.99，无需订阅）。' },
  ],
}
