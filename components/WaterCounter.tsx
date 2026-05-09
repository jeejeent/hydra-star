import { MAX } from '@/lib/jarUtils';
import styles from './WaterCounter.module.css';

interface Props {
  count: number;
}

export default function WaterCounter({ count }: Props) {
  return (
    <div className={styles.wrap}>
      <div className={styles.label}>ดาวที่สะสมวันนี้</div>
      <div className={styles.row}>
        <div className={styles.num}>{count}</div>
        <div className={styles.denom}>/{MAX}</div>
      </div>
    </div>
  );
}
