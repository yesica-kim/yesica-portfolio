import Image from "next/image";
import Link from "next/link";
import s from "./editorial.module.css";
import { EditorialNav } from "./editorial-nav";
import { careerKorean, careerEnglish } from "@/data/profile";

const cases = [
  { slug: "schedule-block", kind: "Independent · iOS", name: "Schedule Block", owner: "개인 제품", title: "계획을 다시 이어갈 수 있는 스케줄러", text: "일정과 할 일을 한곳에 모으고, 미완료 항목은 다음 일정으로 이월하도록 설계했습니다. 기획·디자인부터 AI 협업 개발, iOS 출시와 운영까지 직접 이어가는 제품입니다.", tags: ["iOS", "Routine UX", "AI Collaboration"] },
  { slug: "wsop-plus", kind: "Tournament · Operations", name: "WSOP+", owner: "NSUSLAB · 공동 프로젝트", title: "참가자 앱에서 현장 운영까지 연결한 대회 UX", text: "참가자가 대회를 신청하고 결제한 뒤 자신의 좌석을 찾는 과정과, 운영자가 접수 상태를 확인하는 관리자 웹의 흐름을 설계했습니다.", tags: ["Mobile App", "Admin UX", "Service Operations"], image: "/shared-cases/wsop-event.jpg", alt: "WSOP+ 참가자 앱과 대회 운영 화면" },
  { slug: "pokerstake", kind: "Marketplace · Web", name: "PokerStake", owner: "NSUSLAB · 공동 프로젝트", title: "후원할 선수와 판매 조건을 한 화면에서 비교하기", text: "후원자가 선수를 고른 뒤 대회와 지분 조건을 살펴보는 흐름을 다뤘습니다. 선수 프로필과 판매 카드를 연결해 누구의 어떤 대회에 참여하는지 놓치지 않도록 했습니다.", tags: ["Web UX", "Player / Backer", "Marketplace"], image: "/shared-cases/psk-cover.webp", alt: "PokerStake의 빠른 탐색 필터와 선수별 판매 카드" },
  { slug: "walla", kind: "Product Study · Web", name: "Walla", owner: "UX 리서치 · 개선 제안", title: "설문을 만드는 사람이 다음 단계를 알 수 있도록", text: "질문을 편집하다 설정을 다시 확인해야 하는 지점을 살폈습니다. 설정부터 편집, 배포 전 확인까지 이어지는 설문 빌더의 정보 구조와 안내 문구를 제안했습니다.", tags: ["UX Research", "Survey Builder", "UX Writing"] },
];
const disciplines = ["Product Design", "Admin UX", "Service Operations", "AI Collaboration"];

const englishCards: Record<string, {title:string; text:string; owner:string; alt:string}> = {
  "schedule-block": { title:"A schedule that carries unfinished work forward", text:"Tasks and events share one timeline. I planned, designed and shipped the iOS app, working with AI on development.", owner:"Independent product", alt:"Today's schedule and routine report" },
  "wsop-plus": { title:"From tournament entry to the seat on the floor", text:"Designing registration and payment for players alongside the tools that staff use to check entry status.", owner:"NSUSLAB · Team project", alt:"Player app and event operations screens" },
  pokerstake: { title:"Compare backing opportunities without losing the player", text:"Connecting player profiles with tournament listings so backers can compare the terms before committing.", owner:"NSUSLAB · Team project", alt:"Player selection and staking listings" },
  walla: { title:"Make the next step clear for survey authors", text:"A research-led proposal for settings, question editing and the final publishing check.", owner:"UX research · Design proposal", alt:"Survey authoring flow" },
};

export function EditorialHome({ en = false }: { en?: boolean }) {
  return <div className={s.page} id="top" lang={en ? "en" : "ko"}>
    <EditorialNav en={en} />
    <main>
      <section className={s.hero} aria-label="소개">
        <Image className={s.photo} fill priority src="/cover-study/poker-app-editorial.webp" sizes="100vw" alt="" />
        <div className={s.lead}>
          <span className={s.badge}>Product Designer · {en ? "Yesica Kim" : "김윤예하"}</span>
          <h1 lang="en">From the player’s screen<br /> to the operator’s desk<br /> to <i>everyday routines.</i></h1>
          <p>{en ? "I design the screens players use and the tools behind live operations." : <>참가자의 화면에서 운영자의 책상까지,<br /> 실제 서비스가 움직이는 흐름을 설계합니다.</>}</p>
          <div className={s.actions}><a href="#projects">{en ? "Selected work" : "대표 프로젝트"} <b>↓</b></a><a href="#about">{en ? "About me" : "디자이너 소개"}</a></div>
        </div>
        <aside className={s.focus}>
          <small>CURRENT FOCUS <span>● NOW</span></small>
          <h2>Schedule Block</h2><p>{en ? "An independent scheduling app that helps people pick up where their plans left off." : "계획이 어긋난 날에도 다시 시작할 수 있는 일정 관리 앱을 만들고 운영합니다."}</p>
          <Link href="/projects/schedule-block">{en ? "Product story" : "제품 이야기"} <b>↗</b></Link>
        </aside>
      </section>
      <div className={s.wrap}>
        <div className={s.strip}><p>{en ? "Areas of practice" : <>제품을 만들고 운영하며<br />집중해 온 영역</>}</p><div>{disciplines.map(x=><strong key={x}>{x}</strong>)}</div></div>
        <section className={s.about} id="about">
          <small>(01)　PROFILE</small><div><p className={s.statement}><b>{en ? "I design for both the user and the operator." : "사용자 화면과 관리자 시스템을 함께 설계합니다."}</b> {en ? "After connecting tournament entry with on-site operations, I now also build and run an independent app for everyday routines." : "글로벌 대회의 접수와 현장 운영을 연결한 경험을 바탕으로, 지금은 개인의 루틴을 돕는 앱을 직접 출시하고 다듬고 있습니다."}</p>
            <dl className={s.stats}>{(en ? [[careerEnglish,"In UI/UX design","Web, mobile and admin systems"],["Web + App","Global event operations","Player app and staff tools"],["iOS","Independent app","Planning, release and operations"]] : [[careerKorean,"UI/UX 디자인 실무 경력","웹 · 모바일 · 관리자 시스템"],["Web + App","글로벌 대회 운영 UX","참가자 앱 · 운영자 웹"],["iOS","독립 제품 Schedule Block","기획 · 출시 · 운영"]]).map(([n,t,d])=><div key={n}><dt>{n}</dt><dd>{t}<br />{d}</dd></div>)}</dl>
          </div>
        </section>
        <section className={s.work} id="projects">
          <div className={s.heading}><div><small>(02)　PROJECTS</small><h2>Product <i>stories.</i></h2></div><Link href="/projects">{en ? "All projects" : "전체 프로젝트"} <b>↗</b></Link></div>
          <WorkGrid en={en} />
        </section>
        <section className={s.earlier} id="experience" aria-labelledby="earlier-title">
          <small>(03)　EARLIER WORK</small><h2 id="earlier-title">{en ? "Earlier work" : "이전 작업"}</h2>
          <dl>
            <div><dt>{en ? "Search ad bidding and internal tools" : "검색광고 입찰 · 관리자 시스템"}</dt><dd><b>{en ? "The Woori Shop" : "더우리샵"}</b>{en ? "Designed the back office for managing bids and operational data." : "운영자가 광고 입찰과 데이터를 관리하는 백오피스의 화면 구조를 설계했습니다."}</dd></div>
            <div><dt>{en ? "Brand campaigns and public platforms" : "브랜드 프로모션 · 공공 웹 플랫폼"}</dt><dd><b>{en ? "Playknit · Jnet" : "플레이니트 · 제이넷"}</b>{en ? "Designed web and mobile experiences for brands, public institutions and libraries." : "브랜드 프로모션 사이트와 공공기관·도서관 서비스의 웹·모바일 화면을 설계했습니다."}</dd></div>
          </dl>
        </section>
        <footer className={s.credit} id="writing"><Link href="/writing">brunch ↗</Link> · {en ? "AI-generated cover concept · Shared project source:" : "커버: AI로 제작한 대회 앱 콘셉트 이미지 · 공동 프로젝트 자료:"} <a href="https://jeonsooman.kr/project-01.html">{en ? "Sooman Jeon, WSOP+" : "전수만 WSOP+ 사례"}</a></footer>
      </div>
    </main>
  </div>;
}

export function WorkGrid({ en = false }: { en?: boolean }) {
  return <div className={s.cards}>{cases.map(item=>en ? {...item,...englishCards[item.slug]} : item).map(c=><Link key={c.slug} className={s.card} href={`/projects/${c.slug}`}>
            <div className={s.thumb}>{c.slug === "schedule-block" ? <div className={s.phones}>
              <Image src="/cover-study/routine.webp" width={480} height={1039} alt={en ? "Today’s routines" : "Schedule Block 일정과 루틴 홈"} /><Image src="/cover-study/report.webp" width={480} height={1039} alt={en ? "Routine report calendar" : "루틴 리포트 캘린더"} />
            </div> : c.image ? <Image fill sizes="(max-width:760px) 92vw, 550px" src={c.image} alt={c.alt} /> : <div className={s.surveyArt} aria-hidden><b>Walla</b><p>{en ? "Set up → Edit → Publish" : "설정　→　질문 편집　→　배포"}</p></div>}
            <span>{c.kind}</span></div>
            <div className={s.meta}><small>{c.name}<span>{c.owner}</span></small><h3>{c.title}<b aria-hidden>↗</b></h3><p>{c.text}</p><div className={s.tags}>{c.tags.map(t=><span key={t}>{t}</span>)}</div></div>
          </Link>)}</div>;
}
