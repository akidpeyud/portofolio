import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  ForegroundLayerArt,
  MidgroundLayerArt,
  SkyLayerArt,
} from '../components/PixelArtLayers';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { LevelContent } from './LevelContent';
import styles from './LevelSection.module.css';

export function LevelSection({ level, portfolioData, isLoading, loadError }) {
  const sectionRef = useRef(null);
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const skyRange = shouldReduceMotion ? 0 : 18;
  const midRange = shouldReduceMotion ? 0 : isDesktop ? 42 : 16;
  const frontRange = shouldReduceMotion ? 0 : isDesktop ? 68 : 0;

  const skyY = useTransform(scrollYProgress, [0, 1], [-skyRange, skyRange]);
  const midY = useTransform(scrollYProgress, [0, 1], [-midRange, midRange]);
  const frontY = useTransform(scrollYProgress, [0, 1], [-frontRange, frontRange]);

  return (
    <section
      id={level.id}
      ref={sectionRef}
      className={styles.section}
      aria-labelledby={`${level.id}-title`}
    >
      {isDesktop && (
        <motion.div className={styles.parallaxSky} style={{ y: skyY }}>
          <SkyLayerArt levelId={level.id} />
        </motion.div>
      )}

      <motion.div className={styles.parallaxMid} style={{ y: midY }}>
        <MidgroundLayerArt levelId={level.id} />
      </motion.div>

      <motion.div className={styles.parallaxFront} style={{ y: frontY }}>
        <ForegroundLayerArt levelId={level.id} />
      </motion.div>

      <div className={styles.content}>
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
          />
        </motion.article>
      </div>
    </section>
  );
}
