'use client';
import { RefObject, useCallback, useRef, useState } from 'react';
import { burst, launchStar } from '@/lib/animations';
import { generateJarStar, JarStar, MAX } from '@/lib/jarUtils';

export function useHydration(
  glassRef: RefObject<HTMLDivElement | null>,
  btnRef: RefObject<HTMLButtonElement | null>
) {
  const [count, setCount] = useState(0);
  const [jarStars, setJarStars] = useState<JarStar[]>([]);
  const animating = useRef(false);

  const drinkWater = useCallback(() => {
    if (animating.current || count >= MAX) return;
    if (!btnRef.current || !glassRef.current) return;

    animating.current = true;

    const btnRect = btnRef.current.getBoundingClientRect();
    const jarRect = glassRef.current.getBoundingClientRect();
    const toX = jarRect.left + jarRect.width * (0.18 + Math.random() * 0.64);
    const toY = jarRect.top + jarRect.height * (0.3 + Math.random() * 0.5);

    launchStar(btnRect.left + btnRect.width / 2, btnRect.top + btnRect.height / 2, toX, toY, count);

    setTimeout(() => {
      const newCount = count + 1;
      setJarStars((stars) => [...stars, generateJarStar(count)]);
      setCount(newCount);
      if (newCount === MAX && glassRef.current) {
        setTimeout(() => {
          const gc = glassRef.current!.getBoundingClientRect();
          burst(gc.left + gc.width / 2, gc.top + gc.height / 2);
        }, 200);
      }
      animating.current = false;
    }, 480);
  }, [count, glassRef, btnRef]);

  const resetJar = useCallback(() => {
    setCount(0);
    setJarStars([]);
    animating.current = false;
  }, []);

  return { count, jarStars, drinkWater, resetJar };
}
