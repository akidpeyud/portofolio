import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { AkidSprite } from "./AkidSprite";
import styles from "./IntroScreen.module.css";

const INTRO_TEXT =
  "Halo, aku Akid! Siap meluncur? Tekan Lanjut untuk mulai dari Stasiun Peluncuran!";

export function IntroScreen({ onStart }) {
  const shouldReduceMotion = useReducedMotion();
  const [charCount, setCharCount] = useState(0);

  const isTyping = !shouldReduceMotion && charCount < INTRO_TEXT.length;

  useEffect(() => {
    if (shouldReduceMotion || charCount >= INTRO_TEXT.length) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setCharCount((prev) => prev + 1);
    }, 24);

    return () => window.clearTimeout(timer);
  }, [charCount, shouldReduceMotion]);

  const handleSkipTyping = () => {
    if (isTyping) {
      setCharCount(INTRO_TEXT.length);
    }
  };

  const displayedText = shouldReduceMotion
    ? INTRO_TEXT
    : INTRO_TEXT.slice(0, charCount);

  return (
    <motion.section
      className={styles.screen}
      aria-label="Pengantar Portofolio Akid"
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -32 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
    >
      <motion.div
        className={styles.stage}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className={styles.akidSpot}>
          <AkidSprite isWalking={false} facing="right" />
        </div>

        <div className={styles.dialogBox} onClick={handleSkipTyping}>
          <div className={styles.header}>
            <span className={styles.speaker}>AKID • PEMANDU MISI</span>
            {isTyping && (
              <button
                type="button"
                className={styles.tapHint}
                onClick={(event) => {
                  event.stopPropagation();
                  handleSkipTyping();
                }}
              >
                Tap untuk lewati
              </button>
            )}
          </div>

          <button
            type="button"
            className={styles.textArea}
            onClick={handleSkipTyping}
            aria-label="Teks panduan Akid, ketuk untuk melewati animasi ketik"
          >
            {displayedText}
          </button>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.nextButton}
              onClick={(event) => {
                event.stopPropagation();
                onStart();
              }}
            >
              Lanjut
            </button>
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
}
