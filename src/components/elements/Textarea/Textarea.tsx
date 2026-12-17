import { forwardRef } from "react";
import type { TextareaProps } from "./Textarea.types";
import { TextareaStyled } from "./Textarea.styled";

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    { id, name, placeholder, value, rows = 4, onChange, onBlur, className },
    ref,
  ) => {
    return (
      <TextareaStyled
        ref={ref}
        id={id}
        name={name}
        placeholder={placeholder}
        value={value}
        rows={rows}
        onChange={onChange}
        onBlur={onBlur}
        className={className}
      />
    );
  },
);
