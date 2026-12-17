import { NavLink } from "react-router-dom";
import { NavbarStyled } from "./Navbar.styled";

export const Navbar = () => {
  return (
    <NavbarStyled>
      <ul>
        <li>
          <NavLink to="/" end>
            Forside
          </NavLink>
        </li>
        <li>
          <NavLink to="/om">Om</NavLink>
        </li>
      </ul>
    </NavbarStyled>
  );
};
