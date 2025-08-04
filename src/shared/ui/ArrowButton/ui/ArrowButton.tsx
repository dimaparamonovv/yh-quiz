import type { ButtonHTMLAttributes } from "react";
import { ChevronLeft } from "@/shared/ui/Icons/ChevronLeft";
import { ChevronRight } from "@/shared/ui/Icons/ChevronRight/ChevronRight";

import styles from "./ArrowButton.module.css";

interface ArrowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  option: "back" | "next";
}

export const ArrowButton = ({ option, ...props }: ArrowButtonProps) => {
  return (
    <button className={`${styles.button} ${styles[option]}`} {...props}>
      {option === "back" && (
        <>
          <span className={styles.icon}>
            <ChevronLeft />
          </span>
          <span className={styles.text}>Назад</span>
        </>
      )}
      {option === "next" && (
        <>
          <span className={styles.text}>Далее</span>
          <span className={styles.icon}>
            <ChevronRight />
          </span>
        </>
      )}
    </button>
  );
};
