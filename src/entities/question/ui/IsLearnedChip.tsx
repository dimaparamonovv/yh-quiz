import styles from "./IsLearnedChip.module.css";

import { ThumbsDown } from "@/shared/ui/Icons/ThumbsDown";
import { ThumbsUp } from "@/shared/ui/Icons/ThumbsUp";

interface IsLearnedChipProps {
  learned?: boolean;
  active?: boolean;
  showLabel?: boolean;
}

export const IsLearnedChip = ({
  learned = false,
  active = false,
  showLabel = true,
}: IsLearnedChipProps) => {
  return (
    <div className={`${styles.wrapper} ${active && styles.active}`}>
      {learned ? (
        <>
          <ThumbsUp />

          {showLabel && <span>Знаю</span>}
        </>
      ) : (
        <>
          <ThumbsDown />
          {showLabel && <span>Не знаю</span>}
        </>
      )}
    </div>
  );
};
