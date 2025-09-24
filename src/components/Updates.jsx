import React from 'react';
import styles from '../styles/Section.module.scss';
import UpdatesCards from './UpdatesCards';

const UpdatesSection = () => (
  <>
  <section id="updates" className={styles.section}>
    <h1 className={styles.sectionTitle}>Discover the latest<br />
    <div className={styles.card} style={{ background: '#e3eefd' }}>
      <span className={styles.icon}>
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="18" r="16" stroke="#1976d2" strokeWidth="3"/>
          <path d="M18 9v9l5 5" stroke="#1976d2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </span>
      <span className={styles.updatesText}>updates</span>
    </div>
    from Chrome</h1>
  </section>
  <UpdatesCards/>
  </>
);

export default UpdatesSection;