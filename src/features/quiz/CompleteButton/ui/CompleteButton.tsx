import type { ButtonHTMLAttributes } from "react";

import { Button } from "@/shared/ui/Button";

import styles from "./CompleteButton.module.css";

export const CompleteButton = ({
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) => {
  return (
    <Button size="medium" variant="final" className={styles.button} {...props}>
      Завершить
    </Button>
  );
};
