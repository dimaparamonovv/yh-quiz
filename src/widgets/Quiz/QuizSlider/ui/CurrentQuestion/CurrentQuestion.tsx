import { useDispatch, useSelector } from "react-redux";
import { store } from "@/app/AppStore";

import { markQuestionAsLearned } from "@/entities/quiz";

import type { QuizQuestion } from "@/entities/quiz";

import { Image } from "@/shared/ui/Image";
import { ShowAnswer } from "@/features/quiz/ShowAnswer";
import { AnswerButtons } from "@/features/quiz/AnswerButtons";
import mockQuestionImage from "@/shared/assets/mockQuestion.svg";

import styles from "./CurrentQuestion.module.css";

type RootState = ReturnType<typeof store.getState>;
type AppDispatch = typeof store.dispatch;

interface CurrentQuestionProps {
  question: QuizQuestion;
}

export const CurrentQuestion = ({ question }: CurrentQuestionProps) => {
  const dispatch: AppDispatch = useDispatch();
  const currentQuestion = useSelector(
    (state: RootState) => state.quiz.currentQuestion
  );

  const handleIsLearned = (isLearned: boolean) => {
    dispatch(
      markQuestionAsLearned({ questionIndex: currentQuestion - 1, isLearned })
    );
  };

  return (
    <div className={styles.grid}>
      <div className={styles.left}>
        <div>
          <p className={styles.title}>{question.title}</p>

          <ShowAnswer answer={question.shortAnswer} />
        </div>

        <AnswerButtons
          onChange={handleIsLearned}
          isLearned={question.isLearned}
        />
      </div>

      <div className={styles.right}>
        <Image
          className={styles.image}
          imageSrc={question.imageSrc ?? mockQuestionImage}
          alt={question.title}
        />
      </div>
    </div>
  );
};
