
import React from "react";
import styles from "../styles/Footer.module.scss";

const footerLinks = JSON.parse(import.meta.env.VITE_FOOTER_LINKS.replace(/^'(.*)'$/, '$1'));
const socialIcons = JSON.parse(import.meta.env.VITE_SOCIAL_ICONS.replace(/^'(.*)'$/, '$1'));

const GOOGLE_URL = import.meta.env.VITE_GOOGLE_URL;
const HELP_URL = import.meta.env.VITE_HELP_URL;
const PRIVACY_URL = import.meta.env.VITE_PRIVACY_URL;
const ABOUT_URL = import.meta.env.VITE_ABOUT_URL;
const PRODUCTS_URL = import.meta.env.VITE_PRODUCTS_URL;

const socialSvg = {
  YouTube: (
    <svg width="24" height="24">
      <circle cx="12" cy="12" r="10" fill="#e53935" />
      <polygon points="10,8 16,12 10,16" fill="#fff" />
    </svg>
  ),
  X: (
    <svg width="24" height="24">
      <text x="4" y="18" fontSize="18" fontWeight="bold">
        X
      </text>
    </svg>
  ),
  Facebook: (
    <svg width="24" height="24">
      <rect x="4" y="4" width="16" height="16" rx="4" fill="#1976d2" />
      <text x="9" y="17" fontSize="14" fill="#fff" fontWeight="bold">
        f
      </text>
    </svg>
  ),
  LinkedIn: (
    <svg width="24" height="24">
      <rect x="4" y="4" width="16" height="16" rx="4" fill="#1976d2" />
      <text x="7" y="17" fontSize="14" fill="#fff" fontWeight="bold">
        in
      </text>
    </svg>
  ),
  TikTok: (
    <svg width="24" height="24">
      <circle cx="12" cy="12" r="10" fill="#000" />
      <text x="8" y="17" fontSize="14" fill="#fff" fontWeight="bold">
        t
      </text>
    </svg>
  ),
};

const ChromeFooter = () => (
  <footer className={styles.footer}>
    <div className={styles.socialRow}>
      <span className={styles.followUs}>Follow us</span>
      <div className={styles.socialIcons}>
        {socialIcons.map((icon) => (
          <a
            key={icon.name}
            href={icon.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={icon.name}
          >
            {socialSvg[icon.name]}
          </a>
        ))}
      </div>
    </div>
    <hr className={styles.divider} />
    <div className={styles.linksGrid}>
      {footerLinks.map((group) => (
        <div key={group.title} className={styles.linkColumn}>
          <div className={styles.columnTitle}>{group.title}</div>
          <ul>
            {group.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.url}
                  target={link.external ? "_blank" : "_self"}
                  rel={link.external ? "noopener noreferrer" : undefined}
                >
                  {link.label}
                  {link.external && (
                    <span className={styles.externalIcon}>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <path
                          d="M7 13L13 7M13 7H8M13 7V12"
                          stroke="#757575"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <hr className={styles.divider} />
    <div className={styles.bottomRow}>
      <a
        href={GOOGLE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.googleLogo}
        aria-label="Google"
      >
        Google
      </a>
      <nav className={styles.bottomLinks}>
        <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer">
          Privacy and Terms
        </a>
        <a href={ABOUT_URL} target="_blank" rel="noopener noreferrer">
          About Google
        </a>
        <a href={PRODUCTS_URL} target="_blank" rel="noopener noreferrer">
          Google products
        </a>
      </nav>
      <div className={styles.bottomRight}>
        <a
          href={HELP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.helpIcon}
          aria-label="Help"
        >
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="9" stroke="#757575" strokeWidth="2" />
            <text x="7" y="15" fontSize="12" fill="#757575">
              ?
            </text>
          </svg>
        </a>
        <a
          href={HELP_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#757575", textDecoration: "none" }}
        >
          Help
        </a>
        <span>English - India</span>
      </div>
    </div>
  </footer>
);

export default ChromeFooter;
