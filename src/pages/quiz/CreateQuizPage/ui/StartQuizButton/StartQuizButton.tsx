import { useNavigate } from "react-router-dom";

import { useDefaultFilters } from "../../model/useDefaultFilters";
import { ROUTES } from "@/shared/config/router/routes";

import { Button } from "@/shared/ui/Button";
import { ArrowRight } from "@/shared/ui/Icons/ArrowRight/ArrowRight";

interface StartQuizButton {
  className: string;
}

export const StartQuizButton = ({ className }: StartQuizButton) => {
  const navigate = useNavigate();

  const { defaultFilters } = useDefaultFilters();

  const onStartQuiz = () => {
    navigate(ROUTES.quiz.page, {
      state: defaultFilters,
    });
  };

  return (
    <Button
      size="medium"
      children={
        <>
          Начать <ArrowRight />
        </>
      }
      onClick={onStartQuiz}
      className={className}
    />
  );
};
