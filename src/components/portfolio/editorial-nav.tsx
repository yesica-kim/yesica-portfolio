import Link from "next/link";
import s from "./editorial.module.css";

export function EditorialNav({ en = false }: { en?: boolean }) {
  const home = en ? "/en" : "/";
  return <header className={s.bar}>
    <Link className={s.brand} href={home}><b aria-hidden>Y</b>Yesica Kim</Link>
    <nav aria-label={en ? "Portfolio" : "포트폴리오"}>
      <details className={s.workMenu}><summary>Works</summary><div>
        <Link href="/projects">Portfolio</Link>
        {["Schedule Block","WSOP+","PokerStake","Walla"].map((name,i)=><Link key={name} href={`/projects/${["schedule-block","wsop-plus","pokerstake","walla"][i]}`}>{name}</Link>)}
      </div></details>
      <Link href={home + "#about"}>About</Link><Link href={home + "#experience"}>Experience</Link><Link href="/writing">brunch</Link>
      <Link className={s.language} href={en ? "/" : "/en"} hrefLang={en ? "ko" : "en"}>{en ? "KO" : "EN"}</Link><Link className={s.primary} href="/contact">Contact</Link>
    </nav>
  </header>;
}
