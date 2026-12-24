import type { MacCleanerCopy } from '@/content/pages/mac-cleaner'

export const macCleanerCopy: MacCleanerCopy = {
  metaTitle: 'Pembersih Mac: kosongkan ruang dengan aman di macOS | MacDiskCleaner',
  metaDescription: 'Pembersih Mac yang menunjukkan apa yang dihapusnya: sampah, cache, duplikat, file besar, dan sisa aplikasi. Gratis memindai, $12.99 sekali, tanpa langganan.',
  keywords: [
    'pembersih mac',
    'aplikasi pembersih mac',
    'mac cleaner terbaik',
    'cara membersihkan mac',
    'membersihkan sampah mac',
    'software pembersih mac',
    'download mac cleaner',
    'mac cleaner aman',
    'pembersih macbook',
    'membersihkan macbook',
  ],
  breadcrumb: 'Pembersih Mac',
  h1: 'Pembersih Mac yang',
  h1Accent: 'menunjukkan apa yang dihapusnya.',
  lead: 'MacDiskCleaner menemukan file sampah, cache, duplikat, file besar, dan sisa aplikasi yang memenuhi Mac, lalu membiarkan Anda meninjau setiap item sebelum masuk ke Tong Sampah.',
  heroPoints: ['Gratis memindai', 'Tanpa langganan', 'Tong Sampah dulu', 'Apple Silicon dan Intel'],
  heroImageAlt: 'Aplikasi MacDiskCleaner menampilkan pemakaian penyimpanan dan ruang yang bisa dibersihkan',
  whatIsTitle: 'Apa itu pembersih Mac?',
  whatIsText: 'Pembersih Mac adalah aplikasi yang menemukan file yang tidak lagi Anda perlukan (cache, log, duplikat, file besar terlupakan, unduhan lama, dan sisa aplikasi terhapus) dan membuangnya untuk mengosongkan penyimpanan. Yang bagus menunjukkan persis apa yang ditemukannya, memindahkan file ke Tong Sampah alih-alih langsung menghapusnya, dan tidak pernah menyentuh file sistem.',
  cleansTitle: 'Yang dibersihkan MacDiskCleaner',
  cleansLead: 'Satu pemindaian mencakup tempat-tempat penyimpanan Mac biasanya habis.',
  cleans: [
    {
      title: 'File sampah dan cache',
      text: 'Cache aplikasi, log, laporan crash, dan file sementara yang menumpuk setelah berbulan-bulan pemakaian.',
    },
    {
      title: 'File duplikat',
      text: 'Salinan persis sama yang ditemukan dengan membandingkan isi, bukan hanya nama, dengan yang asli disimpan secara default.',
    },
    {
      title: 'File besar dan lama',
      text: 'File di atas 100 MB dan file yang sudah lama tidak dibuka, diurutkan menurut ukuran agar hasil terbesar muncul dulu.',
    },
    {
      title: 'Sampah di Unduhan',
      text: 'File pemasang lama (.dmg, .pkg), arsip, dan unduhan terlupakan yang aman ditinjau dan dihapus.',
    },
    {
      title: 'File developer',
      text: 'Xcode DerivedData, cache simulator, node_modules, Cargo, Gradle, dan cache paket, ditandai aman atau perlu ditinjau dulu.',
    },
    {
      title: 'Sisa aplikasi',
      text: 'Hapus aplikasi beserta file pendukung, cache, dan preferensi yang ditinggalkannya.',
      pro: true,
    },
    {
      title: 'Jejak privasi',
      text: 'Riwayat browser, cache dan cookie, serta gambar kecil Lihat Cepat.',
      pro: true,
    },
    { title: 'Item Masuk', text: 'Lihat dan hapus aplikasi yang jalan setiap kali Anda masuk.', pro: true },
    { title: 'Space Lens', text: 'Telusuri folder menurut ukuran dan lihat persis ke mana penyimpanan pergi.' },
  ],
  bestTitle: 'Cara memilih pembersih Mac terbaik',
  bestLead: 'Pembersih Mac terbaik adalah yang bisa Anda percayai dengan file Anda. Periksa lima hal ini sebelum memasang apa pun.',
  criteria: [
    {
      title: 'Menampilkan semuanya sebelum menghapus',
      text: 'Anda harus melihat setiap file, ukuran, dan lokasinya, dan tidak ada yang dihapus otomatis.',
    },
    {
      title: 'Memakai Tong Sampah',
      text: 'File harus masuk ke Tong Sampah macOS dulu, agar kesalahan bisa dibatalkan dengan Letakkan Kembali.',
    },
    {
      title: 'Menjauhi file sistem',
      text: 'Folder sistem, rantai kunci, dan preferensi harus diblokir, apa pun yang Anda klik.',
    },
    { title: 'Bekerja di perangkat', text: 'Nama file dan isinya tidak boleh diunggah untuk dianalisis.' },
    {
      title: 'Harganya jelas',
      text: 'Cari versi gratis yang benar-benar berguna dan harga yang Anda pahami, bukan uji coba yang berubah jadi langganan tahunan.',
    },
  ],
  compareTitle: 'MacDiskCleaner vs pembersih Mac lain',
  compareLead: 'Tinjauan jujur atas pembersih yang paling sering dibandingkan.',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX', 'DaisyDisk'],
  rows: [
    {
      label: 'Harga',
      values: ['Versi gratis + Pro $12.99 sekali', 'Langganan (mulai sekitar $39.95/tahun)', 'Gratis', '$9.99 sekali'],
    },
    {
      label: 'Pilihan gratis',
      values: [
        'Pemindaian penuh + pembersihan 2 GB, tanpa batas waktu',
        'Uji coba 7 hari',
        'Sepenuhnya gratis',
        'Versi uji coba memindai tetapi tidak bisa menghapus',
      ],
    },
    { label: 'Pembersihan sampah dan cache', values: [true, true, true, false] },
    { label: 'Menemukan file duplikat', values: [true, true, false, false] },
    { label: 'Menemukan file besar dan lama', values: [true, true, false, 'Manual, lewat peta'] },
    { label: 'Menghapus aplikasi (termasuk sisanya)', values: ['Pro', true, false, false] },
    { label: 'Pembersihan developer (Xcode, node_modules…)', values: [true, 'Sebagian', false, false] },
    { label: 'Pemindaian malware', values: [false, true, false, false] },
  ],
  tableNote: 'Harga pesaing adalah harga daftar perkiraan dan berbeda menurut wilayah serta promosi. Periksa situs tiap vendor untuk harga terbaru.',
  compareLinks: [
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Pembersih Mac terbaik 2026' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac' },
    { href: '/vs/onyx', label: 'MacDiskCleaner vs OnyX' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner vs DaisyDisk' },
  ],
  freeTitle: 'Gratis, tanpa batas waktu',
  freeFeatures: [
    'Pindai seluruh Mac sesering yang Anda mau',
    'Lihat semua hasil, tidak ada yang disembunyikan atau diburamkan',
    'Bersihkan hingga total 2 GB gratis',
    'Tanpa akun, bukan uji coba, tanpa kartu kredit',
  ],
  freeLink: 'Pembersih Mac gratis: apa saja isinya',
  proTitle: 'Pro — $12.99 sekali',
  proFeatures: [
    'Pembersihan tanpa batas',
    'Penghapus aplikasi termasuk sisanya',
    'Pembersih privasi dan item masuk',
    'Pemindaian terjadwal dan pembaruan selamanya',
  ],
  proLink: 'Lihat harga',
  howTitle: 'Bersihkan Mac dalam tiga langkah',
  steps: [
    {
      title: 'Pindai',
      text: 'Pilih pemindaian cepat atau mendalam di folder rumah, atau pilih folder tertentu.',
    },
    {
      title: 'Tinjau',
      text: 'Hasil dikelompokkan menurut jenis dengan ukuran dan lokasi. Centang yang ingin Anda hapus.',
    },
    {
      title: 'Bersihkan',
      text: 'File terpilih pindah ke Tong Sampah, jadi semuanya bisa dikembalikan sampai Anda mengosongkannya.',
    },
  ],
  duplicatesImageAlt: 'Pencari duplikat MacDiskCleaner mengelompokkan file yang identik',
  cleanupImageAlt: 'Layar pembersihan MacDiskCleaner menampilkan file sampah dan cache yang bisa dihapus',
  safetyTitle: 'Dibuat agar bisa dipercaya dengan file Anda',
  safetyText: 'Setiap pembersihan lewat Tong Sampah dulu. Folder sistem, rantai kunci, dan preferensi ada di daftar blokir tetap yang diperiksa sebelum setiap penghapusan. Pemindaian berjalan sepenuhnya di Mac, dan nama file, jalur, serta isinya tidak pernah diunggah.',
  safetyLink: 'Cara MacDiskCleaner menjaga file Anda',
  faq: [
    {
      q: 'Apa pembersih Mac terbaik?',
      a: 'Tergantung kebutuhan Anda. Untuk mengosongkan penyimpanan tanpa langganan, MacDiskCleaner menemukan sampah, duplikat, file besar, dan sampah developer seharga $12.99 sekali bayar, dengan versi gratis. CleanMyMac adalah paket serbaguna terluas, termasuk pemindaian malware, tetapi terutama dijual sebagai langganan tahunan. OnyX gratis tetapi ditujukan bagi pengguna teknis, dan DaisyDisk ($9.99) paling cocok untuk menjelajahi disk secara visual.',
    },
    {
      q: 'Apakah saya butuh pembersih Mac?',
      a: 'Tidak untuk sehari-hari. macOS mengurus sebagian besar file sementara sendiri. Pembersih berguna saat penyimpanan menipis atau saat Anda ingin cepat menemukan duplikat, file besar terlupakan, unduhan lama, dan sisa aplikasi, yang susah dicari manual.',
    },
    {
      q: 'Apakah pembersih Mac aman?',
      a: 'Aman, jika menampilkan apa yang akan dihapus, memindahkan file ke Tong Sampah alih-alih langsung menghapusnya, dan memblokir file sistem. MacDiskCleaner melakukan ketiganya: Anda menyetujui setiap penghapusan, semuanya masuk ke Tong Sampah dulu, dan folder sistem, rantai kunci, serta preferensi tidak pernah bisa dihapus.',
    },
    {
      q: 'Adakah pembersih Mac gratis?',
      a: 'Ada. MacDiskCleaner gratis diunduh dan dipakai memindai tanpa batas waktu, dan Anda bisa membersihkan hingga total 2 GB gratis. OnyX juga gratis, tetapi lebih merupakan perangkat perawatan daripada pembersih yang memandu Anda.',
    },
    {
      q: 'Apakah macOS punya pembersih bawaan?',
      a: 'Sebagian. Pengaturan Sistem → Umum → Penyimpanan memberi rekomendasi seperti Simpan di iCloud, Optimalkan Penyimpanan, dan Kosongkan Tong Sampah Secara Otomatis, serta memungkinkan Anda meninjau file besar di Dokumen. Fitur itu tidak menemukan duplikat di seluruh Mac dan tidak membersihkan cache aplikasi atau file developer.',
    },
    {
      q: 'Apakah pembersih membuat Mac lebih cepat?',
      a: 'Paling membantu saat disk mulai hampir penuh, karena macOS butuh ruang kosong untuk memori virtual, pembaruan, dan cache. Jika ruang sudah lega, kecepatan tidak akan berubah. Dalam hal itu, menghapus item masuk yang tidak perlu biasanya lebih membantu.',
    },
    {
      q: 'Mac apa saja yang didukung MacDiskCleaner?',
      a: 'Semua yang menjalankan macOS 12 Monterey atau lebih baru, dengan Apple Silicon (M1 dan lebih baru) atau Intel: MacBook Air, MacBook Pro, iMac, Mac mini, Mac Studio, dan Mac Pro.',
    },
    {
      q: 'Apakah MacDiskCleaner langganan?',
      a: 'Bukan. Pro adalah satu kali bayar $12.99 dengan pembaruan selamanya dan refund 30 hari. Satu lisensi mengaktifkan satu Mac, dan bisa dipindahkan ke Mac baru.',
    },
    {
      q: 'Apakah MacDiskCleaner menghapus virus atau malware?',
      a: 'Tidak. Ini pembersih penyimpanan dan tidak punya pemindai malware. macOS punya perlindungan bawaan sendiri (XProtect).',
    },
  ],
  guides: [
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Cara membersihkan file sampah di Mac' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Penyimpanan Mac habis? Begini solusinya' },
    { href: '/clear-system-data-mac', label: 'Cara menghapus Data Sistem di Mac' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Pembersih Mac gratis terbaik 2026' },
  ],
  ctaTitle: 'Coba pembersih Mac gratis',
  ctaText: 'Unduh, pindai, dan lihat persis apa yang bisa dibersihkan. Tidak perlu akun.',
}
