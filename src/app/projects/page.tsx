import { WorkGrid } from "@/components/portfolio/editorial-home";
import { EditorialNav } from "@/components/portfolio/editorial-nav";
import s from "@/components/portfolio/editorial.module.css";

export default function ProjectsIndex() {
  return <div className={s.page}><EditorialNav /><main className={s.wrap}>
    <div className={s.earlier}><small>PORTFOLIO / SELECTED WORK</small><h1 className="mt-4 text-4xl font-semibold">프로젝트</h1>
      <WorkGrid />
    </div>
  </main></div>;
}
