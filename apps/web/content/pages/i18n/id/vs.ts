import type { ComparisonCopy } from '@/content/pages/vs'

export const vsCleanMyMac: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner vs CleanMyMac (2026): sekali bayar atau langganan',
  metaDescription: 'MacDiskCleaner vs CleanMyMac, dengan OnyX sebagai pembanding: langganan atau sekali bayar, versi gratis, fitur, perlindungan malware, dan keamanan.',
  breadcrumb: 'vs. CleanMyMac',
  h1: 'MacDiskCleaner vs CleanMyMac',
  lead: 'Dua pembersih Mac populer dengan model harga yang sangat berbeda: langganan tahunan dan sekali bayar $12.99, plus OnyX gratis sebagai pembanding. Berikut perbandingan jujur agar Anda bisa memilih yang tepat.',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX'],
  rows: [
    {
      label: 'Harga',
      values: [
        'Versi gratis + Pro $12.99 sekali',
        'Langganan (mulai sekitar $39.95/tahun) atau lisensi sekali bayar yang lebih mahal',
        'Gratis',
      ],
    },
    {
      label: 'Pilihan gratis',
      values: [
        'Gratis selamanya: pemindaian penuh + pembersihan 2 GB',
        'Uji coba 7 hari, lalu paket berbayar',
        'Sepenuhnya gratis',
      ],
    },
    { label: 'Pembersihan sampah dan cache', values: [true, true, true] },
    { label: 'Menemukan file duplikat', values: [true, true, false] },
    { label: 'Menemukan file besar dan lama', values: [true, true, false] },
    { label: 'Menghapus aplikasi (termasuk sisanya)', values: ['Pro', true, false] },
    { label: 'Pembersihan developer (Xcode, node_modules…)', values: [true, 'Sebagian', false] },
    { label: 'Pemindaian malware', values: [false, true, false] },
    { label: 'Skrip perawatan sistem tingkat lanjut', values: [false, 'Beberapa', true] },
    { label: 'Antarmuka terpandu yang ramah pemula', values: [true, true, false] },
    { label: 'Memindahkan file ke Tong Sampah dulu', values: [true, true, 'Tergantung tugas'] },
  ],
  tableNote: 'Harga pesaing adalah harga daftar perkiraan dan berbeda menurut wilayah serta promosi. Periksa situs tiap vendor untuk harga terbaru.',
  differencesTitle: 'Perbedaan utama',
  differences: [
    {
      title: 'Model harga',
      text: 'CleanMyMac terutama dijual sebagai langganan tahunan; lisensi sekali bayarnya hanya mencakup versi utama saat ini. OnyX gratis. MacDiskCleaner punya versi gratis yang tidak pernah kedaluwarsa dan satu peningkatan Pro $12.99 dengan pembaruan selamanya.',
    },
    {
      title: 'Cakupan',
      text: 'CleanMyMac adalah paket terluas: pembersihan plus pemindaian malware, alat performa, dan pembaruan aplikasi. MacDiskCleaner fokus pada penyimpanan: sampah, duplikat, file besar dan lama, cache developer, penghapusan aplikasi, dan privasi. OnyX adalah perangkat perawatan untuk pengguna berpengalaman.',
    },
    {
      title: 'Kemudahan pakai',
      text: 'CleanMyMac dan MacDiskCleaner memandu Anda dan menunjukkan apa setiap item sebelum dihapus. OnyX membuka tugas sistem yang kuat dengan sedikit penjelasan, jadi cocok bagi yang sudah tahu apa yang dilakukannya.',
    },
  ],
  verdictTitle: 'Mana yang sebaiknya dipilih?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Terbaik jika Anda ingin pembersih penyimpanan yang fokus tanpa langganan: versi gratis yang benar-benar bisa dipakai, lalu $12.99 sekali.',
    },
    {
      name: 'CleanMyMac',
      text: 'Terbaik jika Anda ingin fitur serbaguna terbanyak, termasuk pemindaian malware, dan tidak keberatan dengan biaya tahunan.',
    },
    {
      name: 'OnyX',
      text: 'Terbaik untuk pengguna yang paham teknis, ingin alat perawatan manual gratis, dan tidak perlu mencari duplikat atau file besar.',
    },
  ],
  faq: [
    {
      q: 'Apakah CleanMyMac lebih baik dari OnyX?',
      a: 'Fungsinya berbeda. CleanMyMac adalah pembersih serbaguna berbayar yang terpandu dengan pemindaian malware. OnyX adalah alat perawatan gratis untuk pengguna mahir. Jika tujuan utama Anda mengembalikan ruang disk, pembersih fokus seperti MacDiskCleaner seharga $12.99 sekali sudah cukup.',
    },
    {
      q: 'Adakah alternatif gratis untuk CleanMyMac?',
      a: 'Ada. OnyX sepenuhnya gratis tetapi teknis. MacDiskCleaner punya versi gratis tanpa batas waktu: pindai semuanya dan bersihkan hingga 2 GB, lalu upgrade sekali $12.99 jika butuh lebih.',
    },
    {
      q: 'Apakah CleanMyMac langganan?',
      a: 'Sebagian besar ya. MacPaw menjual CleanMyMac sebagai langganan tahunan dan juga menawarkan lisensi sekali bayar dengan pembaruan hanya untuk versi utama saat ini.',
    },
    {
      q: 'Bisakah MacDiskCleaner dan OnyX dipakai bersama?',
      a: 'Bisa. Banyak orang memakai OnyX untuk skrip perawatan sesekali dan MacDiskCleaner untuk menemukan serta menghapus dengan aman file yang benar-benar memakan ruang.',
    },
  ],
  ctaTitle: 'Coba MacDiskCleaner sebelum memutuskan',
  ctaText: 'Unduhan gratis, tanpa akun. Lihat persis apa yang ditemukannya di Mac Anda.',
  related: [
    { href: '/vs/onyx', label: 'MacDiskCleaner vs OnyX secara rinci' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner vs DaisyDisk' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Pembersih Mac gratis terbaik' },
  ],
}

export const vsDaisyDisk: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner vs DaisyDisk (2026): peta disk atau pembersih',
  metaDescription: 'DaisyDisk ($9.99) menggambar peta dan Anda menghapus manual. MacDiskCleaner mencarikan sampah, duplikat, dan file besar, dengan versi gratis.',
  breadcrumb: 'vs. DaisyDisk',
  h1: 'MacDiskCleaner vs DaisyDisk',
  lead: 'DaisyDisk menggambar peta disk yang indah dan Anda menentukan apa yang dihapus. MacDiskCleaner mencarikan sampah, duplikat, dan file besar untuk Anda, dan punya versi gratis sungguhan.',
  columns: ['MacDiskCleaner', 'DaisyDisk'],
  rows: [
    { label: 'Harga', values: ['Versi gratis + Pro $12.99 sekali', '$9.99 sekali'] },
    {
      label: 'Pilihan gratis',
      values: ['Pindai semuanya + bersihkan hingga 2 GB', 'Versi uji coba memindai tetapi tidak bisa menghapus'],
    },
    { label: 'Peta disk visual interaktif', values: [false, true] },
    { label: 'Telusuri menurut ukuran folder', values: ['Space Lens', true] },
    { label: 'Pembersihan sampah dan cache', values: [true, false] },
    { label: 'Menemukan file duplikat', values: [true, false] },
    { label: 'Menemukan file besar dan lama', values: [true, 'Manual, lewat peta'] },
    { label: 'Menghapus aplikasi (termasuk sisanya)', values: ['Pro', false] },
    { label: 'Pembersihan developer (Xcode, node_modules…)', values: [true, false] },
    { label: 'File ditinjau sebelum dihapus', values: [true, true] },
  ],
  tableNote: 'Harga DaisyDisk berasal dari situs pengembangnya. Satu lisensi mencakup hingga lima Mac pribadi.',
  differencesTitle: 'Perbedaan utama',
  differences: [
    {
      title: 'Menjelajah atau menemukan',
      text: 'DaisyDisk paling unggul untuk melihat ke mana ruang pergi: peta sunburst-nya memungkinkan Anda masuk ke folder mana pun. MacDiskCleaner mencari jenis pemborosan tertentu (duplikat, cache, unduhan lama, data developer) dan menampilkannya untuk Anda.',
    },
    {
      title: 'Pembersihan',
      text: 'Di DaisyDisk Anda mengumpulkan item dan menghapusnya sendiri. MacDiskCleaner menyarankan yang aman, menandai item berisiko sebagai Review first (tinjau dulu), dan memindahkan semuanya ke Tong Sampah.',
    },
    {
      title: 'Pemakaian gratis',
      text: 'Versi uji coba DaisyDisk bisa memindai tetapi tidak menghapus. Versi gratis MacDiskCleaner memindai semuanya dan membersihkan hingga total 2 GB, tanpa batas waktu.',
    },
  ],
  deepDive: {
    title: 'DaisyDisk dan MacDiskCleaner dalam praktik',
    sections: [
      {
        h: 'Cara kerja DaisyDisk',
        p: [
          'Anda memilih disk, DaisyDisk memindainya dan menggambar peta sunburst. Tiap cincin adalah satu tingkat folder dan ukuran segmen menunjukkan ruang yang dipakainya, jadi folder yang terlalu besar langsung terlihat. Anda mengeklik untuk masuk, menyeret yang tidak diinginkan ke wadah di bawah, dan menghapusnya setelah selesai.',
          'Ini cara yang sangat baik untuk menjelajah. Tetapi semua keputusan ada pada Anda: DaisyDisk menunjukkan sebuah folder berukuran 40 GB, bukan apakah isinya aman dihapus.',
        ],
      },
      {
        h: 'Cara kerja MacDiskCleaner',
        p: [
          'MacDiskCleaner berangkat dari jenis pemborosan yang biasanya memenuhi Mac dan langsung mencarinya. Duplikat dicocokkan menurut isi file, jadi salinan yang sudah berganti nama pun ditemukan. File besar dan lama, unduhan terlupakan, sampah dan cache, serta data developer seperti Xcode DerivedData, simulator, dan node_modules punya daftar sendiri dengan ukuran dan lokasi.',
          'Saat Anda menghapus sesuatu, item itu masuk ke Tong Sampah dulu dan bisa dipulihkan dari Recently Deleted (Baru Dihapus). Jika ingin menelusuri folder demi folder, Space Lens mengurutkan folder menurut ukuran, meski bukan peta sunburst.',
        ],
      },
      {
        h: 'Kekurangan masing-masing',
        p: [
          'DaisyDisk tidak bisa memberi tahu dua foto mana yang identik atau cache mana yang akan dibuat ulang, jadi Anda harus tahu apa yang dilihat. MacDiskCleaner tidak punya peta visual seperti DaisyDisk, dan pembersihan gratisnya berhenti setelah total 2 GB. Pemindaian tetap gratis.',
        ],
      },
      {
        h: 'Bagaimana dengan Data Sistem?',
        p: [
          'Kedua aplikasi menampilkan sejumlah besar Data Sistem atau ruang “tersembunyi” yang tidak bisa dibuka begitu saja. Isinya kebanyakan cache, log, snapshot lokal Time Machine, dan file pendukung aplikasi. Keduanya tidak boleh dipakai untuk menghapus folder sistem secara membabi buta. Panduan kami tentang menghapus Data Sistem menjelaskan apa yang aman dihapus dan caranya.',
        ],
      },
    ],
  },
  verdictTitle: 'Mana yang sebaiknya dipilih?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Terbaik jika Anda ingin aplikasi yang mencarikan pemborosan (duplikat, sampah, cache developer) dan membuangnya dengan aman.',
    },
    {
      name: 'DaisyDisk',
      text: 'Terbaik jika Anda suka menjelajahi disk secara visual dan lebih suka memutuskan semuanya sendiri.',
    },
  ],
  faq: [
    {
      q: 'Apa yang membuat DaisyDisk berbeda?',
      a: 'Kekuatan DaisyDisk adalah peta sunburst interaktifnya: Anda menjelajahi folder secara visual dan menghapus manual. Aplikasi ini tidak otomatis mencari duplikat, file sampah, atau sisa aplikasi.',
    },
    {
      q: 'Bisakah saya memakai keduanya?',
      a: 'Bisa. Sebagian orang menjelajahi penyimpanan dengan DaisyDisk dan memakai MacDiskCleaner untuk otomatis menemukan duplikat serta sampah dan membuangnya dengan aman lewat Tong Sampah.',
    },
    {
      q: 'Apakah MacDiskCleaner punya tampilan visual?',
      a: 'Ya: tampilan Storage (penyimpanan) menunjukkan pemakaian per kategori, dan Space Lens mengurutkan folder menurut ukuran agar Anda bisa masuk lebih dalam. Ini bukan peta sunburst seperti DaisyDisk.',
    },
    {
      q: 'Apakah DaisyDisk gratis?',
      a: 'DaisyDisk punya versi uji coba gratis yang bisa memindai disk, tetapi menghapus file membutuhkan lisensi $9.99.',
    },
    {
      q: 'Apakah DaisyDisk menemukan file duplikat?',
      a: 'Tidak. DaisyDisk menunjukkan ruang yang dipakai folder dan file, tetapi tidak membandingkan isi file. MacDiskCleaner mencocokkan file menurut isinya, jadi salinan dengan nama berbeda pun ditemukan.',
    },
    {
      q: 'DaisyDisk atau MacDiskCleaner, mana yang lebih baik?',
      a: 'Tergantung cara kerja yang Anda suka. Untuk menjelajahi disk secara visual dan memutuskan sendiri, DaisyDisk sangat bagus. Jika ingin aplikasi yang mencarikan duplikat, sampah, unduhan lama, dan data developer, MacDiskCleaner lebih cocok, dan bisa dicoba gratis.',
    },
  ],
  ctaTitle: 'Biarkan MacDiskCleaner mencarikan pemborosannya',
  ctaText: 'Unduhan gratis: duplikat, sampah, dan file besar dalam satu pemindaian.',
  related: [
    { href: '/blog/find-delete-large-files-mac', label: 'Cara menemukan file besar di Mac' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Aplikasi pembersih penyimpanan Mac terbaik' },
    { href: '/clear-system-data-mac', label: 'Cara menghapus Data Sistem di Mac' },
  ],
}

export const vsOnyx: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner vs OnyX (2026): pembersih gratis mana yang cocok?',
  metaDescription: 'OnyX vs MacDiskCleaner: perangkat perawatan gratis untuk pengguna mahir, dan pembersih terpandu yang menemukan duplikat serta file besar dengan versi gratis.',
  breadcrumb: 'vs. OnyX',
  h1: 'MacDiskCleaner vs OnyX',
  lead: 'OnyX adalah alat perawatan gratis yang kuat untuk pengguna yang paham teknis. MacDiskCleaner terpandu, ramah pemula, dan menemukan duplikat serta file besar yang tidak dicari OnyX.',
  columns: ['MacDiskCleaner', 'OnyX'],
  rows: [
    { label: 'Harga', values: ['Versi gratis + Pro $12.99 sekali', 'Gratis'] },
    { label: 'Pembersihan sampah dan cache', values: [true, true] },
    { label: 'Menemukan file duplikat', values: [true, false] },
    { label: 'Menemukan file besar dan lama', values: [true, false] },
    { label: 'Telusuri menurut ukuran folder', values: ['Space Lens', false] },
    { label: 'Menghapus aplikasi (termasuk sisanya)', values: ['Pro', false] },
    { label: 'Pembersihan developer (Xcode, node_modules…)', values: [true, false] },
    { label: 'Pengelola item masuk', values: ['Pro', false] },
    { label: 'Skrip perawatan, bangun ulang Spotlight/Launch Services', values: [false, true] },
    { label: 'Pengaturan macOS tersembunyi', values: [false, true] },
    { label: 'Satu versi untuk semua macOS baru', values: [true, 'Versi khusus tiap macOS'] },
    { label: 'Menampilkan yang akan dihapus terlebih dahulu', values: [true, 'Sebagian'] },
  ],
  tableNote: 'OnyX dibuat oleh Titanium Software, yang merilis versi khusus untuk tiap versi utama macOS.',
  differencesTitle: 'Perbedaan utama',
  differences: [
    {
      title: 'Tujuan',
      text: 'OnyX adalah perangkat perawatan: menjalankan skrip, membangun ulang basis data dan indeks, membersihkan cache, dan membuka pengaturan tersembunyi. MacDiskCleaner dibuat untuk menjawab “apa yang memenuhi ruang saya?” dan menghapusnya dengan aman.',
    },
    {
      title: 'Menemukan ruang',
      text: 'MacDiskCleaner mencari duplikat, file besar dan lama, unduhan lama, cache developer, dan sisa aplikasi, dengan ukuran masing-masing. OnyX tidak menemukan duplikat maupun file besar.',
    },
    {
      title: 'Untuk siapa',
      text: 'OnyX mengandaikan Anda tahu fungsi tiap tugas. MacDiskCleaner menjelaskan setiap item, menandai yang berisiko sebagai Review first (tinjau dulu), dan memindahkan semuanya ke Tong Sampah.',
    },
  ],
  deepDive: {
    title: 'OnyX dan MacDiskCleaner dalam praktik',
    sections: [
      {
        h: 'Kelebihan OnyX',
        p: [
          'OnyX unggul saat macOS sendiri bermasalah. Jika Spotlight berhenti menemukan file, Anda bisa membangun ulang indeksnya. Jika menu “Buka Dengan” menampilkan aplikasi ganda, Anda bisa membangun ulang basis data Launch Services. OnyX juga bisa menjalankan perawatan macOS, membersihkan cache sistem dan pengguna, serta mengubah pengaturan tersembunyi Finder, Dock, dan tangkapan layar yang tidak ada di Pengaturan Sistem.',
          'Karena OnyX dibuat untuk satu versi macOS dalam satu waktu, unduh versi yang cocok dengan sistem Anda. Saat pertama dibuka, OnyX menawarkan pemeriksaan struktur disk mulai, dan sebagian tugas memerlukan kata sandi admin atau mulai ulang.',
        ],
      },
      {
        h: 'Kelebihan MacDiskCleaner',
        p: [
          'MacDiskCleaner menjawab pertanyaan lain: apa yang memenuhi disk, dan apa yang bisa dihapus dengan aman? Satu pemindaian menunjukkan pemakaian per kategori, dan Space Lens (peta ruang) mengurutkan folder menurut ukuran. Tampilan terpisah menemukan duplikat (dicocokkan menurut isi, bukan hanya nama), file besar dan lama, unduhan terlupakan, sampah dan cache, serta data developer seperti Xcode DerivedData, simulator, dan folder node_modules.',
          'Setiap item menampilkan ukuran dan lokasinya sebelum dihapus, dan file yang dihapus masuk ke Tong Sampah dulu, jadi bisa dipulihkan dari Recently Deleted (Baru Dihapus) jika Anda berubah pikiran.',
        ],
      },
      {
        h: 'Satu catatan soal membersihkan cache',
        p: [
          'Kedua aplikasi bisa membersihkan cache, tetapi cache akan terbentuk lagi saat Mac dipakai. Ruangnya kosong sementara, dan aplikasi bisa sedikit lebih lambat saat dibuka pertama kali. Di kebanyakan Mac, hasil terbesar ada di tempat lain: foto dan video duplikat, file pemasang dan image disk lama, unduhan besar, dan data build. Di situlah MacDiskCleaner paling banyak bekerja.',
        ],
      },
      {
        h: 'Bisakah keduanya dipakai?',
        p: [
          'Bisa, keduanya tidak bentrok. Rutinitas yang masuk akal: pakai MacDiskCleaner saat penyimpanan menipis, dan simpan OnyX untuk perawatan sesekali saat ada yang bermasalah di macOS. Hanya jangan membersihkan cache di kedua aplikasi sekaligus.',
        ],
      },
    ],
  },
  verdictTitle: 'Mana yang sebaiknya dipilih?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Terbaik jika tujuan Anda mengembalikan ruang disk dengan aman, lewat pemindaian terpandu dan versi gratis yang tidak pernah kedaluwarsa.',
    },
    {
      name: 'OnyX',
      text: 'Terbaik jika Anda ingin perawatan dan penyesuaian sistem manual gratis dan nyaman dengan opsi teknis.',
    },
  ],
  faq: [
    {
      q: 'Apakah OnyX aman dipakai?',
      a: 'OnyX adalah alat gratis yang sudah lama dikenal. Aman bila dipakai sebagaimana mestinya, tetapi mengandaikan Anda memahami setiap tugas. Tidak ada tampilan terpandu “ini aman dibersihkan”.',
    },
    {
      q: 'Apakah OnyX menemukan duplikat atau file besar?',
      a: 'Tidak. OnyX fokus pada perawatan, pembersihan cache, dan pengaturan. Untuk duplikat dan file besar Anda perlu alat lain, seperti MacDiskCleaner.',
    },
    {
      q: 'Apakah OnyX gratis?',
      a: 'Ya, OnyX gratis. Unduh hanya dari pengembangnya, Titanium Software, dan pilih versi yang cocok dengan macOS Anda.',
    },
    {
      q: 'Mengapa membayar MacDiskCleaner Pro jika OnyX gratis?',
      a: 'Mungkin tidak perlu: versi gratis memindai semuanya dan membersihkan hingga 2 GB. Pro ($12.99 sekali) menghilangkan batas dan menambahkan penghapusan aplikasi terpandu, pembersih privasi, item masuk, dan pemindaian terjadwal.',
    },
    {
      q: 'Apakah OnyX berfungsi di macOS terbaru?',
      a: 'OnyX punya versi tersendiri untuk tiap versi utama macOS, dan yang baru bisa terbit beberapa waktu setelah Apple merilis macOS baru. Periksa di situs pengembangnya mana yang cocok untuk Mac Anda. MacDiskCleaner adalah satu aplikasi untuk macOS 12 Monterey dan lebih baru.',
    },
    {
      q: 'Bisakah OnyX dan MacDiskCleaner dipakai di Mac yang sama?',
      a: 'Bisa. Keduanya tidak bentrok: pakai MacDiskCleaner untuk menemukan dan menghapus yang memakan ruang, dan OnyX untuk perawatan sistem sesekali. Hindari membersihkan cache di keduanya sekaligus.',
    },
  ],
  ctaTitle: 'Lihat yang tidak bisa ditunjukkan OnyX',
  ctaText: 'Unduhan gratis: temukan duplikat, file besar, dan sisa aplikasi dalam satu pemindaian.',
  related: [
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Pembersih Mac gratis terbaik' },
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Cara membersihkan file sampah di Mac' },
  ],
}
