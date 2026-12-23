import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import akidSprite from '../assets/space/akid.png';
import styles from './AkidSprite.module.css';

// Sprite sheet src/assets/space/akid.png (1944x272, 6 frame @ 324x272):
// Frame 0-1 (1-2): melayang saat diam (pelan + naik-turun)
// Frame 2-5 (3-6): terbang saat scroll
const IDLE_FRAMES = [0, 1];
const FLY_FRAMES = [2, 3, 4, 5];

export function AkidSprite({ isWalking: isFlying, facing }) {
  const shouldReduceMotion = useReducedMotion();
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) {
      return undefined;
    }

    const intervalMs = isFlying ? 110 : 450;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => prev + 1);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [isFlying, shouldReduceMotion]);

  const activeFrames = isFlying ? FLY_FRAMES : IDLE_FRAMES;
  const currentFrame = shouldReduceMotion
    ? 0
    : activeFrames[stepIndex % activeFrames.length];

  const animateState = shouldReduceMotion
    ? { y: 0 }
    : isFlying
      ? { y: [0, -6, 0] }
      : { y: [0, -5, 0] };

  const transitionState = shouldReduceMotion
    ? { duration: 0 }
    : isFlying
      ? { duration: 0.25, repeat: Infinity, ease: 'easeInOut' }
      : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' };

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
        <div
          className={`${styles.spriteSheet} pixelated`}
          style={{
            backgroundImage: `url(${akidSprite})`,
            backgroundPosition: `${currentFrame * 20}% 0%`,
            transform: currentFrame < 2 ? 'translateX(-16.5%)' : 'none',
          }}
          aria-hidden="true"
        />
      </motion.div>
    </div>
  );
}
