import type { DevelopersCopy } from '@/content/pages/developers'

export const developersCopy: DevelopersCopy = {
  metaTitle: '개발자용 Mac 클리너: Xcode DerivedData, node_modules, 캐시',
  metaDescription: 'Mac에서 Xcode DerivedData, node_modules, CocoaPods, Cargo, Gradle, 패키지 캐시를 안전하게 정리하세요. 프로젝트를 인식하며 소스 코드와 .git은 건드리지 않습니다.',
  breadcrumb: '개발자용',
  h1: '디스크를 되찾으세요.',
  h1Accent: '빌드 찌꺼기로부터.',
  lead: 'Xcode, Node, Gradle 등은 다시 만들 수 있는 파일로 Mac을 조용히 수 GB씩 채웁니다. Developer(개발) 탭은 이런 파일을 찾아 다시 만들어도 안전한지 알려 주고 휴지통으로 옮깁니다. 소스 코드는 절대 건드리지 않습니다.',
  findsTitle: '찾는 항목',
  findsLead: '7가지 툴체인. 모두 도구가 스스로 다시 만드는 파일입니다.',
  colTool: '툴체인',
  colItems: '정리되는 항목',
  colRestore: '다시 만드는 방법',
  targets: [
    {
      tool: 'Xcode',
      items: 'DerivedData, Archives, iOS/watchOS DeviceSupport, 시뮬레이터 캐시',
      restore: '다음 빌드 또는 기기 연결 시 다시 생성',
    },
    {
      tool: 'JavaScript / Node',
      items: 'node_modules, .next 빌드 캐시, npm·Yarn·pnpm 캐시',
      restore: 'npm install, yarn 또는 pnpm install',
    },
    {
      tool: 'Swift',
      items: '.build 폴더, Swift Package Manager 캐시, CocoaPods Pods 및 캐시',
      restore: 'swift build, pod install',
    },
    { tool: 'Rust', items: 'Cargo target 폴더 및 레지스트리 캐시', restore: 'cargo build' },
    { tool: 'Python', items: '가상 환경(.venv, venv) 및 pip 캐시', restore: 'python -m venv로 다시 만들고 requirements 재설치' },
    { tool: 'Java / Gradle / Android', items: 'Gradle 빌드 출력 및 Gradle 캐시', restore: '다음 Gradle 빌드' },
    { tool: 'Homebrew 및 Go', items: 'Homebrew 다운로드 및 Go 빌드 캐시', restore: '필요할 때 다시 받음' },
  ],
  safetyTitle: '작업을 보호하도록 설계했습니다',
  safety: [
    {
      title: '경로 추측이 아닌 프로젝트 인식',
      text: 'node_modules, target, build 폴더는 매니페스트(package.json, Cargo.toml, Podfile, build.gradle 등)가 바로 옆에 있을 때만 표시됩니다. 소스 코드와 .git 폴더는 절대 대상이 아닙니다.',
    },
    {
      title: '“Safe to rebuild”(다시 만들어도 안전)와 “Review first”(먼저 확인)',
      text: '지난 2주 안에 작업한 프로젝트, 배포했을 수 있는 Xcode 아카이브, Xcode가 열려 있을 때의 DerivedData는 “Review first”로 표시되고 선택되지 않습니다.',
    },
    { title: '언제나 휴지통 먼저', text: '모든 항목은 지워지지 않고 휴지통으로 이동하므로 되돌릴 수 있습니다. 나머지는 도구가 자동으로 다시 만듭니다.' },
    { title: '빠르고, Mac 안에서만', text: '스캔은 전부 Mac에서 실행됩니다. 파일 이름이나 경로는 어디에도 업로드되지 않습니다.' },
  ],
  safetyLink: 'MacDiskCleaner가 파일을 안전하게 지키는 방법',
  guidesTitle: '개발자 정리 가이드',
  pricingTitle: '스캔은 무료, 가격은 합리적',
  pricingPoints: ['전체 스캔, 언제나 무료', '개발 데이터 정리는 Pro: $12.99 한 번 결제, 구독 없음', '모든 삭제는 먼저 휴지통으로', '유니버설 앱: Apple Silicon 및 Intel'],
  faq: [
    {
      q: 'node_modules를 삭제해도 안전한가요?',
      a: '네. node_modules는 npm, Yarn, pnpm이 lockfile로 완전히 다시 만듭니다. MacDiskCleaner는 옆에 package.json이 있을 때만 표시하고, 최근 사용한 프로젝트는 “Review first”로 표시하며, 휴지통으로 옮기므로 복구할 수 있습니다.',
    },
    {
      q: 'Xcode DerivedData를 삭제해도 되나요?',
      a: '네. DerivedData에는 Xcode가 다시 만드는 빌드 결과물과 색인이 들어 있습니다. 삭제 후 첫 빌드는 느려집니다. 먼저 Xcode를 종료하세요. 실행 중이면 MacDiskCleaner가 경고합니다.',
    },
    {
      q: 'Xcode Archives를 삭제해야 하나요?',
      a: '더 이상 필요 없는 것만 삭제하세요. 배포한 빌드의 충돌 로그를 기호화할 때 필요하므로 MacDiskCleaner는 “Review first”로 표시하고 절대 미리 선택하지 않습니다.',
    },
    {
      q: 'Docker도 정리하나요?',
      a: 'Docker 이미지, 컨테이너, 빌드 캐시가 쓰는 공간(보기 전용)과 공간을 되찾는 명령어를 보여 줍니다. Docker 데이터는 Docker에서 지워야 하므로 앱이 직접 삭제하지 않습니다.',
    },
    {
      q: '소스 코드나 git 기록을 건드리나요?',
      a: '아니요. 의존성 폴더, 빌드 출력, 도구 캐시만 대상이며 각각 옆에 있는 매니페스트 파일로 확인합니다. .git 폴더와 소스 파일은 절대 대상이 아닙니다.',
    },
    {
      q: 'Developer 탭은 무료인가요?',
      a: '스캔은 언제나 무료이므로 모든 캐시와 빌드 폴더, 그 크기를 볼 수 있습니다. 개발 파일 삭제는 Pro($12.99 한 번 결제, 구독 없음) 기능입니다.',
    },
  ],
}
