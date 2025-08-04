import { NavLink, useLocation } from "react-router-dom";

import { CaretRight } from "@/shared/ui/Icons/CaretRight";

import styles from "./QuizNavigationItem.module.css";

interface QuizNavigationItemProps {
  path: string;
  name: string;
  isFirst: boolean;
  backArrow: boolean;
}

export const QuizNavigationItem = ({
  path,
  name,
  isFirst,
}: QuizNavigationItemProps) => {
  const location = useLocation();

  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      {!isFirst && (
        <CaretRight
          className={`${styles.icon} ${
            location.pathname === path && styles.activeIcon
          }`}
        />
      )}

      <NavLink
        className={({ isActive }) =>
          `${styles.link} ${isActive && styles.active}`
        }
        to={path}
      >
        {name}
      </NavLink>
    </div>
  );
};
