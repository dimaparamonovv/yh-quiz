import { useSelector } from "react-redux";
import { store } from "@/app/AppStore";

import { Card } from "@/shared/ui/Card";
import { PassedQuestionsItem } from "./PassedQuestionsItem/PassedQuestionsItem";
import { RestartButton } from "@/features/quiz/RestartButton";

import mockQuestionImage from "@/shared/assets/mockQuestion.svg";

import styles from "./PassedQuestions.module.css";

type RootState = ReturnType<typeof store.getState>;

export const PassedQuestions = () => {
  const questions = useSelector((state: RootState) => state.quiz.questions);

  return (
    <Card>
      <p className={styles.title}>Список пройденных вопросов собеседования</p>

      <div className={styles.list}>
        {questions.map(({ imageSrc, title, isLearned }) => (
          <PassedQuestionsItem
            title={title}
            imageSrc={imageSrc ?? mockQuestionImage}
            isLearned={!!isLearned}
            key={title}
          />
        ))}
      </div>

      <RestartButton className={styles.button} />
    </Card>
  );
};
