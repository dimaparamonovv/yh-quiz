import { Minus } from "@/shared/ui/Icons/Minus";
import { Plus } from "@/shared/ui/Icons/Plus";

import styles from "./Counter.module.css";

interface CounterProps {
  count: number;
  onChange: (count: number) => void;
  maxCount?: number;
  className?: string;
}

export const Counter = ({
  count,
  onChange,
  maxCount = 100,
  className,
}: CounterProps) => {
  const handleDecrement = () => {
    onChange(count === 1 ? 1 : count - 1);
  };

  const handleIncrement = () => {
    onChange(count === maxCount ? maxCount : count + 1);
  };

  return (
    <div className={`${styles.counter} ${className}`}>
      <Minus onClick={handleDecrement} />

      <p className={styles.count}>{count}</p>

      <Plus onClick={handleIncrement} />
    </div>
  );
};
