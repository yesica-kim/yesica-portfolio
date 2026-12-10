import Image from "next/image";
import Link from "next/link";
import { stories } from "@/data/case-stories";
import { projects, type Project } from "@/data/projects";
import { EditorialNav } from "./portfolio/editorial-nav";
import s from "./portfolio/editorial.module.css";
import c from "./portfolio/case.module.css";

export function ProjectDetail({ project }: { project: Project }) {
  const story = stories[project.slug];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const schedule = project.slug === "schedule-block";
  return <div className={s.page}>
    <EditorialNav />
    <main className={c.article}>
      <header className={c.cover}>
        <div><Link href="/#projects">← Selected work</Link>
          <p className={c.kicker}>CASE STUDY / {story.name}</p><h1>{story.headline}</h1>
          <p>{project.overview}</p>
        </div>
        <figure className={c.art}>
          {story.cover ? <Image src={story.cover} width={1120} height={600} sizes="(max-width:850px) 95vw, 54vw" alt={project.description} priority /> :
            schedule ? <Image src="/cover-study/routine.webp" width={480} height={1039} alt="Schedule Block 오늘의 루틴" className={c.phone} priority /> :
            <div className={c.typeArt}><small>SURVEY DESIGN</small><i>Walla</i><span>설문 제작 경험 개선</span></div>}
        </figure>
      </header>
      <div className={s.wrap}>
        <dl className={c.facts}>{[["담당 범위",project.role],["플랫폼",project.platform],["프로젝트 성격",schedule ? "직접 출시한 독립 제품" : story.steps ? "UX 개선 제안" : "NSUSLAB 공동 프로젝트"]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <section className={c.chapter}><small>01 / CONTEXT</small><div><h2>어디에서 흐름이 끊겼을까?</h2><p>{story.issue}</p></div></section>
        <section className={c.chapter}><small>02 / DESIGN DECISION</small><div><h2>{story.decision}</h2><p>{story.reasoning}</p></div></section>
        <figure className={c.exhibit}>
          {story.screen ? <a href={story.screen[0]}><Image src={story.screen[0]} width={story.screen[1]} height={story.screen[2]} alt={story.caption} sizes="(max-width:1200px) 96vw, 1160px" /></a> :
            story.steps ? <ol className={c.flow}>{story.steps.map((x,i)=><li key={x}><small>STEP 0{i+1}</small><strong>{x}</strong></li>)}</ol> :
            <div className={c.screens}>{[["routine","오늘의 일정"],["report","루틴 리포트"]].map(([img,alt])=><Image key={img} src={`/cover-study/${img}.webp`} width={480} height={1039} alt={alt} />)}</div>}
          <figcaption>{story.caption}</figcaption>
        </figure>
        <section className={c.result}><small>03 / OUTCOME</small><h2>{story.evidence}</h2><p>{story.result}</p>
          {story.source && <a href={story.source}>공동 작업 자료 · 전수만 포트폴리오 ↗</a>}
          {schedule && <div><Link href="/projects/schedule-block/brief">사업 소개 · 창업자 · 로드맵 →</Link><Link href="/schedule-block">제품 공식 페이지 →</Link></div>}
        </section>
        <nav className={c.end} aria-label="프로젝트 탐색"><Link href="/#projects">← 프로젝트 목록</Link><Link href={`/projects/${next.slug}`}>다음 사례 · {stories[next.slug].name} →</Link></nav>
      </div>
    </main>
  </div>;
}
