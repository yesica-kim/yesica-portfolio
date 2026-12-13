import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { stories } from "@/data/case-stories";
import { projects } from "@/data/projects";

export const metadata = { title: "제품 설계 노트 | 김윤예하" };

export default function WritingPage() {
  return (
    <main className="bg-[#f4f1ea] px-5 py-14 text-[#111318] sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[720px] break-keep">
        <h1 className="mb-10 text-4xl font-bold sm:text-5xl">제품 설계 노트</h1>
        {projects.map(({ slug, title }) => (
          <article key={slug} className="border-t border-black/20 py-9">
            <h2 className="text-2xl font-semibold">{title}</h2>
            <p className="my-4 text-lg leading-8">{stories[slug].lesson}</p>
            <Link className="inline-flex items-center gap-2 font-semibold text-[#91520a] hover:underline"
              href={"/projects/" + slug} aria-label={title + " 케이스 보기"}>
              케이스 보기 <ArrowUpRight size={17} />
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
