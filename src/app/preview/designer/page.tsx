import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "김윤예하 | 제품 설계 사례",
  robots: { index: false, follow: false },
};

const cases = [
  {
    name: "WSOP+", title: "접수가 끝나면, 참가자는 어디로 가야 할까?",
    image: "wsop-after", height: 1240, slug: "wsop-plus",
    caption: "참가자는 티켓 표시로 등록한 대회를 찾고, My Seat에서 테이블과 좌석을 확인합니다.",
    role: "참가자 앱과 관리자 웹 UI/UX. 참가자의 접수·결제 흐름과 운영자가 확인할 상태를 함께 다뤘습니다.",
    result: "2023 Paradise 대회의 앱 등록은 12,926건 중 7,505건(58%). 팀의 목표였던 50%를 넘었습니다. 참가자 수가 아닌 등록 건수 기준입니다.",
  },
  {
    name: "PokerStake", title: "선수를 고른 다음, 무엇을 비교할까?",
    image: "psk-cover", height: 1260, slug: "pokerstake",
    caption: "선수를 선택하면 해당 선수의 판매 카드가 이어집니다. 후원자는 대회와 판매 조건을 같은 맥락에서 비교합니다.",
    role: "웹 서비스 UI/UX. 선수와 후원자의 관계, 지분 참여와 수익 분배 조건을 이해하는 흐름을 다뤘습니다.",
    result: "2024년 탐색 개선 뒤, 이전에 조회가 적었던 셀러의 페이지뷰도 늘었다는 운영팀 집계가 있었습니다. 증가율은 공개되지 않았습니다.",
  },
];

export default function DesignerPreview() {
  return <main className="bg-white text-[#152322]">
    <header className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
      <p className="font-semibold text-teal-800">김윤예하 / Product Designer</p>
      <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-tight break-keep sm:text-6xl">사용자의 다음 행동과<br />운영자의 다음 판단을 설계합니다.</h1>
      <p className="mt-6 max-w-xl leading-7 text-neutral-700">글로벌 대회의 참가자 앱과 운영 도구를 설계했습니다. 개인 작업에서는 일정 관리 앱을 직접 기획하고 출시한 뒤 운영까지 이어가고 있습니다.</p>
    </header>
    <section className="bg-[#edf4f1]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <p className="text-sm font-semibold text-teal-800">01 / 팀에서 만든 제품</p>
        <h2 className="mt-2 text-3xl font-bold">공동 프로젝트 · NSUSLAB</h2>
        <div className="mt-9 grid gap-12 md:grid-cols-2">
          {cases.map(c => <article key={c.slug} className="min-w-0">
            <Link href={`/projects/${c.slug}`} aria-label={c.name + " 사례 보기"}>
              <Image src={`/shared-cases/${c.image}.webp`} width={2240} height={c.height} sizes="(min-width: 768px) 50vw, 100vw" alt={c.caption} className="aspect-video w-full rounded-lg object-contain bg-white" />
            </Link>
            <p className="mt-5 font-semibold text-teal-800">{c.name}</p>
            <h3 className="mt-1 text-2xl font-bold break-keep">{c.title}</h3>
            <p className="mt-3 leading-7">{c.caption}</p>
            <dl className="mt-5 border-t border-teal-900/20">{[["담당 범위", c.role], ["팀 운영 기록", c.result]].map(([k,v]) => <div key={k} className="border-b border-teal-900/20 py-4"><dt className="text-sm font-bold">{k}</dt><dd className="mt-1 leading-7 text-neutral-700">{v}</dd></div>)}</dl>
            <Link className="mt-5 inline-block font-semibold underline underline-offset-4" href={`/projects/${c.slug}`}>{c.name} 사례 보기 →</Link>
          </article>)}
        </div>
      </div>
    </section>
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
      <p className="text-sm font-semibold text-teal-800">02 / 직접 출시한 제품</p>
      <div className="mt-5 flex items-center gap-4"><Image src="/schedule-block/app-icon.png" width={60} height={60} alt="" className="rounded-lg" /><h2 className="text-3xl font-bold">Schedule Block</h2></div>
      <h3 className="mt-6 text-2xl font-semibold">끝내지 못한 일을 매번 다시 입력해야 할까?</h3>
      <p className="mt-3 max-w-2xl leading-7">미완료 항목을 다음 일정으로 자동 이월하도록 설계했습니다. 계획을 지키지 못한 날에도 사용자가 목록을 처음부터 정리하지 않고 다시 시작할 수 있도록 한 선택입니다.</p>
      <p className="my-5 max-w-2xl border-l-2 border-teal-600 pl-4 leading-7">개인 제품으로 기획·디자인·QA·운영을 맡고, 개발은 AI와 협업했습니다. iOS 출시 이후에는 하루 루틴을 확인하는 흐름을 다듬고 있습니다.</p>
      <Link className="font-semibold underline underline-offset-4" href="/projects/schedule-block">출시 기록과 제품 화면 보기 →</Link>
    </section>
  </main>;
}
