import type { SecurityCopy } from '@/content/pages/security'

export const securityCopy: SecurityCopy = {
  metaTitle: 'Adakah MacDiskCleaner Selamat? Cara Ia Melindungi Fail Anda',
  metaDescription: 'MacDiskCleaner memindahkan semuanya ke Sampah, menyekat laluan sistem yang dilindungi, mengimbas secara setempat tanpa muat naik dan menerbitkan checksum setiap versi.',
  breadcrumb: 'Keselamatan & privasi',
  h1: 'Dibina untuk',
  h1Accent: 'dipercayai.',
  lead: 'Aplikasi pembersih hanya berguna jika anda boleh mempercayakan fail anda kepadanya. Inilah cara sebenar MacDiskCleaner melindunginya.',
  promises: [
    {
      title: 'Semuanya ke Sampah dahulu',
      text: 'Tiada fail dipadam terus. Pembersihan menggunakan Sampah macOS, jadi apa sahaja yang dibuang boleh dipulihkan sehingga anda mengosongkannya.',
    },
    {
      title: 'Laluan dilindungi tidak boleh disentuh',
      text: 'Folder sistem, rantai kunci, keutamaan dan pangkalan data privasi berada dalam senarai sekatan ketat. Setiap pemadaman disemak sejurus sebelum ia berlaku, dari mana-mana skrin sekalipun.',
    },
    {
      title: 'Anda meluluskan setiap pemadaman',
      text: 'Tiada apa yang dibuang secara senyap. Projek yang baru digunakan, arkib Xcode dan item serupa dilabel “Review first” (Semak dahulu) dan tidak dipilih.',
    },
    {
      title: 'Imbasan kekal pada Mac anda',
      text: 'Nama fail, laluan dan kandungan dianalisis secara setempat dan tidak pernah dimuat naik. Satu-satunya panggilan rangkaian ialah pengaktifan lesen, pembayaran, semakan kemas kini dan, dalam pelan percuma, jumlah yang telah dibersihkan (satu nombor, tanpa butiran fail).',
    },
    {
      title: 'Anda memilih apa yang diimbas',
      text: 'Pilih seluruh folder peribadi atau hanya folder yang anda mahu. Hasil disimpan pada Mac anda sahaja dan boleh dipadam pada bila-bila masa.',
    },
    {
      title: 'Kemas kini yang disahkan',
      text: 'Setiap versi mempunyai checksum SHA-256 yang diterbitkan. Pengemas kini terbina dalam enggan memasang muat turun yang tidak sepadan.',
    },
  ],
  sizeTitle: 'Mengapa muat turunnya hanya {size} MB?',
  sizeText: 'Kerana ia aplikasi asli yang sebenar. MacDiskCleaner ditulis dalam Swift dan SwiftUI, bahasa Apple sendiri untuk macOS, dan menggunakan API fail dan Sampah terbina dalam secara terus. Tiada enjin pelayar terbenam atau persekitaran masa jalan tambahan, jadi muat turun kecil memang yang patut anda jangka daripada alat Mac asli yang fokus.',
  verifyTitle: 'Sahkan muat turun anda',
  verifyText: 'Versi {version}. Bandingkan checksum ini dengan fail anda menggunakan arahan Terminal di bawah.',
  notarizedNote: 'MacDiskCleaner diedarkan terus dari laman ini, ditandatangani dengan Apple Developer ID dan disahkan oleh Apple. Setiap versi diperiksa oleh perkhidmatan pengesahan Apple sebelum diterbitkan, jadi macOS mengenalinya sebagai aplikasi daripada pembangun yang diketahui. Kemas kini dipasang dari dalam aplikasi, dan setiap muat turun disemak dengan checksum SHA-256.',
  faq: [
    {
      q: 'Bolehkah MacDiskCleaner memadam fail sistem?',
      a: 'Tidak. Folder sistem, rantai kunci, keutamaan dan pangkalan data privasi berada dalam senarai yang disemak sejurus sebelum setiap pemadaman, jadi ia tidak boleh dibuang walaupun secara tidak sengaja.',
    },
    {
      q: 'Bolehkah saya membatalkan pembersihan?',
      a: 'Ya. Semuanya dipindahkan ke Sampah, jadi buka Sampah dan gunakan Letak Balik sehingga anda mengosongkannya.',
    },
    {
      q: 'Adakah ia memerlukan Akses Cakera Penuh?',
      a: 'Ia pilihan. Tanpanya, imbasan melangkau folder yang dilindungi macOS (seperti data Mail dan Safari). Dengannya, folder itu juga kelihatan. Anda boleh membenarkan atau menarik baliknya pada bila-bila masa di Seting Sistem → Privasi & Keselamatan → Akses Cakera Penuh.',
    },
    {
      q: 'Data apa yang meninggalkan Mac saya?',
      a: 'Hanya kunci lesen dan ID peranti yang dicincang semasa pengaktifan, jumlah yang telah dibersihkan dalam pelan percuma (satu nombor), halaman pembayaran semasa anda membeli, dan semakan versi untuk kemas kini. Nama fail, laluan dan kandungan tidak dihantar.',
    },
  ],
}
