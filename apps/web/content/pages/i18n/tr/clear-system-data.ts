import type { ClearSystemDataCopy } from '@/content/pages/clear-system-data'

export const clearSystemDataCopy: ClearSystemDataCopy = {
  metaTitle: 'Mac’te Sistem Verileri nasıl güvenle temizlenir? (Adım adım rehber, 2026)',
  metaDescription: 'Mac’teki “Sistem Verileri” gerçekte ne içerir ve güvenle nasıl azaltılır: anlık görüntüler, önbellekler, günlükler, iPhone yedekleri ve Xcode, tam komutlarla.',
  breadcrumb: 'Sistem Verileri’ni temizleme',
  h1: 'Mac’te “Sistem Verileri”ni',
  h1Accent: 'güvenle azaltın.',
  lead: 'Sistem Verileri, Mac’inizin depolama görünümünde çoğu zaman en büyük ve en az açıklanan bölümdür. İşte içinde gerçekte ne olduğu ve hiçbir şeyi bozmadan nasıl küçültüleceği.',
  quickTitle: 'Kısa yanıt',
  quick: '“Sistem Verileri” tek parça olarak silinemez ama azaltılabilir: eski Time Machine yerel anlık görüntülerini kaldırın, ~/Library içindeki uygulama önbelleklerini ve günlükleri temizleyin, eski iPhone/iPad yedeklerini silin, Xcode ve diğer geliştirici verilerini temizleyin ve geçici takas dosyalarının silinmesi için Mac’i yeniden başlatın. Sonucu Sistem Ayarları → Genel → Saklama Alanı’nda kontrol edin.',
  insideTitle: 'Sistem Verileri’nde genellikle neler bulunur?',
  inside: [
    { name: 'Time Machine yerel anlık görüntüleri', where: 'macOS yönetir; tmutil ile listelenir' },
    { name: 'Uygulama önbellekleri', where: '~/Library/Caches' },
    { name: 'Günlükler ve tanılama raporları', where: '~/Library/Logs' },
    { name: 'iPhone ve iPad yedekleri', where: '~/Library/Application Support/MobileSync/Backup' },
    { name: 'Xcode, simülatörler ve diğer geliştirici verileri', where: '~/Library/Developer' },
    { name: 'Silinen uygulamalardan kalanlar', where: '~/Library/Application Support, ~/Library/Containers' },
    { name: 'Takas ve geçici dosyalar', where: 'macOS çalışırken oluşturur; yeniden başlatınca silinir' },
  ],
  manualTitle: 'Adım adım: Sistem Verileri’ni elle azaltma',
  manualLead: 'Yukarıdan aşağıya ilerleyin; en çok yeri genellikle ilk adımlar açar. Bir uygulamanın önbelleğini temizlemeden önce o uygulamadan çıkın.',
  manual: [
    {
      title: '1. macOS’in ne bildirdiğine bakın',
      text: 'Sistem Ayarları → Genel → Saklama Alanı’nı açın ve çubuğun hesaplamayı bitirmesini bekleyin. Sonucu karşılaştırabilmek için Sistem Verileri boyutunu not alın.',
    },
    {
      title: '2. Eski Time Machine yerel anlık görüntülerini kaldırın',
      text: 'Time Machine kullanıyorsanız macOS diskinizde yerel anlık görüntüler tutar ve bunları Sistem Verileri’nden sayar. Listeleyin, sonra gerekmeyenleri adlarındaki tarih bölümünü kullanarak silin (alan azaldığında macOS de bunları otomatik kaldırır).',
      code: "tmutil listlocalsnapshots /\nsudo tmutil deletelocalsnapshots 2026-10-01-120000",
    },
    {
      title: '3. Uygulama önbelleklerini temizleyin',
      text: 'Finder’da Git → Klasöre Git… seçeneğini seçin, ~/Library/Caches yazın ve çok kullandığınız uygulamaların (tarayıcılar, Spotify, Slack, Adobe…) klasörlerini Çöp Sepeti’ne taşıyın. Uygulamalar gerekenleri yeniden oluşturur.',
    },
    {
      title: '4. Eski günlükleri silin',
      text: '~/Library/Logs klasörüne gidip eski günlük klasörlerini ve DiagnosticReports’u kaldırın. Bunlar yalnızca sorun gidermede işe yarar.',
    },
    {
      title: '5. Eski iPhone ve iPad yedeklerini silin',
      text: 'iPhone veya iPad’inizi bağlayın, Finder kenar çubuğunda seçin, “Yedekleri Yönet”i tıklayın ve artık gerekmeyen yedekleri silin. Aygıt yanınızda değilse ~/Library/Application Support/MobileSync/Backup klasörünü açıp eski yedek klasörlerini Çöp Sepeti’ne taşıyın. Tam bir yedek onlarca gigabayt olabilir.',
    },
    {
      title: '6. Xcode ve simülatör verilerini temizleyin (geliştiriciler)',
      text: 'DerivedData ve eski simülatörler güvenle kaldırılabilir; Xcode gerekenleri yeniden oluşturur.',
      code: "rm -rf ~/Library/Developer/Xcode/DerivedData\nxcrun simctl delete unavailable",
    },
    {
      title: '7. Sildiğiniz uygulamalardan kalanları kaldırın',
      text: '~/Library/Application Support ve ~/Library/Containers içinde artık kullanmadığınız uygulamaların adını taşıyan klasörleri bulup Çöp Sepeti’ne taşıyın.',
    },
    {
      title: '8. Çöp Sepeti’ni boşaltın ve yeniden başlatın',
      text: 'Çöp Sepeti boşaltılana kadar yer açılmaz. Ardından yeniden başlatma, takas ve geçici dosyaları siler. Saklama Alanı’na yeniden bakın; Sistem Verileri değerinin güncellenmesi birkaç dakika sürebilir.',
    },
  ],
  avoidTitle: 'Bunları silmeyin',
  avoid: [
    '/System, /Library/Apple veya /private içindeki hiçbir şeyi. macOS bunları bir nedenle korur.',
    'Anahtar Zincirlerinizi (~/Library/Keychains) ve Tercihler’i (~/Library/Preferences).',
    'Hâlâ kullandığınız uygulamaların Containers klasörlerini; belgeleri ve ayarları orada durur.',
  ],
  fastTitle: 'Daha hızlı yol: MacDiskCleaner bulsun',
  fast: [
    {
      title: 'Gerçek dökümü görün',
      text: 'Tek bir tarama, Sistem Verileri’ni oluşturan önbellekleri, günlükleri, geliştirici verilerini ve uygulama kalıntılarını boyutlarıyla listeler.',
    },
    {
      title: 'Neyin gideceğini seçin',
      text: 'Güvenli öğeler etiketlenir; ikinci kez bakılması gerekenler “Review first” (önce inceleyin) olarak işaretlenir ve seçilmez.',
    },
    {
      title: 'Güvenle temizleyin',
      text: 'Her şey önce Çöp Sepeti’ne gider ve korunan sistem yolları engellenir; önemli hiçbir şey kaybolmaz.',
    },
  ],
  guideLink: 'Sistem Verileri neden bu kadar büyük (100 GB+)? Ayrıntılı açıklamayı okuyun',
  faq: [
    {
      q: 'Mac’te “Sistem Verileri” tam olarak nedir?',
      a: 'Saklama Alanı’nda Uygulamalar, Belgeler, Fotoğraflar, iCloud Drive veya başka bir adlandırılmış kategoriye girmeyen her şeyin toplandığı kategoridir: önbellekler, günlükler, Time Machine yerel anlık görüntüleri, aygıt yedekleri, geliştirici verileri, uygulama destek dosyaları ve geçici dosyalar.',
    },
    {
      q: 'Mac’te Sistem Verileri silinebilir mi?',
      a: 'Tek parça olarak hayır; ancak onu oluşturan şeyleri kaldırarak güvenle azaltabilirsiniz: eski yerel anlık görüntüler, önbellekler, günlükler, aygıt yedekleri, geliştirici verileri ve uygulama kalıntıları. /System içindeki dosyaları veya Anahtar Zincirlerinizi asla silmeyin.',
    },
    {
      q: 'Sistem Verilerim neden 100 GB’tan fazla?',
      a: 'Genellikle bir iki suçlu vardır: temizlenmemiş Time Machine yerel anlık görüntüleri, birkaç eski iPhone/iPad yedeği ya da Xcode ve simülatör verileri. Önce bu üçüne bakın.',
    },
    {
      q: 'Yeniden başlatmak Sistem Verileri’ni azaltır mı?',
      a: 'Evet, biraz: yeniden başlatma takas dosyalarını ve bazı geçici dosyaları siler, macOS’e artık gerekmeyen anlık görüntüleri temizleme fırsatı verir. Önbellekleri, yedekleri veya geliştirici verilerini kaldırmaz.',
    },
    {
      q: '~/Library/Caches silmek güvenli mi?',
      a: 'Tek tek uygulamaların önbellek klasörlerini temizlemek güvenlidir; otomatik olarak yeniden oluşturulurlar, ancak uygulama ilk açılışta yavaş olabilir. Önce uygulamadan çıkın ve klasörleri doğrudan silmek yerine Çöp Sepeti’ne taşıyın.',
    },
    {
      q: 'Sistem Verileri neden yeniden büyüyor?',
      a: 'Önbellekler, günlükler ve anlık görüntüler Mac’inizi kullandıkça yeniden oluşur. Bu normaldir; bir iki ayda bir temizlik yeterlidir ve MacDiskCleaner Pro zamanlanmış tarama yapabilir.',
    },
  ],
  ctaTitle: 'Sistem Verilerinizin içinde gerçekte ne olduğunu görün',
}
