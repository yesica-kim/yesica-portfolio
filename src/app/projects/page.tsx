import { WorkGrid } from "@/components/portfolio/editorial-home";
import { EditorialNav } from "@/components/portfolio/editorial-nav";
import { EditorialFooter } from "@/components/portfolio/editorial-footer";
import { projects } from "@/data/projects";
import s from "@/components/portfolio/editorial.module.css";

export const metadata = { title: "프로젝트 | 김윤예하 · Yesica Kim" };

export default function ProjectsIndex() {
  return (
    <div className={s.page} id="top">
      <EditorialNav />
      <main className={s.work}>
        <div className={s.wrap}>
          <div className={s.heading}><h1>프로젝트<sup>0{projects.length}</sup></h1></div>
          <WorkGrid />
        </div>
      </main>
      <EditorialFooter />
    </div>
  );
}
