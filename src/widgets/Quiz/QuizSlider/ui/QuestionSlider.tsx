import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { store } from "@/app/AppStore";

import { completeQuiz } from "@/entities/quiz";

import { Card } from "@/shared/ui/Card";

import { CurrentQuestion } from "./CurrentQuestion/CurrentQuestion";

import { SwitchQuestion } from "@/features/quiz/SwitchQuestion";
import { CompleteButton } from "@/features/quiz/CompleteButton";

import styles from "./QuestionSlider.module.css";

import { ROUTES } from "@/shared/config/router/routes";

type RootState = ReturnType<typeof store.getState>;
type AppDispatch = typeof store.dispatch;

export const QuestionSlider = () => {
  const dispatch: AppDispatch = useDispatch();
  const navigate = useNavigate();

  const questions = useSelector((state: RootState) => state.quiz.questions);
  const currentQuestion = useSelector(
    (state: RootState) => state.quiz.currentQuestion
  );

  const onCompleteQuiz = () => {
    dispatch(completeQuiz());
    navigate(ROUTES.quiz.result);
  };

  return (
    <Card>
      <div className={styles.inner}>
        <SwitchQuestion />

        <CurrentQuestion question={questions[currentQuestion - 1]} />

        <CompleteButton onClick={onCompleteQuiz} />
      </div>
    </Card>
  );
};
