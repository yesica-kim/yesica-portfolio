"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Globe2, Menu, X } from "lucide-react";
import { projects } from "@/data/projects";
import s from "./editorial.module.css";

export function EditorialNav({ en = false }: { en?: boolean }) {
  const home = en ? "/en" : "/";
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const works = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [menu, setMenu] = useState(false);

  function close() {
    setExpanded(false);
    setMenu(false);
  }

  useEffect(() => {
    function outside(event: Event) {
      if (!bar.current?.contains(event.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);

  return (
    <header className={s.bar} ref={bar} onClick={(event) => {
      if ((event.target as Element).closest("a")) close();
    }} onKeyDown={(event) => {
      if (event.key !== "Escape") return;
      if (expanded) {
        setExpanded(false);
        works.current?.focus();
      } else if (menu) {
        close();
        toggle.current?.focus();
      }
    }}>
      <div className={s.wrap}>
        <Link className={s.brand} href={home}><i aria-hidden />Yesica Kim</Link>
        <button className={s.toggle} ref={toggle} aria-label={en ? "Menu" : "메뉴"} aria-expanded={menu}
          aria-controls="portfolio-nav" onClick={() => menu ? close() : setMenu(true)}>
          {menu ? <X /> : <Menu />}
        </button>
        <nav id="portfolio-nav" aria-label={en ? "Portfolio" : "포트폴리오"} data-open={menu}>
          <div className={s.workMenu}>
            <button ref={works} aria-expanded={expanded} aria-controls="work-links"
              onClick={() => setExpanded(!expanded)}>Works <ChevronDown size={15} /></button>
            <div hidden={!expanded} id="work-links">
              <Link href="/projects">Portfolio <ArrowUpRight size={16} /></Link>
              {projects.map((p) => <Link key={p.slug} href={"/projects/" + p.slug}>
                {en ? p.titleEn : p.title}
              </Link>)}
            </div>
          </div>
          <Link href={home + "#about"}>About</Link>
          <Link href={home + "#experience"}>Experience</Link>
          <Link href="/writing">brunch</Link>
        </nav>
        <Link className={s.language} href={en ? "/" : "/en"} hrefLang={en ? "ko" : "en"}>
          <Globe2 size={16} />{en ? "KO" : "EN"}
        </Link>
        <a className={s.contactLink} href="#contact">Contact <ArrowUpRight size={16} /></a>
      </div>
    </header>
  );
}
