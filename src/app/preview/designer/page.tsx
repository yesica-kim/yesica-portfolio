import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import s from "./preview.module.css";

export const metadata: Metadata = {
  title: "김윤예하 · Product Designer | Selected Work",
  robots: { index: false, follow: false },
};

const work = [
  { slug: "schedule-block", name: "Schedule Block", type: "Independent · iOS", line: "끝내지 못한 일정이 내일로 이어지는 앱", role: "제품 기획 · 디자인 · AI 협업 개발 · 운영" },
  { slug: "wsop-plus", name: "WSOP+", type: "NSUSLAB · Live event", line: "참가자의 등록에서 현장의 좌석 확인까지", role: "참가자 앱 · 결제 UX · 관리자 웹", image: "/shared-cases/wsop-after.webp" },
  { slug: "pokerstake", name: "PokerStake", type: "NSUSLAB · Marketplace", line: "선수 선택과 후원 조건 비교를 한 흐름으로", role: "웹 UI/UX · 선수와 후원자의 참여 흐름", image: "/shared-cases/psk-cover.webp" },
  { slug: "walla", name: "Walla", type: "Product study · Web", line: "설문을 만드는 사람이 다음 단계를 알 수 있도록", role: "UX 리서치 · 설문 빌더 정보 구조 · UX 라이팅" },
];

const principles = [
  ["01", "상태부터 설계합니다", "WSOP+에서는 접수와 결제를 한 가지 상태로 보지 않습니다. 참가자가 다음에 할 일과 운영자가 확인할 일을 나란히 놓고 화면을 봅니다."],
  ["02", "선택에 필요한 정보를 붙입니다", "PokerStake에서 선수 이름만으로는 후원을 결정할 수 없습니다. 선수를 고른 자리에서 대회와 판매 조건을 함께 비교할 수 있어야 합니다."],
  ["03", "다시 시작할 길을 남깁니다", "Schedule Block은 미완료 항목을 다음 일정으로 이월합니다. 계획이 바뀌어도 같은 할 일을 다시 입력하지 않아도 됩니다."],
];

export default function DesignerPreview() {
  return <main className={s.page}>
    <header className={s.cover}>
      <Image fill priority sizes="100vw" src="/shared-cases/wsop-event.jpg" alt="" className={s.coverPhoto} />
      <div className={s.intro}>
        <span className={s.badge}>김윤예하 · Product Designer</span>
        <h1>사용자의 화면에서<br />운영자의 책상까지.</h1>
        <p>글로벌 대회의 참가자 앱과 운영 도구를 설계하고,<br />일상의 계획을 돕는 제품을 직접 만들고 운영합니다.</p>
        <a className={s.button} href="#preview-work">프로젝트 보기 ↓</a>
      </div>
      <Link href="/projects/schedule-block" className={s.focus}>
        <small>CURRENT FOCUS · 독립 제품</small><strong>Schedule Block ↗</strong>
        <span>어긋난 계획을 다시 이어가는 iOS 스케줄러</span>
      </Link>
    </header>

    <section className={s.section} id="preview-work">
      <p className={s.label}>01 / SELECTED WORK</p><h2>제품으로 풀어낸 문제들</h2>
      <div className={s.grid}>{work.map((p, i) => <Link className={s.card} key={p.slug} href={`/projects/${p.slug}`}>
        <div className={s.thumb}>
          {p.image ? <Image fill sizes="(min-width: 760px) 540px, 94vw" src={p.image} alt="" /> :
            p.slug === "schedule-block" ? <div className={s.appArt}><Image width={76} height={76} src="/schedule-block/app-icon.png" alt="" /><b>Schedule Block</b><span>오늘의 일정 → 다음 일정</span></div> :
            <div className={s.wallaArt}><span>SURVEY BUILDER</span><b>Q<span>.</span></b><em>질문에서 설문으로</em></div>}
        </div>
        <div className={s.cardBody}><small>0{i + 1} / {p.type}</small><h3>{p.name} <span aria-hidden>↗</span></h3><p>{p.line}</p><small>{p.role}</small></div>
      </Link>)}</div>
    </section>

    <section className={s.section}>
      <p className={s.label}>02 / PRINCIPLES</p><h2>화면을 그리기 전에 묻는 것</h2>
      <div className={s.rules}>{principles.map(([n,title,body]) => <article key={n}><small>원칙 / {n}</small><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>

    <section className={s.outcomes}><div className={s.section}>
      <p className={s.label}>03 / OUTCOMES</p><h2>출시 이후의 기록</h2>
      <div className={s.metrics}>
        <article><small>WSOP+ · 팀 운영 결과</small><strong>58%</strong><p>2023 Paradise 전체 등록 12,926건 중 앱 등록 7,505건. 사전 목표 50%를 넘겼습니다. 참가자 수가 아닌 등록 건수 기준입니다.</p></article>
        <article><small>PokerStake · 운영팀 관찰</small><strong>조회 증가</strong><p>2024년 탐색 개편 후, 이전에 조회가 적었던 셀러의 페이지뷰도 증가했습니다. 공개된 증가율은 없습니다.</p></article>
        <article><small>Schedule Block · 독립 제품</small><strong>iOS 출시</strong><p>기획부터 디자인, QA와 운영까지 맡았습니다. AI와 협업해 만든 제품이 App Store에서 실제 사용자와 만나고 있습니다.</p></article>
      </div>
    </div></section>

    <section className={s.section}>
      <p className={s.label}>04 / EXPERIENCE</p><h2>제품을 만들어 온 환경</h2>
      <dl className={s.history}>{[
        ["NSUSLAB", "글로벌 서비스", "GGPoker 웹사이트, WSOP+ 참가자 앱과 관리자 시스템, PokerStake 운영 UX"],
        ["더우리샵", "관리자 시스템", "검색광고 입찰과 데이터 관리를 위한 운영 화면의 구조 설계"],
        ["플레이니트 · 제이넷", "웹 플랫폼", "브랜드 프로모션부터 공공기관·도서관 서비스까지 웹과 모바일 UI 설계"],
      ].map(([name, type, text]) => <div key={name}><dt>{name}</dt><dd><small>{type}</small><p>{text}</p></dd></div>)}</dl>
      <Link className={s.contact} href="/contact">협업 문의 ↗</Link>
    </section>
  </main>;
}
