import { STATE_LABELS } from '@/lib/jarUtils';
import styles from './StateLabel.module.css';

interface Props {
  count: number;
}

export default function StateLabel({ count }: Props) {
  return <div className={styles.label}>{STATE_LABELS[count] ?? ''}</div>;
}
