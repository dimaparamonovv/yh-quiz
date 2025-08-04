import type { ButtonHTMLAttributes, ReactNode } from "react";
import { forwardRef } from "react";

import cn from "classnames";
import styles from "./Button.module.css";

import type { ButtonOption } from "../model/types";
import { getTagByVariant, tagsByVariants } from "../model/buttonUtils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  size?: "large" | "medium";
  variant?: ButtonOption;
}

export const Button = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(
  (
    { children, variant = "primary", size = "large", className, ...props },
    ref
  ) => {
    const element = getTagByVariant(variant);

    const Tag = element as React.ElementType;

    return (
      <Tag
        ref={ref}
        className={cn(
          styles[tagsByVariants[variant]],
          styles[variant],
          element === "button" && styles[size],
          className
        )}
        {...props}
      >
        {children}
      </Tag>
    );
  }
);
