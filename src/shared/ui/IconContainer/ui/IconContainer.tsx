import type { HTMLAttributes, PropsWithChildren } from "react";

import styles from "./IconContainer.module.css";

export const IconContainer = ({
  children,
  className,
  ...props
}: PropsWithChildren & HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={`${styles.IconContainer} ${className}`} {...props}>
      {children}
    </div>
  );
};
