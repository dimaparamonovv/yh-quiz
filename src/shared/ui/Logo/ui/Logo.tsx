import type { HTMLAttributes } from "react";

import logo from "@/shared/assets/logo.svg";

interface LogoProps {
  image?: boolean;
}

export const Logo = ({
  image,
  ...props
}: LogoProps & HTMLAttributes<HTMLDivElement>) => {
  return (
    <div {...props}>
      <img src={logo} alt="YeaHub logotype" />
    </div>
  );
};
