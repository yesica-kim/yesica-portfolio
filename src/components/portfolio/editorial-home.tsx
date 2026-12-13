import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, LayoutDashboard, Smartphone } from "lucide-react";
import { careerEnglish, careerKorean } from "@/data/profile";
import { projects, scheduleVersion } from "@/data/projects";
import { ProjectCard } from "../project-card";
import { EditorialNav } from "./editorial-nav";
import { EditorialFooter } from "./editorial-footer";
import s from "./editorial.module.css";

export function EditorialHome({ en = false }: { en?: boolean }) {
  return (
    <div className={s.page} id="top" lang={en ? "en" : "ko"}>
      <EditorialNav en={en} />
      <main>
        <section className={s.hero} aria-labelledby="intro">
          <div className={s.wrap}>
            <div className={s.lead}>
              <p className={s.identity}><b>{en ? "Yesica Kim" : "김윤예하"}</b>Product Designer</p>
              <h1 id="intro">
                {en ? <>From the player’s screen<br />to the operator’s desk</>
                  : <>참가자의 화면에서<br />운영자의 책상까지</>}<span>.</span>
              </h1>
              <Link href="/projects/wsop-plus" className={s.systems}
                aria-label={en ? "WSOP+ player app and staff console case study" : "WSOP+ 참가자 앱과 운영자 어드민 사례 보기"}>
                <figure>
                  <Image src="/shared-cases/wsop-player.webp" alt={en ? "WSOP+ event list" : "WSOP+ 대회 목록과 참가 상태"}
                    width={480} height={1040} preload unoptimized />
                  <figcaption><Smartphone size={15} />{en ? "Player app" : "참가자 앱"}</figcaption>
                </figure>
                <figure>
                  <Image src="/shared-cases/wsop-staff.webp" alt={en ? "Floor Staff tools" : "현장 운영자의 티켓 확인과 테이블 관리 메뉴"}
                    width={1226} height={1028} preload unoptimized />
                  <figcaption><LayoutDashboard size={15} />{en ? "Staff console" : "운영자 어드민"}</figcaption>
                </figure>
              </Link>
              <dl className={s.stats}>
                <div><dt>{en ? "UI/UX design" : "UI/UX 디자인 경력"}</dt><dd>{en ? careerEnglish : careerKorean}</dd></div>
                <div><dt>WSOP+ <span>{en ? "Entry · Team" : "현장 등록 · 팀 성과"}</span></dt><dd>{en ? "≤5 min" : "5분 이내"}</dd></div>
                <div><dt>Schedule Block <span>{en ? "iOS" : "직접 운영"}</span></dt><dd>v{scheduleVersion}</dd></div>
              </dl>
              <a className={s.jump} href="#projects">{en ? "View projects" : "프로젝트 보기"}<ArrowDown size={18} /></a>
            </div>
          </div>
        </section>
        <section className={s.work} id="projects">
          <div className={s.wrap}>
            <div className={s.heading}>
              <h2>Selected Work<sup>0{projects.length}</sup></h2>
              <Link href="/projects">{en ? "View all" : "전체 보기"}<ArrowUpRight size={18} /></Link>
            </div>
            <WorkGrid en={en} />
          </div>
        </section>
        <div className={s.profile}>
          <div className={s.wrap}>
            <section id="about">
              <h2>About</h2>
              <div>
                <h3>{en ? "Yesica Kim, product designer" : "프로덕트 디자이너 김윤예하입니다."}</h3>
                <p>{en
                  ? "I design what happens on both sides of a transaction. When a player confirms a seat, what should staff see? That question has shaped my work on tournament apps, commerce tools and the scheduler I now build and run."
                  : "참가자가 좌석을 확인하는 순간, 운영자의 화면에는 어떤 상태가 표시돼야 할까요? 대회 접수부터 쇼핑몰 입찰까지, 사용자의 행동이 운영자의 다음 일로 이어지는 과정을 설계해 왔습니다."}</p>
                <p>{en
                  ? "I work with AI to develop Schedule Block, from the first interaction to each iOS release."
                  : "지금은 AI와 협업해 개인 스케줄러 Schedule Block을 직접 개발하고, 출시 후에도 업데이트를 이어가고 있습니다."}</p>
              </div>
            </section>
            <section id="experience">
              <h2>{en ? "Earlier work" : "이전 작업"}</h2>
              <div>
                <h3>{en ? "Playknit · Jnet" : "플레이니트 · 제이넷"}</h3>
                <p>{en ? "I designed web and mobile experiences for brand campaigns, public institutions and libraries."
                  : "브랜드 프로모션 사이트와 공공기관, 도서관 서비스의 웹·모바일 화면을 설계했습니다."}</p>
              </div>
            </section>
          </div>
        </div>
      </main>
      <EditorialFooter en={en} />
    </div>
  );
}

export function WorkGrid({ en = false }: { en?: boolean }) {
  return (
    <div className={s.cards}>
      {projects.map((project, index) =>
        <ProjectCard key={project.slug} project={project} index={index} en={en} />
      )}
    </div>
  );
}
