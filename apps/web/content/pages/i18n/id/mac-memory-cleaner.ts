import type { ToolCopy } from '@/content/pages/tools/types'

export const macMemoryCleanerCopy: ToolCopy = {
  metaTitle: 'Pembersih memori Mac dan MacBook gratis: lihat pemakai RAM',
  metaDescription: 'Pembersih memori gratis untuk MacBook Air dan Pro: lihat tekanan memori, temukan aplikasi pemakai RAM, dan dapat peringatan saat menipis. Tanpa langganan.',
  keywords: [
    'membersihkan ram macbook',
    'pembersih memori macbook gratis',
    'pembersih ram macbook',
    'membersihkan memori macbook air',
    'membersihkan memori macbook pro',
    'pembersih memori mac',
    'pembersih memori mac gratis',
    'memory cleaner mac',
    'mengosongkan ram mac',
    'cara membersihkan ram mac',
    'aplikasi pembersih ram mac',
    'membersihkan sampah mac',
    'aplikasi pembersih mac gratis terbaik',
  ],
  breadcrumb: 'Pembersih memori Mac',
  h1: 'Pembersih memori Mac',
  h1Accent: 'yang menunjukkan pemakai RAM sebenarnya.',
  lead: 'MacDiskCleaner menampilkan tekanan memori sebagaimana macOS mengukurnya, mengurutkan aplikasi yang paling banyak memakai memori, dan memperingatkan sebelum Mac melambat. Tutup aplikasi yang tepat dengan sekali klik dari bar menu, dan sisakan cukup ruang disk untuk swap.',
  heroPoints: ['Unduhan gratis', 'Tekanan memori langsung', 'Peringatan memori menipis', 'Tanpa langganan'],
  imageAlt: 'MacDiskCleaner menampilkan pemakaian memori, tekanan memori, dan aplikasi pemakai RAM terbanyak di Mac',
  whatIsTitle: 'Apa fungsi pembersih memori Mac?',
  whatIsText: 'macOS sengaja memakai RAM kosong untuk menyimpan cache file dan menjaga aplikasi tetap cepat, jadi memori “kosong” yang sedikit itu normal. Yang membuat Mac lambat adalah tekanan memori: saat aplikasi butuh lebih banyak RAM daripada yang ada, macOS mengompresi memori dan memindahkannya ke disk (swap). Pembersih memori yang bagus menunjukkan tekanan itu, menunjuk aplikasi penyebabnya, dan memungkinkan Anda menutupnya. Alat yang “menguras” RAM hanya membuang cache yang segera dimuat ulang macOS.',
  featuresTitle: 'Semua yang Anda perlukan untuk mengendalikan memori',
  featuresLead: 'Angka langsung, aplikasi di baliknya, dan peringatan sebelum terasa lambat.',
  features: [
    {
      title: 'Tekanan memori langsung',
      text: 'Memori terpakai, dikompresi, dan swap, dengan tingkat hijau, kuning, dan merah seperti di Monitor Aktivitas.',
    },
    {
      title: 'Aplikasi pemakai RAM terbanyak',
      text: 'Lihat aplikasi dan proses pembantu mana yang paling banyak memakai memori saat ini, sudah terurut.',
    },
    {
      title: 'Peringatan memori menipis',
      text: 'Notifikasi singkat saat memori mulai menipis, agar Anda bisa menutup sesuatu sebelum Mac tersendat.',
    },
    {
      title: 'Widget bar menu',
      text: 'Memori, CPU, baterai, dan jaringan dengan sekali klik, dan persentase memori di samping ikon jika Anda mau.',
    },
    {
      title: 'Tutup aplikasi berat dengan sekali klik',
      text: 'Tutup aplikasi yang paling banyak memakai memori langsung dari panel bar menu.',
      pro: true,
    },
    {
      title: 'Ruang disk kosong untuk swap',
      text: 'macOS butuh ruang disk kosong untuk swap memori. Bersihkan sampah, duplikat, dan file besar agar selalu ada tempat.',
    },
  ],
  stepsTitle: 'Kosongkan memori Mac dalam tiga langkah',
  steps: [
    {
      title: 'Lihat',
      text: 'Buka monitor atau klik ikon bar menu untuk melihat tekanan memori dan aplikasi pemakai terbanyak.',
    },
    {
      title: 'Tutup',
      text: 'Tutup aplikasi atau tab browser yang paling banyak memakan memori. Pekerjaan yang belum disimpan ditanyakan dulu.',
    },
    {
      title: 'Beri ruang',
      text: 'Jika swap tinggi dan disk hampir penuh, bersihkan penyimpanan agar macOS bisa swap tanpa melambat.',
    },
  ],
  compareTitle: 'MacDiskCleaner vs pembersih memori Mac lain',
  compareLead: 'Tinjauan jujur atas aplikasi yang paling sering dibandingkan.',
  rows: [
    {
      label: 'Harga',
      values: ['Versi gratis + Pro $12.99 sekali', 'Langganan (mulai sekitar $39.95/tahun)', 'Gratis', '$9.99 sekali'],
    },
    { label: 'Tekanan memori langsung', values: [true, true, false, false] },
    { label: 'Aplikasi pemakai memori terbanyak', values: [true, true, false, false] },
    { label: 'Peringatan memori menipis', values: [true, true, false, false] },
    { label: 'Kosongkan ruang disk untuk swap', values: [true, true, 'Sebagian', true] },
    { label: 'Tanpa langganan', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Adakah pembersih memori Mac gratis?',
      a: 'Ada. MacDiskCleaner gratis diunduh: monitor memori langsung, widget bar menu, dan peringatan memori menipis gratis. Pro, $12.99 sekali, menambahkan penutupan aplikasi berat dari bar menu, riwayat lengkap, dan pembersihan tanpa batas.',
    },
    {
      q: 'Bagaimana cara mengosongkan RAM di Mac?',
      a: 'Tutup aplikasi yang paling banyak memakai memori (sering kali browser dengan banyak tab), mulai ulang aplikasi yang terbuka berhari-hari, dan hapus item masuk yang tidak perlu. Jika tekanan memori tinggi setiap hari, mungkin Mac Anda memang butuh RAM lebih besar untuk pekerjaan itu.',
    },
    {
      q: 'Apakah pembersih RAM Mac berfungsi?',
      a: 'Tidak seperti yang dijanjikan. “Menguras” RAM membuang cache yang akan diisi lagi oleh macOS dalam beberapa menit dan bisa membuat Mac sesaat lebih lambat. Yang membantu adalah melihat aplikasi penyebab tekanan dan menutupnya.',
    },
    {
      q: 'Mengapa Mac saya bilang memori kosong sedikit?',
      a: 'macOS sengaja mengisi RAM dengan cache file, karena memori yang tidak dipakai itu mubazir. Lihat tekanan memorinya: hijau berarti baik, kuning berarti bekerja keras, dan merah berarti aplikasi butuh lebih banyak daripada yang ada.',
    },
    {
      q: 'Apakah ruang disk yang sedikit membuat Mac lambat?',
      a: 'Ya. Saat memori habis, macOS memakai disk mulai untuk swap. Jika ruang kosong sedikit, semuanya melambat. Sisakan minimal 10–15% disk tetap kosong.',
    },
    {
      q: 'Apakah aman mengunduh MacDiskCleaner?',
      a: 'Ya. Aplikasi ini ditandatangani dan dinotarisasi oleh Apple, bekerja hanya di Mac Anda, dan memindahkan semua yang dibersihkan ke Tong Sampah agar bisa dikembalikan.',
    },
    {
      q: 'Apa pembersih memori terbaik untuk MacBook?',
      a: 'Yang menunjukkan tekanan memori dan aplikasi pemakai terbanyak, bukan yang menguras RAM. MacDiskCleaner melakukannya gratis di widget bar menu dan memperingatkan saat memori menipis. Pro, $12.99 sekali, menambahkan penutupan aplikasi berat dari bar menu dan riwayat lebih panjang.',
    },
    {
      q: 'Apakah MacBook Air 8 GB butuh pembersih memori?',
      a: 'Yang lebih berguna adalah monitor memori. Dengan 8 GB, browser dan beberapa aplikasi obrolan bisa memenuhi memori, jadi melihat tekanan memori dan aplikasi teratas membantu Anda memilih yang ditutup sebelum Mac melambat.',
    },
  ],
  related: [
    { href: '/blog/macbook-memory-cleaner', label: 'Membersihkan memori MacBook: panduan langkah demi langkah' },
    { href: '/mac-storage-cleaner', label: 'Pembersih penyimpanan Mac' },
    { href: '/mac-system-monitor', label: 'Monitor sistem Mac' },
    { href: '/blog/how-to-free-up-memory-on-mac', label: 'Cara mengosongkan memori di Mac' },
    { href: '/blog/mac-memory-pressure-explained', label: 'Penjelasan tekanan memori di Mac' },
    { href: '/blog/best-mac-memory-cleaner-free', label: 'Pembersih memori Mac gratis terbaik' },
    { href: '/blog/run-out-of-application-memory-mac', label: '“Sistem Anda kehabisan memori aplikasi”' },
    { href: '/blog/speed-up-mac', label: 'Cara mempercepat Mac yang lambat' },
  ],
  ctaTitle: 'Lihat pemakai memori Mac yang sebenarnya',
  ctaText: 'Unduh gratis, klik ikon bar menu, dan temukan aplikasi yang memperlambat Mac. Tidak perlu akun.',
  stats: [
    { value: 'Gratis', label: 'monitor memori dan peringatan' },
    { value: 'Langsung', label: 'tekanan memori, seperti di Monitor Aktivitas' },
    { value: '$12.99', label: 'Pro sekali bayar, tanpa langganan' },
    { value: 'M1+ dan Intel', label: 'macOS 12 atau lebih baru' },
  ],
  highlights: {
    title: 'Yang memakai memori di MacBook',
    lead: 'Jumlah umum yang sering terlihat. Monitor menampilkan angka sebenarnya di Mac Anda, secara langsung.',
    items: [
      {
        title: 'Tab browser',
        size: 'Sering 2–8 GB',
        text: 'Tiap tab seperti satu aplikasi kecil. Video, aplikasi web, dan puluhan tab terbuka cepat menumpuk.',
      },
      {
        title: 'Aplikasi obrolan dan rapat',
        size: 'Sering 0.5–2 GB per aplikasi',
        text: 'Slack, Teams, Discord, dan Zoom terbuka sepanjang hari dan makin besar seiring waktu.',
      },
      {
        title: 'Aplikasi foto, video, dan desain',
        size: 'Sering 4–16 GB',
        text: 'Photoshop, Lightroom, Final Cut, dan Premiere memakai memori sebanyak yang tersedia.',
      },
      {
        title: 'Alat developer',
        size: 'Sering 4–20 GB',
        text: 'Xcode, simulator, Docker, dan model AI lokal termasuk pemakai memori terbesar.',
      },
      {
        title: 'Proses pembantu di latar belakang',
        size: 'Sering 0.5–3 GB',
        text: 'Pembaru, alat sinkronisasi, dan item masuk yang jalan bersama Mac dan tidak pernah ditutup.',
      },
      {
        title: 'Aplikasi yang terus membesar',
        size: 'Bervariasi',
        text: 'Aplikasi yang terbuka berhari-hari dan memakai makin banyak memori. Memulai ulang aplikasinya biasanya cukup.',
      },
    ],
  },
  guide: {
    title: 'Panduan membersihkan memori MacBook: kosongkan RAM dengan benar',
    lead: 'Membersihkan memori MacBook bukan soal menaikkan angka “RAM kosong”. Intinya adalah menemukan aplikasi penyebab tekanan memori dan memberi macOS ruang untuk bekerja.',
    sections: [
      {
        h: 'Mengapa memori MacBook menipis',
        p: [
          'MacBook dengan Apple silicon memakai memori terpadu: RAM yang sama dipakai aplikasi dan grafis. Banyak model MacBook Air dan MacBook Pro punya 8 GB, dan yang lebih baru mulai dari 16 GB. Browser, aplikasi obrolan, dan alat kreatif bisa memakai sebagian besarnya.',
          'RAM tidak bisa ditambah belakangan, jadi memantau pemakainya adalah cara praktis menjaga MacBook tetap cepat.',
        ],
      },
      {
        h: 'Lihat tekanan memori, bukan memori kosong',
        p: [
          'macOS sengaja mengisi RAM kosong dengan cache, jadi “hampir tidak ada memori kosong” itu normal. Tekanan memori yang bicara jujur: hijau berarti baik, kuning berarti macOS mengompresi memori, dan merah berarti aplikasi butuh lebih banyak daripada yang ada dan Mac melakukan swap ke disk.',
        ],
      },
      {
        h: 'Yang dilakukan pembersih memori MacBook yang bagus',
        p: ['Ia harus menjelaskan memori, bukan menyembunyikannya:'],
        list: [
          'Menampilkan tekanan memori, swap, dan memori terkompresi secara langsung',
          'Mengurutkan aplikasi pemakai memori terbanyak saat ini',
          'Memperingatkan saat memori mulai menipis',
          'Menutup aplikasi berat dengan aman, dan mengingatkan Anda menyimpan dulu',
          'Tidak pernah berjanji “menambah kecepatan” dengan menguras RAM',
        ],
        after: [
          'Aplikasi yang menguras RAM hanya membuang cache yang segera dimuat ulang macOS. MacDiskCleaner menunjukkan penyebabnya dan membiarkan Anda memutuskan apa yang ditutup.',
        ],
      },
      {
        h: 'Kosongkan RAM MacBook tanpa aplikasi apa pun',
        p: ['Langkah ini berlaku di semua Mac:'],
        list: [
          'Tutup aplikasi yang tidak dipakai, mulai dari yang terbesar di Monitor Aktivitas',
          'Tutup tab browser yang tidak perlu, terutama video dan aplikasi web',
          'Mulai ulang aplikasi yang terbuka berhari-hari',
          'Hapus item masuk yang tidak perlu di Pengaturan Sistem → Umum → Item Masuk',
          'Mulai ulang Mac sesekali untuk membersihkan semuanya',
        ],
      },
      {
        h: 'Memori dan penyimpanan saling terkait',
        p: [
          'Saat memori menipis, macOS melakukan swap ke disk mulai. Jika disk hampir penuh, swap menjadi lambat dan seluruh Mac tersendat. Sisakan minimal 10–15% disk kosong. Pembersih penyimpanan MacDiskCleaner menemukan cache, duplikat, dan file besar untuk memberi ruang.',
        ],
      },
      {
        h: 'Saat MacBook memang butuh memori lebih besar',
        p: [
          'Jika tekanan memori kuning atau merah setiap hari hanya dengan aplikasi biasa, RAM Mac terlalu kecil untuk pekerjaan Anda. Menutup aplikasi membantu sementara, tetapi untuk pekerjaan video, desain, atau pengembangan yang berat, MacBook dengan 16 GB atau lebih adalah solusi jangka panjang.',
        ],
      },
    ],
    ctaTitle: 'Lihat aplikasi yang memperlambat MacBook Anda',
    ctaText: 'Unduhan gratis. Monitor memori, widget bar menu, dan peringatan memori menipis semuanya gratis.',
  },
}
