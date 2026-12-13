import { ArrowUp, ArrowUpRight } from "lucide-react";
import s from "./editorial.module.css";

const email = "contact@yesicastudio.com";

export function EditorialFooter({ en = false }: { en?: boolean }) {
  return (
    <footer className={s.footer} id="contact">
      <div className={s.wrap}>
        <h2 className={s.eyeline}>Contact</h2>
        <div className={s.reach}>
          <a href={"mailto:" + email} className={s.email}>{email}</a>
          <a href={"mailto:" + email} className={s.send}>
            {en ? "Get in touch" : "이메일 보내기"} <ArrowUpRight size={19} />
          </a>
        </div>
        <div className={s.byline}>
          <span>© Yesica Kim</span>
          <a href="#top">{en ? "Back to top" : "맨 위로"} <ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  );
}
