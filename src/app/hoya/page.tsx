import type { Metadata } from "next";
import Image from "next/image";
import styles from "./page.module.css";
import releases from "../../../public/hoya/app/mobile-releases.json";

export const metadata: Metadata = {
  title: "HOYA 웹 및 다운로드 · Yesica Studio",
  description: "브라우저에서 HOYA를 열거나 모바일 앱을 설치하고 업데이트하세요.",
  icons: { icon: "/hoya-assets/icon.png" },
};

export default function HoyaDownload() {
  return (
    <main className={styles.page}>
      <article className={styles.card}>
        <header className={styles.hero}>
          <Image className={styles.icon} src="/hoya-assets/icon.png" alt="" width={88} height={88} priority />
          <h1>HOYA</h1>
          <p>둘만의 메시지와 추억을 담는 커플 앱</p>
        </header>
        <section className={styles.download}>
          <h2>웹에서 사용하기</h2>
          <p>Mac과 PC에서도 같은 계정으로 둘의 메시지와 추억을 확인하세요.</p>
          <a className={styles.primary} href="/hoya/app">HOYA 웹 열기 <span aria-hidden="true">→</span></a>
        </section>
        <section className={styles.download}>
          <h2>Android 다운로드</h2>
          <p>처음이라면 초대받은 Google 계정으로 테스트에 참여해 주세요.</p>
          <a className={styles.primary} href="https://play.google.com/apps/internaltest/4701672437952458159">테스트 참여하고 설치하기 <span aria-hidden="true">↗</span></a>
          <a className={styles.secondary} href="https://play.google.com/store/apps/details?id=com.yesicastudio.hoya">Google Play에서 업데이트 <span aria-hidden="true">↗</span></a>
          <a className={styles.secondary} href="https://yesica-mini-macmini.tail91e824.ts.net/HOYA.apk">Android 설치 파일 직접 받기 · 빌드 {releases.apk.build} <span aria-hidden="true">↓</span></a>
          <details><summary>설치 또는 업데이트 버튼이 안 보여요</summary>
            <p>테스트에 참여한 계정과 Play 스토어 오른쪽 위의 계정이 같은지 확인해 주세요. 최신 버전을 사용 중이면 ‘열기’가 표시돼요.</p>
          </details>
          <details><summary>iPhone에서 설치하려면?</summary>
            <p>HOYA는 TestFlight 초대로 제공돼요. 초대 이메일을 받은 iPhone에서 ‘View in TestFlight’를 누르고, 이후 업데이트는 TestFlight에서 확인해 주세요.</p>
          </details>
        </section>
        <footer>Yesica Studio</footer>
      </article>
    </main>
  );
}
