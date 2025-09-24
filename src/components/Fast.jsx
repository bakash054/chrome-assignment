import React from 'react';
import styles from '../styles/Section.module.scss';

const FastSection = () => (
  <section id="fast" className={styles.section}>
    <h1 className={styles.sectionTitle}>The 
    <div className={styles.card} style={{ background: '#d7eedc' }}>
      <span className={styles.icon}>
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path d="M18 6a12 12 0 1 1-12 12" stroke="#388e3c" strokeWidth="3" fill="none"/>
          <path d="M18 6v12l8 8" stroke="#388e3c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </span>
      <span className={styles.fastText}>fast</span>
    </div>
    fast way to do<br />things online</h1>
  </section>
);

export default FastSection;