import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import bgStarsWebp from '../assets/space/bg-stars.webp';
import { useMediaQuery } from '../hooks/useMediaQuery';
import styles from './SkyBackdrop.module.css';

function PixelSkyPlate({ topColor, midColor, bottomColor }) {
  return (
    <svg
      viewBox="0 0 64 48"
      preserveAspectRatio="none"
      className={`${styles.pixelSvg} pixelated`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="64" height="16" fill={topColor} />
      <rect x="0" y="16" width="64" height="16" fill={midColor} />
      <rect x="0" y="32" width="64" height="16" fill={bottomColor} />
      {Array.from({ length: 32 }).map((_, i) => (
        <g key={i}>
          <rect x={i * 2} y="15" width="1" height="1" fill={midColor} />
          <rect x={i * 2 + 1} y="16" width="1" height="1" fill={topColor} />
          <rect x={i * 2} y="31" width="1" height="1" fill={bottomColor} />
          <rect x={i * 2 + 1} y="32" width="1" height="1" fill={midColor} />
        </g>
      ))}
    </svg>
  );
}

export function SkyBackdrop({ deepSpaceOnly = false }) {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 768px)');

  // Layer paling belakang (bg-stars.webp): parallax paling lambat
  const starsY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, shouldReduceMotion ? 0 : -48]
  );

  // Atmosfer bumi (#83D7EA -> #4688BD) memudar perlahan menuju luar angkasa (#0B1030)
  const atmosphereOpacity = useTransform(scrollYProgress, [0, 0.32, 0.6], [0.82, 0.38, 0]);
  const midOrbitOpacity = useTransform(scrollYProgress, [0.22, 0.55, 0.85], [0, 0.42, 0.12]);

  return (
    <div className={styles.backdrop} aria-hidden="true">
      {/* Layer 1: bg-stars.webp diulang selang-seling dengan versi cermin agar tanpa sambungan */}
      <motion.div className={styles.starsTrack} style={{ y: starsY }}>
        <img
          src={bgStarsWebp}
          alt=""
          className={`${styles.starsTile} pixelated`}
        />
        <img
          src={bgStarsWebp}
          alt=""
          className={`${styles.starsTile} ${styles.starsTileMirrored} pixelated`}
        />
        {isDesktop && (
          <img
            src={bgStarsWebp}
            alt=""
            className={`${styles.starsTile} pixelated`}
          />
        )}
      </motion.div>

      {/* Pita warna atmosfer pixel bertingkat (disembunyikan saat mode luar angkasa penuh) */}
      {!deepSpaceOnly && (
        <>
          <motion.div
            className={styles.skyLayer}
            style={{ opacity: atmosphereOpacity }}
          >
            <PixelSkyPlate
              topColor="#83D7EA"
              midColor="#4688BD"
              bottomColor="#304B8E"
            />
          </motion.div>

          <motion.div
            className={styles.skyLayer}
            style={{ opacity: midOrbitOpacity }}
          >
            <PixelSkyPlate
              topColor="#304B8E"
              midColor="#1D2758"
              bottomColor="#0B1030"
            />
          </motion.div>
        </>
      )}

      {/* Sesekali ada bintang jatuh (SVG pixel, hanya desktop & saat motion aktif) */}
      {isDesktop && !shouldReduceMotion && (
        <motion.div
          className={styles.shootingStar}
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{
            x: ['0vw', '115vw'],
            y: ['0vh', '28vh'],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            repeatDelay: 7,
            ease: 'linear',
          }}
        >
          <svg
            viewBox="0 0 16 6"
            className={`${styles.pixelSvg} pixelated`}
            shapeRendering="crispEdges"
          >
            <rect x="0" y="0" width="4" height="1" fill="#304B8E" />
            <rect x="4" y="1" width="4" height="1" fill="#83D7EA" />
            <rect x="8" y="2" width="4" height="2" fill="#F4FAFF" />
            <rect x="12" y="3" width="3" height="2" fill="#FFD166" />
          </svg>
        </motion.div>
      )}
    </div>
  );
}
