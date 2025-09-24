import React, { useEffect, useRef } from 'react';
import styles from '../styles/Hero.module.scss';
import { gsap } from 'gsap';
import ChromeLogo  from '../assets/chrome-logo.svg'; // You would add this SVG
import DownloadChrome from './DownloadChrome';
import Updates from './Updates';
import ChromeStickyNavbar from './ChromeStickyNavbar';

function Hero() {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const animatedWordRef = useRef(null);

  useEffect(() => {
    // GSAP animation logic
    const timeline = gsap.timeline({
      repeat: -1, // -1 means infinite repeat
      repeatDelay: 2,
    });

    timeline.fromTo(
      textRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.5, ease: 'power3.out' }
    );

    timeline.to(animatedWordRef.current, {
      delay: 0.5,
      duration: 1.2,
      text: {
        value: 'safe', // Animate the text from 'a' to 'safe'
        speed: 1,
      },
      ease: 'power1.inOut',
    });

    timeline.to(animatedWordRef.current, {
      duration: 0.5,
      scale: 1.1,
      yoyo: true,
      repeat: 1,
      ease: 'power1.inOut',
    });
  }, []);

  return (
    <main className={styles.hero} ref={heroRef}>
      <img src={ChromeLogo} alt="Chrome Logo" />
      <h1 className={styles.title} ref={textRef}>
        The browser <br />
        built to be yours{' '}
      </h1>
    </main>
  );
}

export default Hero;
