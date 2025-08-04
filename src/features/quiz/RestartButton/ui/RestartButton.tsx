import { useNavigate } from "react-router-dom";

import { Button } from "@/shared/ui/Button";

interface RestartQuizButtonProps {
  className?: string;
}

export const RestartButton = ({ className }: RestartQuizButtonProps) => {
  const navigate = useNavigate();

  return (
    <Button
      size="large"
      className={className}
      onClick={() => navigate("/create-quiz")}
    >
      <p>Пройти заново</p>
    </Button>
  );
};
