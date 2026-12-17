import { useForm } from "react-hook-form";
import { loginSchema, type LoginFormValues } from "./LoginForm.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginFormStyled } from "./LoginForm.styled";
import { FormGroup } from "../FormGroup/FormGroup";
import { Label } from "../../elements/Label/Labet";
import { Input } from "../../elements/Input/Input";
import { ErrorText } from "../../elements/ErrorText/ErrorText";
import { Button } from "../../elements/Button/Button";

export const LoginForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (data: LoginFormValues) => {
    console.log(data);
    reset();
  };

  return (
    <LoginFormStyled onSubmit={handleSubmit(onSubmit)} noValidate>
      <FormGroup>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="Indtast din email"
          {...register("email")}
        />
        {errors.email && <ErrorText>{errors.email.message}</ErrorText>}
      </FormGroup>

      <FormGroup>
        <Label htmlFor="password">Adgangskode</Label>
        <Input
          id="password"
          type="password"
          placeholder="Indtast din adgangskode"
          {...register("password")}
        />
        {errors.password && <ErrorText>{errors.password.message}</ErrorText>}
      </FormGroup>

      <Button type="submit">Log ind</Button>
    </LoginFormStyled>
  );
};
