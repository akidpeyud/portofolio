import { useEffect, useState } from 'react';
import { motion, useScroll } from 'motion/react';
import { scrollToSection } from '../lib/scrollToSection';
import styles from './LevelNav.module.css';

const ALL_NAV_ITEMS = [
  { levelId: 'planet-asal', label: 'Tentang', href: '#planet-asal' },
  { levelId: 'sabuk-asteroid', label: 'Karya', href: '#sabuk-asteroid' },
  { levelId: 'galeri-magang', label: 'Magang', href: '#galeri-magang' },
  { levelId: 'sertifikasi', label: 'Sertifikasi', href: '#sertifikasi' },
  {
    levelId: 'stasiun-luar-angkasa',
    label: 'Layanan',
    href: '#stasiun-luar-angkasa',
  },
  {
    levelId: 'satelit-komunikasi',
    label: 'Kontak',
    href: '#satelit-komunikasi',
  },
];

function PixelRocketIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`${styles.rocketIcon} pixelated`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="7" y="1" width="2" height="2" fill="#FFD166" />
      <rect x="6" y="3" width="4" height="2" fill="#F4FAFF" />
      <rect x="5" y="5" width="6" height="6" fill="#F4FAFF" />
      <rect x="7" y="6" width="2" height="3" fill="#83D7EA" />
      <rect x="3" y="9" width="2" height="3" fill="#4688BD" />
      <rect x="11" y="9" width="2" height="3" fill="#4688BD" />
      <rect x="6" y="11" width="4" height="2" fill="#304B8E" />
      <rect x="7" y="13" width="2" height="2" fill="#FFD166" />
    </svg>
  );
}

export function LevelNav({ levels = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLevelId, setActiveLevelId] = useState(
    levels[0]?.id ?? 'stasiun-peluncuran'
  );
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const ids = levels.map((level) => level.id);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveLevelId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -35% 0px',
        threshold: [0.15, 0.4, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [levels]);

  const visibleIds = new Set(levels.map((level) => level.id));
  const navItems = ALL_NAV_ITEMS.filter((item) => visibleIds.has(item.levelId));

  const handleLinkClick = (href, event) => {
    scrollToSection(href, event);
    setIsOpen(false);
  };

  return (
    <nav className={styles.nav} aria-label="Navigasi HUD pesawat luar angkasa">
      <div className={styles.hudFrame}>
        <a
          href="#stasiun-peluncuran"
          className={styles.brand}
          onClick={(event) => handleLinkClick('#stasiun-peluncuran', event)}
        >
          <PixelRocketIcon />
          <span>AKID</span>
        </a>

        <button
          type="button"
          className={styles.hamburger}
          aria-expanded={isOpen}
          aria-controls="primary-nav-list"
          aria-label={isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className={styles.bar} />
          <span className={styles.bar} />
          <span className={styles.bar} />
        </button>

        <ul
          id="primary-nav-list"
          className={`${styles.list} ${isOpen ? styles.listOpen : ''}`}
        >
          {navItems.map((item) => {
            const isActive = activeLevelId === item.levelId;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`${styles.link} ${isActive ? styles.linkActive : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(event) => handleLinkClick(item.href, event)}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Bar progres bahan bakar mengikuti posisi scroll */}
      <div className={styles.fuelTrack} aria-hidden="true">
        <motion.div
          className={styles.fuelFill}
          style={{ scaleX: scrollYProgress }}
        />
      </div>
    </nav>
  );
}
