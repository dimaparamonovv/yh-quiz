import styles from "./Progress.module.css";

interface ProgressProps {
  title?: string;
  total: number;
  current: number;
}

export const Progress = ({ title, total, current }: ProgressProps) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.topRow}>
        {title && <span className={styles.title}>{title}</span>}
        <span className={styles.count}>
          {current}/{total}
        </span>
      </div>

      <progress className={styles.progress} value={current} max={total} />
    </div>
  );
};
