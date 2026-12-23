import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import styles from './SkyBackdrop.module.css';

const STAR_POSITIONS = [
  { x: 10, y: 12, size: 4 },
  { x: 22, y: 26, size: 3 },
  { x: 34, y: 8, size: 4 },
  { x: 48, y: 20, size: 3 },
  { x: 64, y: 10, size: 4 },
  { x: 78, y: 24, size: 3 },
  { x: 16, y: 42, size: 3 },
  { x: 42, y: 36, size: 4 },
  { x: 72, y: 44, size: 3 },
  { x: 88, y: 16, size: 4 },
  { x: 56, y: 50, size: 3 },
  { x: 28, y: 54, size: 4 },
];

export function SkyBackdrop() {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();

  // Perjalanan dari atmosfer bumi (#83D7EA -> #4688BD) menuju luar angkasa (#0B1030)
  const stratosphereOpacity = useTransform(scrollYProgress, [0.12, 0.36], [0, 1]);
  const mesosphereOpacity = useTransform(scrollYProgress, [0.38, 0.64], [0, 1]);
  const deepSpaceOpacity = useTransform(scrollYProgress, [0.66, 0.9], [0, 1]);

  // Cahaya matahari di atmosfer meredup saat keluar dari bumi
  const sunOpacity = useTransform(scrollYProgress, [0, 0.35, 0.55], [1, 0.7, 0]);
  const sunY = useTransform(scrollYProgress, [0, 0.55], [0, shouldReduceMotion ? 0 : 120]);

  // Bintang dan planet jauh muncul semakin jelas di luar angkasa
  const starsOpacity = useTransform(scrollYProgress, [0.18, 0.75], [0.15, 1]);
  const planetOpacity = useTransform(scrollYProgress, [0.5, 0.85], [0, 1]);
  const planetY = useTransform(
    scrollYProgress,
    [0.5, 0.95],
    [shouldReduceMotion ? 0 : 70, 0]
  );

  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={`${styles.skyLayer} ${styles.skyMorning}`} />
      <motion.div
        className={`${styles.skyLayer} ${styles.skyAfternoon}`}
        style={{ opacity: stratosphereOpacity }}
      />
      <motion.div
        className={`${styles.skyLayer} ${styles.skyDusk}`}
        style={{ opacity: mesosphereOpacity }}
      />
      <motion.div
        className={`${styles.skyLayer} ${styles.skyNight}`}
        style={{ opacity: deepSpaceOpacity }}
      />

      {/* Matahari di atmosfer atas */}
      <motion.div
        className={styles.celestial}
        style={{ opacity: sunOpacity, y: sunY }}
      >
        <svg
          viewBox="0 0 16 16"
          className={`${styles.pixelSvg} pixelated`}
          shapeRendering="crispEdges"
        >
          <rect x="5" y="2" width="6" height="12" fill="#FFD166" />
          <rect x="2" y="5" width="12" height="6" fill="#FFD166" />
          <rect x="4" y="4" width="8" height="8" fill="#F4FAFF" />
        </svg>
      </motion.div>

      {/* Bintang jauh */}
      <motion.div className={styles.stars} style={{ opacity: starsOpacity }}>
        <svg
          viewBox="0 0 100 60"
          preserveAspectRatio="none"
          className={`${styles.pixelSvg} pixelated`}
          shapeRendering="crispEdges"
        >
          {STAR_POSITIONS.map((star, index) => (
            <rect
              key={index}
              x={star.x}
              y={star.y}
              width={star.size * 0.35}
              height={star.size * 0.35}
              fill={index % 3 === 0 ? '#FFD166' : index % 2 === 0 ? '#F4FAFF' : '#83D7EA'}
            />
          ))}
        </svg>
      </motion.div>

      {/* Planet bercincin jauh di luar angkasa */}
      <motion.div
        className={styles.celestial}
        style={{ opacity: planetOpacity, y: planetY }}
      >
        <svg
          viewBox="0 0 16 16"
          className={`${styles.pixelSvg} pixelated`}
          shapeRendering="crispEdges"
        >
          <rect x="5" y="4" width="6" height="8" fill="#4688BD" />
          <rect x="4" y="5" width="8" height="6" fill="#83D7EA" />
          <rect x="1" y="8" width="14" height="2" fill="#FFD166" />
          <rect x="5" y="5" width="3" height="2" fill="#F4FAFF" />
        </svg>
      </motion.div>
    </div>
  );
}
