import type { ReactNode } from "react";

export type ContainerTag =
  | "div"
  | "section"
  | "article"
  | "header"
  | "footer"
  | "nav";

export type ContainerProps = {
  as?: ContainerTag;
  maxWidth?: string;
  children: ReactNode;
  className?: string;
};
