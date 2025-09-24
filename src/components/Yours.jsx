import React from 'react';
import styles from '../styles/Section.module.scss';
import YoursImagesScroll from './YoursImagesScroll';
import YoursCard from './YoursCard';

const YoursSection = () => (
  <>
    <section id="yours" className={styles.section}>
    <h1 className={styles.sectionTitle}>Make it
    <div className={styles.card} style={{ background: '#fde7e7' }}>
      <span className={styles.icon}>
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <rect x="10" y="10" width="16" height="16" rx="3" fill="#f44336"/>
          <rect x="14" y="14" width="8" height="8" rx="1.5" fill="#fff"/>
        </svg>
      </span>
      <span className={styles.yoursText}>yours</span>
    </div>
     and take <br/> it with you</h1>
  </section>
  <YoursImagesScroll/>
  <YoursCard/>
  </>
);

export default YoursSection;