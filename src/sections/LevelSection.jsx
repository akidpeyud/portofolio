import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  ForegroundLayerArt,
  MidgroundLayerArt,
} from '../components/PixelArtLayers';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { LevelContent } from './LevelContent';
import styles from './LevelSection.module.css';

export function LevelSection({
  level,
  portfolioData,
  isLoading,
  loadError,
  onModalOpenChange,
}) {
  const sectionRef = useRef(null);
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const planetRange = shouldReduceMotion ? 0 : isDesktop ? 44 : 18;
  const frontRange = shouldReduceMotion ? 0 : isDesktop ? 34 : 14;

  const planetY = useTransform(
    scrollYProgress,
    [0, 1],
    [-planetRange, planetRange]
  );
  const frontY = useTransform(
    scrollYProgress,
    [0, 1],
    [-frontRange, frontRange]
  );

  const isGallery = level.id === 'galeri-magang';
  const isCertificates = level.id === 'sertifikasi';
  const isOpenLayout = isGallery || isCertificates;

  return (
    <section
      id={level.id}
      ref={sectionRef}
      className={styles.section}
      aria-labelledby={`${level.id}-title`}
    >
      {/* Untuk galeri planet & rak sertifikasi, latar tengah dikosongkan agar lebih fokus */}
      {!isOpenLayout && (
        <motion.div className={styles.parallaxMid} style={{ y: planetY }}>
          <MidgroundLayerArt levelId={level.id} isDesktop={isDesktop} />
        </motion.div>
      )}

      {/* Layer 4 Parallax: Asteroid & satelit di depan */}
      <motion.div className={styles.parallaxFront} style={{ y: frontY }}>
        <ForegroundLayerArt levelId={level.id} isDesktop={isDesktop} />
      </motion.div>

      <div
        className={`${styles.content} ${isOpenLayout ? styles.contentOpen : ''}`}
      >
        {isOpenLayout ? (
          <div className={styles.openStage}>
            <div className={styles.openHeader}>
              <h2 id={`${level.id}-title`} className={styles.title}>
                {level.name}
              </h2>
            </div>

            <LevelContent
              levelId={level.id}
              portfolioData={portfolioData}
              isLoading={isLoading}
              loadError={loadError}
              onModalOpenChange={onModalOpenChange}
            />
          </div>
        ) : (
          <motion.article
            className={styles.card}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
          >
            <div className={styles.metaRow}>
              <span className={styles.levelBadge}>LEVEL {level.number}</span>
              <span className={styles.timeBadge}>{level.timeOfDay}</span>
            </div>

            <h2 id={`${level.id}-title`} className={styles.title}>
              {level.name}
            </h2>

            <p className={styles.subtitle}>{level.subtitle}</p>

            <LevelContent
              levelId={level.id}
              portfolioData={portfolioData}
              isLoading={isLoading}
              loadError={loadError}
              onModalOpenChange={onModalOpenChange}
            />
          </motion.article>
        )}
      </div>
    </section>
  );
}
