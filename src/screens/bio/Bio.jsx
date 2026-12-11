import styled from "styled-components";
import Img1 from "../../assets/images/ley1.jpg?w=144;288&format=avif;webp&as=picture";
import Img2 from "../../assets/images/maple-400.jpg?w=144;288&format=avif;webp&as=picture";
import Img3 from "../../assets/images/round.jpg?w=144;240&format=avif;webp&as=picture";
import MainContainer from "../../components/MainContainer";
import Picture from "../../components/Picture";
import StyledContainer from "../../components/StyledContainer";

const SIZES = "(max-width: 646px) 104px, 144px";

const Bio = () => (
  <MainContainer>
    <StyledContainer>
      <Article>
        <h1 className="visually-hidden">About Victor Blanco</h1>

        <Row>
          <Picture
            src={Img1}
            alt="A Leyland Cypress woodblock on a workbench"
            sizes={SIZES}
            className="bio-img"
          />
          <div>
            <Text>
              Before becoming a software developer, my professional life has always revolved around
              trees.
            </Text>
            <Text>
              The structures and shapes of wood and the pathogens and conditions that affect and
              delimit its growth have always had an impact on me and at the end of 2019 I started
              printing these patterns in paper.
            </Text>
          </div>
        </Row>

        <Text>
          All my work comes from diseased trees or trees with structural imperfections that must be
          felled for safety. I rescue the wood from becoming firewood or ending up decomposed on the
          ground. In this way, the tree has a chance to leave a mark after its physical body has
          disappeared allowing us to appreciate its life history and the beauty within wood growth.
        </Text>

        <Row $reverse>
          <Picture
            src={Img2}
            alt="A freshly felled maple trunk section with a decay pocket"
            sizes={SIZES}
            className="bio-img"
          />
          <Text>
            The engraving occurs thanks to the difference in density of the wood that grows in the
            rings during spring and fall. In the warmer months, the rings grow fast accumulating
            nutrients and the growth slows down in the months with reduced sun hours (although
            evergreens&rsquo; growth is slightly different and so are their wood&rsquo;s
            properties). This affects the hardness of the rings.
          </Text>
        </Row>

        <Text>
          In my prints one can see the marks left by pathologies, age growth, the good years and
          those that lacked water or sunlight, the imprint that physical objects left in the trunk
          when the tree grew over them, the formation and physiology of wood structures such as
          branches and many other details.
        </Text>

        <Row>
          <Picture src={Img3} alt="Portrait of Victor Blanco" sizes={SIZES} className="bio-img" />
          <Text>
            My prints are organic, I could not make two the same even if I wanted to. Each print is
            unique and slightly different even if there are several based on the same piece of wood.
            My editions are open and the colours and type of paper can be modified to suit
            individual taste.
          </Text>
        </Row>

        <ThankYou>Thank you for taking the time to look at my work.</ThankYou>
      </Article>
    </StyledContainer>
  </MainContainer>
);

// One readable column (~90 characters a line) with an even vertical rhythm.
const Article = styled.article`
  width: 100%;
  max-width: 64rem;
  padding: 1.5rem 1.25rem 1rem;

  & > * + * {
    margin-top: 1.75rem;
  }

  @media (max-width: 646px) {
    padding-top: 0.5rem;

    & > * + * {
      margin-top: 1.25rem;
    }
  }
`;

// A round photo beside its text, centred against it. `$reverse` puts the photo on the right.
// Phones: the photo floats into the text, which wraps around the circle.
const Row = styled.div`
  display: flex;
  flex-direction: ${({ $reverse }) => ($reverse ? "row-reverse" : "row")};
  align-items: center;
  gap: 2.25rem;

  .bio-img {
    display: block;
    flex-shrink: 0;
    width: 9rem;
    height: 9rem;
    object-fit: cover;
    border-radius: 50%;
  }

  @media (max-width: 646px) {
    display: block;

    &::after {
      content: "";
      display: block;
      clear: both;
    }

    .bio-img {
      float: ${({ $reverse }) => ($reverse ? "right" : "left")};
      width: 6.5rem;
      height: 6.5rem;
      margin: ${({ $reverse }) => ($reverse ? "0.25rem 0 0.5rem 1rem" : "0.25rem 1rem 0.5rem 0")};
      shape-outside: circle(50%);
      shape-margin: 0.5rem;
    }
  }
`;

const Text = styled.p`
  font-size: 1.0625rem;
  font-weight: 300;
  line-height: 1.7;

  & + & {
    margin-top: 1rem;
  }

  @media (max-width: 646px) {
    font-size: 1rem;
    line-height: 1.6;
  }
`;

const ThankYou = styled(Text)`
  padding-top: 0.5rem;
  text-align: center;
  font-weight: 400;
`;

export default Bio;
