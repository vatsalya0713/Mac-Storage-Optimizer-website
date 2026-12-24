import type { DevelopersCopy } from '@/content/pages/developers'

export const developersCopy: DevelopersCopy = {
  metaTitle: 'ניקוי Mac למפתחים: Xcode DerivedData, ‏node_modules ומטמון',
  metaDescription: 'נקו בבטחה Xcode DerivedData, ‏node_modules, ‏CocoaPods, ‏Cargo, ‏Gradle ומטמוני חבילות ב-Mac. מזהה פרויקטים ולעולם לא נוגע בקוד מקור או ב-.git.',
  breadcrumb: 'למפתחים',
  h1: 'קחו בחזרה את הכונן',
  h1Accent: 'משאריות הבנייה.',
  lead: 'Xcode, ‏Node, ‏Gradle וחבריהם ממלאים את ה-Mac בשקט בג׳יגה-בייטים של קבצים שאפשר ליצור מחדש. הלשונית Developer (מפתחים) מוצאת אותם, אומרת מה בטוח לבנות מחדש ומעבירה אותם לפח, בלי לגעת בקוד המקור שלכם.',
  findsTitle: 'מה הוא מוצא',
  findsLead: 'שבע שרשראות כלים, וכל תוצר שהכלים שלכם בונים מחדש בעצמם.',
  colTool: 'כלי',
  colItems: 'מה מנוקה',
  colRestore: 'איך זה חוזר',
  targets: [
    {
      tool: 'Xcode',
      items: 'DerivedData, ‏Archives, ‏iOS/watchOS DeviceSupport, מטמון סימולטורים',
      restore: 'נבנה מחדש בבנייה הבאה או בחיבור מכשיר',
    },
    {
      tool: 'JavaScript / Node',
      items: 'node_modules, מטמון הבנייה ‎.next, מטמוני npm, ‏Yarn ו-pnpm',
      restore: 'npm install, ‏yarn או pnpm install',
    },
    {
      tool: 'Swift',
      items: 'תיקיות ‎.build, מטמון Swift Package Manager, ‏Pods ומטמון של CocoaPods',
      restore: 'swift build, pod install',
    },
    { tool: 'Rust', items: 'תיקיות target של Cargo ומטמון ה-registry', restore: 'cargo build' },
    {
      tool: 'Python',
      items: 'סביבות וירטואליות (‎.venv, venv) ומטמון pip',
      restore: 'יוצרים מחדש עם python -m venv ומתקינים שוב את הדרישות',
    },
    { tool: 'Java / Gradle / Android', items: 'פלט הבנייה והמטמון של Gradle', restore: 'הבנייה הבאה של Gradle' },
    { tool: 'Homebrew ו-Go', items: 'הורדות Homebrew ומטמון הבנייה של Go', restore: 'יורדים שוב לפי הצורך' },
  ],
  safetyTitle: 'נבנה כדי להגן על העבודה שלכם',
  safety: [
    {
      title: 'מזהה פרויקטים, לא מנחש נתיבים',
      text: 'תיקיה בשם node_modules, ‏target או build מוצגת רק אם קובץ ההגדרות שלה (package.json, ‏Cargo.toml, ‏Podfile, ‏build.gradle…) נמצא ממש לידה. קוד מקור ותיקיות ‎.git לעולם אינם מועמדים.',
    },
    {
      title: '“Safe to rebuild” (בטוח לבנות מחדש) מול “Review first” (לבדוק קודם)',
      text: 'כל דבר מפרויקט שנגעתם בו בשבועיים האחרונים, ארכיוני Xcode שאולי כבר הפצתם, ו-DerivedData בזמן ש-Xcode פתוח מסומנים Review first ולא נבחרים מראש.',
    },
    {
      title: 'תמיד קודם לפח',
      text: 'הכול מועבר לפח ולא נמחק מיד, כך שאפשר להחזיר. את השאר הכלים שלכם יוצרים מחדש אוטומטית.',
    },
    { title: 'מהיר ומקומי', text: 'הסריקה מתבצעת כולה ב-Mac שלכם. שום שם קובץ או נתיב לא מועלה לשום מקום.' },
  ],
  safetyLink: 'איך MacDiskCleaner שומר על הקבצים שלכם',
  guidesTitle: 'מדריכי ניקוי למפתחים',
  pricingTitle: 'סריקה חינם, מחיר הוגן',
  pricingPoints: [
    'לסרוק הכול, תמיד חינם',
    'ניקוי למפתחים כלול ב-Pro: ‏$12.99 פעם אחת, ללא מנוי',
    'כל הסרה עוברת קודם לפח',
    'אפליקציה אוניברסלית: Apple Silicon ו-Intel',
  ],
  faq: [
    {
      q: 'בטוח למחוק את node_modules?',
      a: 'כן. npm, ‏Yarn או pnpm יוצרים את node_modules מחדש במלואו מתוך קובץ הנעילה. MacDiskCleaner מציג אותו רק כשיש לידו package.json, מסמן פרויקטים שהיו בשימוש לאחרונה כ-Review first ומעביר אותו לפח כדי שיהיה אפשר לשחזר.',
    },
    {
      q: 'אפשר למחוק את Xcode DerivedData?',
      a: 'כן. DerivedData מכיל תוצרי בנייה ואינדקסים ש-Xcode יוצר מחדש; הבנייה הראשונה אחר כך תהיה איטית יותר. סגרו קודם את Xcode. ‏MacDiskCleaner מזהיר אם הוא פועל.',
    },
    {
      q: 'כדאי למחוק את Archives של Xcode?',
      a: 'רק את אלה שאינכם צריכים. הארכיונים נחוצים לפענוח דוחות קריסה של גרסאות שהפצתם, ולכן MacDiskCleaner מסמן אותם Review first ולעולם לא בוחר אותם מראש.',
    },
    {
      q: 'האם הוא מנקה את Docker?',
      a: 'הוא מציג כמה מקום תופסים האימג׳ים, המכולות ומטמון הבנייה של Docker (לקריאה בלבד) ואת הפקודה לפינוי שלהם. הוא לא מוחק נתוני Docker בעצמו, כי זה חייב להיעשות דרך Docker.',
    },
    {
      q: 'האם הוא ייגע בקוד המקור או בהיסטוריית git שלי?',
      a: 'לא. הוא מטפל רק בתיקיות תלויות, בפלט בנייה ובמטמון של כלים, וכל אחד נבדק מול קובץ ההגדרות שלידו. תיקיות ‎.git וקובצי מקור לעולם אינם מועמדים.',
    },
    {
      q: 'האם הלשונית Developer חינם?',
      a: 'הסריקה תמיד חינם, כך שאפשר לראות כל תיקיית מטמון ובנייה ואת גודלה. הסרת קובצי מפתחים כלולה ב-Pro ‏(‎$12.99 בתשלום חד-פעמי, ללא מנוי).',
    },
  ],
}
