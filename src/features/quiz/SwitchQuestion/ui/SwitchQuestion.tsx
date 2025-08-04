import { useSelector, useDispatch } from "react-redux";
import { store } from "@/app/AppStore";

import { setCurrentQuestion } from "@/entities/quiz";
import { ArrowButton } from "@/shared/ui/ArrowButton";

import styles from "./SwitchQuestion.module.css";

type RootState = ReturnType<typeof store.getState>;
type AppDispatch = typeof store.dispatch;

export const SwitchQuestion = () => {
  const dispatch: AppDispatch = useDispatch();

  const currentQuestion = useSelector(
    (state: RootState) => state.quiz.currentQuestion
  );
  const totalQuestions = useSelector(
    (state: RootState) => state.quiz.totalQuestions
  );

  const handleNextQusetion = () => {
    dispatch(setCurrentQuestion(currentQuestion + 1));
  };

  const handlePreviousQusetion = () => {
    dispatch(setCurrentQuestion(currentQuestion - 1));
  };

  return (
    <div className={styles.switch}>
      <ArrowButton
        option="back"
        disabled={currentQuestion === 1}
        onClick={handlePreviousQusetion}
      />

      <ArrowButton
        option="next"
        disabled={currentQuestion === totalQuestions}
        onClick={handleNextQusetion}
      />
    </div>
  );
};
