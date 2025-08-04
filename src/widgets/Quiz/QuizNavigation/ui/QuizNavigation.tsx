import { useLocation } from "react-router-dom";

import { QuizNavigationItem } from "./QuizNavigationItem/QuizNavigationItem";
import { quizNavigation } from "../model/quizNavigationConstants";

import { ROUTES } from "@/shared/config/router/routes";

import styles from "./QuizNavigation.module.css";

export const QuizNavigation = () => {
  const location = useLocation();

  const currentPathIndex = quizNavigation.findIndex(
    (item) => item.path === location.pathname
  );

  const filteredNavigation = quizNavigation
    .filter(
      (item) =>
        !(
          location.pathname === ROUTES.quiz.result &&
          item.path === ROUTES.quiz.page
        )
    )
    .slice(0, currentPathIndex + 1);

  return (
    <div className={styles.wrapper}>
      {filteredNavigation.map(({ path, name }, index) => (
        <QuizNavigationItem
          path={path}
          name={name}
          isFirst={index === 0}
          key={name}
          backArrow={false}
        />
      ))}
    </div>
  );
};
