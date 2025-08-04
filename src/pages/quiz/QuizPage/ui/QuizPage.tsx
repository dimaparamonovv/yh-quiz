import { Navigate, useLocation } from "react-router-dom";

import { useGetQuizQuery } from "@/entities/quiz";

import { QuizProgress } from "@/widgets/Quiz/QuizProgress";
import { QuestionSlider } from "@/widgets/Quiz/QuizSlider";

import { ROUTES } from "@/shared/config/router/routes";

export const QuizPage = () => {
  const location = useLocation();

  const { isLoading } = useGetQuizQuery(location.state);

  if (!location.state) return <Navigate to={ROUTES.quiz.create} replace />;
  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <QuizProgress />

      <QuestionSlider />
    </div>
  );
};
