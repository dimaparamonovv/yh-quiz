import { Navigate } from "react-router-dom";

import { useAppSelector } from "@/shared/hooks/UseAppSelector";

import { PassedQuestions } from "@/widgets/Quiz/PassedQuestions";

import { ROUTES } from "@/shared/config/router/routes";

export const QuizResultPage = () => {
  const isCompleted = useAppSelector((state) => state.quiz.isCompleted);

  if (!isCompleted) return <Navigate to={ROUTES.quiz.create} replace />;

  return (
    <div>
      <PassedQuestions />
    </div>
  );
};
