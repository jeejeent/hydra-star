'use client';
import { useEffect, useRef } from 'react';
import styles from './Background.module.css';

export default function Background() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bg = bgRef.current;
    if (!bg) return;

    bg.innerHTML = '';
    for (let i = 0; i < 90; i++) {
      const s = document.createElement('div');
      s.className = styles.star;
      const sz = Math.random() > 0.85 ? 2.5 : Math.random() > 0.6 ? 1.5 : 1;
      const lo = (0.08 + Math.random() * 0.15).toFixed(2);
      const hi = (parseFloat(lo) + 0.2 + Math.random() * 0.3).toFixed(2);
      s.style.cssText = `
        width:${sz}px; height:${sz}px;
        left:${(Math.random() * 100).toFixed(1)}%;
        top:${(Math.random() * 100).toFixed(1)}%;
        --d:${(2.5 + Math.random() * 4).toFixed(1)}s;
        --delay:-${(Math.random() * 5).toFixed(1)}s;
        --lo:${lo}; --hi:${hi};
      `;
      bg.appendChild(s);
    }

    return () => {
      if (bg) bg.innerHTML = '';
    };
  }, []);

  return <div ref={bgRef} className={styles.bg} />;
}
