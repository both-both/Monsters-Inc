import type { ReactNode } from "react";

export type ContentWrapperProps = {
  title: string;
  description: string;
  heading?: string;
  noIndex?: boolean;
  children: ReactNode;
};
