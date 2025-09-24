import React, { useState } from "react";
import styles from "../styles/SafeCard.module.scss";

const SafeCard = ({ frontImg, backImg, bgColor = "#fff", text, linkText }) => {
  const [flipped, setFlipped] = useState(false);

  const handleToggle = () => {
    setFlipped((p) => !p);
  };

  return (
    <div
      className={styles.card}
      style={{ backgroundColor: bgColor }}
      onClick={handleToggle}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" ? handleToggle() : null)}
    >
      <div className={styles.inner}>
        <img
          src={flipped ? backImg : frontImg}
          alt="safe"
          className={styles.safeImage}
          draggable={false}
        />

        <div className={styles.body}>
          <p className={styles.desc}>{text}</p>
          {linkText && (
            <a
              href="#"
              className={styles.link}
              onClick={(e) => e.stopPropagation()}
            >
              {linkText} ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default SafeCard;
