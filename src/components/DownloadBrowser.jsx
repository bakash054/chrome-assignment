import React from "react";
import styles from "../styles/DownloadBrowser.module.scss";
import ChromeQrImg from "../assets/chrome-qr.webp";

const DOWNLOAD_CHROME=import.meta.env.VITE_DOWNLOAD_CHROME

const DownloadBrowser = () => (
  <section className={styles.container}>
    <div className={styles.content}>
      <h1 className={styles.title}>
        Take your browser
        <br />
        with you
      </h1>
      <p className={styles.subtitle}>
        Download Chrome on your mobile device or tablet and sign into your
        <br />
        account for the same browser experience, everywhere.
      </p>
      <a
        href={DOWNLOAD_CHROME}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.downloadBtn}
      >
        <span className={styles.downloadIcon}>
          <svg width="24" height="24" fill="none">
            <path
              d="M12 4v12m0 0l-5-5m5 5l5-5"
              stroke="#1976d2"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="4" y="18" width="16" height="2" rx="1" fill="#1976d2" />
          </svg>
        </span>
        Download Chrome
      </a>
    </div>
    <div className={styles.qrBox}>
      <img src={ChromeQrImg} alt="Chrome QR Code" className={styles.qrImg} />
      <div className={styles.qrText}>Get Chrome for your phone</div>
    </div>
  </section>
);

export default DownloadBrowser;
