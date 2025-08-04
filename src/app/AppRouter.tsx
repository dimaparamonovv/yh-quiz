import { createBrowserRouter } from "react-router-dom";

import { HomeLayout } from "./layouts/HomeLayout";
import { MainPage } from "@/pages/mainPage";
import { QuizLayout } from "./layouts/QuizLayout";

import { CreateQuizPage } from "@/pages/quiz/CreateQuizPage";
import { QuizPage } from "@/pages/quiz/QuizPage";
import { QuizResultPage } from "@/pages/quiz/QuizResultPage";

import { Error } from "@/pages/page404";

import { ROUTES } from "@/shared/config/router/routes";

export const router = createBrowserRouter([
  {
    element: <HomeLayout />,
    children: [
      { path: ROUTES.main, element: <MainPage /> },
      { path: "*", element: <Error /> },
      {
        element: <QuizLayout />,
        children: [
          { path: ROUTES.quiz.create, element: <CreateQuizPage /> },
          { path: ROUTES.quiz.page, element: <QuizPage /> },
          { path: ROUTES.quiz.result, element: <QuizResultPage /> },
        ],
      },
    ],
  },
]);
