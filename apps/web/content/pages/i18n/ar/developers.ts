import type { DevelopersCopy } from '@/content/pages/developers'

export const developersCopy: DevelopersCopy = {
  metaTitle: 'منظّف Mac للمطورين: Xcode DerivedData وnode_modules والتخزين المؤقت',
  metaDescription: 'امسح بأمان Xcode DerivedData وnode_modules وCocoaPods وCargo وGradle وملفات التخزين المؤقت للحزم على Mac. يتعرف على المشاريع ولا يمس الشيفرة المصدرية أو ‎.git.',
  breadcrumb: 'للمطورين',
  h1: 'استعد القرص من',
  h1Accent: 'مخلفات البناء.',
  lead: 'تملأ Xcode وNode وGradle وأمثالها جهاز Mac بصمت بعدة جيجابايت من الملفات التي يمكن إنشاؤها من جديد. يعثر عليها تبويب Developer (المطور)، ويخبرك بما يمكن إعادة بنائه بأمان، وينقله إلى سلة المهملات دون أن يمس الشيفرة المصدرية.',
  findsTitle: 'ما الذي يعثر عليه',
  findsLead: 'سبع سلاسل أدوات، وكل ما تعيد أدواتك بناءه بنفسها.',
  colTool: 'سلسلة الأدوات',
  colItems: 'ما يُنظَّف',
  colRestore: 'كيف يعود',
  targets: [
    {
      tool: 'Xcode',
      items: 'DerivedData وArchives وiOS/watchOS DeviceSupport وتخزين المحاكيات المؤقت',
      restore: 'يُعاد بناؤه في عملية البناء التالية أو عند توصيل الجهاز',
    },
    {
      tool: 'JavaScript / Node',
      items: 'node_modules وتخزين بناء ‎.next المؤقت وتخزين npm وYarn وpnpm المؤقت',
      restore: 'npm install أو yarn أو pnpm install',
    },
    {
      tool: 'Swift',
      items: 'مجلدات ‎.build، وتخزين Swift Package Manager المؤقت، وPods وتخزين CocoaPods المؤقت',
      restore: 'swift build, pod install',
    },
    { tool: 'Rust', items: 'مجلدات target في Cargo وتخزين registry المؤقت', restore: 'cargo build' },
    {
      tool: 'Python',
      items: 'البيئات الافتراضية (‎.venv وvenv) وتخزين pip المؤقت',
      restore: 'أعد إنشاءها بالأمر python -m venv، ثم ثبّت المتطلبات من جديد',
    },
    {
      tool: 'Java / Gradle / Android',
      items: 'مخرجات بناء Gradle وتخزين Gradle المؤقت',
      restore: 'عند بناء Gradle التالي',
    },
    {
      tool: 'Homebrew وGo',
      items: 'تنزيلات Homebrew وتخزين بناء Go المؤقت',
      restore: 'تُجلب من جديد عند الحاجة',
    },
  ],
  safetyTitle: 'مصمَّم لحماية عملك',
  safety: [
    {
      title: 'يتعرف على المشاريع ولا يخمّن المسارات',
      text: 'لا يُدرج مجلد node_modules أو target أو build إلا إذا كان ملف تعريف المشروع (package.json أو Cargo.toml أو Podfile أو build.gradle وغيرها) بجانبه مباشرة. ولا تُدرج الشيفرة المصدرية ومجلدات ‎.git أبدًا.',
    },
    {
      title: '«Safe to rebuild» (إعادة البناء آمنة) مقابل «Review first» (راجعه أولًا)',
      text: 'كل ما ينتمي إلى مشروع عملت عليه خلال الأسبوعين الماضيين، وأرشيفات Xcode التي ربما نشرتها، وDerivedData أثناء فتح Xcode، تحمل علامة Review first وتبقى غير محددة.',
    },
    {
      title: 'سلة المهملات أولًا، دائمًا',
      text: 'يُنقل كل شيء إلى سلة المهملات ولا يُمسح مباشرة، فيمكنك إعادته. وتعيد أدواتك إنشاء الباقي تلقائيًا.',
    },
    {
      title: 'سريع ومحلي',
      text: 'يتم الفحص بالكامل على جهاز Mac. لا تُرفع أي أسماء ملفات أو مسارات إلى أي مكان.',
    },
  ],
  safetyLink: 'كيف يحافظ MacDiskCleaner على أمان ملفاتك',
  guidesTitle: 'أدلة تنظيف للمطورين',
  pricingTitle: 'الفحص مجاني، والسعر عادل',
  pricingPoints: [
    'افحص كل شيء، مجانًا دائمًا',
    'تنظيف بيانات المطورين ضمن Pro: ‎$12.99 لمرة واحدة، بلا اشتراك',
    'كل ما يُزال ينتقل إلى سلة المهملات أولًا',
    'تطبيق موحد: Apple Silicon وIntel',
  ],
  faq: [
    {
      q: 'هل حذف node_modules آمن؟',
      a: 'نعم. يعيد npm أو Yarn أو pnpm إنشاء node_modules بالكامل من ملف القفل. لا يعرضه MacDiskCleaner إلا إذا كان package.json بجانبه، ويضع علامة Review first على المشاريع المستخدمة حديثًا، وينقله إلى سلة المهملات ليبقى قابلًا للاستعادة.',
    },
    {
      q: 'هل يمكنني حذف Xcode DerivedData؟',
      a: 'نعم. يحتوي DerivedData على نواتج بناء وفهارس يعيد Xcode إنشاءها؛ وسيكون أول بناء بعدها أبطأ. أنهِ Xcode أولًا، فـ MacDiskCleaner ينبهك إذا كان يعمل.',
    },
    {
      q: 'هل أحذف Xcode Archives؟',
      a: 'احذف فقط ما لم تعد تحتاج إليه. تحتاج إلى الأرشيفات لتحليل سجلات الأعطال في الإصدارات التي نشرتها، لذلك يضع MacDiskCleaner عليها علامة Review first ولا يحددها مسبقًا أبدًا.',
    },
    {
      q: 'هل ينظّف Docker؟',
      a: 'يعرض المساحة التي تستخدمها صور Docker وحاوياته وتخزين البناء المؤقت (للقراءة فقط) والأمر اللازم لاستعادتها. ولا يحذف بيانات Docker بنفسه أبدًا، لأن ذلك يجب أن يتم من خلال Docker.',
    },
    {
      q: 'هل سيمس الشيفرة المصدرية أو سجل git؟',
      a: 'لا. يستهدف فقط مجلدات الاعتماديات ومخرجات البناء وتخزين الأدوات المؤقت، ويتحقق من كل منها بملف تعريف مجاور. ولا تُدرج مجلدات ‎.git وملفات المصدر أبدًا.',
    },
    {
      q: 'هل تبويب Developer مجاني؟',
      a: 'الفحص مجاني دائمًا، فيمكنك رؤية كل ملفات التخزين المؤقت ومجلدات البناء وأحجامها. أما إزالة ملفات المطورين فضمن Pro (‎$12.99 لمرة واحدة، بلا اشتراك).',
    },
  ],
}
