import {
  ChooseCategories,
  ChooseComplexity,
  ChooseCount,
  ChooseMode,
} from "@/features/questionFilter";

import { useGetSkillsQuery } from "@/entities/skill";

import { Card } from "@/shared/ui/Card";
import { StartQuizButton } from "./StartQuizButton/StartQuizButton";

import { REACT_DEVELOPER_SPECIALIZATION_ID } from "@/entities/specialization/model/constants";

import styles from "./CreateQuizPage.module.css";

export const CreateQuizPage = () => {
  const { isLoading } = useGetSkillsQuery({
    specializations: [REACT_DEVELOPER_SPECIALIZATION_ID],
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <Card>
      <h1 className={styles.title}>Собеседование</h1>

      <div className={styles.quizGrid}>
        <div className={styles.left}>
          <div className={styles.categoriesBlock}>
            <ChooseCategories />
          </div>
        </div>

        <div className={styles.right}>
          <ChooseComplexity />
          <ChooseMode />
          <ChooseCount />
        </div>

        <StartQuizButton className={styles.button} />
      </div>
    </Card>
  );
};
