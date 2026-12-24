import type { DevelopersCopy } from '@/content/pages/developers'

export const developersCopy: DevelopersCopy = {
  metaTitle: 'ล้าง Mac สำหรับนักพัฒนา: Xcode DerivedData, node_modules และแคช',
  metaDescription: 'ล้าง Xcode DerivedData, node_modules, CocoaPods, Cargo, Gradle และแคชแพ็กเกจบน Mac อย่างปลอดภัย รู้จักโปรเจกต์ ไม่แตะซอร์สโค้ดหรือ .git',
  breadcrumb: 'สำหรับนักพัฒนา',
  h1: 'เอาดิสก์คืนจาก',
  h1Accent: 'ขยะบิลด์',
  lead: 'Xcode, Node, Gradle และเครื่องมืออื่นๆ แอบเติม Mac ด้วยไฟล์ที่สร้างใหม่ได้หลายกิกะไบต์ แท็บ Developer (นักพัฒนา) หาไฟล์เหล่านี้ บอกว่าอันไหนสร้างใหม่ได้อย่างปลอดภัย แล้วย้ายไปถังขยะ โดยไม่แตะซอร์สโค้ดของคุณเลย',
  findsTitle: 'สิ่งที่หาเจอ',
  findsLead: 'ชุดเครื่องมือเจ็ดกลุ่ม และทุกอย่างที่เครื่องมือของคุณสร้างใหม่เองได้',
  colTool: 'เครื่องมือ',
  colItems: 'สิ่งที่ล้าง',
  colRestore: 'กลับมาอย่างไร',
  targets: [
    {
      tool: 'Xcode',
      items: 'DerivedData, Archives, iOS/watchOS DeviceSupport, แคชซิมูเลเตอร์',
      restore: 'สร้างใหม่ในการบิลด์ครั้งถัดไปหรือเมื่อเชื่อมต่ออุปกรณ์',
    },
    {
      tool: 'JavaScript / Node',
      items: 'node_modules, แคชบิลด์ .next, แคช npm, Yarn และ pnpm',
      restore: 'npm install, yarn หรือ pnpm install',
    },
    {
      tool: 'Swift',
      items: 'โฟลเดอร์ .build, แคช Swift Package Manager, CocoaPods Pods และแคช',
      restore: 'swift build, pod install',
    },
    { tool: 'Rust', items: 'โฟลเดอร์ target ของ Cargo และแคชรีจิสทรี', restore: 'cargo build' },
    {
      tool: 'Python',
      items: 'สภาพแวดล้อมเสมือน (.venv, venv) และแคช pip',
      restore: 'สร้างใหม่ด้วย python -m venv แล้วติดตั้งแพ็กเกจที่ใช้อีกครั้ง',
    },
    {
      tool: 'Java / Gradle / Android',
      items: 'ผลลัพธ์บิลด์และแคชของ Gradle',
      restore: 'บิลด์ Gradle ครั้งถัดไป',
    },
    {
      tool: 'Homebrew และ Go',
      items: 'ไฟล์ดาวน์โหลดของ Homebrew และแคชบิลด์ของ Go',
      restore: 'ดาวน์โหลดใหม่เมื่อต้องใช้',
    },
  ],
  safetyTitle: 'ออกแบบมาเพื่อปกป้องงานของคุณ',
  safety: [
    {
      title: 'รู้จักโปรเจกต์ ไม่ได้เดาจากเส้นทาง',
      text: 'โฟลเดอร์ชื่อ node_modules, target หรือ build จะแสดงก็ต่อเมื่อมีไฟล์กำกับ (package.json, Cargo.toml, Podfile, build.gradle…) อยู่ข้างๆ เท่านั้น ซอร์สโค้ดและโฟลเดอร์ .git ไม่มีทางถูกเลือก',
    },
    {
      title: '“Safe to rebuild” (สร้างใหม่ได้ปลอดภัย) หรือ “Review first” (ตรวจดูก่อน)',
      text: 'ทุกอย่างจากโปรเจกต์ที่แตะในสองสัปดาห์ที่ผ่านมา Archives ของ Xcode ที่คุณอาจเผยแพร่ไปแล้ว และ DerivedData ขณะที่ Xcode เปิดอยู่ จะติดป้าย Review first และไม่ถูกเลือกไว้',
    },
    {
      title: 'ไปถังขยะก่อนเสมอ',
      text: 'ทุกอย่างถูกย้ายไปถังขยะแทนการลบ จึงนำกลับได้ ส่วนที่เหลือเครื่องมือของคุณจะสร้างใหม่เอง',
    },
    {
      title: 'เร็วและอยู่ในเครื่อง',
      text: 'การสแกนทำงานบน Mac ของคุณทั้งหมด ไม่มีชื่อไฟล์หรือเส้นทางถูกอัปโหลดไปที่ใด',
    },
  ],
  safetyLink: 'MacDiskCleaner ดูแลไฟล์ของคุณให้ปลอดภัยอย่างไร',
  guidesTitle: 'คู่มือล้างเครื่องสำหรับนักพัฒนา',
  pricingTitle: 'สแกนฟรี ราคาสมเหตุผลถ้าจะใช้ต่อ',
  pricingPoints: [
    'สแกนทุกอย่าง ฟรีเสมอ',
    'การล้างข้อมูลนักพัฒนารวมอยู่ใน Pro: $12.99 ครั้งเดียว ไม่ต้องสมัครสมาชิก',
    'ทุกอย่างที่ลบไปถังขยะก่อน',
    'แอปสากล: Apple Silicon และ Intel',
  ],
  faq: [
    {
      q: 'ลบ node_modules ปลอดภัยไหม',
      a: 'ปลอดภัย npm, Yarn หรือ pnpm สร้าง node_modules ใหม่ทั้งหมดจาก lockfile ของคุณ MacDiskCleaner แสดงเฉพาะเมื่อมี package.json อยู่ข้างๆ ติดป้าย Review first ให้โปรเจกต์ที่ใช้เมื่อเร็วๆ นี้ และย้ายโฟลเดอร์ไปถังขยะเพื่อให้กู้คืนได้',
    },
    {
      q: 'ลบ Xcode DerivedData ได้ไหม',
      a: 'ได้ DerivedData เก็บผลลัพธ์บิลด์และดัชนีที่ Xcode สร้างใหม่ได้ บิลด์แรกหลังจากนั้นจะช้าลง ออกจาก Xcode ก่อน MacDiskCleaner จะเตือนถ้ายังเปิดอยู่',
    },
    {
      q: 'ควรลบ Archives ของ Xcode ไหม',
      a: 'เฉพาะอันที่ไม่ต้องใช้แล้ว Archives จำเป็นสำหรับอ่านรายงานการแครชของรุ่นที่คุณเผยแพร่ MacDiskCleaner จึงติดป้าย Review first และไม่เลือกไว้ให้โดยอัตโนมัติ',
    },
    {
      q: 'ล้าง Docker ด้วยไหม',
      a: 'แอปแสดงพื้นที่ที่อิมเมจ คอนเทนเนอร์ และแคชบิลด์ของ Docker ใช้ (อ่านอย่างเดียว) และคำสั่งสำหรับเอาพื้นที่คืน แต่ไม่ลบข้อมูล Docker เอง เพราะต้องทำผ่าน Docker',
    },
    {
      q: 'แตะซอร์สโค้ดหรือประวัติ git ของฉันไหม',
      a: 'ไม่ แอปเล็งเฉพาะโฟลเดอร์แพ็กเกจ ผลลัพธ์บิลด์ และแคชของเครื่องมือ และตรวจแต่ละอันกับไฟล์กำกับที่อยู่ข้างๆ โฟลเดอร์ .git และไฟล์ซอร์สไม่มีทางถูกเลือก',
    },
    {
      q: 'แท็บ Developer ฟรีไหม',
      a: 'การสแกนฟรีเสมอ คุณจึงเห็นทุกแคชและโฟลเดอร์บิลด์พร้อมขนาด การลบไฟล์นักพัฒนาเป็นคุณสมบัติของ Pro ($12.99 จ่ายครั้งเดียว ไม่ต้องสมัครสมาชิก)',
    },
  ],
}
