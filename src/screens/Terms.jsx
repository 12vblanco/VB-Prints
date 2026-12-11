import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { resetCookieConsentValue } from "react-cookie-consent";
import { CONSENT_COOKIE } from "../analytics";
import MainContainer from "../components/MainContainer";
import StyledContainer from "../components/StyledContainer";

const resetConsent = () => {
  resetCookieConsentValue(CONSENT_COOKIE);
  window.location.reload();
};

const TermsAndConditions = () => (
  <MainContainer>
    <StyledContainer>
      <Content>
        <h1>Terms and Conditions</h1>
        <p>
          Welcome to Victor Blanco Prints.
          <br /> These terms and conditions outline the rules and regulations for the use of my
          website.
        </p>
        <h3>1. Privacy &amp; Data Protection</h3>
        <p>
          I follow the UK General Data Protection Regulation (UK GDPR). I only collect the personal
          data you choose to send me through the contact form and, if you agree to it, anonymous
          analytics data (see sections 2 and 5).
        </p>
        <h3>2. Cookies</h3>
        <p>
          This website only sets cookies if you accept them in the cookie banner. They are used by
          Google Analytics, plus one cookie that remembers your choice. If you decline, no analytics
          cookies are set.{" "}
          <button
            type="button"
            onClick={resetConsent}
            style={{
              background: "none",
              border: 0,
              padding: 0,
              font: "inherit",
              color: "var(--red)",
              cursor: "pointer",
              textDecoration: "underline",
            }}
          >
            Change your cookie choice
          </button>
          .
        </p>
        <h3>3. License</h3>
        <p>
          Unless otherwise stated, Victor Blanco owns the intellectual property rights for all
          material on this website, including the images of the prints. All intellectual property
          rights are reserved.
        </p>
        <h3>4. Contact Form</h3>
        <p>
          Messages sent through the contact form are processed by Netlify, which hosts this website.
          Any information you provide will only be used to reply to your enquiry and will not be
          shared with third parties without your explicit consent.
        </p>
        <h3>5. Google Analytics</h3>
        <p>
          If you accept cookies, I use Google Analytics to understand, anonymously, how visitors use
          this website and where they come from. In that case Google processes data about your visit
          under its own privacy policy.
        </p>
        <h3>6. Limitation of Liability</h3>
        <p>
          To the fullest extent permitted by applicable law, I exclude all liability for damages
          arising out of or in connection with your use of this website.
        </p>
        <h3>7. Governing Law</h3>
        <p>
          Any claim related to this website shall be governed by the laws of the UK without regard
          to its conflict of law provisions.
        </p>
        <h3>8. Changes</h3>
        <p>I may amend or change these terms and conditions at any time without prior notice.</p>
        <h3>Contact</h3>
        <p>
          If you have any questions about these terms and conditions, please contact me using the
          form{" "}
          <NavLink to="/contact" style={{ color: "var(--red)" }}>
            here
          </NavLink>
          .
        </p>
      </Content>
    </StyledContainer>
  </MainContainer>
);

// Headings scale with the screen so they don't dominate small phones.
const Content = styled.div`
  max-width: 1040px;
  margin-top: 2rem;
  padding: 0 1.25rem;

  h1 {
    font-size: clamp(1.75rem, 6vw, 2.5rem);
    line-height: 1.2;
    margin-bottom: 0.75rem;
  }
  h3 {
    font-size: clamp(1.1rem, 4vw, 1.35rem);
    margin: 1.5rem 0 0.25rem;
  }
  p {
    font-size: clamp(1rem, 3.5vw, 1.125rem);
    line-height: 1.55;
  }
`;

export default TermsAndConditions;
