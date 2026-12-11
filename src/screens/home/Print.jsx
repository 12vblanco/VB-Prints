import { useEffect, useId, useRef, useState } from "react";
import { ImInfo } from "react-icons/im";
import { Link } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import Picture from "../../components/Picture";

const Print = ({ product, eager }) => {
  const [showInfo, setShowInfo] = useState(false);
  const leaveTimer = useRef();
  const infoId = useId();

  useEffect(() => () => clearTimeout(leaveTimer.current), []);

  const handleMouseEnter = () => clearTimeout(leaveTimer.current);
  const handleMouseLeave = () => {
    leaveTimer.current = setTimeout(() => setShowInfo(false), 1200);
  };

  return (
    <CardDiv onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <ImgDiv>
        <InfoButton
          type="button"
          onClick={() => setShowInfo((v) => !v)}
          aria-expanded={showInfo}
          aria-controls={infoId}
          aria-label={`${showInfo ? "Hide" : "Show"} details for ${product.name}`}
          $active={showInfo}
        >
          <ImInfo aria-hidden="true" />
        </InfoButton>
        {showInfo && (
          <Description id={infoId}>
            <p>{product.description}</p>
            <Story>{product.story}</Story>
          </Description>
        )}
        <Picture
          src={product.img}
          alt={`${product.name}, woodblock print of tree rings`}
          sizes="(max-width: 360px) 300px, 340px"
          className="print-img"
          eager={eager}
        />
      </ImgDiv>
      <Footer>
        <Name>{product.name}</Name>
        <Row>
          <Format>{product.format}</Format>
          <Enquire to={`/contact?print=${encodeURIComponent(product.name)}`}>Enquire</Enquire>
        </Row>
      </Footer>
    </CardDiv>
  );
};

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const CardDiv = styled.div`
  position: relative;
  width: 340px;
  height: 530px;
  overflow: hidden;
  border-radius: 5px;
  box-shadow: 0.1875rem 0.3125rem 1.125rem rgba(3, 3, 3, 0.5);
  transform: scale(0.95);
  transition:
    box-shadow 0.7s,
    transform 0.5s;
  &:hover {
    transform: scale(1);
    box-shadow: 0 3.75em 5em -1.875em rgba(0, 0, 0, 0.4);
  }
  @media (max-width: 360px) {
    width: 300px;
    height: 467px;
  }
`;

const ImgDiv = styled.div`
  position: relative;
  width: 100%;
  height: 444.5px;
  @media (max-width: 360px) {
    height: 380px;
  }

  .print-img {
    display: block;
    border-radius: 4px 4px 0 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const InfoButton = styled.button`
  position: absolute;
  top: 0.6rem;
  left: 0.6rem;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  font-size: 1.9rem;
  color: var(--dark);
  background: rgba(244, 247, 248, 0.85);
  border: 0;
  border-radius: 50%;
  cursor: pointer;
  transition: opacity 0.4s linear;

  /* On devices with a mouse, reveal on hover; touch devices always see it. */
  @media (hover: hover) {
    opacity: ${({ $active }) => ($active ? 1 : 0)};
    ${CardDiv}:hover &,
    &:focus-visible {
      opacity: 1;
    }
  }
`;

const Description = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow-y: auto;
  white-space: pre-line;
  background: rgba(238, 238, 237, 0.94);
  font-size: 1rem;
  font-weight: 500;
  padding: 4rem 1.25rem 1.5rem;
  border-radius: 4px 4px 0 0;
  animation: ${fadeIn} 0.4s ease;

  p {
    font-size: inherit;
  }
  @media (max-width: 360px) {
    font-size: 0.875rem;
  }
`;

const Story = styled.p`
  margin-top: 1.25rem;
  font-weight: 300;
`;

const Footer = styled.div`
  padding: 0.3rem 0.75rem 0 0.5rem;
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: 0.15rem;
`;

const Name = styled.h2`
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  letter-spacing: -0.03rem;
  font-size: 1.3rem;
  font-style: italic;
  font-weight: 500;
  @media (max-width: 360px) {
    font-size: 1.2rem;
  }
`;

const Format = styled.p`
  font-size: 0.95rem;
  font-weight: 300;
  @media (max-width: 360px) {
    font-size: 0.9rem;
  }
`;

const Enquire = styled(Link)`
  flex-shrink: 0;
  padding: 0.25rem 0.75rem;
  border: 0.15rem solid var(--dark);
  border-radius: 1.2rem;
  font-size: 0.9rem;
  font-weight: 700;
  transition:
    color 0.2s,
    border-color 0.2s;
  &:hover,
  &:focus-visible {
    color: var(--red);
    border-color: var(--red);
  }
`;

export default Print;
