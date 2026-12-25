import type { LatestRelease } from './latestRelease'

// Before 1.2.3 (build 41) the app's own updater downloads the new version and
// then can't quit while its "Installing…" window is open, so the update waits
// forever. That code is already on people's Macs; what the server still
// controls is the text of the update window. Those builds therefore get the
// way out as the first line, in the Mac's language, and the release marked
// critical so the window comes back at each daily check until it is installed.
const FIXED_IN_BUILD = 41

// URLSession sends "MacDiskCleaner/<build> CFNetwork/…" by default.
const APP_AGENT = /^MacDiskCleaner\/(\d+) CFNetwork\//

const HINTS: Record<string, string> = {
  en: '⚠️ If this window stays on “Installing”: press Option-Command-Esc (⌥⌘Esc), choose MacDiskCleaner and click Force Quit. The update then finishes by itself.',
  es: '⚠️ Si esta ventana se queda en «Instalando»: pulsa Opción-Comando-Esc (⌥⌘Esc), elige MacDiskCleaner y haz clic en Forzar salida. Después, la actualización termina sola.',
  de: '⚠️ Falls dieses Fenster bei „Wird installiert“ stehen bleibt: Drücke Wahl-Befehl-Esc (⌥⌘Esc), wähle MacDiskCleaner und klicke auf „Sofort beenden“. Danach wird das Update von selbst fertig.',
  fr: '⚠️ Si cette fenêtre reste sur « Installation » : appuyez sur Option-Commande-Échap (⌥⌘Esc), choisissez MacDiskCleaner et cliquez sur Forcer à quitter. La mise à jour se termine ensuite toute seule.',
  it: '⚠️ Se questa finestra resta ferma su “Installing”: premi Opzione-Comando-Esc (⌥⌘Esc), scegli MacDiskCleaner e fai clic su Uscita forzata. L’aggiornamento poi si completa da solo.',
  'pt-br': '⚠️ Se esta janela ficar parada em “Installing”: pressione Option-Command-Esc (⌥⌘Esc), escolha MacDiskCleaner e clique em Forçar Encerrar. Depois disso, a atualização termina sozinha.',
  nl: '⚠️ Blijft dit venster op ‘Installing’ staan? Druk op Option-Command-Esc (⌥⌘Esc), kies MacDiskCleaner en klik op Forceer stop. Daarna wordt de update vanzelf voltooid.',
  tr: '⚠️ Bu pencere “Installing” aşamasında kalırsa: Option-Command-Esc (⌥⌘Esc) tuşlarına basın, MacDiskCleaner’ı seçin ve Çıkmaya Zorla’yı tıklayın. Güncelleme ardından kendiliğinden tamamlanır.',
  ja: '⚠️ このウインドウが「Installing」のまま進まないときは、Option + Command + Esc（⌥⌘Esc）を押し、MacDiskCleanerを選んで「強制終了」をクリックしてください。そのあとアップデートは自動的に完了します。',
  ko: '⚠️ 이 창이 ‘Installing’에서 멈춰 있으면 Option-Command-Esc(⌥⌘Esc)를 누르고 MacDiskCleaner를 선택한 뒤 강제 종료를 클릭하세요. 그러면 업데이트가 저절로 완료됩니다.',
  'zh-hant': '⚠️ 如果此視窗一直停在「Installing」：按 Option-Command-Esc（⌥⌘Esc），選擇 MacDiskCleaner，然後按一下「強制結束」。之後更新會自動完成。',
  'zh-hans': '⚠️ 如果此窗口一直停在“Installing”：按 Option-Command-Esc（⌥⌘Esc），选择 MacDiskCleaner，然后点按“强制退出”。之后更新会自动完成。',
  ar: '⚠️ إذا توقفت هذه النافذة عند «Installing»: اضغط Option-Command-Esc (⌥⌘Esc)، واختر MacDiskCleaner، ثم انقر «فرض الإنهاء». بعد ذلك يكتمل التحديث تلقائيًا.',
  pl: '⚠️ Jeśli to okno zatrzyma się na „Installing”: naciśnij Option-Command-Esc (⌥⌘Esc), wybierz MacDiskCleaner i kliknij Wymuś koniec. Uaktualnienie dokończy się wtedy samo.',
  sv: '⚠️ Om det här fönstret fastnar på ”Installing”: tryck på Option-Command-Esc (⌥⌘Esc), välj MacDiskCleaner och klicka på Tvångsavsluta. Uppdateringen slutförs sedan av sig själv.',
  id: '⚠️ Jika jendela ini berhenti di “Installing”: tekan Option-Command-Esc (⌥⌘Esc), pilih MacDiskCleaner, lalu klik Tutup Paksa. Setelah itu pembaruan selesai dengan sendirinya.',
  th: '⚠️ หากหน้าต่างนี้ค้างอยู่ที่ “Installing” ให้กด Option-Command-Esc (⌥⌘Esc) เลือก MacDiskCleaner แล้วคลิกบังคับออก จากนั้นการอัปเดตจะเสร็จเอง',
  he: '⚠️ אם החלון הזה נתקע ב-“Installing”: הקישו Option-Command-Esc (⌥⌘Esc), בחרו MacDiskCleaner ולחצו על ״סיום מיידי״. אחרי זה העדכון מסתיים מעצמו.',
  ro: '⚠️ Dacă această fereastră rămâne la „Installing”: apasă Option-Command-Esc (⌥⌘Esc), alege MacDiskCleaner și dă clic pe Închide forțat aplicația. Actualizarea se termină apoi singură.',
  ru: '⚠️ Если это окно зависло на «Installing»: нажмите Option-Command-Esc (⌥⌘Esc), выберите MacDiskCleaner и нажмите «Завершить принудительно». После этого обновление закончится само.',
  hr: '⚠️ Ako ovaj prozor zapne na „Installing”: pritisnite Option-Command-Esc (⌥⌘Esc), odaberite MacDiskCleaner i kliknite Prisilno zatvori. Ažuriranje se zatim samo dovrši.',
  sr: '⚠️ Ako se ovaj prozor zaglavi na „Installing”: pritisnite Option-Command-Esc (⌥⌘Esc), izaberite MacDiskCleaner i kliknite na Force Quit (prinudno zatvori). Ažuriranje se zatim samo završi.',
  ms: '⚠️ Jika tetingkap ini tersekat pada “Installing”: tekan Option-Command-Esc (⌥⌘Esc), pilih MacDiskCleaner dan klik Keluar Paksa. Kemas kini kemudian selesai dengan sendirinya.',
  ca: '⚠️ Si aquesta finestra s’encalla a “Installing”: prem Opció-Ordre-Esc (⌥⌘Esc), tria MacDiskCleaner i fes clic a Força la sortida. L’actualització acaba sola.',
  ka: '⚠️ თუ ეს ფანჯარა „Installing“-ზე გაჩერდა: დააჭირეთ Option-Command-Esc-ს (⌥⌘Esc), აირჩიეთ MacDiskCleaner და დააწკაპუნეთ Force Quit-ზე (იძულებით დახურვა). ამის შემდეგ განახლება თავისით დასრულდება.',
}

/** The hint in the Mac's first language, or English. */
function hintFor(acceptLanguage: string | null): string {
  const tag = (acceptLanguage ?? '').split(',')[0].split(';')[0].trim().toLowerCase()
  if (tag.startsWith('zh')) return HINTS[/hant|-tw|-hk|-mo/.test(tag) ? 'zh-hant' : 'zh-hans']
  const language = tag.split('-')[0]
  return HINTS[language === 'pt' ? 'pt-br' : language] ?? HINTS.en
}

/** What the updater of this app build should be told. Fixed builds and everyone else get the release unchanged. */
export function releaseForClient(
  release: LatestRelease,
  userAgent: string | null,
  acceptLanguage: string | null,
): LatestRelease & { critical?: boolean } {
  const build = Number(APP_AGENT.exec(userAgent ?? '')?.[1] ?? NaN)
  if (!(build < FIXED_IN_BUILD)) return release
  // The same hint is in the 1.2.3 notes, in English and last: don't say it twice.
  const notes = release.notes.filter((note) => !note.includes('Force Quit'))
  return { ...release, critical: true, notes: [hintFor(acceptLanguage), ...notes] }
}
