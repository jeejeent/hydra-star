'use client';
import { forwardRef, useState } from 'react';
import { MAX } from '@/lib/jarUtils';
import styles from './Controls.module.css';

interface Props {
  count: number;
  onDrink: () => void;
  onReset: () => void;
}

const Controls = forwardRef<HTMLButtonElement, Props>(function Controls(
  { count, onDrink, onReset },
  ref
) {
  const [popping, setPopping] = useState(false);
  const isDone = count >= MAX;

  function handleDrink() {
    if (isDone) return;
    setPopping(true);
    onDrink();
  }

  return (
    <div className={styles.controls}>
      <button
        ref={ref}
        className={`${styles.btnDrink} ${popping ? styles.pop : ''}`}
        disabled={isDone}
        onClick={handleDrink}
        onAnimationEnd={() => setPopping(false)}
      >
        <div className={styles.btnInner}>
          <span className={styles.dropIcon}>💧</span>
          <span>ดื่มน้ำสักแก้ว</span>
        </div>
      </button>
      <button className={styles.btnReset} onClick={onReset}>
        ↺ รีเซ็ตสำหรับพรุ่งนี้
      </button>
    </div>
  );
});

export default Controls;
