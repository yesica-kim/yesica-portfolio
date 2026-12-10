type Story = {
  name: string; headline: string; issue: string; decision: string; reasoning: string;
  caption: string; evidence: string; result: string; source?: string;
  cover?: string; screen?: [string, number, number]; steps?: string[];
};

export const stories: Record<string, Story> = {
  "wsop-plus": {
    name: "WSOP+", headline: "등록은 앱에서, 확인은 대회장에서",
    issue: "참가자에게 결제 완료는 끝처럼 보이지만 운영자에게는 현장 확인의 시작입니다. 신청한 대회와 현재 상태가 이어지지 않으면 참가자는 어디로 가야 할지 다시 물어야 합니다.",
    decision: "대회 목록의 티켓에서 내 좌석까지 이어지도록",
    reasoning: "참가자는 운영자의 처리 과정을 전부 알 필요가 없습니다. 목록에서는 내가 등록한 대회를 구별하고, 상세에서는 장소·테이블·좌석을 바로 읽도록 정보의 순서를 나눴습니다. 관리자 웹에서는 접수와 결제를 각각 확인하는 맥락을 다뤘습니다.",
    cover: "/shared-cases/wsop-entry.webp", screen: ["/shared-cases/wsop-after.webp",2240,1240],
    caption: "목록의 MY TICKET은 등록한 대회를, 상세의 My Seat는 다음에 찾아갈 테이블과 좌석을 가리킵니다.",
    evidence: "58% · 앱 등록 비중", result: "2023 WSOP Paradise 팀 운영 기록: 전체 등록 12,926건 중 7,505건이 앱에서 이뤄져 사전 목표 50%를 넘었습니다. 개인 기여율이나 참가자 비율이 아닌 등록 건수 기준입니다.",
    source: "https://jeonsooman.kr/project-01.html",
  },
  pokerstake: {
    name: "PokerStake", headline: "선수를 고른 자리에서 판매 조건까지",
    issue: "후원자는 선수만 고르는 것이 아닙니다. 같은 선수의 판매라도 대회와 참여 조건이 달라, 조건을 확인할 때 어떤 선수를 보고 있었는지 놓치기 쉽습니다.",
    decision: "선수와 판매 카드를 같은 탐색 흐름에 놓았습니다",
    reasoning: "빠른 조건으로 판매 목록을 좁히되 상세 필터도 남겨 뒀습니다. 선수를 선택하면 바로 아래 판매 목록이 바뀌기 때문에 프로필과 대회 조건 사이를 오가지 않고 비교할 수 있습니다.",
    cover: "/shared-cases/psk-cover.webp", screen: ["/shared-cases/psk-player.webp",1200,440],
    caption: "선택한 선수와 그 선수의 판매 대회가 한 화면에 이어지는 공동 프로젝트 설계 자료.",
    evidence: "저노출 셀러의 조회 증가", result: "2024년 탐색 개선 자료에는 운영 관계자 3명의 인터뷰가 포함됐습니다. 개편 뒤 운영팀은 기존에 조회가 적었던 셀러의 페이지뷰 증가를 확인했습니다. 구매 전환 증가로 해석하지 않았습니다.",
    source: "https://jeonsooman.kr/project-03.html",
  },
  walla: {
    name: "Walla", headline: "질문을 만든 다음, 무엇을 확인해야 할까?",
    issue: "설문을 만들 때 질문 편집과 설정 확인을 오가면 준비가 어디까지 끝났는지 파악하기 어렵습니다. 화면 하나의 편의보다 설문 제작자가 다음 행동을 예상할 수 있는지가 핵심이었습니다.",
    decision: "설정·질문 편집·배포 전 확인을 분리한 개선안",
    reasoning: "구조를 정하는 단계와 질문 내용을 다듬는 단계를 구별하고, 배포 직전에 필요한 확인을 한곳에 모으는 방향을 제안했습니다. 안내 문구도 기능 이름보다 제작자가 다음에 해야 할 행동을 기준으로 검토했습니다.",
    steps: ["설정 확인", "질문 편집", "배포 전 검토"], caption: "제안한 제작 흐름을 요약한 도식입니다. 실제 출시 화면이 아닙니다.",
    evidence: "설문 빌더 UX 개선 제안", result: "산출물은 정보 구조, 제작 흐름과 UX 라이팅 개선 방향입니다. 실제 반영 여부나 제작 시간 단축 수치는 검증 결과로 제시하지 않습니다.",
  },
  "schedule-block": {
    name: "Schedule Block", headline: "어제 끝내지 못한 일에서 오늘을 시작하기",
    issue: "계획이 어긋난 다음 날, 사용자가 가장 먼저 하는 일이 계획을 다시 입력하는 것이라면 일정 관리 자체가 또 하나의 할 일이 됩니다.",
    decision: "미완료 항목을 실패 기록 대신 다음 일정으로",
    reasoning: "일정과 할 일을 같은 블록으로 다루고 미완료 항목이 다음 흐름으로 이월되도록 설계했습니다. 오늘 화면에서는 할 일을 실행하고, 루틴 리포트에서는 여러 날의 기록을 돌아보도록 구분했습니다.",
    caption: "실제 iOS 화면: 오늘의 블록과 루틴을 확인하는 홈, 기록을 날짜별로 돌아보는 리포트.",
    evidence: "App Store 출시 · 독립 제품", result: "기획과 디자인, QA·운영을 직접 맡고 AI와 협업해 개발했습니다. 구글 캘린더 연동과 자동 이월을 포함한 제품을 출시했고, 사업 소개 자료에는 현재 상태와 로드맵을 따로 정리했습니다.",
  },
};
