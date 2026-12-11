import { NavLink } from "react-router-dom";
import styled from "styled-components";

const NavMenu = ({ closeMenu }) => (
  <>
    <StyledLink>
      <NavLink to="/" end onClick={closeMenu}>
        Home
      </NavLink>
    </StyledLink>
    <StyledLink>
      <NavLink to="/bio" onClick={closeMenu}>
        Bio
      </NavLink>
    </StyledLink>
    <StyledLink>
      <NavLink to="/contact" onClick={closeMenu}>
        Contact
      </NavLink>
    </StyledLink>
  </>
);

const StyledLink = styled.li`
  list-style: none;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1.55rem;
  margin: 1.25rem;
  font-weight: 400;
  a:hover,
  .active {
    color: var(--red);
  }
`;

export default NavMenu;
