import React, {  useEffect, useState } from "react";
import { gsap } from "gsap";
import styles from "../styles/YoursCard.module.scss";

import image1 from "/src/assets/image1.png";
import image2 from "/src/assets/image2.png";
import image3 from "/src/assets/image3.png";
import image4 from "/src/assets/image4.png";
import image5 from "/src/assets/image5.png";

const images = [image1, image2, image3, image4, image5];
const YOURS_SIGNIN_URL=import.meta.env.VITE_YOURS_SIGNIN_URL

const YoursCard = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [fillProgress, setFillProgress] = useState([0, 0, 0]);

  useEffect(() => {
    const tl = gsap.timeline({ repeat: -1 }); 

    tl.to({}, {
      duration: 3,
      onUpdate: function () {
        const p = this.progress(); // 0 → 1
        setActiveIndex(0);
        setFillProgress([p * 100, 0, 0]);
        if (p < 0.33) setImageIndex(0);
        else if (p < 0.66) setImageIndex(1);
        else setImageIndex(2);
      }
    });

    tl.to({}, {
      duration: 2,
      onUpdate: function () {
        const p = this.progress();
        setActiveIndex(1);
        setImageIndex(3);
        setFillProgress([100, p * 100, 0]);
      }
    });

    tl.to({}, {
      duration: 2,
      onUpdate: function () {
        const p = this.progress();
        setActiveIndex(2);
        setImageIndex(4);
        setFillProgress([100, 100, p * 100]);
      }
    });
  }, []);

  return (
    <div className={styles.mainContainer}>
      <div className={styles.contentWrapper}>
        <div className={`${styles.card} ${styles.imagesCard}`}>
          {images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              className={`${styles.image} ${imageIndex === idx ? styles.visible : ""}`}
              alt={`Section ${idx}`}
            />
          ))}
        </div>

        <div className={`${styles.card} ${styles.motionCard}`}>
          <div className={styles.motionItem}>
            <div className={styles.fillContainer}>
              <div className={styles.fillBlueBar} style={{ height: `${fillProgress[0]}%` }}></div>
            </div>
            <div className={`${styles.motionText} ${activeIndex === 0 ? styles.active : ""}`}>
              <h2>Customise your Chrome</h2>
              <p>Personalise your web browser with themes, dark mode and more.</p>
            </div>
          </div>

          <div className={styles.motionItem}>
            <div className={styles.fillContainer}>
              <div className={styles.fillBlueBar} style={{ height: `${fillProgress[1]}%` }}></div>
            </div>
            <div className={`${styles.motionText} ${activeIndex === 1 ? styles.active : ""}`}>
              <h2>Browse across devices</h2>
              <p>Sign in to Chrome on any device to access your bookmarks, passwords and more.</p>
            </div>
          </div>

          <div className={styles.motionItem}>
            <div className={styles.fillContainer}>
              <div className={styles.fillBlueBar} style={{ height: `${fillProgress[2]}%` }}></div>
            </div>
            <div className={`${styles.motionText} ${activeIndex === 2 ? styles.active : ""}`}>
              <h2>Save time with autofill</h2>
              <p>Use Chrome to save addresses, passwords and more to quickly autofill.</p>
            </div>
          </div>
          <a
                    href={YOURS_SIGNIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.cardLink}
                  >
                    Sign in to get started ↗
                  </a>
        </div>
      </div>
    </div>
  );
};

export default YoursCard;
