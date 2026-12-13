import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import s from "./portfolio/editorial.module.css";

type Props = { project: Project; en?: boolean };

export function ProjectVisual({ project, en, cover }: Props & { cover?: boolean }) {
  const alt = en ? project.altEn : project.alt;
  const sizes = "(max-width: 740px) 94vw, (max-width: 1264px) 48vw, 590px";

  return (
    <div className={s.visual} data-slug={project.slug}>
      {project.slug === "schedule-block" ? (
        <div className={s.phones}>
          <Image src={project.image} width={480} height={1039} alt={alt} loading={cover ? "eager" : "lazy"} />
          <Image src="/cover-study/report.webp" width={480} height={1039}
            alt={en ? "Routine report" : "루틴 리포트"} loading={cover ? "eager" : "lazy"} />
        </div>
      ) : (
        <Image fill sizes={sizes} src={project.image} alt={alt} loading={cover ? "eager" : "lazy"} />
      )}
    </div>
  );
}

export function ResultMark({ project, en }: Props) {
  return (
    <div className={s.resultMark}>
      <strong>{en ? project.metricEn : project.metric}</strong>
      <span>{en ? project.resultEn : project.result}</span>
      {"caveat" in project && <small>{en ? project.caveatEn : project.caveat}</small>}
    </div>
  );
}

export function ProjectCard({ project, index, en }: Props & { index: number }) {
  return (
    <Link className={s.card} href={"/projects/" + project.slug}>
      <ProjectVisual project={project} en={en} />
      <div className={s.cardBody}>
        <div className={s.eyeline}><span>0{index + 1}</span> {project.roleEn} / {project.platformEn}</div>
        <h3>{en ? project.titleEn : project.title}<ArrowUpRight aria-hidden size={27} /></h3>
        <p>{en ? project.summaryEn : project.summary}</p>
        <ResultMark project={project} en={en} />
      </div>
    </Link>
  );
}
