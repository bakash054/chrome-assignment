import styles from '../styles/Section.module.scss';
import GoogleBuiltHome from './GoogleBuiltHome';
import CardsSection from './CardsSection';

const ByGoogleSection = () => (
  <>
    <section id="by-google" className={styles.section}>
    <h1 className={styles.sectionTitle}>The browser
    <div className={styles.card} style={{ background: '#fff7e3' }}>
      <span className={styles.icon}>
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <g>
            <rect x="10" y="10" width="16" height="16" rx="8" fill="#ff9800"/>
            <path d="M18 14l2 2-4 4 2 2" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
          </g>
        </svg>
      </span>
      <span className={styles.builtText}>built</span>
    </div>
    <br /> by Google</h1>
  </section>
  <GoogleBuiltHome/>
  <CardsSection/>
  </>
);

export default ByGoogleSection;