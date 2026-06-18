import * as styles from './formErrorMessage.css';

interface Props { message?: string }

export default function FormErrorMessage({ message }: Props) {
  if (!message) return null;
  return (
    <p role="alert" className={styles.text}>
      {message}
    </p>
  );
}
