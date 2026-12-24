import type { DevelopersCopy } from '@/content/pages/developers'

export const developersCopy: DevelopersCopy = {
  metaTitle: 'Geliştiriciler için Mac temizleyici: Xcode, node_modules',
  metaDescription: 'Mac’te Xcode DerivedData, node_modules, CocoaPods, Cargo, Gradle ve paket önbelleklerini güvenle temizleyin. Projeleri tanır, kaynak koda veya .git’e asla dokunmaz.',
  breadcrumb: 'Geliştiriciler için',
  h1: 'Diskinizi geri alın,',
  h1Accent: 'derleme artıklarından kurtulun.',
  lead: 'Xcode, Node, Gradle ve benzerleri Mac’i sessizce gigabaytlarca yeniden üretilebilir dosyayla doldurur. Developer (Geliştirici) sekmesi bunları bulur, hangilerinin güvenle yeniden oluşturulabileceğini söyler ve kaynak kodunuza hiç dokunmadan Çöp Sepeti’ne taşır.',
  findsTitle: 'Neleri bulur?',
  findsLead: 'Yedi araç zinciri; hepsi araçlarınızın kendiliğinden yeniden oluşturduğu dosyalar.',
  colTool: 'Araç zinciri',
  colItems: 'Temizlenenler',
  colRestore: 'Nasıl geri gelir?',
  targets: [
    {
      tool: 'Xcode',
      items: 'DerivedData, Archives, iOS/watchOS DeviceSupport, simülatör önbellekleri',
      restore: 'Sonraki derlemede veya aygıt bağlandığında yeniden oluşur',
    },
    {
      tool: 'JavaScript / Node',
      items: 'node_modules, .next derleme önbelleği, npm, Yarn ve pnpm önbellekleri',
      restore: 'npm install, yarn veya pnpm install',
    },
    {
      tool: 'Swift',
      items: '.build klasörleri, Swift Package Manager önbelleği, CocoaPods Pods ve önbelleği',
      restore: 'swift build, pod install',
    },
    { tool: 'Rust', items: 'Cargo target klasörleri ve kayıt deposu önbelleği', restore: 'cargo build' },
    {
      tool: 'Python',
      items: 'Sanal ortamlar (.venv, venv) ve pip önbelleği',
      restore: 'python -m venv ile yeniden oluşturun, requirements’ı yeniden yükleyin',
    },
    {
      tool: 'Java / Gradle / Android',
      items: 'Gradle derleme çıktısı ve Gradle önbelleği',
      restore: 'Sonraki Gradle derlemesi',
    },
    {
      tool: 'Homebrew ve Go',
      items: 'Homebrew indirmeleri ve Go derleme önbelleği',
      restore: 'Gerektiğinde yeniden indirilir',
    },
  ],
  safetyTitle: 'İşinizi korumak için tasarlandı',
  safety: [
    {
      title: 'Yolu tahmin etmez, projeyi tanır',
      text: 'node_modules, target veya build klasörü yalnızca bildirim dosyası (package.json, Cargo.toml, Podfile, build.gradle…) hemen yanındaysa listelenir. Kaynak kod ve .git klasörleri asla aday olmaz.',
    },
    {
      title: '“Safe to rebuild” (yeniden oluşturulabilir) ve “Review first” (önce inceleyin)',
      text: 'Son iki haftada dokunduğunuz projelere ait her şey, yayımlamış olabileceğiniz Xcode arşivleri ve Xcode açıkken DerivedData “Review first” olarak etiketlenir ve seçilmez.',
    },
    {
      title: 'Her zaman önce Çöp Sepeti',
      text: 'Her şey silinmek yerine Çöp Sepeti’ne taşınır, yani geri koyabilirsiniz. Gerisini araçlarınız otomatik olarak yeniden üretir.',
    },
    {
      title: 'Hızlı ve yerel',
      text: 'Tarama tamamen Mac’inizde çalışır. Dosya adları veya yolları hiçbir yere yüklenmez.',
    },
  ],
  safetyLink: 'MacDiskCleaner dosyalarınızı nasıl güvende tutar?',
  guidesTitle: 'Geliştirici temizlik rehberleri',
  pricingTitle: 'Taraması ücretsiz, fiyatı makul',
  pricingPoints: [
    'Her şeyi tarayın, her zaman ücretsiz',
    'Geliştirici temizliği Pro’dadır: bir kez $12.99, abonelik yok',
    'Her kaldırma işlemi önce Çöp Sepeti’ne gider',
    'Evrensel uygulama: Apple Silicon ve Intel',
  ],
  faq: [
    {
      q: 'node_modules silmek güvenli mi?',
      a: 'Evet. node_modules; npm, Yarn veya pnpm tarafından kilit dosyanızdan tamamen yeniden oluşturulur. MacDiskCleaner onu yalnızca yanında package.json varsa listeler, yakın zamanda kullanılan projeleri “Review first” olarak işaretler ve Çöp Sepeti’ne taşır; böylece kurtarılabilir kalır.',
    },
    {
      q: 'Xcode DerivedData silinebilir mi?',
      a: 'Evet. DerivedData, Xcode’un yeniden oluşturduğu derleme ürünlerini ve dizinleri tutar; sonraki ilk derleme daha yavaş olur. Önce Xcode’dan çıkın; çalışıyorsa MacDiskCleaner sizi uyarır.',
    },
    {
      q: 'Xcode Archives silinmeli mi?',
      a: 'Yalnızca artık gerekmeyenler. Yayımladığınız sürümlerin çökme günlüklerini çözümlemek için arşivlere ihtiyacınız olur; bu yüzden MacDiskCleaner onları “Review first” olarak etiketler ve asla önceden seçmez.',
    },
    {
      q: 'Docker’ı temizler mi?',
      a: 'Docker imajlarının, kapsayıcılarının ve derleme önbelleğinin kapladığı alanı (salt okunur) ve geri kazanma komutunu gösterir. Docker verilerini kendisi asla silmez, çünkü bu işlem Docker üzerinden yapılmalıdır.',
    },
    {
      q: 'Kaynak koduma veya git geçmişime dokunur mu?',
      a: 'Hayır. Yalnızca bağımlılık klasörlerini, derleme çıktılarını ve araç önbelleklerini hedefler; her biri yanındaki bildirim dosyasıyla doğrulanır. .git klasörleri ve kaynak dosyalar asla aday olmaz.',
    },
    {
      q: 'Developer sekmesi ücretsiz mi?',
      a: 'Tarama her zaman ücretsizdir; her önbelleği ve derleme klasörünü boyutuyla görebilirsiniz. Geliştirici dosyalarını kaldırmak Pro’ya dahildir (bir kez $12.99, abonelik yok).',
    },
  ],
}
