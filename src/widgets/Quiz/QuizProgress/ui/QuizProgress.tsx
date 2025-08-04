import { useSelector } from "react-redux";
import { store } from "@/app/AppStore";

import { Card } from "@/shared/ui/Card";
import { Progress } from "@/shared/ui/Progress";

import styles from "./QuizProgress.module.css";

type RootState = ReturnType<typeof store.getState>;

export const QuizProgress = () => {
  const currentQuestion = useSelector(
    (state: RootState) => state.quiz.currentQuestion
  );
  const totalQuestions = useSelector(
    (state: RootState) => state.quiz.totalQuestions
  );

  return (
    <Card className={styles.progress}>
      <Progress
        title="Вопросы собеседования"
        current={currentQuestion}
        total={totalQuestions}
      />
    </Card>
  );
};
