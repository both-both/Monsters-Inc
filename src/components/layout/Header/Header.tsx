import { Container } from "../../elements/Container/Container";
import { Navbar } from "../NavBar/NavBar";
import { HeaderStyled } from "./Haeder.styled";

export const Header = () => {
  return (
    <HeaderStyled>
      <Container>
        <Navbar />
      </Container>
    </HeaderStyled>
  );
};
