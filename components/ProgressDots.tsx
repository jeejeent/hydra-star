import { MAX } from '@/lib/jarUtils';
import styles from './ProgressDots.module.css';

interface Props {
  count: number;
}

export default function ProgressDots({ count }: Props) {
  return (
    <div className={styles.dots}>
      {Array.from({ length: MAX }, (_, i) => (
        <div key={i} className={`${styles.dot} ${i < count ? styles.lit : ''}`} />
      ))}
    </div>
  );
}
