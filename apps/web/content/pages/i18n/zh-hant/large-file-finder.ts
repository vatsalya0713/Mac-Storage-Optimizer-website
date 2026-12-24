import type { ToolCopy } from '@/content/pages/tools/types'

export const largeFileFinderCopy: ToolCopy = {
  metaTitle: 'Mac 大型檔案搜尋：快速找出大檔案 | MacDiskCleaner',
  metaDescription: '幾秒內找出 Mac 上最大的檔案：依 100 MB、500 MB、1 GB 或 5 GB 篩選，找出從不打開的舊檔案，並安全移到垃圾桶。',
  keywords: ['mac 大型檔案 搜尋', 'mac 尋找大檔案', 'mac 找出佔空間的檔案', 'mac 最大的檔案', 'mac 依檔案大小搜尋', 'mac 刪除大型檔案', 'mac 舊檔案 清理'],
  breadcrumb: '大型檔案搜尋',
  h1: '找出藏在 Mac 裡',
  h1Accent: '最大的檔案。',
  lead: '塞滿 Mac 的通常是舊影片、磁碟映像檔、封存檔和遺忘的下載項目。MacDiskCleaner 依大小列出每個大型檔案，以及你幾個月沒打開的檔案，按幾下就能釋出數 GB。',
  heroPoints: ['免費掃描', '最高 5 GB 的大小篩選', '舊檔案搜尋', '先移到垃圾桶'],
  imageAlt: 'MacDiskCleaner 大型檔案搜尋，依大小列出 Mac 上最大的檔案',
  whatIsTitle: '什麼是大型檔案搜尋工具？',
  whatIsText: '它會掃描你的 Mac，列出超過你所選大小的檔案，由大到小並附上位置。少數幾個大檔案往往比數千個小檔案更佔空間，所以這是釋出儲存空間最快的方法。',
  featuresTitle: '幾秒內找出大檔案',
  featuresLead: '先看到最值得移除的檔案。',
  features: [
    { title: '大小篩選', text: '顯示超過 100 MB、500 MB、1 GB 或 5 GB 的檔案，由大到小。' },
    { title: '舊檔案', text: '很久沒打開的檔案，時間由你選擇，從 30 天到 1 年。' },
    {
      title: '用日常語句搜尋',
      text: '輸入「超過 2 GB 的影片」或「超過一年的 zip」，馬上就有清單。',
    },
    { title: 'Space Lens 地圖', text: '用依空間大小繪製的彩色地圖，查看大檔案藏在哪些檔案夾裡。' },
    { title: '打開或顯示位置', text: '決定移除之前，可以打開檔案或在 Finder 中顯示。' },
    { title: '先進垃圾桶', text: '移除的檔案會進垃圾桶，在清空之前都能還原。' },
  ],
  stepsTitle: '三個步驟找出並移除大型檔案',
  steps: [
    { title: '掃描', text: '掃描個人專屬檔案夾或你選擇的檔案夾。' },
    { title: '篩選', text: '選擇大小，從最大的檔案看起，或切換到「Old Files」（舊檔案）。' },
    { title: '移除', text: '將不需要的檔案移到垃圾桶，找回空間。' },
  ],
  compareTitle: 'MacDiskCleaner 與其他尋找大型檔案的方法',
  compareLead: '大家最常比較的 App 如何找出大檔案。',
  rows: [
    { label: '價格', values: ['免費版 + Pro 一次買斷 $12.99', '訂閱（每年約 $39.95 起）', '免費版', '$9.99 一次買斷'] },
    { label: '大型與舊檔案搜尋', values: [true, true, false, '透過地圖手動尋找'] },
    { label: '視覺化檔案夾地圖', values: [true, true, false, true] },
    { label: '重複檔案搜尋', values: [true, true, false, false] },
    { label: '垃圾與快取清理', values: [true, true, true, false] },
    { label: '免費選項', values: ['完整掃描 + 2 GB 清理，無時間限制', '7 天試用', '完全免費', '試用版可掃描但無法刪除'] },
  ],
  faq: [
    {
      q: '如何在 Mac 上找出大型檔案？',
      a: '在 Finder 中按 ⌘F，選擇「種類」→「其他」→「檔案大小」，並設定大於 1 GB。在「系統設定」→「一般」→「儲存空間」→「文件」也能看到大型檔案。MacDiskCleaner 則會在同一處列出整部 Mac 的大型檔案，由大到小。',
    },
    {
      q: '哪些大型檔案可以安全刪除？',
      a: '舊的安裝程式（.dmg、.pkg）、已解壓縮的封存檔、看過的下載影片和舊的 iPhone 備份通常都很安全。請避開系統檔案夾和 App 內部的檔案，MacDiskCleaner 會替你封鎖這些。',
    },
    {
      q: '大型檔案搜尋免費嗎？',
      a: '是的，搜尋免費。掃描並列出大型與舊檔案完全免費，沒有時間限制。從清單將大型檔案移到垃圾桶屬於 Pro（$12.99 一次買斷）；清理舊檔案則計入免費的 2 GB 額度。',
    },
    { q: '可以復原刪除的大型檔案嗎？', a: '可以。MacDiskCleaner 會將檔案移到垃圾桶。在清空之前，可從「Recently Deleted」（最近刪除）畫面或 Finder 的垃圾桶還原。' },
    { q: '為什麼看不到某些檔案夾？', a: '在你允許「完全取用磁碟」之前，macOS 會保護部分檔案夾。若要包含「桌面」、「文件」和「下載項目」，請到「系統設定」→「隱私權與安全性」→「完全取用磁碟」允許。' },
  ],
  related: [
    { href: '/blog/find-delete-large-files-mac', label: '如何在 Mac 上找出並刪除大型檔案' },
    { href: '/disk-space-analyzer-mac', label: 'Mac 磁碟空間分析' },
    { href: '/duplicate-file-finder-mac', label: 'Mac 重複檔案搜尋' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Mac 儲存空間不足怎麼辦？' },
  ],
  ctaTitle: '找出你最大的檔案',
  ctaText: '免費下載，幾秒內看到 Mac 上最大的檔案。',
}
