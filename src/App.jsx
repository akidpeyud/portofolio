import { MotionConfig } from 'motion/react';
import { AkidGuide } from './components/AkidGuide';
import { LevelNav } from './components/LevelNav';
import { SkyBackdrop } from './components/SkyBackdrop';
import { LEVELS as BASE_LEVELS } from './data/levels';
import { usePortfolioData } from './hooks/usePortfolioData';
import { LevelSection } from './sections/LevelSection';
import styles from './App.module.css';

function App() {
  const { data, isLoading, error } = usePortfolioData();

  const visibleLevels = BASE_LEVELS.filter((level) => {
    if (level.id === 'stasiun-luar-angkasa' && data.services.length === 0) {
      return false;
    }
    if (level.id === 'kantin-galaksi' && data.testimonials.length === 0) {
      return false;
    }
    return true;
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className={styles.app}>
        <SkyBackdrop />
        <LevelNav levels={visibleLevels} />
        <main className={styles.main}>
          {visibleLevels.map((level) => (
            <LevelSection
              key={level.id}
              level={level}
              portfolioData={data}
              isLoading={isLoading}
              loadError={error}
            />
          ))}
        </main>
        <AkidGuide levels={visibleLevels} />
      </div>
    </MotionConfig>
  );
}

export default App;
