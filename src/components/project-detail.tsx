import Image from "next/image";
import { Project } from "@/data/projects";
import { ButtonLink } from "./button-link";
import { FadeIn, FloatCard } from "./motion";
import { SectionHeading } from "./section-heading";

const processSteps = [
  "Research",
  "Problem Definition",
  "IA / User Flow",
  "Wireframe",
  "UI Design",
  "Iteration",
];

export function ProjectDetail({ project }: { project: Project }) {
  const evidence = project.slug === "wsop-plus" ? {
    image: "wsop-after", height: 1240,
    caption: "등록한 대회는 목록의 티켓 표시로 구분하고, 상세의 My Seat에서 테이블 번호와 내 좌석을 확인합니다.",
    result: "2023 WSOP Paradise에서 전체 등록 12,926건 중 7,505건(58%)이 앱을 통해 접수됐습니다. 팀의 사전 목표는 전체 등록의 50%였습니다. 참가자 수가 아닌 등록 건수 기준입니다.",
  } : project.slug === "pokerstake" ? {
    image: "psk-cover", height: 1260,
    caption: "2024 탐색 개편 화면. 자주 찾는 조건은 상단 버튼으로 선택하고, 선수 아래에서 해당 선수의 판매 조건을 비교합니다.",
    result: "2024년 2월 개선 제안에는 운영 관계자 3명의 인터뷰가 포함됐습니다. 개편 뒤 운영팀 집계에서 기존에 조회가 적었던 셀러의 페이지뷰가 늘었습니다. 증가율은 공개되지 않았습니다.",
  } : null;
  const caseFlow = project.slug === "wsop-plus"
    ? { title: "대회 신청이 운영 화면에 닿기까지", steps: [
      ["참가자 · 접수", "참가자는 어떤 대회에 신청하는가?"],
      ["참가자 · 결제", "신청 후 결제 상태를 어떻게 구분하는가?"],
      ["운영자 · 확인", "어떤 접수 건에 확인이 필요한가?"],
    ] }
    : project.slug === "pokerstake"
    ? { title: "후원자가 참여를 결정하기까지", steps: [
      ["선수와 대회", "누구의 어떤 대회에 참여하는가?"],
      ["참여 조건", "선수가 판매하는 지분은 무엇을 의미하는가?"],
      ["수익 분배", "대회 결과에 따라 상금은 어떻게 나뉘는가?"],
    ] } : null;
  return (
    <main>
      <section className="mx-auto grid w-full max-w-[1200px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <FadeIn className="flex flex-col justify-center">
          <div className="mb-5 flex flex-wrap gap-2">
            {project.category.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-teal-100 bg-white/80 px-3 py-1 text-xs font-semibold text-teal-800"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-5xl font-semibold tracking-tight text-neutral-950 sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">
            {project.description}
          </p>
          <div className="mt-8 grid gap-4 rounded-2xl border border-black/6 bg-white/70 p-5 text-sm shadow-sm sm:grid-cols-2">
            {[
              ["Role", project.role],
              ["Period", project.period],
              ["Platform", project.platform],
              ["Status", project.status],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-neutral-400">{label}</p>
                <p className="mt-1 font-medium text-neutral-800">{value}</p>
              </div>
            ))}
          </div>
        </FadeIn>
        {caseFlow ? (
          <aside className="rounded-2xl border border-teal-200 bg-teal-50 p-6 sm:p-9">
            <p className="text-sm font-semibold text-teal-800">설계의 초점</p>
            <h2 className="mt-3 text-3xl font-semibold text-neutral-950">{caseFlow.title}</h2>
            <ol className="mt-6 divide-y divide-teal-200">
              {caseFlow.steps.map(([label, question], index) => (
                <li key={label} className="py-4">
                  <p className="text-sm font-semibold text-teal-800">0{index + 1} / {label}</p>
                  <p className="mt-1 text-lg text-neutral-900">{question}</p>
                </li>
              ))}
            </ol>
          </aside>
        ) : <FloatCard
          className={`min-h-[420px] rounded-[2rem] bg-gradient-to-br ${project.accent} p-5 shadow-[0_26px_90px_rgba(20,184,166,0.22)]`}
        >
          <div className="flex h-full flex-col justify-end rounded-[1.5rem] border border-white/25 bg-white/25 p-5 backdrop-blur-md">
            <div className="rounded-2xl bg-white/65 p-4 shadow-xl">
              <div className="h-3 w-24 rounded-full bg-neutral-950/20" />
              <div className="mt-5 grid gap-3">
                <div className="h-20 rounded-2xl bg-white/80" />
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-24 rounded-2xl bg-white/60" />
                  <div className="h-24 rounded-2xl bg-white/45" />
                </div>
              </div>
            </div>
          </div>
        </FloatCard>}
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            ["Overview", project.overview],
            ["Problem", project.problem],
            ["Goal", project.goal],
          ].map(([title, body]) => (
            <FadeIn
              key={title}
              className="rounded-2xl border border-black/6 bg-white p-6 shadow-sm"
            >
              <h2 className="text-xl font-semibold text-neutral-950">{title}</h2>
              <p className="mt-4 text-sm leading-7 text-neutral-600">{body}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-8">
        {!caseFlow && <><FadeIn>
          <SectionHeading
            eyebrow="Process"
            title="문제를 이해하고 제품 구조로 옮기는 과정"
            description="리서치, 문제 정의, 정보 구조, 화면 설계, UI 디자인, 반복 개선의 흐름을 따라 핵심 의사결정을 정리합니다."
          />
        </FadeIn>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <FadeIn
              key={step}
              delay={index * 0.03}
              className="rounded-2xl border border-black/6 bg-white/75 p-5 shadow-sm"
            >
              <p className="text-sm font-semibold text-teal-700">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-lg font-semibold text-neutral-950">{step}</h3>
              <p className="mt-2 text-sm leading-6 text-neutral-500">
                프로젝트의 맥락에 맞춰 확인한 문제, 선택한 방향, 화면에 반영한 기준을 단계별로 정리합니다.
              </p>
            </FadeIn>
          ))}
        </div></>}
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Design Solution"
            title="핵심 화면과 사용자 흐름"
            description={evidence ? "공동 프로젝트의 제품 화면" : "주요 화면은 문제 해결 방향이 드러나도록 구성하고, 실제 산출물이 정리되는 대로 화면 이미지와 설명을 확장합니다."}
          />
        </FadeIn>
        {evidence ? <figure className="mt-8">
          <a href={`/shared-cases/${evidence.image}.webp`} aria-label="제품 화면 원본 보기">
            <Image src={`/shared-cases/${evidence.image}.webp`} alt={evidence.caption} width={2240} height={evidence.height} sizes="(max-width: 1200px) 100vw, 1140px" className="h-auto w-full rounded-2xl" />
          </a>
          <figcaption className="mt-4 leading-7 text-neutral-700">{evidence.caption}</figcaption>
        </figure> : <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {project.screens.map((screen, index) => (
            <FloatCard
              key={screen}
              delay={index * 0.04}
              className={`rounded-2xl bg-gradient-to-br ${project.accent} p-4 shadow-[0_20px_70px_rgba(15,23,42,0.08)]`}
            >
              <div className="aspect-[4/3] rounded-[1.15rem] border border-white/25 bg-white/25 p-4 backdrop-blur">
                <div className="flex h-full flex-col justify-between rounded-2xl bg-white/65 p-4">
                  <div>
                    <div className="h-2 w-16 rounded-full bg-neutral-900/20" />
                    <h3 className="mt-5 text-xl font-semibold text-neutral-950">
                      {screen}
                    </h3>
                  </div>
                  <div className="grid gap-2">
                    <div className="h-10 rounded-xl bg-white/80" />
                    <div className="h-10 rounded-xl bg-white/55" />
                    <div className="h-10 rounded-xl bg-white/40" />
                  </div>
                </div>
              </div>
            </FloatCard>
          ))}
        </div>}
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-8 lg:py-20">
        <FadeIn className="rounded-[2rem] border border-black/6 bg-white p-8 shadow-sm sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
            Result / Learning
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-neutral-950">
            결과와 배운 점
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-neutral-600">
            {evidence?.result ?? "제품의 사용 맥락과 운영 조건을 함께 보며, 화면 설계가 실제 서비스 흐름과 연결될 때 더 오래 작동한다는 점을 확인한 프로젝트입니다. 정량 지표와 상세 산출물은 케이스 스터디 정리 단계에서 업데이트합니다."}
          </p>
          {evidence && <a className="mt-4 inline-block text-sm text-teal-800 underline" href={`https://jeonsooman.kr/work/${project.slug}.html`}>공동 프로젝트 화면·운영 자료 출처: 전수만 포트폴리오</a>}
          <div className="mt-8 flex flex-wrap gap-3">
            {project.focus.map((item) => (
              <span
                key={item}
                className="rounded-full bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-700"
              >
                {item}
              </span>
            ))}
          </div>
          <div className="mt-8">
            <ButtonLink href="/projects" variant="secondary">
              Back to Projects
            </ButtonLink>
          </div>
        </FadeIn>
      </section>
    </main>
  );
}
