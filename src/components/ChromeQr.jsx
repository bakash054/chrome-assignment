import React, { useState } from 'react';
import styles from '../Styles/ChromeQr.module.scss';
import ChromeQrImg from '../assets/chrome-qr.webp'; // Place your QR image here

const ChromeQr = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className={`${styles.qrSticky} ${open ? styles.open : ''}`}>
      <button
        className={styles.qrToggle}
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close QR card' : 'Open QR card'}
      >
        {open ? (
          <span className={styles.arrow}>&#8592;</span>
        ) : (
          <span className={styles.arrow}>&#8594;</span>
        )}
      </button>
      {open && (
        <div className={styles.qrCard}>
          <img src={ChromeQrImg} alt="Chrome QR Code" className={styles.qrImg} />
          <div className={styles.qrText}>Get Chrome for your phone</div>
        </div>
      )}
    </div>
  );
};

export default ChromeQr;