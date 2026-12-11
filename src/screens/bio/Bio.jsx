import styled from "styled-components";
import Img1 from "../../assets/images/ley1.jpg?w=160;320&format=avif;webp&as=picture";
import Img2 from "../../assets/images/maple-400.jpg?w=160;320&format=avif;webp&as=picture";
import Img3 from "../../assets/images/round.jpg?w=160;240&format=avif;webp&as=picture";
import MainContainer from "../../components/MainContainer";
import Picture from "../../components/Picture";
import StyledContainer from "../../components/StyledContainer";

const Bio = () => {
  return (
    <MainContainer>
      <StyledContainer>
        <h1 className="visually-hidden">About Victor Blanco</h1>
        <DivTextImg style={{ marginTop: "1rem" }}>
          <Picture
            src={Img1}
            alt="Woodblock print of a Leyland Cypress section"
            sizes="(max-width: 646px) 120px, 160px"
            className="bio-img"
          />
          <BioText>
            Before becoming a software developer, my professional life has always revolved around
            trees. <br />
            <br />
            The structures and shapes of wood and the pathogens and conditions that affect and
            delimit its growth have always had an impact on me and at the end of 2019 I started
            printing these patterns in paper.
          </BioText>
        </DivTextImg>
        <BioText>
          All my work comes from diseased trees or trees with structural imperfections that must be
          felled for safety. I rescue the wood from becoming firewood or ending up decomposed on the
          ground. In this way, the tree has a chance to leave a mark after its physical body has
          disappeared allowing us to appreciate its life history and the beauty within wood growth.
        </BioText>
        <DivTextImg>
          <BioText>
            The engraving occurs thanks to the difference in density of the wood that grows in the
            rings during spring and fall. In the warmer months, the rings grow fast accumulating
            nutrients and the growth slows down in the months with reduced sun hours (although
            evergreens&rsquo; growth is slightly different and so are their wood&rsquo;s
            properties). This affects the hardness of the rings.
          </BioText>
          <Picture
            src={Img2}
            alt="Woodblock print of a maple section"
            sizes="(max-width: 646px) 120px, 160px"
            className="bio-img"
          />
        </DivTextImg>

        <BioText>
          In my prints one can see the marks left by pathologies, age growth, the good years and
          those that lacked water or sunlight, the imprint that physical objects left in the trunk
          when the tree grew over them, the formation and physiology of wood structures such as
          branches and many other details.
        </BioText>

        <DivTextImg>
          <Picture
            src={Img3}
            alt="Round woodblock print of tree rings"
            sizes="(max-width: 646px) 120px, 160px"
            className="bio-img"
          />
          <BioText>
            My prints are organic, I could not make two the same even if I wanted to. Each print is
            unique and slightly different even if there are several based on the same piece of wood.
            My editions are open and the colours and type of paper can be modified to suit
            individual taste.{" "}
          </BioText>
        </DivTextImg>
        <BioText
          style={{
            textAlign: "center",
          }}
        >
          Thank you for taking the time to look at my work.
        </BioText>
      </StyledContainer>
    </MainContainer>
  );
};

const DivTextImg = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  margin: 2.375rem 0;

  .bio-img {
    display: block;
    width: 10rem;
    height: 10rem;
    object-fit: cover;
    border-radius: 50%;
    margin: 0.375rem;
  }

  @media (max-width: 646px) {
    margin: 0;
    .bio-img {
      width: 7.5rem;
      height: 7.5rem;
      margin: 0.125rem;
    }
  }
`;

const BioText = styled.p`
  line-height: 1.5;
  flex: 1;
  font-size: 1.125rem;
  font-weight: 300;
  padding: 1rem 5rem;
  @media (max-width: 646px) {
    font-size: 0.9375rem;
    padding: 0.5rem 1rem;
  }
`;

export default Bio;
