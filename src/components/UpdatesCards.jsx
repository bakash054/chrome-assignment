import React from "react";
import styles from "../styles/UpdatesCards.module.scss";
import chromeAvailable from '../assets/chrome-available.png'

const UPDATES_LEARN_URL=import.meta.env.VITE_UPDATES_LEARN_URL
const UPDATEs_LEARN_NEW_URL=import.meta.env.VITE_UPDATES_LEARN_NEW_URL
const UpdatesCards = () => (
  <div className={styles.cardsWrapper}>
    <div className={styles.card + " " + styles.blueCard}>
      <div className={styles.cardContent}>
        <div className={styles.cardLabel}>UPDATES</div>
        <div className={styles.cardTitle}>Automatic updates</div>
        <div className={styles.cardDesc}>
          There’s a new Chrome release every four weeks, making it easy to have the newest features and a faster, safer web browser.
        </div>
        <a
          href={UPDATES_LEARN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cardLink}
        >
          Learn about automatic updates
        </a>
      </div>
      <img
        className={styles.cardImg}
        src={chromeAvailable}
        alt="New Chrome available"
      />
    </div>
    <div className={styles.card + " " + styles.yellowCard}>
      <div className={styles.cardContent}>
        <div className={styles.cardLabel}>LATEST</div>
        <div className={styles.cardTitle}>New from Chrome</div>
        <div className={styles.cardDesc}>
          Chrome regularly updates with tools and features that make it faster and easier to use.
        </div>
        <a
          href={UPDATEs_LEARN_NEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cardLink}
        >
          Learn what’s new on Chrome&nbsp;
          <span className={styles.arrowIcon}>↗</span>
        </a>
      </div>
      <img
        className={styles.chromeLogo}
        src="https://www.google.com/chrome/static/images/chrome-logo-m100.svg"
        alt="Chrome logo"
      />
    </div>
  </div>
);

export default UpdatesCards;