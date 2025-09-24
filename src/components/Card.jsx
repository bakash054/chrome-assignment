import React, { useState } from "react";
import styles from "../styles/Card.module.scss";

const Card = ({
  bgColor = "#fff",
  img1,
  img2,
  forceSecond = false
}) => {
  const [showSecond, setShowSecond] = useState(false);

  const handleClick = () => {
    if (forceSecond) {
      setShowSecond(true);
    } else {
      setShowSecond(prev => !prev);
    }
  };

  return (
    <div
      className={styles.card}
      style={{ backgroundColor: bgColor }}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') handleClick(); }}
    >
      <div className={styles.content}>
        <div >
          <img
            src={showSecond ? img2 : img1}
            className={styles.mainImage}
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
};

export default Card;
