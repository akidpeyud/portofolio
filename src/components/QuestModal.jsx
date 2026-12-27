import { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import styles from './QuestModal.module.css';

export function QuestModal({ quest, onClose }) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!quest) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [quest, onClose]);

  if (!quest) return null;

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quest-modal-title"
      onClick={onClose}
    >
      <motion.div
        className={styles.modal}
        onClick={(event) => event.stopPropagation()}
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
      >
        <div className={styles.header}>
          <h3 id="quest-modal-title" className={styles.title}>
            {quest.title}
          </h3>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Tutup detail proyek"
          >
            X
          </button>
        </div>

        <div className={styles.preview} aria-label={quest.imageAlt}>
          {quest.imageUrl ? (
            <img
              src={quest.imageUrl}
              alt={quest.imageAlt}
              className={styles.previewImg}
            />
          ) : (
            <svg
              viewBox="0 0 120 48"
              className={`${styles.previewSvg} pixelated`}
              shapeRendering="crispEdges"
            >
              <rect x="0" y="0" width="120" height="48" fill="#0B1030" />
              <rect x="10" y="8" width="100" height="32" fill="#304B8E" />
              <rect x="14" y="12" width="36" height="24" fill={quest.accent} />
              <rect x="56" y="14" width="46" height="6" fill="#F4FAFF" />
              <rect x="56" y="24" width="34" height="4" fill="#83D7EA" />
              <rect x="56" y="31" width="24" height="4" fill="#FFD166" />
            </svg>
          )}
        </div>

        <div className={styles.detailList}>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>MASALAH</span>
            <p className={styles.detailText}>{quest.problem}</p>
          </div>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>PERANKU</span>
            <p className={styles.detailText}>{quest.role}</p>
          </div>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>PROSES</span>
            <p className={styles.detailText}>{quest.process}</p>
          </div>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>HASIL</span>
            <p className={styles.detailText}>{quest.result}</p>
          </div>
        </div>

        {(quest.demoUrl || quest.githubUrl) && (
          <div className={styles.links}>
            {quest.demoUrl && (
              <a
                href={quest.demoUrl}
                target="_blank"
                rel="noreferrer"
                className={styles.linkBtn}
              >
                Demo
              </a>
            )}
            {quest.githubUrl && (
              <a
                href={quest.githubUrl}
                target="_blank"
                rel="noreferrer"
                className={`${styles.linkBtn} ${styles.linkSecondary}`}
              >
                GitHub
              </a>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
