'use client';
import { forwardRef, useEffect, useState } from 'react';
import { getJarVisuals, JarStar, MAX } from '@/lib/jarUtils';
import { palette } from '@/lib/palette';
import styles from './JarArea.module.css';

interface Props {
  count: number;
  jarStars: JarStar[];
}

function JarStarItem({ star }: { star: JarStar }) {
  const [appeared, setAppeared] = useState(false);
  const [showRays, setShowRays] = useState(false);
  const p = palette[star.paletteIdx];

  useEffect(() => {
    requestAnimationFrame(() => {
      setAppeared(true);
      if (star.hasRays) setTimeout(() => setShowRays(true), 300);
    });
  }, [star.hasRays]);

  const ray = star.size * 0.9;
  const boxShadow =
    showRays && star.hasRays
      ? `${p.s}, 0 -${ray}px 3px ${p.c}, 0 ${ray}px 3px ${p.c}, -${ray}px 0 3px ${p.c}, ${ray}px 0 3px ${p.c}`
      : p.s;

  return (
    <div
      style={{
        position: 'absolute',
        width: `${star.size}px`,
        height: `${star.size}px`,
        left: `${star.x}%`,
        top: `${star.y}%`,
        borderRadius: '50%',
        background: p.g,
        boxShadow,
        opacity: appeared ? 1 : 0,
        transform: appeared ? 'scale(1) translateY(0)' : 'scale(0) translateY(-12px)',
        transition: appeared
          ? 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease'
          : 'opacity 0.1s, transform 0.1s',
      }}
    />
  );
}

const JarArea = forwardRef<HTMLDivElement, Props>(function JarArea({ count, jarStars }, ref) {
  const { auraBackground, glassBoxShadow, nebulaOn, galaxyOn } = getJarVisuals(count);
  const isDone = count >= MAX;

  return (
    <div className={styles.jarArea}>
      <div className={styles.jarAura} style={{ background: auraBackground }} />
      <div className={styles.jar}>
        <div className={`${styles.doneMsg} ${isDone ? styles.doneMsgShow : ''}`}>
          <div className={styles.doneText}>✦ กาแล็กซี่สมบูรณ์แล้ว ✦</div>
          <div className={styles.doneSub}>เธอเจิดจรัสมากเลย 💜</div>
        </div>

        <div className={styles.lid} />
        <div className={styles.neck} />
        <div className={styles.bodyOuter}>
          <div ref={ref} className={styles.bodyGlass} style={{ boxShadow: glassBoxShadow }}>
            <div className={`${styles.nebulaLayer} ${nebulaOn ? styles.nebulaOn : ''}`} />
            <div className={`${styles.galaxyLayer} ${galaxyOn ? styles.galaxyOn : ''}`} />
            <div className={styles.jarStarsInner}>
              {jarStars.map((star) => (
                <JarStarItem key={star.id} star={star} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default JarArea;
