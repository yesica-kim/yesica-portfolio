import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react";
import { stories, type Exhibit } from "@/data/case-stories";
import { projects, scheduleStoreUrl, type Project } from "@/data/projects";
import { EditorialNav } from "./portfolio/editorial-nav";
import { EditorialFooter } from "./portfolio/editorial-footer";
import { ProjectVisual, ResultMark } from "./project-card";
import s from "./portfolio/editorial.module.css";
import c from "./portfolio/case.module.css";

function ProcessFigure({ exhibit }: { exhibit: Exhibit }) {
  const phones = exhibit.images.every((image) => image.height > image.width);
  return (
    <figure className={c.exhibit}>
      <div className={phones ? c.phones : c.boards}>
        {exhibit.images.map((image) => (
          <a key={image.src} href={image.src} target="_blank" rel="noopener"
            aria-label={image.alt + " 원본 보기 (새 탭)"}>
            <Image {...image} alt={image.alt} sizes={phones ? "(max-width: 740px) 40vw, 304px" : "(max-width: 1180px) 94vw, 1080px"} />
            <Maximize2 size={30} aria-hidden />
          </a>
        ))}
      </div>
      <figcaption>{exhibit.caption}</figcaption>
    </figure>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  const story = stories[project.slug];
  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const facts = [
    ["기간", project.period],
    ["소속", project.company],
    ["플랫폼", project.platform],
    ["역할", project.role],
  ];

  return (
    <div className={s.page}>
      <EditorialNav />
      <main>
        <header className={s.wrap}>
          <Link className={c.back} href="/#projects"><ArrowLeft size={17} /> 전체 프로젝트</Link>
          <div className={c.cover}>
            <div>
              <div className={s.eyeline}><span>0{index + 1} / 0{projects.length}</span> {project.roleEn}</div>
              <h1>{project.title}</h1>
              <h2>{project.subtitle}</h2>
              <p>{project.description}</p>
            </div>
            <ProjectVisual project={project} cover />
          </div>
        </header>
        <article className={c.article}>
          <div className={s.wrap}>
            <div className={c.overview}>
              <section>
                <h2>문제</h2>
                {story.problem.map((text) => <p key={text}>{text}</p>)}
              </section>
              <section className={c.results}>
                <h2>{project.slug === "walla" ? "팀 제안" : project.slug === "schedule-block" ? "출시와 운영" : "팀 결과"}</h2>
                <ResultMark project={project} />
                <ul>{story.outcomes.map((text) => <li key={text}>{text}</li>)}</ul>
                {project.slug === "schedule-block" && (
                  <a href={scheduleStoreUrl} target="_blank" rel="noopener">
                    App Store에서 보기 <ArrowUpRight size={17} />
                  </a>
                )}
              </section>
            </div>
            <dl className={c.facts}>
              {facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
            </dl>
            <section className={c.approach}>
              <h2 className={c.reading}>설계 과정</h2>
              {story.approaches.map(({ heading, body, exhibit }, step) =>
                <section key={heading}>
                  <div className={c.reading}>
                    <h3><span>0{step + 1}</span>{heading}</h3>
                    <p>{body}</p>
                  </div>
                  {exhibit && <ProcessFigure exhibit={exhibit} />}
                </section>
              )}
            </section>
            <div className={c.reflection}>
              <section className={c.reading}>
                <h2>내가 맡은 범위</h2>
                {story.personal.map((text) => <p key={text}>{text}</p>)}
                {story.example && <><h3>직접 설계한 미스터리 박스 이벤트</h3><p>{story.example}</p></>}
              </section>
              <section className={c.reading}>
                <h2>배운 점</h2>
                <p>{story.lesson}</p>
                {story.credit && <a href={story.credit} target="_blank" rel="noopener">
                  공동 작업 자료 · 전수만 포트폴리오 <ArrowUpRight size={17} /></a>}
                {project.slug === "schedule-block" && (
                  <div className={c.links}>
                    <Link href="/schedule-block">제품 공식 페이지 <ArrowRight size={17} /></Link>
                    <Link href="/projects/schedule-block/brief">사업 소개와 로드맵 <ArrowRight size={17} /></Link>
                  </div>
                )}
              </section>
            </div>
          </div>
        </article>
        <nav className={s.wrap} aria-label="프로젝트 탐색">
          <Link className={c.next} href={"/projects/" + next.slug}>
            <span>다음 프로젝트</span><strong>{next.title}</strong><ArrowRight size={40} />
          </Link>
        </nav>
      </main>
      <EditorialFooter />
    </div>
  );
}
