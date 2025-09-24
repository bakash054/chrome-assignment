import React from 'react';
import styles from '../styles/DownloadChrome.module.scss';

const CHROME_DOWNLOAD_URL =import.meta.env.VITE_CHROME_DOWNLOAD_URL
const CHROME_LEARN_MORE_URL=import.meta.env.VITE_CHROME_LEARN_MORE_URL
const CHROME_TERMS_URL=import.meta.env.VITE_CHROME_TERMS_URL
const CHROME_SERVICE_URL=import.meta.env.VITE_CHROME_SERVICE_URL

function DownloadChrome() {
  return (
    <section className={styles.downloadSection}>
      <a
        href={CHROME_DOWNLOAD_URL}
        className={styles.downloadButton}
        download
      >
        <span className={styles.downloadIcon}>⬇️</span>
        Download Chrome
      </a>
      <h2 className={styles.updateTitle}>I want to update Chrome</h2>
      <div className={styles.osInfo}>For Windows 11/10 64-bit</div>
      <div className={styles.checkboxRow}>
        <input type="checkbox" id="usageStats" defaultChecked />
        <label htmlFor="usageStats">
          Help make Google Chrome better by automatically sending usage statistics and crash reports to Google.{' '}
          <a href={CHROME_LEARN_MORE_URL} target="_blank" rel="noopener noreferrer">
            Learn more
          </a>
        </label>
      </div>
      <div className={styles.terms}>
        By downloading Chrome, you agree to the{' '}
        <a href={CHROME_TERMS_URL} target="_blank" rel="noopener noreferrer">
          Google Terms of Service
        </a>{' '}
        and{' '}
        <a href={CHROME_SERVICE_URL} target="_blank" rel="noopener noreferrer">
          Chrome and ChromeOS Additional Terms of Service
        </a>
      </div>
    </section>
  );
}

export default DownloadChrome;