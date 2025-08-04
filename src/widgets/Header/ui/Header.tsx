import { Link } from "react-router-dom";

import { Logo } from "@/shared/ui/Logo";
import { Button } from "@/shared/ui/Button";

import styles from "./Header.module.css";

export const Header = () => {
  return (
    <header className={styles.header}>
      <div className="container" style={{ paddingBottom: 0, paddingTop: 0 }}>
        <div className={styles.inner}>
          <Link to="/" className={styles.logo}>
            <Logo />
          </Link>

          <nav className={styles.nav}>
            <Link to="/" className={styles.link}>
              База вопросов
            </Link>

            <Link to="/" className={styles.link}>
              Тренажер
            </Link>
          </nav>

          <div className={styles.actions}>
            <Link to="/" className={styles.login}>
              Вход
            </Link>

            <Button variant="purple" size="medium">
              Регистрация
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
