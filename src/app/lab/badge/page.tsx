import type { Metadata } from "next";
import { profiles, visitorUrl } from "@/lib/mock-profile";
import { generalSans } from "@/fonts/general-sans";
import { BadgeScene } from "@/components/badge/badge-scene";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Lab · Crachá interativo",
  robots: { index: false, follow: false },
};

const SLUG = "tiago";

export default function BadgeLabPage() {
  const profile = profiles[SLUG];

  return (
    <div className={`${generalSans.variable} ${styles.root}`}>
      {/* Cor do overscroll só nesta rota */}
      <style>{`html,body{background-color:#05080F}`}</style>
      <div className={styles.bg} aria-hidden="true" />

      <main className={styles.hero}>
        <BadgeScene
          name={profile.name}
          role={profile.role}
          company={profile.company}
          companyLogo={profile.companyLogo}
          avatar={profile.avatar}
          qrUrl={visitorUrl(SLUG)}
        />
      </main>

      <section className={styles.notes}>
        <h2>Lab · crachá interativo</h2>
        <ul>
          <li>Arraste o crachá para os lados: ele gira em torno do mosquetão e volta com mola.</li>
          <li>Role a página: o crachá oscila conforme a velocidade do scroll.</li>
          <li>Toque no crachá ou no chip &ldquo;Ver QR&rdquo; para virar.</li>
        </ul>
      </section>
    </div>
  );
}
