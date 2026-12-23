import { useEffect, useRef, useState } from 'react';
import styles from './JemuranGallery.module.css';

// Variasi planet, panjang tali, offset tinggi, durasi (3-5s), delay, dan orbit tiap item
const ITEM_PRESETS = [
  { planet: '/jemuran/planet-01.png', ropeH: 24, offsetY: 0, dur: '3.4s', delay: '-0.3s', orbitDur: '9s', rx: 10, ry: 7, tilt: -10 },
  { planet: '/jemuran/planet-02.png', ropeH: 38, offsetY: 16, dur: '4.1s', delay: '-1.5s', orbitDur: '11s', rx: 12, ry: 6, tilt: 8 },
  { planet: '/jemuran/planet-03.png', ropeH: 28, offsetY: 6, dur: '3.7s', delay: '-0.8s', orbitDur: '10s', rx: 9, ry: 8, tilt: -6 },
  { planet: '/jemuran/planet-04.png', ropeH: 42, offsetY: 20, dur: '4.6s', delay: '-2.2s', orbitDur: '12s', rx: 11, ry: 7, tilt: 11 },
  { planet: '/jemuran/planet-05.png', ropeH: 36, offsetY: 12, dur: '3.9s', delay: '-1.1s', orbitDur: '10.5s', rx: 10, ry: 6, tilt: 7 },
  { planet: '/jemuran/planet-06.png', ropeH: 22, offsetY: 2, dur: '4.8s', delay: '-2.7s', orbitDur: '9.5s', rx: 12, ry: 8, tilt: -9 },
  { planet: '/jemuran/planet-07.png', ropeH: 40, offsetY: 18, dur: '3.2s', delay: '-0.5s', orbitDur: '11.5s', rx: 9, ry: 7, tilt: 10 },
  { planet: '/jemuran/planet-08.png', ropeH: 30, offsetY: 8, dur: '4.3s', delay: '-1.9s', orbitDur: '10.2s', rx: 11, ry: 6, tilt: -8 },
];

function HangingPlanetItem({ item, index, onOpen }) {
  const [imgError, setImgError] = useState(false);
  const preset = ITEM_PRESETS[index % ITEM_PRESETS.length];
  const frameSrc =
    index % 2 === 0
      ? '/jemuran/polaroid-cyan.png'
      : '/jemuran/polaroid-ungu.png';
  const showEmpty = !item.src || imgError;

  return (
    <div
      className={styles.orbitSlot}
      style={{
        marginTop: `${preset.offsetY}px`,
        '--orbit-tilt': `${preset.tilt}deg`,
      }}
    >
      <span className={styles.orbitRing} aria-hidden="true" />
      <button
        type="button"
        className={styles.itemBtn}
        style={{
          '--orbit-rx': `${preset.rx}px`,
          '--orbit-ry': `${preset.ry}px`,
          animationDuration: preset.orbitDur,
          animationDelay: preset.delay,
          animationDirection: index % 2 === 0 ? 'normal' : 'reverse',
        }}
        onClick={(event) => onOpen(item, index, event.currentTarget)}
        aria-label={item.alt || `Foto ${index + 1}`}
      >
      <div
        className={styles.planetWrap}
        style={{
          animationDuration: preset.dur,
          animationDelay: preset.delay,
        }}
        aria-hidden="true"
      >
        <img
          src={preset.planet}
          alt=""
          className={`${styles.planetImg} pixelated`}
        />
      </div>

      <div
        className={styles.pendulum}
        style={{
          animationDuration: preset.dur,
          animationDelay: preset.delay,
        }}
      >
        <span
          className={styles.rope}
          style={{ height: `${preset.ropeH}px` }}
          aria-hidden="true"
        />

        <div className={styles.polaroidWrap}>
          <div className={styles.photoSlot}>
            {showEmpty ? (
              <div className={styles.photoEmpty} aria-hidden="true" />
            ) : (
              <img
                src={item.src}
                alt={item.alt || `Foto ${index + 1}`}
                className={styles.photoImg}
                onError={() => setImgError(true)}
              />
            )}
          </div>

          <img
            src={frameSrc}
            alt=""
            className={`${styles.polaroidFrame} pixelated`}
            aria-hidden="true"
          />
        </div>
      </div>
      </button>
    </div>
  );
}

export function JemuranGallery({ items = [], onModalOpenChange }) {
  const [selected, setSelected] = useState(null);
  const triggerRef = useRef(null);

  const handleOpen = (item, index, triggerEl) => {
    if (!item.src) return;
    triggerRef.current = triggerEl;
    setSelected({ item, index });
    onModalOpenChange?.(true);
  };

  const handleClose = () => {
    setSelected(null);
    onModalOpenChange?.(false);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!selected) return undefined;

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
    <div className={styles.wrapper} aria-label="Galeri foto bergantung di planet">
      {/* Komet melintas di latar tiap 12 detik */}
      <img
        src="/jemuran/komet.png"
        alt=""
        className={`${styles.comet} pixelated`}
        aria-hidden="true"
      />

      <div className={styles.grid}>
        {items.slice(0, 8).map((item, idx) => (
          <HangingPlanetItem
            key={`${item.src}-${idx}`}
            item={item}
            index={idx}
            onOpen={handleOpen}
          />
        ))}
      </div>

      {/* Modal bersih: hanya menampilkan foto besar tanpa kotak, border, teks, atau tombol */}
      {selected && (
        <div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label={selected.item.alt || `Foto ${selected.index + 1}`}
          onClick={handleClose}
        >
          <img
            src={selected.item.src}
            alt={selected.item.alt || `Foto ${selected.index + 1}`}
            className={styles.modalImg}
          />
        </div>
      )}
    </div>
  );
}
