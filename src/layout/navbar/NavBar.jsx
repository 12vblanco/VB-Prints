import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import BurgerMenu from "./BurgerMenu";
import NavMenu from "./NavMenu";

const DESKTOP_QUERY = "(min-width: 1141px)";

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

const Navbar = () => {
  const isDesktop = useMediaQuery(DESKTOP_QUERY);

  return (
    <StyledNav>
      <Link to="/" aria-label="Victor Blanco Prints, home">
        <LogoDiv>
          <Name>Victor Blanco</Name>
        </LogoDiv>
      </Link>
      {isDesktop ? (
        <NavUl>
          <NavMenu />
        </NavUl>
      ) : (
        <BurgerMenu />
      )}
    </StyledNav>
  );
};

const StyledNav = styled.nav`
  position: fixed;
  top: 0;
  left: 50%;
  transform: translate(-50%);
  background: #f4f7f8;
  display: flex;
  width: 100vw;
  height: 110px;
  max-width: 140rem;
  align-items: center;
  justify-content: space-evenly;
  z-index: 123;

  @media (max-width: 400px) {
    height: 5rem;
  }
`;

const LogoDiv = styled.div`
  display: flex;
  margin-left: 4.4rem;
  align-items: center;
  justify-content: space-around;

  @media (max-width: 480px) {
    margin: 0;
  }
`;

const NavUl = styled.ul`
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin-top: 1rem;
`;

const Name = styled.span`
  font-family: "Poppins", sans-serif;
  font-weight: 900;
  font-size: 3.5rem;
  letter-spacing: -0.16rem;
  @media (max-width: 1800px) {
    font-size: 3.25rem;
  }
  @media (max-width: 685px) {
    font-size: 2.5rem;
  }
  @media (max-width: 610px) {
    font-size: 1.6rem;
    /* The tight letter-spacing swallows the space at this size. */
    word-spacing: 0.3em;
  }
`;

export default Navbar;
