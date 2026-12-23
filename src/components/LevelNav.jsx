import { useState } from 'react';
import styles from './LevelNav.module.css';

const ALL_NAV_ITEMS = [
  { levelId: 'planet-asal', label: 'Tentang', href: '#planet-asal' },
  { levelId: 'sabuk-asteroid', label: 'Karya', href: '#sabuk-asteroid' },
  {
    levelId: 'stasiun-luar-angkasa',
    label: 'Layanan',
    href: '#stasiun-luar-angkasa',
  },
  { levelId: 'satelit-komunikasi', label: 'Kontak', href: '#satelit-komunikasi' },
];

export function LevelNav({ levels = [] }) {
  const [isOpen, setIsOpen] = useState(false);

  const visibleIds = new Set(levels.map((level) => level.id));
  const navItems = ALL_NAV_ITEMS.filter((item) => visibleIds.has(item.levelId));

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className={styles.nav} aria-label="Navigasi utama">
      <div className={styles.inner}>
        <a
          href="#stasiun-peluncuran"
          className={styles.brand}
          onClick={handleLinkClick}
        >
          AKID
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
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={styles.link}
                onClick={handleLinkClick}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
