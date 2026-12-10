import { HomePage } from "@/components/home-page";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = { title: "Yesica Portfolio · 2026-12-10 Archive", robots: { index:false } };
export default function PreviousHome() { return <><SiteHeader /><HomePage locale="ko" /><SiteFooter /></>; }
