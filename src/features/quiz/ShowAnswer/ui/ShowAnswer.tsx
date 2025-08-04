import { useEffect, useState } from "react";

import { HtmlText } from "@/shared/ui/HtmlText";

import styles from "./ShowAnswer.module.css";

interface ShowAnswerProps {
  answer: string;
}

export const ShowAnswer = ({ answer }: ShowAnswerProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(false);
  }, [answer]);

  return (
    <div>
      {isVisible && <HtmlText html={answer} />}

      <div
        className={styles.wraper}
        onClick={() => setIsVisible((prev) => !prev)}
      >
        <p className={styles.title}>
          {isVisible ? "Скрыть ответ" : "Посмотреть ответ"}
        </p>
      </div>
    </div>
  );
};
