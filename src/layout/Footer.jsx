import { NavLink } from "react-router-dom";
import styled from "styled-components";

const Footer = () => (
  <FooterEl>
    <NavLink to="/contact" className="copy">
      &copy; Victor Blanco 2019&ndash;{new Date().getFullYear()}
    </NavLink>
    <NavLink to="/terms" className="terms">
      Terms &amp; conditions
    </NavLink>
  </FooterEl>
);

const FooterEl = styled.footer`
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  height: var(--footer-h);
  padding: 0 0.4rem;
  background: #f4f7f8;
  color: black;
  font-size: 0.8125rem;
  font-weight: 500;
  z-index: 24;
`;

export default Footer;
