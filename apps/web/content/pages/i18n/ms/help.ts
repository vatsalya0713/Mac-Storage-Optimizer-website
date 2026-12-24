import type { HelpCopy } from '@/content/pages/help'

export const helpCopy: HelpCopy = {
  metaTitle: 'Bantuan MacDiskCleaner: Persediaan, Pembersihan, Lesen',
  metaDescription: 'Cara menyediakan MacDiskCleaner, membersih dengan selamat, menggunakan Auto-Clean, amaran dan widget, mengaktifkan atau memindahkan lesen Pro, dan mendapat sokongan.',
  breadcrumb: 'Bantuan',
  h1: 'MacDiskCleaner',
  h1Accent: 'Pusat bantuan',
  lead: 'Jawapan ringkas tentang permulaan, pembersihan selamat, Auto-Clean, lesen Pro dan penyelesaian masalah biasa.',
  topicsTitle: 'Semak imbas mengikut topik',
  topics: [
    {
      id: 'start',
      title: 'Permulaan',
      summary: 'Pemasangan, imbasan pertama dan Akses Cakera Penuh.',
      items: [
        {
          q: 'Bagaimana memasang MacDiskCleaner?',
          a: 'Muat turun dari macdiskcleaner.com, buka fail yang dimuat turun dan seret MacDiskCleaner ke folder Aplikasi. Buka dari sana; jika macOS bertanya sama ada anda mahu membuka aplikasi yang dimuat turun dari internet, klik Buka.',
        },
        {
          q: 'Bagaimana menjalankan imbasan pertama?',
          a: 'Pada papan pemuka, klik Scan (Imbas) dan pilih apa yang hendak dicari. Imbasan percuma dan tanpa had, dan tiada apa yang dibuang sehingga anda memilih untuk membersihkannya.',
        },
        {
          q: 'Perlukah saya membenarkan Akses Cakera Penuh?',
          a: 'Ia pilihan. Tanpanya, macOS menyembunyikan sesetengah folder (Mail, Mesej, Safari dan data aplikasi tertentu), jadi hasilnya kurang lengkap. Untuk membenarkannya, buka Seting Sistem → Privasi & Keselamatan → Akses Cakera Penuh, hidupkan MacDiskCleaner, kemudian tutup dan buka semula aplikasi.',
        },
      ],
    },
    {
      id: 'cleaning',
      title: 'Membersih dengan selamat',
      summary: 'Apa yang dibuang dan cara memulihkannya.',
      items: [
        {
          q: 'Ke mana fail yang dibuang pergi?',
          a: 'Semua yang dibuang oleh MacDiskCleaner ke Sampah dahulu. Buka Recently Deleted (Terbaru Dipadam) dalam bar sisi untuk melihat apa yang dibuang dan memulihkannya selagi Sampah belum dikosongkan.',
        },
        {
          q: 'Bagaimana mengosongkan Sampah?',
          a: 'Buka Trash (Sampah) dalam bar sisi untuk melihat saiz dan isinya, kemudian klik Empty Trash (Kosongkan Sampah) dan sahkan. Mengosongkan akan memadam fail selamanya, jadi semak Recently Deleted dahulu jika ada yang mungkin anda mahukan semula.',
        },
        {
          q: 'Bolehkah saya menghalang MacDiskCleaner daripada menyentuh folder tertentu?',
          a: 'Ya. Dalam Settings (Seting), tambah folder di bawah “Never touch these folders” (Jangan sentuh folder ini). Ia hilang daripada hasil dan aplikasi tidak boleh membuangnya.',
        },
        {
          q: 'Selamatkah membersihkan cache?',
          a: 'Ya. Aplikasi menciptanya semula apabila diperlukan. MacDiskCleaner tidak pernah menyentuh folder sistem macOS, dan pembukaan pertama aplikasi selepas pembersihan mungkin perlahan sedikit sahaja.',
        },
      ],
    },
    {
      id: 'auto',
      title: 'Auto-Clean, amaran dan bar menu',
      summary: 'Pembersihan automatik, pemberitahuan dan widget.',
      items: [
        {
          q: 'Bagaimana Auto-Clean berfungsi?',
          a: 'Hidupkannya dalam Settings → Auto-Clean (Seting → Pembersihan Automatik) dan pilih setiap 7 hari atau setiap bulan. Ia memindahkan cache aplikasi, fail log dan fail sementara lama daripada folder peribadi anda ke Sampah. Ia melangkau aplikasi yang terbuka dan apa-apa yang berubah dalam sehari terakhir, serta tidak pernah menyentuh dokumen, foto atau sandaran. Dalam pelan percuma ia menggunakan kuota percuma anda; dalam Pro ia tanpa had.',
        },
        {
          q: 'Apakah amaran pintar?',
          a: 'Pemberitahuan ringkas apabila cakera permulaan hampir penuh, memori semakin habis, aplikasi membebankan pemproses selama beberapa minit atau Mac menjadi panas. Matikan semuanya atau satu jenis sahaja dalam Settings → Alerts & Menu Bar (Seting → Amaran & Bar Menu).',
        },
        {
          q: 'Apa yang ditunjukkan widget bar menu dan bagaimana menyembunyikannya?',
          a: 'Klik ikon untuk melihat cakera, pemproses, memori, bateri, rangkaian dan tiga aplikasi yang paling banyak menggunakannya, bersama butang Clean (Bersihkan) dan Scan (Imbas). Dalam Settings → Menu bar (Seting → Bar menu), pilih apa yang ditunjukkan di sebelah ikon (ruang kosong, pemproses, memori, bateri atau ikon sahaja) atau matikan widget. Menutup aplikasi berat dari panel ialah sebahagian daripada Pro.',
        },
        {
          q: 'Apakah AI Data (Data AI)?',
          a: 'Ia mencari model AI, set data dan cache yang dimuat turun oleh aplikasi seperti Hugging Face, Ollama, LM Studio, Whisper, GPT4All, Jan dan DiffusionBee, selalunya berpuluh-puluh gigabait. Setiap kad memberitahu cara model kembali, aplikasi yang terbuka dilangkau, dan semuanya ke Sampah dahulu. Model Apple sendiri disenaraikan tetapi hanya macOS boleh membuangnya.',
        },
        {
          q: 'Apa beza pemantau percuma dengan Pro?',
          a: 'Semua orang mendapat pemproses, memori, cakera, rangkaian dan bateri secara langsung, dengan sejarah minit terakhir dan tiga aplikasi teratas. Pro menambah sejarah 5 dan 15 minit, setiap aplikasi yang berjalan, isihan mengikut memori atau cakera, dan menutup aplikasi berat.',
        },
      ],
    },
    {
      id: 'pro',
      title: 'Pro dan lesen',
      summary: 'Membeli, mengaktifkan dan memindahkan lesen.',
      items: [
        {
          q: 'Apa yang termasuk dalam pelan percuma?',
          a: 'Imbasan penuh Mac, setiap skrin hasil, Auto-Clean, amaran pintar, widget bar menu dan pemantau langsung, dengan pembersihan sehingga 2 GB keseluruhan. Harga Pro $12.99 sekali bayar, membuang had itu dan menambah penyahpasang aplikasi, pembersih privasi, pengurus permulaan, pemantau penuh dan imbasan berjadual.',
        },
        {
          q: 'Saya sudah membayar. Bagaimana membuka Pro?',
          a: 'Jika anda membeli dari dalam aplikasi, Pro terbuka sendiri dalam beberapa saat. Kunci lesen juga dihantar melalui e-mel: klik ikon kunci dalam bar sisi (atau Settings → License → Enter Key, iaitu Seting → Lesen → Masukkan Kunci) dan tampalkannya.',
        },
        {
          q: 'Bagaimana memindahkan lesen ke Mac baharu?',
          a: 'Pada Mac lama, buka Settings → License → Manage… (Seting → Lesen → Urus) dan pilih Deactivate on This Mac (Nyahaktifkan pada Mac Ini). Kemudian masukkan kunci yang sama pada Mac baharu. Jika Mac lama sudah tiada, tulis kepada sokongan dan kami akan membebaskan kunci.',
        },
        {
          q: 'Bolehkah saya mendapat bayaran balik?',
          a: 'Ya, dalam 30 hari selepas pembelian. Hantar mesej dari halaman hubungi (macdiskcleaner.com/contact) menggunakan e-mel yang anda gunakan semasa membeli.',
        },
      ],
    },
    {
      id: 'trouble',
      title: 'Penyelesaian masalah',
      summary: 'Masalah biasa dan penyelesaian pantas.',
      items: [
        {
          q: 'Tetingkap pembayaran tidak terbuka.',
          a: 'Pastikan anda mempunyai versi terkini (MacDiskCleaner → Check for Updates…, iaitu Semak Kemas Kini). Anda juga boleh klik Open in Browser (Buka dalam Pelayar) pada tetingkap pembayaran. Selepas membayar, Pro terbuka secara automatik, atau masukkan kunci daripada e-mel.',
        },
        {
          q: 'Folder kelihatan kosong atau hasilnya sedikit.',
          a: 'macOS mungkin menyembunyikan folder yang dilindungi. Benarkan Akses Cakera Penuh (lihat Permulaan) dan imbas semula.',
        },
        {
          q: 'Bagaimana mengemas kini aplikasi?',
          a: 'Pilih MacDiskCleaner → Check for Updates… (Semak Kemas Kini) dalam bar menu, atau hidupkan semakan automatik dalam Settings → Updates (Seting → Kemas Kini).',
        },
        {
          q: 'Kemas kini tersekat pada “Installing”. Apa perlu dibuat?',
          a: 'Ini boleh berlaku dalam versi 1.2.0–1.2.2. Tekan Option-Command-Esc, pilih MacDiskCleaner dan klik Keluar Paksa. Kemas kini kemudian selesai dengan sendirinya.',
        },
        {
          q: 'Bagaimana menyahpasang MacDiskCleaner?',
          a: 'Tutupnya dan seret dari Aplikasi ke Sampah. Seting dan sejarah imbasan berada dalam ~/Library/Application Support/MacStorageOptimizer jika anda mahu membuangnya juga.',
        },
      ],
    },
    {
      id: 'privacy',
      title: 'Privasi',
      summary: 'Apa yang kekal pada Mac anda.',
      items: [
        {
          q: 'Adakah MacDiskCleaner memuat naik fail saya?',
          a: 'Tidak. Imbasan dan semakan pendua berjalan pada Mac anda. Nama fail, laluan dan kandungan tidak pernah dimuat naik.',
        },
        {
          q: 'Apa yang dihantar oleh statistik penggunaan tanpa nama?',
          a: 'Sekali sehari: ID pemasangan tanpa nama, versi aplikasi dan macOS, bahasa aplikasi, dan sama ada anda menggunakan percuma atau Pro. Matikannya dalam Settings → Privacy → “Share anonymous usage count” (Seting → Privasi → Kongsi kiraan penggunaan tanpa nama).',
        },
      ],
    },
  ],
  contactTitle: 'Masih perlukan bantuan?',
  contactText: 'Tulis kepada kami dan orang sebenar akan membalas, biasanya dalam satu hari bekerja.',
  contactButton: 'Hubungi sokongan',
  guidesLink: 'Baca panduan storan',
}
