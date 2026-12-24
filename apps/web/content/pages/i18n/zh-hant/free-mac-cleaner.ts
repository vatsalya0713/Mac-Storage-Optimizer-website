import type { FreeMacCleanerCopy } from '@/content/pages/free-mac-cleaner'

export const freeMacCleanerCopy: FreeMacCleanerCopy = {
  metaTitle: '免費 Mac 清理工具 — 清除垃圾與重複檔案，不是試用版',
  metaDescription: '真正免費的 Mac 清理工具：永久免費掃描，並可清理累計 2 GB 的垃圾、重複檔案和舊下載項目。沒有試用期，無需帳號或信用卡。',
  breadcrumb: '免費 Mac 清理工具',
  h1: '免費的 Mac 清理工具，',
  h1Accent: '真的免費。',
  lead: '沒有試用期，不需要信用卡。清除垃圾檔案、找出重複檔案，並找到佔用空間的大型檔案。下載後一分鐘內就能開始掃描。',
  freeLabel: '永久免費包含',
  freeFeatures: ['掃描整部 Mac，所有結果都看得到，不模糊', '重複、大型與舊檔案、下載項目和垃圾', '累計最多可免費清理 2 GB（終身額度）', '安全刪除：全部先進垃圾桶', '無需帳號、沒有試用期、不需要信用卡'],
  proLabel: 'Pro 解鎖（一次付款 $12.99）',
  proFeatures: ['無限清理，沒有 2 GB 上限', '連殘留檔案一起移除的 App 解除安裝', '隱私清理與啟動項目管理', '排程自動掃描'],
  proLink: '查看完整價格',
  howTitle: '免費版如何運作',
  howLead: '三個步驟，無需帳號，沒有試用倒數。',
  steps: [
    { title: '1. 掃描', text: '按一下即可掃描整部 Mac，或只掃描你選的檔案夾。' },
    { title: '2. 檢視', text: '每個結果都列出大小和位置，由你決定移除什麼。' },
    { title: '3. 清理', text: '選取的項目會先移到垃圾桶，之後仍可還原。' },
  ],
  compareTitle: '正在比較免費的 Mac 清理工具？',
  compareLead: '與大家常考慮的工具做誠實的並列比較：',
  compareLinks: [
    { href: '/mac-cleaner', label: '如何挑選最好的 Mac 清理工具' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: '2026 年最佳免費 Mac 清理工具' },
    { href: '/vs/onyx', label: 'MacDiskCleaner 與 OnyX 比較' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner 與 CleanMyMac 比較' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner 與 DaisyDisk 比較' },
  ],
  faq: [
    { q: 'MacDiskCleaner 真的免費，還是試用版？', a: '沒有試用期，也不會到期。掃描和瀏覽永久免費，並可免費清理累計 2 GB，不是限時優惠。' },
    {
      q: '有什麼限制？',
      a: '唯一的限制是終身 2 GB 的清理額度：你可以隨意掃描，並看到每個重複檔案、大型檔案和垃圾項目；但累計刪除 2 GB 後，App 會要求 Pro（或授權金鑰）才能繼續移除。Pro 取消上限，並加入 App 解除安裝、隱私清理、啟動項目管理和排程掃描。',
    },
    {
      q: '我的 MacBook 或 iMac 能用嗎？',
      a: '可以。支援 macOS 12 Monterey 以上的 Apple Silicon（M1 以上）與 Intel Mac，包括 MacBook Air、MacBook Pro、iMac、Mac mini、Mac Studio 和 Mac Pro。',
    },
    {
      q: '使用免費的 Mac 清理工具安全嗎？',
      a: '只要清理工具會先顯示要移除的內容，並移到垃圾桶而不是直接抹除，就是安全的。MacDiskCleaner 的免費版和 Pro 都做到這兩點，而且絕不碰系統檔案夾、鑰匙圈或偏好設定。',
    },
    { q: '免費版會上傳我的資料嗎？', a: '不會。掃描和分析完全在你的 Mac 上進行，不論免費版或 Pro，檔名、路徑和內容都不會傳送到伺服器。' },
    {
      q: '之後升級會失去什麼嗎？',
      a: '不會。Pro 只會增加功能：已釋出的空間和掃描結果都會保留。Pro 取消 2 GB 上限，並解鎖所有工具：大型檔案與開發資料清理、App 解除安裝、隱私清理、啟動項目管理和排程掃描。',
    },
  ],
}
