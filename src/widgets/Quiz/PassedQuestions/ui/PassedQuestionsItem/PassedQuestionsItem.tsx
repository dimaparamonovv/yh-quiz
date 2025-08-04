import { Image } from "@/shared/ui/Image";

import { IsLearnedChip } from "@/entities/question";

import styles from "./PassedQuestionsItem.module.css";

interface PassedQuestionsItemProps {
  imageSrc: string;
  title: string;
  isLearned?: boolean;
}

export const PassedQuestionsItem = ({
  imageSrc,
  title,
  isLearned,
}: PassedQuestionsItemProps) => {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image imageSrc={imageSrc} alt={title} className={styles.image} />
      </div>

      <div className={styles.content}>
        <p className={styles.title}>{title}</p>

        <IsLearnedChip learned={isLearned} active={isLearned} />
      </div>
    </div>
  );
};
