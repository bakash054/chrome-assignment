import styles from '../styles/Header.module.scss';
import GoogleLogo from '../assets/chrome-logo.svg';

const EXTENSION_URL = import.meta.env.VITE_HEADER_EXTENSIONS_URL

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <div className={styles.logoContainer}>
          <img src={GoogleLogo} alt="Google Logo" className={styles.logoImg}/>
          <span className={styles.logoText}>Chrome</span>
        </div>
        <nav className={styles.navLinks}>
          <a href="/safety">Safety</a>
          <a href="/by-google">By Google</a>
          <a
            href={EXTENSION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.extensionLink}
          >
            Extension&nbsp;
            <span className={styles.upArrow}>&#8599;</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;