import { ProjectDetail } from "@/components/project-detail";
import { getProject } from "@/data/projects";

export const metadata = { title: "Schedule Block · 제품 설계 사례 | Yesica Portfolio" };
export default function ScheduleBlockCase() {
  return <ProjectDetail project={getProject("schedule-block")!} />;
}
