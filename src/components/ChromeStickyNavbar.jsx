// import React, { useEffect, useRef, useState } from 'react';
// import styles from '../styles/ChromeStickyNavbar.module.scss';

// const NAV_LINKS = [
//   { label: 'Updates', href: '#updates' },
//   { label: 'Yours', href: '#yours' },
//   { label: 'Safe', href: '#safe' },
//   { label: 'Fast', href: '#fast' },
//   { label: 'By Google', href: '#by-google' },
// ];

// const ChromeStickyNavbar = () => {
//   const [visible, setVisible] = useState(false);  
//   const [fixed, setFixed] = useState(false);
//   const triggerRef = useRef(null);

//   useEffect(() => {
//     const handleScroll = () => {
//       if (!triggerRef.current) return;
//       const triggerRect = triggerRef.current.getBoundingClientRect();
//       setFixed(triggerRect.bottom <= 0);
//       setVisible(triggerRect.bottom <= 0);
//     };
//     window.addEventListener('scroll', handleScroll, { passive: true });
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   return (
//     <>
//       {/* Place this div just above your DownloadChrome button */}
//       <div ref={triggerRef}></div>
//       {visible && (
//         <nav className={`${styles.navbar} ${fixed ? styles.fixed : ''}`}>
//         <ul className={styles.navLinks}>
//           {NAV_LINKS.map((link, idx) => (
//             <li key={link.label}>
//               <a
//                 href={link.href}
//                 className={idx === 0 ? styles.active : ''}
//               >
//                 {link.label}
//               </a>
//             </li>
//           ))}
//           <li>
//             <a
//               href="https://www.google.com/chrome/"
//               target="_blank"
//               rel="noopener noreferrer"
//               className={styles.downloadBtn}
//             >
//               <span className={styles.downloadIcon}>⬇️</span> Download
//             </a>
//           </li>
//         </ul>
//       </nav>
//       )}
//     </>
//   );
// };

// export default ChromeStickyNavbar;


import React, { useEffect, useRef, useState } from 'react';
import styles from '../styles/ChromeStickyNavbar.module.scss';

const NAV_LINKS = [
  { label: 'Updates', href: '#updates' },
  { label: 'Yours', href: '#yours' },
  { label: 'Safe', href: '#safe' },
  { label: 'Fast', href: '#fast' },
  { label: 'By Google', href: '#by-google' },
];

const ChromeStickyNavbar = () => {
  const [visible, setVisible] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const triggerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!triggerRef.current) return;
      const triggerRect = triggerRef.current.getBoundingClientRect();
      setVisible(triggerRect.bottom <= 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (idx, href) => {
    setActiveIdx(idx);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <div ref={triggerRef}></div>
      {visible && (
        <nav className={`${styles.navbar} ${styles.fixed}`}>
          <ul className={styles.navLinks}>
            {NAV_LINKS.map((link, idx) => (
              <li key={link.label}>
                <button
                  type="button"
                  className={activeIdx === idx ? styles.active : styles.navBtn}
                  onClick={() => handleNavClick(idx, link.href)}
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <a
                href="https://www.google.com/chrome/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.downloadBtn}
              >
                <span className={styles.downloadIcon}>⬇️</span> Download
              </a>
            </li>
          </ul>
        </nav>
      )}
    </>
  );
};

export default ChromeStickyNavbar;