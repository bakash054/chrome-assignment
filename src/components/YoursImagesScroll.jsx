import React, { useRef, useEffect, useState } from "react";
// import styles from "../styles/YoursImagesScroll.module.scss";
import styles from "../styles/YoursImagesScroll.module.scss"
import chromeDark from "/src/assets/chrome-dark.png";
import chromeLight from "/src/assets/chrome-light.png";
import arch from "/src/assets/arch.png";

// Use import.meta.env.BASE_URL or direct public URLs for Vite
const images = [chromeDark, chromeLight, arch];

const YoursImagesScroll = () => {
  const containerRef = useRef(null);
  const [visibleIndex, setVisibleIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const scrollY = window.scrollY || window.pageYOffset;

      const top = rect.top + scrollY;
      const height = rect.height;
      const scrollPosition = window.scrollY + windowHeight / 2;
      const progress = Math.min(
        Math.max((scrollPosition - top) / height, 0),
        1
      );

      if (progress < 0.33) setVisibleIndex(0);
      else if (progress < 0.66) setVisibleIndex(1);
      else setVisibleIndex(2);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={styles.scrollImagesContainer} ref={containerRef}>
      {images.map((src, idx) => (
        <img
          key={idx}
          src={src}
          alt={`chrome-yours-${idx}`}
          className={
            styles.image +
            " " +
            (visibleIndex === idx
              ? styles.visible
              : visibleIndex > idx
              ? styles.above
              : styles.below)
          }
        />
      ))}
    </div>
  );
};

export default YoursImagesScroll;