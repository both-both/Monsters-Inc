import { Container } from "../../elements/Container/Container";
import { FooterStyled } from "./Footer.styled";

export const Footer = () => {
  return (
    <FooterStyled>
      <Container>
        <p>© {new Date().getFullYear()} Mit Projekt</p>
      </Container>
    </FooterStyled>
  );
};
