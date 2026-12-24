'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import styles from './Header.module.css';
import clsx from 'clsx';

export default function Header() {
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const closeMenus = () => {
    if (isMobileOpen) {
      setIsClosing(true);
      setIsMobileOpen(false);
    }
    setIsAboutOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsAboutOpen(false);
        setIsMobileOpen(false);
        setIsClosing(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="主要導覽">
        <div className={styles.logo}>
          <Link href="/" onClick={closeMenus}>
            <Image
              src="/weblogo.png"
              alt="2025 東海工設週 IDWeek"
              width={120}
              height={40}
              priority
              className={styles.logoImage}
            />
          </Link>
        </div>

        {/* Hamburger Button */}
        <button
          type="button"
          className={clsx(styles.hamburger, isMobileOpen ? styles.active : (isClosing ? styles.closing : ''))}
          onClick={() => {
            if (isMobileOpen) {
              setIsClosing(true);
              setIsMobileOpen(false);
            } else {
              setIsMobileOpen(true);
              setIsClosing(false);
            }
          }}
          aria-label={isMobileOpen ? '關閉選單' : '開啟選單'}
          aria-expanded={isMobileOpen}
          aria-controls="primary-menu"
        >
          <span />
          <span />
        </button>

        {/* Desktop & Mobile Menu */}
        <div id="primary-menu" className={clsx(styles.menuContainer, isMobileOpen && styles.open)}>
          <ul className={styles.menu}>
            <li>
              <Link href="/" onClick={closeMenus}>首頁</Link>
            </li>

            {/* Mobile: Always show. Desktop: Hover or click/keyboard */}
            <li
              className={styles.dropdown}
              onMouseEnter={() => !isMobileOpen && setIsAboutOpen(true)}
              onMouseLeave={() => !isMobileOpen && setIsAboutOpen(false)}
            >
              <button
                type="button"
                className={styles.dropdownTrigger}
                aria-expanded={isAboutOpen || isMobileOpen}
                aria-haspopup="true"
                onClick={() => !isMobileOpen && setIsAboutOpen((prev) => !prev)}
              >
                關於展覽 {!isMobileOpen && <span className={styles.arrow} aria-hidden="true">{isAboutOpen ? '▲' : '▼'}</span>}
              </button>

              <ul className={clsx(styles.dropdownMenu, (isAboutOpen || isMobileOpen) && styles.show)}>
                <li><Link href="/intro/spray" onClick={closeMenus}>噴漆</Link></li>
                <li><Link href="/intro/3dprinting" onClick={closeMenus}>3D列印</Link></li>
              </ul>
            </li>

            <li>
              <Link href="/goods" onClick={closeMenus}>周邊商品</Link>
            </li>
            <li>
              <Link href="/gallery" onClick={closeMenus}>設計師</Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
