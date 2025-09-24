import styles from "../styles/Section.module.scss";
import SafeCard from "./SafeCard";

import safe1 from "../assets/safe1.png";
import safe1a from "../assets/safe1a.png";
import safe2 from "../assets/safe2.png";
import safe2a from "../assets/safe2a.png";
import safe3 from "../assets/safe3.png";
import safe3a from "../assets/safe3a.png";
import safe4 from "../assets/safe4.png";
import safe4a from "../assets/safe4a.png";

const SafeSection = () => (
  <>
    <section id="safe" className={styles.section}>
      <h1 className={styles.sectionTitle}>
        Stay
        <div className={styles.card} style={{ background: "#e3eefd" }}>
          <span className={styles.icon}>
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <path
                d="M18 7l10 5v6c0 7-5 12-10 12s-10-5-10-12V12l10-5z"
                fill="#1976d2"
              />
              <circle cx="18" cy="18" r="4" fill="#fff" />
              <path
                d="M18 16v2l1 1"
                stroke="#1976d2"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className={styles.safeText}>safe</span>
        </div>
         <br />
        while you browse
      </h1>
    </section>
    <div className={styles.grid}>
      <div className={styles.cardGrid}>
        <div>
          <SafeCard
            frontImg={safe1}
            backImg={safe1a}
            bgColor="#1e66ff"
          />
        </div>
        <div>
          <SafeCard
            frontImg={safe2}
            backImg={safe2a}
            bgColor="#f1f6ff"
          />
        </div>
        <div>
          <SafeCard
            frontImg={safe3}
            backImg={safe3a}
            bgColor="#fff"
          />
        </div>
        <div>
          <SafeCard
            frontImg={safe4}
            backImg={safe4a}
            bgColor="#143e9b"
          />
        </div>
      </div>
    </div>
  </>
);

export default SafeSection;
