import { useEffect, useRef, useState } from 'react';

/**
 * Melacak status scroll untuk karakter Akid:
 * - isWalking: true saat user sedang scroll, false saat diam
 * - facing: 'right' saat scroll ke bawah, 'left' saat scroll ke atas
 * - activeLevelId: id level yang sedang tampil di layar
 */
export function useAkidScrollState(levelIds) {
  const [isWalking, setIsWalking] = useState(false);
  const [facing, setFacing] = useState('right');
  const [activeLevelId, setActiveLevelId] = useState(
    levelIds[0] ?? 'stasiun-peluncuran'
  );

  const lastScrollY = useRef(0);
  const stopTimer = useRef(null);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      if (Math.abs(delta) > 1) {
        setFacing(delta > 0 ? 'right' : 'left');
        setIsWalking(true);
        lastScrollY.current = currentY;

        if (stopTimer.current) {
          window.clearTimeout(stopTimer.current);
        }
        stopTimer.current = window.setTimeout(() => {
          setIsWalking(false);
        }, 180);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (stopTimer.current) {
        window.clearTimeout(stopTimer.current);
      }
    };
  }, []);

  useEffect(() => {
    const elements = levelIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveLevelId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -35% 0px',
        threshold: [0.15, 0.4, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [levelIds]);

  return { isWalking, facing, activeLevelId };
}
