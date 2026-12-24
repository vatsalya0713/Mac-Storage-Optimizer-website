import type { ToolCopy } from '@/content/pages/tools/types'

export const macSystemMonitorCopy: ToolCopy = {
  metaTitle: 'Monitor sistem Mac: CPU, memori, dan baterai | MacDiskCleaner',
  metaDescription: 'Monitor sistem Mac gratis: CPU, tekanan memori, disk, jaringan, kesehatan baterai, dan suhu langsung, plus widget bar menu dengan peringatan pintar.',
  keywords: [
    'monitor sistem mac',
    'monitor cpu mac',
    'monitor sistem di menu bar mac',
    'alternatif activity monitor mac',
    'cek kesehatan baterai macbook',
    'cek suhu macbook',
    'cek pemakaian ram mac',
    'aplikasi monitor mac gratis',
  ],
  breadcrumb: 'Monitor sistem Mac',
  h1: 'Lihat yang dilakukan Mac,',
  h1Accent: 'dalam sekejap.',
  lead: 'Monitor MacDiskCleaner menampilkan CPU, tekanan memori, disk, jaringan, kesehatan baterai, dan suhu secara langsung, mengurutkan aplikasi pemakai terbanyak, dan memperingatkan sebelum Mac melambat atau penuh, langsung dari bar menu.',
  heroPoints: ['Gratis', 'Widget bar menu', 'Peringatan pintar', 'Apple silicon dan Intel'],
  imageAlt: 'Layar monitor MacDiskCleaner dengan CPU, memori, disk, jaringan, baterai, dan aplikasi teratas secara langsung',
  whatIsTitle: 'Mengapa memakai monitor sistem di Mac?',
  whatIsText: 'Monitor Aktivitas menampilkan setiap proses, dan itu terlalu banyak untuk dibaca saat Anda hanya ingin tahu mengapa kipas berisik atau Mac terasa lambat. Monitor sistem mengumpulkan angka penting di satu layar (CPU, tekanan memori, swap, aktivitas disk, baterai, dan suhu), menunjuk aplikasi di baliknya, dan memberi tahu saat ada yang perlu diperhatikan.',
  featuresTitle: 'Semua yang penting, di satu layar',
  featuresLead: 'Angka langsung, aplikasi di baliknya, dan peringatan saat diperlukan.',
  features: [
    {
      title: 'CPU dan memori langsung',
      text: 'CPU dibagi pengguna dan sistem, memori dibagi aplikasi, terikat, dan dikompresi, plus tekanan memori dan swap.',
    },
    {
      title: 'Disk dan jaringan',
      text: 'Baca dan tulis disk serta unduh dan unggah jaringan, diperbarui setiap 2 detik.',
    },
    {
      title: 'Kesehatan baterai',
      text: 'Isi daya, status pengisian, jumlah siklus, dan kesehatan baterai di satu kartu.',
    },
    {
      title: 'Kondisi suhu',
      text: 'Normal, hangat, atau panas dalam sekejap, dengan peringatan saat Mac panas.',
    },
    {
      title: 'Aplikasi teratas',
      text: 'Aplikasi pemakai CPU, memori, atau disk terbanyak. Gratis menampilkan 3 teratas; Pro menampilkan semuanya dan bisa menutupnya.',
      pro: true,
    },
    {
      title: 'Widget bar menu dan peringatan',
      text: 'Ruang kosong, CPU, memori, atau baterai di samping jam, plus peringatan memori menipis, aplikasi yang membebani CPU, Mac panas, dan disk hampir penuh.',
    },
  ],
  stepsTitle: 'Cari tahu mengapa Mac lambat dalam tiga langkah',
  steps: [
    { title: 'Buka Monitor', text: 'Atau klik ikon bar menu untuk tampilan cepat.' },
    {
      title: 'Temukan penyebabnya',
      text: 'Tekanan memori tinggi, CPU sibuk, atau Mac panas, dan aplikasi di baliknya.',
    },
    {
      title: 'Atasi',
      text: 'Tutup aplikasinya, kosongkan ruang disk untuk swap, atau hapus item masuk yang tidak perlu.',
    },
  ],
  compareTitle: 'Monitor sistem: MacDiskCleaner vs aplikasi Mac lain',
  compareLead: 'Tinjauan jujur atas aplikasi yang paling sering dibandingkan.',
  rows: [
    {
      label: 'Harga',
      values: ['Versi gratis + Pro $12.99 sekali', 'Langganan (mulai sekitar $39.95/tahun)', 'Gratis', '$9.99 sekali'],
    },
    { label: 'Tekanan memori langsung', values: [true, true, false, false] },
    { label: 'Aplikasi pemakai memori terbanyak', values: [true, true, false, false] },
    { label: 'Peringatan memori menipis', values: [true, true, false, false] },
    { label: 'Tanpa langganan', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Adakah monitor sistem gratis untuk Mac?',
      a: 'Ada. Monitor, widget bar menu, dan peringatan pintar MacDiskCleaner gratis. Pro ($12.99 sekali) menambahkan riwayat 15 menit, semua aplikasi dalam daftar, dan penutupan aplikasi dari monitor.',
    },
    {
      q: 'Bagaimana cara memeriksa kesehatan baterai di Mac?',
      a: 'Buka Pengaturan Sistem → Baterai dan klik tombol info di samping Kesehatan Baterai, atau buka Monitor di MacDiskCleaner untuk melihat isi daya, jumlah siklus, dan kesehatan sekaligus.',
    },
    {
      q: 'Bagaimana cara melihat CPU dan memori di bar menu?',
      a: 'Nyalakan widget di Settings ▸ Alerts & Menu Bar (Pengaturan → Peringatan dan Bar Menu) MacDiskCleaner dan pilih ruang kosong, CPU, memori, atau baterai di samping ikon.',
    },
    {
      q: 'Mengapa Mac saya panas?',
      a: 'Biasanya ada satu aplikasi yang membuat CPU sibuk: tab browser, ekspor video, atau proses pembantu yang macet. Monitor menampilkan aplikasi teratas. Tutup atau mulai ulang aplikasi itu dan biasanya Mac mendingin.',
    },
    {
      q: 'Apakah monitor memperlambat Mac?',
      a: 'Tidak. Monitor membaca penghitung sistem setiap 2 detik, yang hanya memakai sangat sedikit CPU.',
    },
  ],
  related: [
    { href: '/blog/see-ram-usage-mac-menu-bar', label: 'Lihat pemakaian RAM di bar menu' },
    { href: '/blog/find-app-slowing-down-mac', label: 'Aplikasi mana yang memperlambat Mac?' },
    { href: '/blog/what-is-draining-battery-mac', label: 'Apa yang menghabiskan baterai MacBook?' },
    { href: '/blog/activity-monitor-alternative-mac', label: 'Alternatif Monitor Aktivitas' },
    { href: '/blog/mac-menu-bar-system-monitor', label: 'Panduan monitor sistem di bar menu' },
    { href: '/mac-memory-cleaner', label: 'Pembersih memori Mac' },
    { href: '/blog/speed-up-mac', label: 'Cara mempercepat Mac yang lambat' },
    { href: '/blog/how-to-free-up-memory-on-mac', label: 'Cara mengosongkan memori di Mac' },
  ],
  ctaTitle: 'Ketahui mengapa Mac melambat',
  ctaText: 'Unduh gratis dan nyalakan widget bar menu. Tidak perlu akun.',
}
