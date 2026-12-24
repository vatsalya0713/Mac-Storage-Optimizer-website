import type { ToolCopy } from '@/content/pages/tools/types'

export const macStorageCleanerCopy: ToolCopy = {
  metaTitle: 'Mac 저장 공간 클리너: MacBook 공간 확보 | MacDiskCleaner',
  metaDescription: 'MacBook Air, MacBook Pro, iMac용 무료 저장 공간 클리너: 캐시, 중복, 큰 파일, 오래된 백업을 찾아 휴지통으로 안전하게 정리하세요.',
  keywords: [
    '맥 저장공간 정리',
    '맥북 저장공간 정리',
    '맥 저장공간 정리 무료',
    '맥북 용량 정리 무료',
    '맥 저장공간 정리 앱',
    '맥 용량 정리 프로그램',
    '맥 용량 정리',
    '맥북 용량 확보',
    '맥북 에어 용량 정리',
    '맥북 프로 용량 정리',
  ],
  breadcrumb: 'Mac 저장 공간 클리너',
  h1: '정리하기 전에 모두 보여 주는',
  h1Accent: 'Mac 저장 공간 클리너.',
  lead: 'MacDiskCleaner는 MacBook, iMac, Mac mini를 스캔해 디스크를 채우는 것을 정확히 보여 줍니다. 앱 캐시, 오래된 다운로드, 중복 파일, 잊은 iPhone 백업, Mail 첨부 파일, 1 GB가 넘는 파일까지. 무엇을 지울지는 직접 고르고, 모든 항목은 휴지통으로 이동하므로 되돌려 놓을 수 있습니다.',
  heroPoints: ['무료 다운로드', '무제한 스캔', '먼저 휴지통으로, 취소 가능', '구독 없음'],
  imageAlt: 'MacBook에서 정리할 수 있는 캐시, 중복, 대용량 파일을 보여 주는 MacDiskCleaner',
  stats: [
    { value: '2 GB', label: '무료 정리, 기간 제한 없음' },
    { value: '$12.99', label: '한 번 결제하는 Pro, 구독 없음' },
    { value: 'macOS 12+', label: 'Monterey부터 최신 macOS까지' },
    { value: 'M1+ 및 Intel', label: '하나의 유니버설 앱' },
  ],
  whatIsTitle: 'Mac 저장 공간 클리너란?',
  whatIsText: 'Mac 디스크에서 더 이상 필요 없는 파일(캐시, 로그, 오래된 다운로드, 중복, 잊은 대용량 파일, 오래된 기기 백업)을 찾아 삭제하고 공간을 확보하는 앱입니다. 안전한 클리너는 모든 항목을 먼저 보여 주고, macOS 시스템 파일을 건드리지 않으며, 고른 항목을 바로 삭제하지 않고 휴지통으로 옮깁니다. MacDiskCleaner는 이 모두를 지키며 스캔은 항상 무료입니다.',
  featuresTitle: 'MacBook 저장 공간 클리너가 해야 할 모든 것',
  featuresLead: '스캔 한 번으로 공간이 숨은 모든 곳을 확인하고, 사용자의 승인 없이는 아무것도 삭제하지 않습니다.',
  features: [
    { title: '불필요한 파일 및 캐시 정리', text: '필요하면 다시 만들어지는 앱 캐시, 로그, 임시 파일을 앱별로 묶어 보여 줍니다.' },
    { title: '중복 파일 찾기', text: '이름뿐 아니라 파일 내용을 비교하고, 파일마다 항상 하나는 남깁니다.' },
    {
      title: '대용량 및 오래된 파일',
      text: '100 MB, 500 MB, 1 GB, 5 GB가 넘는 파일과 몇 달 동안 열지 않은 파일. 대용량 파일 삭제는 Pro 기능입니다.',
      pro: true,
    },
    { title: 'Space Lens 지도', text: '무엇이 가장 많은 공간을 차지하는지 한눈에 보이는 폴더 색상 지도.' },
    {
      title: 'iPhone 백업 및 Mail 첨부 파일',
      text: '오래된 iPhone 및 iPad 백업과 Mail이 저장한 첨부 파일을 찾습니다. MacBook에서 숨은 공간을 가장 많이 쓰는 두 가지입니다.',
    },
    { title: 'Auto-Clean(자동 정리)', text: '캐시, 로그, 오래된 임시 파일을 7일마다 또는 매월 휴지통으로 옮깁니다. 무료 사용자는 2 GB 한도 안에서 사용합니다.' },
    {
      title: '개발 데이터 정리',
      text: 'Xcode DerivedData, node_modules, 빌드 폴더를 “Safe to rebuild”(다시 만들어도 안전) 또는 “Review first”(먼저 확인)로 표시합니다.',
      pro: true,
    },
    { title: '저장 공간 알림', text: '시동 디스크가 거의 찼을 때 macOS가 경고하기 전에 알려 줍니다.' },
    { title: '말로 파일 찾기', text: '“6개월이 넘은 1 GB 초과 비디오”라고 입력하면 목록이 나옵니다. 무료입니다.' },
  ],
  highlights: {
    title: '일반적인 MacBook에서 공간이 숨어 있는 곳',
    lead: '크기는 Mac마다 크게 다릅니다. 흔히 보는 범위이며, 스캔하면 실제 수치가 나옵니다.',
    items: [
      {
        title: '앱 캐시',
        size: '보통 2–10 GB',
        text: '브라우저, Spotify, Slack, Adobe 앱, 게임의 캐시는 몇 달 동안 계속 커집니다. 지워도 안전하며 필요한 것은 앱이 다시 만듭니다.',
      },
      { title: '다운로드 폴더', size: '보통 5–30 GB', text: '한 번 열고 그대로 둔 설치 파일, ZIP 파일, 비디오, PDF.' },
      { title: 'iPhone 및 iPad 백업', size: '수십 GB에 이를 수 있음', text: '예전 iPhone의 로컬 백업은 삭제할 때까지 Mac에 남아 있습니다.' },
      { title: '중복 파일', size: '보통 1–15 GB', text: '서로 다른 폴더에 두 번 저장된 같은 사진, 비디오, 문서.' },
      { title: '크고 잊힌 파일', size: '1 GB가 넘는 파일', text: '더 이상 필요 없는 오래된 화면 기록, 디스크 이미지, 내보낸 프로젝트.' },
      {
        title: '개발 및 AI 데이터',
        size: '20–100 GB에 이를 수 있음',
        text: '개발에 쓰는 Mac의 Xcode 데이터, node_modules, 시뮬레이터, 다운로드한 AI 모델.',
      },
    ],
  },
  stepsTitle: '3단계로 Mac 저장 공간 정리',
  steps: [
    { title: '스캔', text: 'MacDiskCleaner를 열고 “Scan”(스캔)을 누르세요. 디스크는 Mac 안에서만 읽고 아무것도 업로드하지 않습니다.' },
    { title: '확인', text: '모든 항목이 크기, 위치, 찾은 이유와 함께 표시됩니다. 지울 항목을 선택하세요.' },
    { title: '정리', text: '선택한 파일은 휴지통으로 이동합니다. 마음이 바뀌면 휴지통에서 되돌려 놓으세요.' },
  ],
  guide: {
    title: 'Mac 저장 공간 클리너 가이드: MacBook 공간을 안전하게 확보하는 방법',
    lead: 'Mac 저장 공간 문제는 대부분 몇 개의 폴더에서 생깁니다. 무엇이 실제로 공간을 쓰는지, 무엇을 지워도 안전한지, 믿을 만한 클리너를 어떻게 고르는지 설명합니다.',
    sections: [
      {
        h: 'MacBook 저장 공간이 빨리 차는 이유',
        p: [
          'MacBook Air와 MacBook Pro에는 256 GB나 512 GB 모델이 많고, macOS와 업데이트가 그중 상당 부분을 차지합니다. 나머지도 조용히 찹니다. 앱은 캐시를 쌓고, 메시지와 Mail은 모든 첨부 파일을 저장하고, 사진은 원본을 보관하며, 로컬 iPhone 백업은 iPhone만큼 커질 수 있습니다.',
          'macOS가 작동하려면 여유 공간이 필요합니다. 메모리 스왑, 업데이트, 임시 파일에 디스크를 쓰므로, 거의 찬 디스크는 공간만 부족한 것이 아니라 Mac도 느리게 합니다.',
        ],
      },
      {
        h: '저장 공간 클리너가 지워야 할 것과 건드리지 말아야 할 것',
        p: ['좋은 클리너는 지워도 안전하거나 분명히 필요 없는 파일을 대상으로 합니다:'],
        list: [
          '앱이 스스로 다시 만드는 캐시와 로그',
          '같은 파일의 중복 복사본(항상 하나는 보관)',
          '오래된 다운로드, 설치 파일, 디스크 이미지',
          '더 이상 필요 없는 오래된 iPhone 및 iPad 백업',
          '몇 달 동안 열지 않은 대용량 파일(확인한 뒤)',
        ],
        after: [
          'macOS 시스템 파일, 묻지 않은 문서, 사진 보관함 안의 항목은 절대 삭제하면 안 됩니다. MacDiskCleaner는 보호된 시스템 폴더를 건너뛰고, 정리한 항목은 모두 먼저 휴지통으로 옮깁니다.',
        ],
      },
      {
        h: 'Mac 저장 공간 클리너와 기본 저장 공간 설정',
        p: [
          'macOS 시스템 설정(일반 → 저장 공간)에는 iCloud에 저장, 자동으로 휴지통 비우기 같은 추천이 있습니다. 좋은 출발점이지만 중복을 찾거나, 앱별 캐시를 보여 주거나, 여러 폴더에 흩어진 잊은 대용량 파일을 나열하지는 않습니다. 저장 공간 클리너는 이런 세부 정보를 더하고, MacDiskCleaner는 삭제 전에 각 항목을 설명해 줍니다.',
        ],
      },
      {
        h: '저장 공간 클리너와 메모리 클리너, 무엇이 필요할까요?',
        p: [
          '저장 공간은 파일이 있는 디스크이고, 메모리(RAM)는 열려 있는 앱이 지금 쓰는 것입니다. 저장 공간 클리너는 디스크 공간을 확보하고, 메모리 클리너는 어떤 앱이 RAM을 쓰는지 보여 주고 무거운 앱을 종료하게 돕습니다. MacDiskCleaner는 둘 다 합니다. 여기서 설명한 저장 공간 정리와 메뉴 막대의 무료 Mac 메모리 클리너입니다.',
        ],
      },
      {
        h: 'MacBook용 안전한 저장 공간 클리너 고르는 법',
        p: ['클리너를 설치하기 전에 다음을 확인하세요:'],
        list: [
          'Apple의 서명과 공증을 받아 macOS가 경고 없이 여는지',
          '삭제 전에 모든 파일을 보여 주고, 결제해야만 보이는 부분이 없는지',
          '파일을 바로 삭제하지 않고 휴지통으로 옮기는지',
          'Mac 안에서만 스캔하고 파일이나 파일 이름을 업로드하지 않는지',
          '가격이 분명한지: 무료 버전 또는 미리 알 수 있는 한 번 결제 가격',
        ],
      },
      {
        h: 'MacBook은 여유 공간이 얼마나 필요한가요?',
        p: [
          '디스크의 10~15% 이상, 256 GB MacBook이라면 약 20 GB를 비워 두세요. 그보다 적으면 macOS 업데이트가 실패하거나 스왑 때문에 전체가 느려질 수 있습니다. MacDiskCleaner는 디스크가 거의 찼을 때 알려 주고, Auto-Clean은 캐시가 다시 쌓이지 않게 합니다.',
        ],
      },
    ],
    ctaTitle: '무엇이 Mac을 채우는지 알아보세요',
    ctaText: '스캔은 무료이며, 무엇이든 삭제하기 전에 모든 파일을 보여 줍니다.',
  },
  compareTitle: 'MacDiskCleaner와 다른 Mac 저장 공간 클리너',
  compareLead: '사람들이 가장 많이 비교하는 저장 공간 클리너를 나란히 놓았습니다.',
  rows: [
    { label: '가격', values: ['무료 버전 + Pro $12.99 한 번 결제', '구독(연 약 $39.95부터)', '무료', '$9.99 한 번 결제'] },
    { label: '불필요한 파일 및 캐시 정리', values: [true, true, true, false] },
    { label: '중복 파일 찾기', values: [true, true, false, false] },
    { label: '대용량 및 오래된 파일 찾기', values: [true, true, false, '지도를 보며 직접'] },
    { label: '폴더 시각 지도', values: [true, true, false, true] },
    { label: '구독 없음', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Mac에 가장 좋은 저장 공간 클리너는?',
      a: '삭제 전에 모든 파일을 보여 주고, 휴지통으로 옮기고, 시스템 파일을 건너뛰고, 가격이 분명한 앱입니다. MacDiskCleaner는 무료 버전과 $12.99 한 번 결제 Pro로 이 모두를 지킵니다. CleanMyMac은 더 폭넓은 유료 제품이고, DaisyDisk는 시각적 디스크 지도, OnyX는 무료 유지 관리 도구입니다.',
    },
    {
      q: 'MacBook용 무료 저장 공간 클리너가 있나요?',
      a: '네. MacDiskCleaner는 무료로 다운로드할 수 있습니다. 스캔은 무제한이고 계정이나 체험 기간 없이 총 2 GB까지 무료로 정리할 수 있습니다. $12.99를 한 번 결제하는 Pro는 정리를 무제한으로 하고 대용량 파일 삭제, 개발 데이터 정리, 앱 제거를 더합니다.',
    },
    {
      q: 'Mac에서 저장 공간 클리너를 써도 안전한가요?',
      a: '각 항목을 보여 주고 파일을 휴지통으로 옮기는 앱이라면 안전합니다. MacDiskCleaner는 macOS 시스템 폴더를 건드리지 않고, 각 파일을 찾은 이유를 설명하며, 정리한 항목은 모두 휴지통에서 되돌려 놓을 수 있습니다.',
    },
    {
      q: 'MacBook에서 공간을 얼마나 확보할 수 있나요?',
      a: '사용 방식에 따라 다릅니다. 많은 MacBook이 캐시, 다운로드, 중복, 오래된 iPhone 백업에서 10~30 GB를 확보하고, 개발이나 비디오에 쓰는 Mac은 훨씬 더 확보하기도 합니다. 정리하기 전에 스캔으로 정확한 수치를 볼 수 있습니다.',
    },
    {
      q: 'M1 이상 MacBook Air와 MacBook Pro에서 되나요?',
      a: '네. MacDiskCleaner는 Apple Silicon과 Intel용 네이티브 코드를 담은 하나의 유니버설 앱으로, macOS 12 Monterey 이상의 MacBook Air, MacBook Pro, iMac, Mac mini, Mac Studio에서 작동합니다.',
    },
    {
      q: '저장 공간 클리너와 메모리 클리너의 차이는?',
      a: '저장 공간 클리너는 파일이 저장된 디스크의 공간을 확보합니다. 메모리 클리너는 열린 앱이 쓰는 RAM을 다룹니다. MacDiskCleaner에는 저장 공간 정리와 메뉴 막대의 무료 메모리 모니터가 모두 있습니다.',
    },
    {
      q: 'Mac의 시스템 데이터는 왜 이렇게 큰가요?',
      a: '시스템 데이터에는 캐시, 로그, Time Machine 스냅샷, iPhone 백업, 앱 데이터가 들어 있습니다. 저장 공간 클리너는 그 안의 캐시, 로그, 백업을 지울 수 있고, 스냅샷은 macOS가 공간이 필요하면 스스로 줄어듭니다. 시스템 데이터 가이드에서 각 부분을 설명합니다.',
    },
    {
      q: 'iCloud를 써도 저장 공간 클리너가 필요한가요?',
      a: '필요한 경우가 많습니다. iCloud는 파일을 온라인에만 둘 수 있지만 캐시, 다운로드, 중복, iPhone 백업, 앱 데이터는 여전히 Mac에 남습니다. 클리너는 이를 찾지만 iCloud는 찾지 않습니다.',
    },
  ],
  related: [
    { href: '/blog/macbook-storage-cleaner', label: 'MacBook 저장 공간 클리너: 단계별 가이드' },
    { href: '/mac-memory-cleaner', label: 'Mac 메모리 클리너' },
    { href: '/disk-space-analyzer-mac', label: 'Mac 디스크 공간 분석' },
    { href: '/clear-system-data-mac', label: 'Mac 시스템 데이터 줄이기' },
    { href: '/large-file-finder-mac', label: 'Mac 대용량 파일 찾기' },
    { href: '/duplicate-file-finder-mac', label: 'Mac 중복 파일 찾기' },
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: '2026년 최고의 Mac 클리너 앱' },
    { href: '/blog/is-256gb-enough-macbook', label: 'MacBook 256 GB면 충분할까요?' },
  ],
  ctaTitle: '오늘 바로 Mac 공간을 확보하세요',
  ctaText: '무료 Mac 저장 공간 클리너를 다운로드하고 몇 분 만에 스캔해, 삭제하기 전에 모든 파일을 확인하세요.',
}
