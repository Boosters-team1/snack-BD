import * as styles from './orderDetailReadOnlyField.css';

interface Props {
  label: string;
  value: string;
  multiline?: boolean;
}

export default function ReadOnlyField({ label, value, multiline = false }: Props) {
  return (
    <div>
      <p className={styles.fieldLabel}>{label}</p>
      {multiline ? (
        <textarea className={styles.readOnlyTextarea} value={value} readOnly aria-readonly />
      ) : (
        <input type="text" className={styles.readOnlyInput} value={value} readOnly aria-readonly />
      )}
    </div>
  );
}
