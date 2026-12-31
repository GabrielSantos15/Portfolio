"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { FaMoon, FaCircle, FaBars, FaXmark } from "react-icons/fa6";
import { useTheme } from "next-themes";
import styles from "./Header.module.css";
import Link from "next/link";

const subscribeToNothing = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function Header({
  initialTransparent = false,
}: {
  initialTransparent?: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);

  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribeToNothing,
    getClientSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    const onScroll = () => {
      document.body.classList.toggle("scrolled", window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      if (current < 50) {
        setVisible(true);
      } else if (current < lastScroll) {
        setVisible(true);
      } else {
        setVisible(false);
      }
      setLastScroll(current);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [lastScroll]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`
    ${styles.siteHeader} 
    ${visible ? styles.show : styles.hide} 
    ${menuOpen ? styles.open : ""} 
    ${initialTransparent ? styles.initialTransparent : ""}
  `}
    >
      <Link href="/" onClick={closeMenu} aria-label="Ir para o início">
        <figure className={styles.logo}>
          <svg
            className={styles.logoImage}
            viewBox="0 0 364 180"
            color="#FFFFFF"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <linearGradient
                id="logoRed"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop offset="0" stopColor="#F01414" />
                <stop offset="1" stopColor="#A80606" />
              </linearGradient>
            </defs>
            <g transform="translate(14 0) skewX(-8)">
              <path
                className={styles.logoG}
                fill="currentColor"
                d="M50 20H170V50H50V130H140V104H100V76H170V130Q170 160 140 160H50Q20 160 20 130V50Q20 20 50 20Z"
              />
              <path
                fill="url(#logoRed)"
                d="M222 20H312L342 50H222V76H312Q342 76 342 106V130Q342 160 312 160H192V130H312V104H222Q192 104 192 74V50Q192 20 222 20Z"
              />
            </g>
          </svg>
        </figure>
      </Link>

      <div className={menuOpen ? styles.overlay : ""} onClick={closeMenu}>
        <div className={styles.menu} onClick={(e) => e.stopPropagation()}>
          <nav className={styles.nav}>
            <Link href="/" onClick={closeMenu}>
              Início
            </Link>
            <a href="#AboutSection" onClick={closeMenu}>
              Sobre
            </a>
            <a href="#projetosSection" onClick={closeMenu}>
              Projetos
            </a>
            <a href="#ExperiênciaSection" onClick={closeMenu}>
              Experiência
            </a>
            <a href="#FormaçãoSection" onClick={closeMenu}>
              Formação
            </a>
            <a href="#contactSection" onClick={closeMenu}>
              Contato
            </a>

            <button
              onClick={toggleTheme}
              className={`${styles.themeToggle} ${styles.mobileThemeBtn}`}
              aria-label="Alternar tema"
            >
              {mounted && (theme === "dark" ? <FaCircle /> : <FaMoon />)}
            </button>
          </nav>
        </div>
      </div>

      <div className={styles.headerActions}>
        <button
          onClick={toggleTheme}
          className={`${styles.themeToggle} ${styles.desktopThemeBtn}`}
          aria-label="Alternar tema"
        >
          {mounted && (theme === "dark" ? <FaCircle /> : <FaMoon />)}
        </button>

        <button
          className={styles.menuToggle}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Menu"
        >
          {menuOpen ? <FaXmark /> : <FaBars />}
        </button>
      </div>
    </header >
  );
}