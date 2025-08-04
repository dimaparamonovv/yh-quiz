import { Outlet } from "react-router-dom";

import { QuizNavigation } from "@/widgets/Quiz/QuizNavigation";

export const QuizLayout = () => {
  return (
    <div className="container">
      <QuizNavigation />

      <main>
        <Outlet />
      </main>
    </div>
  );
};
