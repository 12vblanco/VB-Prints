import { useSearchParams } from "react-router-dom";
import styled from "styled-components";
import Picture from "../../components/Picture";
import { products } from "../home/Prints";

// Netlify detects this form from the static copy in index.html:
// keep the field names in both places in sync.
const Form = () => {
  const [params] = useSearchParams();
  const print = params.get("print");
  // Show the print being enquired about, or the first print in the gallery.
  const enquired = products.find((p) => p.name === print);
  const shown = enquired ?? products[0];

  if (params.has("sent")) {
    return (
      <Div>
        <FromContainer>
          <H1>Thank you!</H1>
          <p>Your message has been sent. I&rsquo;ll get back to you soon.</p>
        </FromContainer>
      </Div>
    );
  }

  return (
    <Div>
      <Layout>
        <Figure>
          <Picture
            src={shown.img}
            alt={`${shown.name}, woodblock print of tree rings`}
            sizes="(orientation: landscape) 544px, 327px"
            className="contact-img"
            eager
          />
        </Figure>
        <FromContainer>
          <H1>Get in touch</H1>
          <StyledForm
            name="contact"
            method="POST"
            action="/contact?sent=1"
            data-netlify="true"
            netlify-honeypot="bot-field"
          >
            <input type="hidden" name="form-name" value="contact" />
            <p hidden>
              <label>
                Don&rsquo;t fill this in: <input name="bot-field" />
              </label>
            </p>

            <Label htmlFor="name">
              Your name
              <Input id="name" type="text" name="name" autoComplete="name" />
            </Label>

            <Label htmlFor="email">
              Your email
              <span style={{ color: "var(--red)", fontSize: "1.5rem" }}>*</span>
              <Input id="email" type="email" name="email" autoComplete="email" required />
            </Label>

            <Label htmlFor="message">
              Message
              <span style={{ color: "var(--red)", fontSize: "1.5rem" }}>*</span>
              <StyledTextArea
                key={print}
                id="message"
                name="message"
                required
                rows={6}
                defaultValue={print ? `Hi Victor, I'm interested in the print "${print}".\n\n` : ""}
              />
            </Label>

            <CheckboxLabel htmlFor="consent">
              <Checkbox id="consent" type="checkbox" name="consent" required />
              <CheckText>
                I am happy to receive emails regarding this message
                <span style={{ color: "var(--red)", fontSize: "1.5rem" }}>*</span>
              </CheckText>
            </CheckboxLabel>

            <InputButton type="submit" value="Send" />
          </StyledForm>
        </FromContainer>
      </Layout>
    </Div>
  );
};

const Div = styled.div`
  width: 100%;
  position: relative;
`;

// Image beside the form in landscape, above it (smaller) in portrait.
const Layout = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;

  /* Side by side, centred on the same horizontal line. */
  @media (orientation: landscape) {
    flex-direction: row;
    gap: 3rem;
    padding: 0 1rem;
  }
  /* Phones in landscape: the form is taller than the screen, so align to the top. */
  @media (orientation: landscape) and (max-height: 500px) {
    align-items: flex-start;
  }
`;

const Figure = styled.figure`
  flex-shrink: 0;
  width: min(90vw, 432px);

  @media (orientation: landscape) {
    width: min(60vw, 720px);
  }
  /* Phones in landscape: keep the image within the short screen height (~70vh). */
  @media (orientation: landscape) and (max-height: 500px) {
    width: min(54vw, 100vh);
  }

  /* Landscape frame with the portrait print turned 90° inside it.
     The image's width equals the frame's height (680/900 of its width). */
  position: relative;
  aspect-ratio: 900 / 680;
  overflow: hidden;
  border-radius: 5px;
  box-shadow: 0.1875rem 0.3125rem 1.125rem rgba(3, 3, 3, 0.5);

  .contact-img {
    position: absolute;
    top: 50%;
    left: 50%;
    width: calc(100% * 680 / 900);
    height: auto;
    transform: translate(-50%, -50%) rotate(90deg);
  }
`;

const FromContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 0 1rem 2rem;
  @media (max-width: 640px) {
    padding: 0 2rem 1rem;
  }
  /* Beside the image, size to the form so the pair stays centred. */
  @media (orientation: landscape) {
    width: auto;
    padding: 0 1rem;
  }
`;

const H1 = styled.h1`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  font-weight: 700;
  @media (max-width: 640px) {
    margin-bottom: 0.6rem;
  }
`;

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  max-width: 460px;
  min-width: 300px;
  margin: 0 auto;
  @media (max-width: 640px) {
    max-width: 360px;
    min-width: 300px;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 0.4375rem;
  height: 2.625rem;
  border: 0 solid black;
  border-bottom: 0.2rem solid var(--dark);
  outline: 0;
  font-size: 1.125rem;
  background: transparent;
  @media (max-width: 640px) {
    width: 94%;
  }
`;

const StyledTextArea = styled.textarea`
  width: 100%;
  padding: 0.4375rem;
  min-height: 140px;
  border: 0 solid black;
  border-bottom: 0.2rem solid var(--dark);
  outline: 0;
  font-size: 1.125rem;
  background: transparent;
  resize: vertical;
  font-family: inherit;
  @media (max-width: 640px) {
    width: 94%;
  }
`;

const Label = styled.label`
  font-size: 1rem;
  margin-bottom: 1rem;
  display: flex;
  flex-direction: column;
`;

const CheckboxLabel = styled.label`
  font-size: 1rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: flex-start;
`;

const Checkbox = styled.input`
  height: 1.125rem;
  width: 1.125rem;
  border: 0.2rem solid black;
  margin-top: 0.2rem;
  margin-right: 0.5rem;
  flex-shrink: 0;
  &:checked {
    background-color: transparent;
    color: var(--dark);
  }
`;

const CheckText = styled.span`
  text-align: left;
  font-size: 0.7rem;
  line-height: 1.5;
  @media (max-width: 640px) {
    width: 94%;
  }
`;

const InputButton = styled.input`
  background-color: var(--bright);
  color: var(--dark);
  padding: 0.6rem 0.8rem;
  border-radius: 1.2rem;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  border: 0.2rem solid var(--dark);
  display: block;
  margin: 0.6rem auto 0.2rem auto;

  &:hover {
    opacity: 0.8;
    transition: opacity 0.2s;
  }
`;

export default Form;
