import React from 'react';
import styles from '../styles/GoogleBuiltHome.module.scss'

const GOOGLE_AI_URL=import.meta.env.VITE_GOOGLE_AI_URL

const GoogleBuiltHome = () => {
  return (
    <>
      <div className={styles.mainContainer}>
        <div className={styles.contentSection}>
          <div className={styles.leftContent}>
            <span className={styles.subheading}>GOOGLE AI</span>
            <h1 className={styles.heading}>Access AI <br />superpowers while <br />you browse.</h1>
          </div>
          <div className={styles.rightContent}>
            <p className={styles.description}>
              Google is integrating artificial intelligence to make our products more useful. We use AI for features like Search, Google Translate, and more, and we’re innovating new technologies responsibly.
            </p>
            <a href={GOOGLE_AI_URL} className={styles.exploreLink}>Explore Google AI <span>&rarr;</span></a>
          </div>
        </div>

        <section className={styles.animationSection}>
          <div className={styles.aiSvgContainer}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 600">
            <defs>
              <linearGradient id="yellowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{stopColor:'#FBC02D', stopOpacity:1}} />
                <stop offset="100%" style={{stopColor:'#F9A825', stopOpacity:1}} />
              </linearGradient>
              <linearGradient id="redGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{stopColor:'#EA4335', stopOpacity:1}} />
                <stop offset="100%" style={{stopColor:'#E9544A', stopOpacity:1}} />
              </linearGradient>
              <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{stopColor:'#4285F4', stopOpacity:1}} />
                <stop offset="100%" style={{stopColor:'#5395F5', stopOpacity:1}} />
              </linearGradient>
              <linearGradient id="greenGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{stopColor:'#34A853', stopOpacity:1}} />
                <stop offset="100%" style={{stopColor:'#44B863', stopOpacity:1}} />
              </linearGradient>
              <filter id="shadow">
                <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#000" floodOpacity="0.1" />
              </filter>
            </defs>
            <rect x="0" y="0" width="100%" height="100%" fill="#fcebc7" rx="30" ry="30"/>
            <path id="dottedLine" d="M100 350 Q 300 150, 500 350 Q 700 550, 900 350" stroke="#aaa" strokeWidth="2" strokeDasharray="8 8" fill="none" />
                      
            <g clipPath="url(#circle-clip)" transform='translate(750,450)'>
            <circle cx="50" cy="50" r="45" fill="white" />
            <path 
              className={`${styles.logoPiece}, ${styles.bluePiece}`}
              fill="#4285F4" 
              d="M50 50 L50 95 C 25 95, 5 75, 5 50 C 5 25, 25 5, 50 5 Z"
            />
            <path 
              className={`${styles.logoPiece}, ${styles.redPiece}`} 
              fill="#EA4335" 
              d="M50 50 L50 5 C 75 5, 95 25, 95 50 C 95 75, 75 95, 50 95 Z"
            />
            <path 
              className={`${styles.logoPiece}, ${styles.yellowPiece}`} 
              fill="#FBBC04" 
              d="M50 50 L95 50 C 95 75, 75 95, 50 95 C 25 95, 5 75, 5 50 Z"
            />
            <path 
              className={`${styles.logoPiece}, ${styles.greenPiece}`}
              fill="#34A853" 
              d="M50 50 L50 5 C 25 5, 5 25, 5 50 C 5 75, 25 95, 50 95 Z"
            />            
            <path fill="white" d="M50 20 C 65 20, 80 35, 80 50 C 80 65, 65 80, 50 80 C 35 80, 20 65, 20 50 C 20 35, 35 20, 50 20 L50 50 Z"/>
          </g>
            <path id="path1" d="M800 350 a 150 150 0 1 0 0.01 0" stroke="url(#blueGradient)" strokeWidth="25" strokeLinecap="round" fill="none" />
            <path id="path2" d="M800 350 a 150 150 0 1 0 0.01 0" stroke="url(#greenGradient)" strokeWidth="25" strokeLinecap="round" fill="none" />
            <path id="path3" d="M800 350 a 150 150 0 1 0 0.01 0" stroke="url(#yellowGradient)" strokeWidth="25" strokeLinecap="round" fill="none" />
            <path id="path4" d="M800 350 a 150 150 0 1 0 0.01 0" stroke="url(#redGradient)" strokeWidth="25" strokeLinecap="round" fill="none" />
          </svg>
          </div>
        </section>
      </div>
    </>
  );
};

export default GoogleBuiltHome;
