import * as styles from './profileAvatar.css';

interface Props { label: string; className?: string }

export default function ProfileAvatar({ label, className = '' }: Props) {
  return (
    <div className={`${styles.root} ${className}`}>
      <div className={styles.letter}>{label}</div>
    </div>
  );
}
