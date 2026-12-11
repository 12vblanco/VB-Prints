import { useEffect, useState } from "react";
import styled from "styled-components";
import NavMenu from "./NavMenu";

const BurgerMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  // Close with the Escape key.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <>
      <BurgerDiv>
        <BurgerIcon
          type="button"
          className={isOpen ? "open" : "closed"}
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          <Line />
          <Line />
          <Line />
        </BurgerIcon>
      </BurgerDiv>
      <BurgerToggled id="mobile-menu" $isOpen={isOpen}>
        <NavMenu closeMenu={closeMenu} />
      </BurgerToggled>
    </>
  );
};

const BurgerDiv = styled.div`
  display: flex;
  margin-right: 4%;

  @media (max-width: 640px) {
    margin-right: 7%;
  }
`;

const BurgerToggled = styled.ul`
  position: fixed;
  top: 6.875rem;
  right: ${({ $isOpen }) => ($isOpen ? "0" : "-100%")};
  visibility: ${({ $isOpen }) => ($isOpen ? "visible" : "hidden")};
  width: 100%;
  height: calc(100vh - 6.875rem);
  background: var(--bright);
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  transition:
    right 0.4s ease-in-out,
    visibility 0.4s;
  @media (max-width: 640px) {
    top: 6rem;
  }
  @media (max-width: 400px) {
    top: 80px;
  }
`;

// Three bars that turn into an × when open.
const BurgerIcon = styled.button`
  position: relative;
  width: 2.75rem;
  height: 2.75rem;
  margin-top: 1rem;
  margin-left: 1.375rem;
  padding: 0;
  background: none;
  border: 0;
  cursor: pointer;

  @media (max-width: 410px) {
    margin-left: 0;
    margin-top: 0.8rem;
  }

  &.open span:nth-child(1) {
    transform: translateY(0.6rem) rotate(45deg);
  }
  &.open span:nth-child(2) {
    opacity: 0;
  }
  &.open span:nth-child(3) {
    transform: translateY(-0.6rem) rotate(-45deg);
  }
`;

const Line = styled.span`
  position: absolute;
  left: 0.375rem;
  width: 2rem;
  height: 0.25rem;
  border-radius: 0.125rem;
  background: var(--dark);
  transition:
    transform 0.3s ease-in-out,
    opacity 0.2s ease-in-out;

  &:nth-child(1) {
    top: 0.65rem;
  }
  &:nth-child(2) {
    top: 1.25rem;
  }
  &:nth-child(3) {
    top: 1.85rem;
  }
`;

export default BurgerMenu;
