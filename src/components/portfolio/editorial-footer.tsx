import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import s from "./editorial.module.css";

export function EditorialFooter({ en, home }: { en?: boolean; home?: boolean }) {
  return (
    <footer className={s.footer} id="contact">
      <div className={s.wrap}>
        <h2 className={s.eyeline}>Contact</h2>
        <a href="mailto:contact@yesicastudio.com">contact@yesicastudio.com<ArrowUpRight aria-hidden /></a>
        <div id="writing">
          <span>© Yesica Kim</span>
          {home && <span>{en ? "Cover: AI-generated app concept" : "커버: AI로 제작한 대회 앱 콘셉트 이미지"}</span>}
          <Link href="/writing">brunch <ArrowUpRight size={15} /></Link>
        </div>
      </div>
    </footer>
  );
}
