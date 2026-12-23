import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import roketHijauBolong from '../assets/roket/roket-hijau-bolong.png';
import roketUnguBolong from '../assets/roket/roket-ungu-bolong.png';
import styles from './PlanetGallery.module.css';

// Variasi arah miring, posisi naik-turun, dan warna roket agar tidak kaku
const ROCKET_PRESETS = [
  { frame: roketHijauBolong, tilt: -5, offsetY: 0, sway: 6, duration: 3.4 },
  { frame: roketUnguBolong, tilt: 6, offsetY: 22, sway: -7, duration: 3.9 },
  { frame: roketHijauBolong, tilt: 4, offsetY: 8, sway: 8, duration: 3.2 },
  { frame: roketUnguBolong, tilt: -7, offsetY: 28, sway: -6, duration: 4.1 },
  { frame: roketHijauBolong, tilt: -3, offsetY: 14, sway: 7, duration: 3.6 },
  { frame: roketUnguBolong, tilt: 5, offsetY: 4, sway: -8, duration: 3.7 },
];

export function PlanetGallery({ items, onModalOpenChange }) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedItem, setSelectedItem] = useState(null);

  const handleOpen = (item) => {
    setSelectedItem(item);
    onModalOpenChange?.(true);
  };

  const handleClose = () => {
    setSelectedItem(null);
    onModalOpenChange?.(false);
  };

  useEffect(() => {
    if (!selectedItem) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    const sectionEl = document.getElementById('galeri-magang');
    let observer;
    if (sectionEl) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0] && !entries[0].isIntersecting) {
            handleClose();
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(sectionEl);
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      observer?.disconnect();
    };
  });

  return (
    <>
      <div className={styles.row} aria-label="Galeri dokumentasi magang">
        {items.map((item, idx) => {
          const preset = ROCKET_PRESETS[idx % ROCKET_PRESETS.length];
          return (
            <motion.button
              key={item.id}
              type="button"
              className={styles.node}
              style={{
                '--tilt': `${preset.tilt}deg`,
                marginTop: `${preset.offsetY}px`,
              }}
              onClick={() => handleOpen(item)}
              aria-label={`Lihat foto ${item.title || idx + 1}`}
              animate={
                shouldReduceMotion
                  ? { y: 0, rotate: preset.tilt }
                  : {
                      y: [0, preset.sway, 0],
                      rotate: [
                        preset.tilt - 2,
                        preset.tilt + 2,
                        preset.tilt - 2,
                      ],
                    }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: preset.duration,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: idx * 0.15,
                    }
              }
            >
              <div className={styles.rocketWrap}>
                {/* Area foto di belakang jendela transparan bingkai roket */}
                <div className={styles.photoWindow}>
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt || item.title}
                      className={styles.pinImg}
                    />
                  ) : null}
                </div>

                {/* Bingkai box + roket pixel di depan */}
                <img
                  src={preset.frame}
                  alt=""
                  className={`${styles.rocketFrame} pixelated`}
                  aria-hidden="true"
                />
              </div>
            </motion.button>
          );
        })}
      </div>

      {selectedItem && (
        <div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          onClick={handleClose}
        >
          <motion.div
            className={styles.modal}
            onClick={(event) => event.stopPropagation()}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            <div className={styles.modalHeader}>
              <h3 id="gallery-modal-title" className={styles.modalTitle}>
                {selectedItem.title}
              </h3>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={handleClose}
                aria-label="Tutup foto"
              >
                X
              </button>
            </div>

            <div className={styles.modalStage}>
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.imageAlt || selectedItem.title}
                className={styles.modalImg}
              />
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
