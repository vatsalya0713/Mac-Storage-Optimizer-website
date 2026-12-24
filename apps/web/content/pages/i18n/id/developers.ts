import type { DevelopersCopy } from '@/content/pages/developers'

export const developersCopy: DevelopersCopy = {
  metaTitle: 'Pembersih Mac untuk developer: Xcode DerivedData, node_modules, cache',
  metaDescription: 'Bersihkan Xcode DerivedData, node_modules, CocoaPods, Cargo, Gradle, dan cache paket dengan aman di Mac. Mengenali proyek, tidak menyentuh kode atau .git.',
  breadcrumb: 'Untuk developer',
  h1: 'Rebut kembali disk dari',
  h1Accent: 'sampah build.',
  lead: 'Xcode, Node, Gradle, dan alat lain diam-diam memenuhi Mac dengan gigabyte file yang bisa dibuat ulang. Tab Developer menemukannya, memberi tahu mana yang aman dibangun ulang, dan memindahkannya ke Tong Sampah, tanpa pernah menyentuh kode sumber.',
  findsTitle: 'Yang ditemukan',
  findsLead: 'Tujuh rangkaian alat, dan semua yang bisa dibuat ulang sendiri oleh alat Anda.',
  colTool: 'Alat',
  colItems: 'Yang dibersihkan',
  colRestore: 'Cara kembalinya',
  targets: [
    {
      tool: 'Xcode',
      items: 'DerivedData, Archives, iOS/watchOS DeviceSupport, cache simulator',
      restore: 'Dibuat ulang pada build berikutnya atau saat perangkat disambungkan',
    },
    {
      tool: 'JavaScript / Node',
      items: 'node_modules, cache build .next, cache npm, Yarn, dan pnpm',
      restore: 'npm install, yarn, atau pnpm install',
    },
    {
      tool: 'Swift',
      items: 'Folder .build, cache Swift Package Manager, CocoaPods Pods dan cache',
      restore: 'swift build, pod install',
    },
    { tool: 'Rust', items: 'Folder target Cargo dan cache registry', restore: 'cargo build' },
    {
      tool: 'Python',
      items: 'Lingkungan virtual (.venv, venv) dan cache pip',
      restore: 'Buat ulang dengan python -m venv dan pasang lagi dependensinya',
    },
    {
      tool: 'Java / Gradle / Android',
      items: 'Hasil build Gradle dan cache Gradle',
      restore: 'Build Gradle berikutnya',
    },
    {
      tool: 'Homebrew dan Go',
      items: 'Unduhan Homebrew dan cache build Go',
      restore: 'Diunduh ulang saat diperlukan',
    },
  ],
  safetyTitle: 'Dibuat untuk melindungi pekerjaan Anda',
  safety: [
    {
      title: 'Mengenali proyek, bukan menebak jalur',
      text: 'Folder bernama node_modules, target, atau build hanya ditampilkan jika manifesnya (package.json, Cargo.toml, Podfile, build.gradle…) ada tepat di sebelahnya. Kode sumber dan folder .git tidak pernah jadi kandidat.',
    },
    {
      title: '“Safe to rebuild” (aman dibangun ulang) atau “Review first” (tinjau dulu)',
      text: 'Semua dari proyek yang disentuh dalam dua minggu terakhir, arsip Xcode yang mungkin sudah Anda rilis, dan DerivedData saat Xcode terbuka ditandai Review first dan dibiarkan tidak tercentang.',
    },
    {
      title: 'Selalu ke Tong Sampah dulu',
      text: 'Semuanya dipindahkan ke Tong Sampah, bukan dihapus, jadi bisa dikembalikan. Sisanya dibuat ulang otomatis oleh alat Anda.',
    },
    {
      title: 'Cepat dan lokal',
      text: 'Pemindaian berjalan sepenuhnya di Mac Anda. Tidak ada nama file atau jalur yang diunggah ke mana pun.',
    },
  ],
  safetyLink: 'Cara MacDiskCleaner menjaga file Anda',
  guidesTitle: 'Panduan pembersihan untuk developer',
  pricingTitle: 'Gratis memindai, masuk akal untuk dimiliki',
  pricingPoints: [
    'Pindai semuanya, selalu gratis',
    'Pembersihan developer termasuk dalam Pro: $12.99 sekali bayar, tanpa langganan',
    'Semua yang dihapus masuk ke Tong Sampah dulu',
    'Aplikasi universal: Apple Silicon dan Intel',
  ],
  faq: [
    {
      q: 'Apakah aman menghapus node_modules?',
      a: 'Ya. node_modules dibuat ulang sepenuhnya oleh npm, Yarn, atau pnpm dari lockfile Anda. MacDiskCleaner hanya menampilkannya jika ada package.json di sebelahnya, menandai proyek yang baru dipakai sebagai Review first, dan memindahkan folder ke Tong Sampah agar bisa dipulihkan.',
    },
    {
      q: 'Bisakah saya menghapus Xcode DerivedData?',
      a: 'Bisa. DerivedData berisi hasil build dan indeks yang dibuat ulang oleh Xcode. Build pertama sesudahnya lebih lambat. Tutup Xcode dulu. MacDiskCleaner memperingatkan jika masih berjalan.',
    },
    {
      q: 'Haruskah saya menghapus arsip Xcode?',
      a: 'Hanya yang tidak lagi diperlukan. Arsip dibutuhkan untuk membaca laporan crash dari versi yang sudah dirilis, jadi MacDiskCleaner menandainya Review first dan tidak pernah memilihnya secara default.',
    },
    {
      q: 'Apakah Docker ikut dibersihkan?',
      a: 'Aplikasi menampilkan ruang yang dipakai image, container, dan cache build Docker (hanya baca) serta perintah untuk membebaskannya. Aplikasi tidak pernah menghapus data Docker sendiri, karena itu harus lewat Docker.',
    },
    {
      q: 'Apakah kode sumber atau riwayat git saya disentuh?',
      a: 'Tidak. Targetnya hanya folder dependensi, hasil build, dan cache alat, dan tiap folder dicek dengan file manifes di sebelahnya. Folder .git dan file sumber tidak pernah jadi kandidat.',
    },
    {
      q: 'Apakah tab Developer gratis?',
      a: 'Memindai selalu gratis, jadi Anda bisa melihat setiap cache dan folder build beserta ukurannya. Menghapus file developer adalah fitur Pro ($12.99 sekali bayar, tanpa langganan).',
    },
  ],
}
