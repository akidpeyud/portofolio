import { motion, useReducedMotion } from 'motion/react';
import styles from './AkidSprite.module.css';

/**
 * Konfigurasi sprite Astronot Akid.
 * Untuk mengganti placeholder SVG dengan sprite sheet PNG nanti:
 * 1. Taruh file PNG di src/assets/akid-astronaut.png
 * 2. Import file-nya lalu isi `sheetUrl` di bawah ini.
 */
const AKID_SPRITE_CONFIG = {
  sheetUrl: null,
  frameWidth: 32,
  frameHeight: 32,
  columns: 4,
};

function AkidAstronautSvg({ isFlying }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`${styles.svg} pixelated`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Helm astronot */}
      <rect x="5" y="1" width="7" height="1" fill="#F4FAFF" />
      <rect x="4" y="2" width="9" height="5" fill="#F4FAFF" />
      {/* Visor helm */}
      <rect x="7" y="3" width="5" height="3" fill="#0B1030" />
      <rect x="8" y="3" width="3" height="1" fill="#83D7EA" />

      {/* Jetpack di punggung */}
      <rect x="2" y="6" width="3" height="5" fill="#304B8E" />
      <rect x="2" y="7" width="2" height="2" fill="#83D7EA" />

      {/* Baju antariksa Akid */}
      <rect x="5" y="7" width="7" height="4" fill="#4688BD" />
      <rect x="6" y="8" width="4" height="2" fill="#83D7EA" />
      <rect x="5" y="10" width="7" height="1" fill="#FFD166" />

      {/* Kaki astronot (melayang sedikit ditekuk saat terbang) */}
      <rect x="5" y="11" width="2" height="3" fill="#F4FAFF" />
      <rect x="9" y={isFlying ? '11' : '11'} width="2" height={isFlying ? '2' : '3'} fill="#F4FAFF" />

      {/* Api jetpack (lebih panjang saat scroll/terbang) */}
      <rect x="2" y="11" width="2" height={isFlying ? '4' : '2'} fill="#FFD166" />
      {isFlying && <rect x="2" y="14" width="1" height="2" fill="#83D7EA" />}
    </svg>
  );
}

export function AkidSprite({ isWalking: isFlying, facing }) {
  const shouldReduceMotion = useReducedMotion();

  const animateState = shouldReduceMotion
    ? { y: 0 }
    : isFlying
      ? { y: [0, -8, 0] }
      : { y: [0, -4, 0] };

  const transitionState = shouldReduceMotion
    ? { duration: 0 }
    : isFlying
      ? { duration: 0.25, repeat: Infinity, ease: 'easeInOut' }
      : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' };

  return (
    <div
      className={styles.wrapper}
      style={{ transform: facing === 'left' ? 'scaleX(-1)' : 'scaleX(1)' }}
    >
      <motion.div
        className={styles.spriteBox}
        animate={animateState}
        transition={transitionState}
      >
        {AKID_SPRITE_CONFIG.sheetUrl ? (
          <div
            className={`${styles.spriteSheet} pixelated`}
            style={{
              backgroundImage: `url(${AKID_SPRITE_CONFIG.sheetUrl})`,
              backgroundSize: `${AKID_SPRITE_CONFIG.columns * 100}% auto`,
              backgroundPosition: isFlying ? '100% 100%' : '0% 0%',
            }}
            aria-hidden="true"
          />
        ) : (
          <AkidAstronautSvg isFlying={isFlying} />
        )}
      </motion.div>
    </div>
  );
}
