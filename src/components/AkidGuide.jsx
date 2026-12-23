import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { useAkidScrollState } from '../hooks/useAkidScrollState';
import { AkidSprite } from './AkidSprite';
import styles from './AkidGuide.module.css';

const LEVEL_IDS_CACHE = new WeakMap();

function getLevelIds(levels) {
  if (!LEVEL_IDS_CACHE.has(levels)) {
    LEVEL_IDS_CACHE.set(
      levels,
      levels.map((level) => level.id)
    );
  }
  return LEVEL_IDS_CACHE.get(levels);
}

function AkidDialogBox({ currentLevel, onNextLevel, shouldReduceMotion }) {
  const dialogs = currentLevel.dialogs ?? [currentLevel.akidHint];

  const [lineIndex, setLineIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);

  const safeLineIndex = lineIndex < dialogs.length ? lineIndex : 0;
  const fullText = dialogs[safeLineIndex] ?? '';
  const isTyping = !shouldReduceMotion && charCount < fullText.length;

  useEffect(() => {
    if (shouldReduceMotion || charCount >= fullText.length) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setCharCount((prev) => prev + 1);
    }, 26);

    return () => window.clearTimeout(timer);
  }, [charCount, fullText, shouldReduceMotion]);

  const handleSkipTyping = () => {
    if (isTyping) {
      setCharCount(fullText.length);
    }
  };

  const handleNext = () => {
    if (isTyping) {
      setCharCount(fullText.length);
      return;
    }

    if (safeLineIndex + 1 < dialogs.length) {
      setLineIndex(safeLineIndex + 1);
      setCharCount(0);
      return;
    }

    onNextLevel();
  };

  const displayedText = shouldReduceMotion
    ? fullText
    : fullText.slice(0, charCount);

  return (
    <div className={styles.dialogBox} onClick={handleSkipTyping}>
      <div className={styles.header}>
        <span className={styles.speaker}>
          AKID • {currentLevel.name.toUpperCase()}
        </span>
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
        aria-label="Teks dialog Akid, ketuk untuk melewati animasi ketik"
      >
        {displayedText}
      </button>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.nextButton}
          onClick={(event) => {
            event.stopPropagation();
            handleNext();
          }}
        >
          Lanjut
        </button>
      </div>
    </div>
  );
}

export function AkidGuide({ levels, isModalOpen = false }) {
  const levelIds = getLevelIds(levels);
  const { isWalking, facing, activeLevelId } = useAkidScrollState(levelIds);
  const shouldReduceMotion = useReducedMotion();

  const currentIndex = Math.max(
    0,
    levels.findIndex((level) => level.id === activeLevelId)
  );
  const currentLevel = levels[currentIndex];

  const handleNextLevel = () => {
    const nextLevel = levels[(currentIndex + 1) % levels.length];
    const targetEl = document.getElementById(nextLevel.id);
    if (targetEl) {
      targetEl.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <aside
      className={`${styles.dock} ${isModalOpen ? styles.dockRight : ''}`}
      aria-label="Pemandu Akid"
    >
      <div className={styles.inner}>
        <AkidSprite isWalking={isWalking} facing={facing} />
        <AkidDialogBox
          key={activeLevelId}
          currentLevel={currentLevel}
          onNextLevel={handleNextLevel}
          shouldReduceMotion={shouldReduceMotion}
        />
      </div>
    </aside>
  );
}
