import type { HelpCopy } from '@/content/pages/help'

export const helpCopy: HelpCopy = {
  metaTitle: 'MacDiskCleaner 도움말 — 설정, 정리, Auto-Clean, 라이선스, 지원',
  metaDescription: 'MacDiskCleaner 설정, 안전한 정리, Auto-Clean, 스마트 알림과 메뉴 막대 위젯 사용, Pro 라이선스 활성화 및 이동, 지원받는 방법.',
  breadcrumb: '도움말',
  h1: 'MacDiskCleaner',
  h1Accent: '도움말 센터',
  lead: '시작하기, 안전한 정리, Auto-Clean, Pro 라이선스, 일반적인 문제 해결에 대한 빠른 답변입니다.',
  topicsTitle: '주제별로 보기',
  topics: [
    {
      id: 'start',
      title: '시작하기',
      summary: '설치, 첫 스캔, 전체 디스크 접근 권한.',
      items: [
        {
          q: 'MacDiskCleaner는 어떻게 설치하나요?',
          a: 'macdiskcleaner.com에서 다운로드하고 파일을 연 뒤 MacDiskCleaner를 응용 프로그램 폴더로 드래그하세요. 응용 프로그램에서 열고, 인터넷에서 다운로드한 앱을 열지 물으면 ‘열기’를 클릭하세요.',
        },
        {
          q: '첫 스캔은 어떻게 하나요?',
          a: 'Dashboard(대시보드)에서 “Scan”(스캔)을 클릭하고 찾을 항목을 선택하세요. 스캔은 무료이며 무제한이고, 정리를 선택하기 전에는 아무것도 삭제되지 않습니다.',
        },
        {
          q: '전체 디스크 접근 권한을 허용해야 하나요?',
          a: '선택 사항입니다. 허용하지 않으면 macOS가 일부 폴더(Mail, 메시지, Safari, 일부 앱 데이터)를 숨기므로 결과가 덜 완전합니다. 허용하려면 시스템 설정 → 개인정보 보호 및 보안 → 전체 디스크 접근 권한을 열어 MacDiskCleaner를 켜고, 앱을 종료했다가 다시 여세요.',
        },
      ],
    },
    {
      id: 'cleaning',
      title: '안전하게 정리하기',
      summary: '무엇이 삭제되고 어떻게 되돌리는지.',
      items: [
        {
          q: '삭제한 파일은 어디로 가나요?',
          a: 'MacDiskCleaner가 삭제하는 모든 항목은 먼저 휴지통으로 갑니다. 사이드바에서 “Recently Deleted”(최근 삭제된 항목)를 열면 삭제한 항목을 보고, 휴지통을 비우지 않았다면 되돌릴 수 있습니다.',
        },
        {
          q: '휴지통은 어떻게 비우나요?',
          a: '사이드바에서 “Trash”(휴지통)를 열어 차지하는 공간과 내용을 확인한 뒤 “Empty Trash”(휴지통 비우기)를 클릭하고 확인하세요. 비우면 파일이 영구적으로 지워지므로, 되돌리고 싶은 것이 있는지 먼저 “Recently Deleted”를 확인하세요.',
        },
        {
          q: 'MacDiskCleaner가 특정 폴더를 건드리지 않게 할 수 있나요?',
          a: '네. Settings(설정)의 “Never touch these folders”(이 폴더는 건드리지 않음)에 폴더를 추가하세요. 결과에서 빠지고 앱이 삭제할 수도 없습니다.',
        },
        {
          q: '캐시를 정리해도 안전한가요?',
          a: '네. 앱은 필요할 때 캐시를 다시 만듭니다. MacDiskCleaner는 macOS 시스템 폴더를 건드리지 않으며, 정리 후 앱을 처음 열 때 조금 느릴 수 있을 뿐입니다.',
        },
      ],
    },
    {
      id: 'auto',
      title: 'Auto-Clean, 알림, 메뉴 막대',
      summary: '자동 정리, 알림, 위젯.',
      items: [
        {
          q: 'Auto-Clean은 어떻게 작동하나요?',
          a: 'Settings → Auto-Clean(설정 → 자동 정리)에서 켜고 7일마다 또는 매월을 선택하세요. 홈 폴더의 앱 캐시, 로그, 오래된 임시 파일을 휴지통으로 옮깁니다. 열려 있는 앱과 지난 하루 안에 바뀐 항목은 건너뛰며 문서, 사진, 백업은 건드리지 않습니다. 무료 플랜에서는 무료 정리 한도를 사용하고 Pro는 제한이 없습니다.',
        },
        {
          q: '스마트 알림이란 무엇인가요?',
          a: '시동 디스크가 거의 가득 차거나, 메모리가 부족하거나, 앱이 몇 분 동안 CPU를 많이 쓰거나, Mac이 뜨거울 때 표시되는 짧은 알림입니다. Settings → Alerts & Menu Bar(설정 → 알림 및 메뉴 막대)에서 모두 또는 종류별로 끌 수 있습니다.',
        },
        {
          q: '메뉴 막대 위젯에는 무엇이 나오고, 어떻게 숨기나요?',
          a: '아이콘을 클릭하면 디스크, CPU, 메모리, 배터리, 네트워크, 가장 많이 쓰는 앱 3개와 “Clean”(정리) 버튼, 원클릭 “Scan”(스캔)이 나옵니다. Settings → Menu bar(설정 → 메뉴 막대)에서 아이콘 옆에 표시할 항목(여유 공간, CPU, 메모리, 배터리 또는 아이콘만)을 고르거나 위젯을 끄세요. 패널에서 무거운 앱을 종료하는 기능은 Pro입니다.',
        },
        {
          q: 'AI Data(AI 데이터)란 무엇인가요?',
          a: 'Hugging Face, Ollama, LM Studio, Whisper, GPT4All, Jan, DiffusionBee 같은 앱이 받은 AI 모델, 데이터셋, 캐시를 찾습니다. 수십 GB인 경우가 많습니다. 카드마다 모델을 다시 받는 방법이 나오고, 열려 있는 앱은 건너뛰며, 모두 먼저 휴지통으로 갑니다. Apple 자체 모델도 표시되지만 macOS만 삭제할 수 있습니다.',
        },
        {
          q: '무료 모니터와 Pro 모니터는 무엇이 다른가요?',
          a: '누구나 CPU, 메모리, 디스크, 네트워크, 배터리의 실시간 수치와 최근 1분 기록, 상위 앱 3개를 볼 수 있습니다. Pro는 5분 및 15분 기록, 열려 있는 모든 앱, 메모리나 디스크 기준 정렬, 무거운 앱 종료를 더합니다.',
        },
      ],
    },
    {
      id: 'pro',
      title: 'Pro 및 라이선스',
      summary: '라이선스 구입, 활성화, 이동.',
      items: [
        {
          q: '무료 플랜에는 무엇이 포함되나요?',
          a: 'Mac 전체 스캔, 모든 결과 화면, Auto-Clean, 스마트 알림, 메뉴 막대 위젯, 실시간 모니터, 그리고 총 2 GB까지의 정리입니다. Pro는 $12.99를 한 번 결제하며 한도를 없애고 앱 제거, 개인정보 클리너, 시작 항목 관리, 전체 모니터, 예약 스캔을 더합니다.',
        },
        {
          q: '결제했습니다. Pro는 어떻게 활성화하나요?',
          a: '앱 안에서 구입했다면 몇 초 안에 Pro가 자동으로 활성화됩니다. 라이선스 키는 이메일로도 보내 드립니다. 사이드바의 열쇠 아이콘(또는 Settings → License → Enter Key, 설정 → 라이선스 → 키 입력)을 클릭하고 붙여넣으세요.',
        },
        {
          q: '라이선스를 새 Mac으로 어떻게 옮기나요?',
          a: '기존 Mac에서 Settings → License → Manage…(설정 → 라이선스 → 관리)를 열고 “Deactivate on This Mac”(이 Mac에서 비활성화)을 선택하세요. 그런 다음 새 Mac에서 같은 키를 입력합니다. 기존 Mac이 없다면 지원팀에 이메일을 보내 주세요. 키를 해제해 드립니다.',
        },
        {
          q: '환불받을 수 있나요?',
          a: '네, 구입 후 30일 이내에 가능합니다. 구입할 때 쓴 이메일 주소로 문의 페이지(macdiskcleaner.com/contact)에서 메시지를 보내 주세요.',
        },
      ],
    },
    {
      id: 'trouble',
      title: '문제 해결',
      summary: '자주 생기는 문제와 빠른 해결 방법.',
      items: [
        {
          q: '결제 창이 열리지 않아요.',
          a: '최신 버전인지 확인하세요(MacDiskCleaner → Check for Updates…, 업데이트 확인). 결제 창에서 “Open in Browser”(브라우저에서 열기)를 클릭해도 됩니다. 결제 후 Pro가 자동으로 활성화되며, 이메일로 받은 키를 입력할 수도 있습니다.',
        },
        { q: '폴더가 비어 보이거나 결과가 적어요.', a: 'macOS가 보호된 폴더를 숨기고 있을 수 있습니다. 전체 디스크 접근 권한을 허용하고(‘시작하기’ 참고) 다시 스캔하세요.' },
        {
          q: '앱은 어떻게 업데이트하나요?',
          a: '메뉴 막대에서 MacDiskCleaner → Check for Updates…(업데이트 확인)를 선택하거나 Settings → Updates(설정 → 업데이트)에서 자동 업데이트 확인을 켜세요.',
        },
        {
          q: '업데이트가 ‘Installing’에서 멈춰 있습니다. 어떻게 하나요?',
          a: '1.2.0~1.2.2 버전에서 생길 수 있습니다. Option-Command-Esc를 누르고 MacDiskCleaner를 선택한 뒤 강제 종료를 클릭하세요. 그러면 업데이트가 저절로 완료됩니다.',
        },
        {
          q: 'MacDiskCleaner는 어떻게 제거하나요?',
          a: '앱을 종료한 뒤 응용 프로그램에서 휴지통으로 드래그하세요. 설정과 스캔 기록도 지우려면 ~/Library/Application Support/MacStorageOptimizer에 있습니다.',
        },
      ],
    },
    {
      id: 'privacy',
      title: '개인정보',
      summary: 'Mac 안에만 남는 정보.',
      items: [
        { q: 'MacDiskCleaner가 제 파일을 업로드하나요?', a: '아니요. 스캔과 중복 확인은 Mac에서 이루어집니다. 파일 이름, 경로, 내용은 어디로도 전송되지 않습니다.' },
        {
          q: '익명 사용 통계는 무엇을 보내나요?',
          a: '하루에 한 번 익명 설치 ID, 앱과 macOS 버전, 앱 언어, 무료 또는 Pro 여부를 보냅니다. Settings → Privacy → “Share anonymous usage count”(설정 → 개인정보 → 익명 사용 통계 공유)에서 끌 수 있습니다.',
        },
      ],
    },
  ],
  contactTitle: '아직 도움이 필요하신가요?',
  contactText: '메시지를 보내 주시면 담당자가 직접, 보통 영업일 기준 1일 안에 답변합니다.',
  contactButton: '지원팀에 문의',
  guidesLink: '저장 공간 가이드 읽기',
}
