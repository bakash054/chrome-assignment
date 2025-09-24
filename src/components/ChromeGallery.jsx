import React, { useRef, useEffect } from 'react';
import styles from '../styles/ChromeGallery.module.scss';

import img1 from '../assets/chrome-gallery-1.webp';
import img2 from '../assets/chrome-gallery-2.webp';
import img3 from '../assets/chrome-gallery-3.webp';
import img4 from '../assets/chrome-gallery-4.webp';
import img5 from '../assets/chrome-gallery-5.webp';

const images = [img1, img2, img3, img4, img5];

const ChromeGallery = () => {
  const galleryRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const gallery = galleryRef.current;
      if (!gallery) return;
      const rect = gallery.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      if (rect.top < windowHeight && rect.bottom > 0) {
        const scrollProgress = Math.min(
          Math.max((windowHeight - rect.top) / (rect.height + windowHeight), 0),
          1
        );
        gallery.style.transform = `translateX(-${scrollProgress * (gallery.scrollWidth - window.innerWidth)}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={styles.galleryWrapper}>
      <div className={styles.gallery} ref={galleryRef}>
        {images.map((src, idx) => (
          <div className={styles.imageContainer} key={idx}>
            <img src={src} alt={`Chrome view ${idx + 1}`} className={styles.galleryImg} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChromeGallery;