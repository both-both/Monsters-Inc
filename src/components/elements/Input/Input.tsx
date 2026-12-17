import { forwardRef } from "react";
import type { InputProps } from "./Input.types";
import { InputStyled } from "./Input.styled";

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      id,
      type = "text",
      name,
      placeholder,
      value,
      onChange,
      onBlur,
      className,
    },
    ref,
  ) => {
    return (
      <InputStyled
        ref={ref}
        id={id}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={className}
      />
    );
  },
);
