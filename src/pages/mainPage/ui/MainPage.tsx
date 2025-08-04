import { Navigate } from "react-router-dom";

import { ROUTES } from "@/shared/config/router/routes";

export const MainPage = () => {
  return <Navigate to={ROUTES.quiz.create} />;
};

export default MainPage;
