import { IsLearnedChip } from "@/entities/question";

import styles from "./AnswerButtons.module.css";

interface AnswerButtonsProps {
  isLearned?: boolean;
  onChange: (isLearned: boolean) => void;
}

export const AnswerButtons = ({ isLearned, onChange }: AnswerButtonsProps) => {
  const handleIsLearned = () => {
    onChange(true);
  };

  const handleIsNotLearned = () => {
    onChange(false);
  };

  return (
    <div>
      <button className={styles.button} onClick={handleIsNotLearned}>
        <IsLearnedChip active={isLearned === false} />
      </button>

      <button className={styles.button} onClick={handleIsLearned}>
        <IsLearnedChip learned active={isLearned} />
      </button>
    </div>
  );
};
