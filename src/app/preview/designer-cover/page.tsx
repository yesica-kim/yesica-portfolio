import type { Metadata } from "next";
import { EditorialHome } from "@/components/portfolio/editorial-home";

export const metadata: Metadata = { title: "김윤예하 · Cover Study", robots: { index: false, follow: false } };
export default function Preview() { return <EditorialHome />; }
