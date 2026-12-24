import type { ToolCopy } from '@/content/pages/tools/types'

export const diskAnalyzerCopy: ToolCopy = {
  metaTitle: 'Analisis ruang disk Mac: lihat yang memenuhi disk | MacDiskCleaner',
  metaDescription: 'Penganalisis ruang disk Mac gratis: lihat apa yang memenuhi Mac sebagai peta folder berwarna, temukan file besar dengan cepat, dan hapus dengan aman.',
  keywords: [
    'analisis ruang disk mac',
    'cek penyimpanan mac',
    'analisis penyimpanan mac',
    'cek kapasitas disk mac',
    'pemakaian disk mac',
    'apa yang memenuhi penyimpanan mac',
    'peta penyimpanan mac',
    'disk analyzer mac',
    'cek memori penyimpanan macbook',
  ],
  breadcrumb: 'Analisis ruang disk',
  h1: 'Lihat persis apa yang',
  h1Accent: 'memenuhi Mac Anda.',
  lead: 'MacDiskCleaner menggambar disk sebagai blok berwarna sesuai ruang yang dipakai. Temukan folder terbesar dalam hitungan detik, masuk lebih dalam, dan hapus yang tidak perlu langsung dari peta.',
  heroPoints: ['Gratis memindai', 'Peta folder visual', 'Hapus dari peta', 'Apple Silicon dan Intel'],
  imageAlt: 'Analisis disk MacDiskCleaner menampilkan pemakaian penyimpanan Mac per kategori',
  whatIsTitle: 'Apa itu penganalisis ruang disk Mac?',
  whatIsText: 'Penganalisis ruang disk (atau penyimpanan) memindai disk dan menunjukkan ruang yang dipakai tiap folder dan file, jadi Anda langsung tahu apa yang memenuhi Mac. Berbeda dari layar Penyimpanan di Pengaturan Sistem, alat ini menunjukkan folder sebenarnya, termasuk cache tersembunyi dan bagian besar “Data Sistem”, bukan hanya kategori umum.',
  featuresTitle: 'Semua yang Anda perlukan untuk memahami penyimpanan',
  featuresLead: 'Dari ringkasan sekilas sampai satu file yang menghabiskan 40 GB.',
  features: [
    {
      title: 'Peta Space Lens',
      text: 'Tiap folder adalah blok sebesar ruang yang dipakainya. Klik untuk memperbesar, kembali dengan sekali klik.',
    },
    {
      title: 'Penyimpanan per kategori',
      text: 'Aplikasi, dokumen, foto, file developer, cache, dan Data Sistem, masing-masing dengan ukuran sebenarnya.',
    },
    {
      title: 'Pencari file besar',
      text: 'File di atas 100 MB, 500 MB, 1 GB, atau 5 GB, yang terbesar lebih dulu.',
    },
    {
      title: 'Cari dengan kata biasa',
      text: 'Ketik “video di atas 1 GB yang lebih lama dari 6 bulan” dan dapatkan filenya seketika.',
    },
    {
      title: 'Hapus dari peta',
      text: 'Klik kanan sebuah blok untuk menampilkannya di Finder atau, setelah konfirmasi, memindahkannya ke Tong Sampah.',
    },
    {
      title: 'Aktivitas disk langsung',
      text: 'Lihat kecepatan baca dan tulis serta perubahan ruang kosong secara langsung di monitor.',
    },
  ],
  stepsTitle: 'Temukan yang memakai disk dalam tiga langkah',
  steps: [
    { title: 'Pindai', text: 'Buka MacDiskCleaner dan pindai disk mulai atau folder mana pun.' },
    {
      title: 'Jelajahi',
      text: 'Lihat blok terbesar di Space Lens, atau urutkan daftar menurut ukuran untuk mengetahui ke mana ruang pergi.',
    },
    {
      title: 'Kosongkan ruang',
      text: 'Pindahkan yang tidak perlu ke Tong Sampah. Semuanya bisa dikembalikan sampai Anda mengosongkannya.',
    },
  ],
  compareTitle: 'MacDiskCleaner vs penganalisis disk Mac lain',
  compareLead: 'Cara aplikasi yang paling sering dibandingkan menganalisis disk.',
  rows: [
    {
      label: 'Harga',
      values: ['Versi gratis + Pro $12.99 sekali', 'Langganan (mulai sekitar $39.95/tahun)', 'Gratis', '$9.99 sekali'],
    },
    { label: 'Peta visual folder', values: [true, true, false, true] },
    { label: 'Hapus dari peta', values: [true, true, false, true] },
    { label: 'Menemukan file besar dan lama', values: [true, true, false, 'Manual, lewat peta'] },
    { label: 'Menemukan file duplikat', values: [true, true, false, false] },
    { label: 'Pembersihan sampah dan cache', values: [true, true, true, false] },
  ],
  faq: [
    {
      q: 'Bagaimana cara melihat apa yang memenuhi Mac saya?',
      a: 'Buka menu Apple → Pengaturan Sistem → Umum → Penyimpanan untuk ringkasan per kategori. Untuk tampilan folder demi folder, pakai penganalisis disk seperti MacDiskCleaner: setiap folder ditampilkan menurut ukuran, jadi Anda langsung melihat yang terbesar dan bisa membukanya untuk menemukan filenya.',
    },
    {
      q: 'Apa penganalisis ruang disk Mac terbaik?',
      a: 'Pilih yang menampilkan folder sebenarnya dan memungkinkan Anda bertindak dengan aman. MacDiskCleaner menggabungkan peta visual dengan pembersihan file besar, duplikat, dan sampah, gratis untuk memindai dan $12.99 sekali untuk pembersihan tanpa batas. DaisyDisk dikenal sebagai peta murni, dan CleanMyMac punya peta serupa dalam langganannya.',
    },
    {
      q: 'Adakah penganalisis disk Mac gratis?',
      a: 'Ada. MacDiskCleaner gratis diunduh dan dipakai memindai tanpa batas waktu, dan peta, pencarian, serta daftar file besar juga gratis. Anda juga bisa membersihkan hingga total 2 GB gratis.',
    },
    {
      q: 'Mengapa Data Sistem begitu besar di Mac saya?',
      a: 'Data Sistem mencakup cache, log, snapshot lokal Time Machine, cadangan iPhone, dan file pendukung aplikasi. Penganalisis disk menunjukkan folder mana yang besar. Panduan kami tentang menghapus Data Sistem menjelaskan bagian mana yang aman dihapus.',
    },
    {
      q: 'Apakah penganalisis disk menghapus file sendiri?',
      a: 'Tidak. MacDiskCleaner tidak pernah menghapus apa pun sendiri. Anda memilih yang dihapus, dan item itu masuk ke Tong Sampah dulu agar bisa dikembalikan.',
    },
    {
      q: 'Apakah berfungsi dengan drive eksternal?',
      a: 'Ya. Anda bisa memindai folder atau disk tersambung apa pun yang boleh dibaca aplikasi menurut macOS. Untuk hasil lengkap di folder rumah, izinkan Akses Disk Penuh saat diminta.',
    },
  ],
  related: [
    { href: '/mac-storage-cleaner', label: 'Pembersih penyimpanan Mac' },
    { href: '/large-file-finder-mac', label: 'Pencari file besar di Mac' },
    { href: '/clear-system-data-mac', label: 'Cara menghapus Data Sistem di Mac' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Penyimpanan Mac habis? Begini solusinya' },
    { href: '/mac-optimizer', label: 'Optimalkan penyimpanan Mac' },
  ],
  ctaTitle: 'Lihat apa yang memenuhi Mac Anda',
  ctaText: 'Unduh gratis, pindai disk, dan lihat setiap folder menurut ukuran. Tidak perlu akun.',
}
