import styled from "styled-components";
import Form from "./Form";

const Contact = () => (
  <Page>
    <Form />
  </Page>
);

// Fills the screen between the fixed navbar and footer and centres the content in it.
const Page = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 110px;
  min-height: calc(100vh - 110px - var(--footer-h));
  min-height: calc(100dvh - 110px - var(--footer-h));
  /* Bottom padding of half the navbar height shifts the centre up to compensate for it. */
  padding: 1rem 0 55px;

  /* Short screens: no spare height to centre in, so skip it rather than scroll. */
  @media (max-height: 799px) {
    padding-bottom: 1rem;
  }

  @media (max-width: 400px) {
    margin-top: 5rem;
    min-height: calc(100vh - 5rem - var(--footer-h));
    min-height: calc(100dvh - 5rem - var(--footer-h));
    padding-bottom: 2.5rem;
  }
`;

export default Contact;
