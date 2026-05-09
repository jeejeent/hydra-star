'use client';
import { useRef } from 'react';
import Background from '@/components/Background';
import Controls from '@/components/Controls';
import Header from '@/components/Header';
import JarArea from '@/components/JarArea';
import ProgressDots from '@/components/ProgressDots';
import StateLabel from '@/components/StateLabel';
import WaterCounter from '@/components/WaterCounter';
import { useHydration } from '@/hooks/useHydration';
import styles from './page.module.css';

export default function Home() {
  const glassRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const { count, jarStars, drinkWater, resetJar } = useHydration(glassRef, btnRef);

  return (
    <>
      <Background />
      <div className={styles.app}>
        <Header />
        <WaterCounter count={count} />
        <StateLabel count={count} />
        <JarArea ref={glassRef} count={count} jarStars={jarStars} />
        <ProgressDots count={count} />
        <Controls ref={btnRef} count={count} onDrink={drinkWater} onReset={resetJar} />
      </div>
    </>
  );
}
