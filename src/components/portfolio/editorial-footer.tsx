import { ArrowUp, ArrowUpRight } from "lucide-react";
import { contactEmail, contactMailto } from "@/data/profile";
import s from "./editorial.module.css";

export function EditorialFooter({ en = false }: { en?: boolean }) {
  return (
    <footer className={s.footer} id="contact">
      <div className={s.wrap}>
        <h2 className={s.eyeline}>Contact</h2>
        <div className={s.reach}>
          <a href={contactMailto} className={s.email}>{contactEmail}</a>
          <a href={contactMailto} className={s.send}>
            {en ? "Get in touch" : "이메일 보내기"} <ArrowUpRight size={19} />
          </a>
        </div>
        <div className={s.byline}>
          <span>© Yesica Kim</span>
          <a href="https://brunch.co.kr/@danbari1226" target="_blank" rel="noopener noreferrer">
            Writing <ArrowUpRight size={16} aria-hidden />
          </a>
          <a href="#top">{en ? "Back to top" : "맨 위로"} <ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  );
}
