import type { ButtonOption } from "./types";

export const tagsByVariants: Record<ButtonOption, "button"> = {
  primary: "button",
  secondary: "button",
  final: "button",
  purple: "button",
};

export const getTagByVariant = (variant: ButtonOption) => {
  return tagsByVariants[variant];
};
