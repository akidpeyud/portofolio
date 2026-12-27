import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { AkidGuide } from './components/AkidGuide';
import { IntroScreen } from './components/IntroScreen';
import { LevelNav } from './components/LevelNav';
import { SkyBackdrop } from './components/SkyBackdrop';
import { LEVELS as BASE_LEVELS } from './data/levels';
import { usePortfolioData } from './hooks/usePortfolioData';
import { LevelSection } from './sections/LevelSection';
import styles from './App.module.css';

function App() {
  const { data, isLoading, error } = usePortfolioData();
  const [hasStarted, setHasStarted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (
      window.location.pathname === '/satelit-komunikasi' ||
      window.location.pathname === '/satelit-komunikasi/' ||
      window.location.hash
    ) {
      window.history.replaceState(null, '', '/');
    }
  }, []);

  const visibleLevels = BASE_LEVELS.filter((level) => {
    if (
      level.id === 'galeri-magang' &&
      data.internshipGallery.length === 0
    ) {
      return false;
    }
    if (level.id === 'sertifikasi' && data.certificates.length === 0) {
      return false;
    }
    if (level.id === 'stasiun-luar-angkasa' && data.services.length === 0) {
      return false;
    }
    if (level.id === 'kantin-galaksi' && data.testimonials.length === 0) {
      return false;
    }
    return true;
  });

  const handleStart = () => {
    setHasStarted(true);
    window.scrollTo(0, 0);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className={styles.app}>
        <SkyBackdrop deepSpaceOnly={!hasStarted} />

        <AnimatePresence mode="wait">
          {!hasStarted ? (
            <IntroScreen key="intro" onStart={handleStart} />
          ) : (
            <motion.div
              key="portfolio"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <LevelNav levels={visibleLevels} />
              <main className={styles.main}>
                {visibleLevels.map((level) => (
                  <LevelSection
                    key={level.id}
                    level={level}
                    portfolioData={data}
                    isLoading={isLoading}
                    loadError={error}
                    onModalOpenChange={setIsModalOpen}
                  />
                ))}
              </main>
              <AkidGuide levels={visibleLevels} isModalOpen={isModalOpen} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
