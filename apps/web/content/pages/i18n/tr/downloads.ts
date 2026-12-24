import type { DownloadsCopy } from '@/content/pages/downloads'

export const downloadsCopy: DownloadsCopy = {
  metaTitle: 'Mac için MacDiskCleaner indir — Ücretsiz, Apple Silicon ve Intel',
  metaDescription: 'En son MacDiskCleaner’ı indirin: macOS 12 ve sonrası yüklü Apple Silicon ve Intel Mac’ler için tek, ücretsiz, evrensel uygulama. Hesap yok, SHA-256 sağlaması doğrulanabilir.',
  breadcrumb: 'İndir',
  h1: 'Tek indirme.',
  h1Accent: 'Her Mac.',
  lead: 'MacDiskCleaner, hem Apple Silicon hem de Intel için yerel derlenmiş tek bir evrensel uygulamadır. Seçilecek sürüm yok; hangi Mac’iniz varsa onda hızlı çalışır.',
  versionLine: 'Sürüm {version} · {size} MB · yayım tarihi: {date}',
  whatsNew: 'Yenilikler',
  verify: 'Sağlamayı doğrula',
  recommended: 'ÖNERİLEN · APPLE TARAFINDAN İMZALI VE ONAYLI',
  dmgTitle: '3 adımda indirin ve yükleyin',
  dmgText: 'Apple Developer ID ile imzalandı ve Apple tarafından onaylandı. İndirdiğiniz dosyayı açın, MacDiskCleaner’ı Uygulamalar’a sürükleyin ve açın; Terminal veya yönetici parolası gerekmez.',
  dmgButton: 'MacDiskCleaner’ı indir',
  steps: [
    {
      title: 'İndir',
      text: 'Yukarıdaki düğmeyi tıklayın. Evrensel dosya yaklaşık 8 MB’tır; Apple Silicon ve Intel’de çalışır.',
    },
    {
      title: 'Uygulamalar’a sürükleyin',
      text: 'İndirdiğiniz dosyayı açın ve MacDiskCleaner’ı Uygulamalar klasörüne sürükleyin.',
    },
    {
      title: 'Açın',
      text: 'Uygulamalar’dan veya Launchpad’den başlatın. macOS, internetten gelen bir uygulama için bir kez onay isteyebilir; Aç’ı tıklayın.',
    },
  ],
  trust: '<b>Apple onaylı.</b> Her sürüm yayımlanmadan önce Apple’ın onay hizmetince denetlenir. Güncellemeler uygulama içinden yüklenir ve yayımlanan sağlama ile doğrulanır.',
  terminalTitle: 'Terminal’i mi tercih edersiniz?',
  terminalText: 'Tek satır en son sürümü indirir, yayımlanan SHA-256 sağlamasını denetler, Uygulamalar’a yükler ve açar. Birçok Mac’i ayarlarken kullanışlıdır.',
  terminalHint: 'Terminal’i açın (Uygulamalar → İzlenceler), yapıştırın ve Return tuşuna basın.',
  viewScript: 'Betiği görüntüle',
  reqTitle: 'Sistem gereksinimleri',
  requirements: [
    'macOS 12 Monterey veya sonrası',
    'Apple Silicon (M1 veya daha yeni) ya da Intel işlemci',
    'Yaklaşık 50 MB boş disk alanı',
    'Hesap veya kayıt gerekmez',
  ],
  afterTitle: 'Yükledikten sonra: ilk taramanız',
  afterSteps: [
    {
      title: 'Tam Disk Erişimi’ne izin verin (isteğe bağlı)',
      text: 'macOS; Safari, Mail ve bazı uygulama verileri gibi klasörleri siz izin verene kadar gizler. Uygulama, “Open Settings” (ayarları aç) düğmesi olan bir şerit gösterir. Hiçbir şey yüklenmez ve bu adımı atlayabilirsiniz.',
    },
    {
      title: 'Tarama başlatın',
      text: 'Dashboard (Pano) ve Storage (Depolama) görünümleri diskinizi neyin kullandığını kategorilere göre gösterir. Space Lens klasörleri boyuta göre listeler; böylece alanın nereye gittiğini görürsünüz.',
    },
    {
      title: 'Bulunanları inceleyin',
      text: 'Yinelenenlere, büyük ve eski dosyalara, eski indirmelere, gereksiz dosyalara ve geliştirici verilerine bakın. Her öğe boyutunu ve konumunu gösterir; neyin gideceğine siz karar verirsiniz.',
    },
    {
      title: 'Güvenle temizleyin',
      text: 'Kaldırılan dosyalar önce Çöp Sepeti’ne gider. Fikriniz mi değişti? “Recently Deleted” (son silinenler) bölümünden geri yükleyin. Ücretsiz sürüm toplam 2 GB’a kadar temizler.',
    },
  ],
  faq: [
    {
      q: 'İndirme ücretsiz mi?',
      a: 'Evet. İndirme ücretsizdir ve ücretsiz sürümün süresi dolmaz: her şeyi tarayın, toplam 2 GB’a kadar ücretsiz temizleyin. Pro, isteğe bağlı, tek seferlik $12.99’luk bir yükseltmedir.',
    },
    {
      q: 'M serisi veya Intel Mac için hangi sürüm gerekir?',
      a: 'Yalnızca bir sürüm var. Uygulama, Apple Silicon ve Intel için yerel kod içeren evrensel bir uygulamadır; aynı indirme ikisinde de yerel çalışır.',
    },
    {
      q: 'Açarken macOS beni uyarır mı?',
      a: 'MacDiskCleaner, Apple Developer ID ile imzalanmış ve Apple tarafından onaylanmıştır; bu nedenle “kimliği belirsiz geliştirici” veya “denetlenemiyor” uyarılarını görmezsiniz. İlk açılışta macOS, internetten indirilen uygulamayı açmak istediğinizi onaylamanızı ister; bu, App Store dışındaki uygulamalar için standarttır. Aç’ı tıklayın.',
    },
    {
      q: 'MacDiskCleaner nasıl güncellenir?',
      a: 'Uygulama güncellemeleri otomatik denetler ve uygulama içinden tek tıkla yükler; web sitesinden yeniden indirmeniz gerekmez.',
    },
    {
      q: 'Nasıl kaldırırım?',
      a: 'Uygulamadan çıkın ve MacDiskCleaner’ı Uygulamalar’dan Çöp Sepeti’ne sürükleyin. Ayarları ~/Library/Application Support/MacStorageOptimizer içindedir ve aynı şekilde kaldırılabilir.',
    },
    {
      q: 'MacDiskCleaner’ı indirmek güvenli mi?',
      a: 'Evet. Her sürüm Apple Developer ID ile imzalanır ve Apple tarafından onaylanır; SHA-256 sağlaması Güvenlik sayfasında yayımlanır. İndirme yalnızca uygulamayı içerir: reklam yok, ek yazılım yok, hesap yok.',
    },
    {
      q: 'Tam Disk Erişimi gerekiyor mu?',
      a: 'Hayır, isteğe bağlıdır. Olmadan da uygulama kullanıcı klasörlerinizi tarar, ancak macOS Safari ve Mail verileri gibi bazı konumları gizler. Erişime daha sonra uygulamadaki şeritten veya Sistem Ayarları › Gizlilik ve Güvenlik › Tam Disk Erişimi bölümünden izin verebilirsiniz.',
    },
    {
      q: 'Birden fazla Mac’e yükleyebilir miyim?',
      a: 'Evet. Ücretsiz sürüm istediğiniz kadar Mac’e yüklenebilir. Pro lisansı ($12.99) bir Mac’te, Aile planı ($24.99) en fazla beş Mac’te etkinleştirilir.',
    },
  ],
}
