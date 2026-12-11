import styled from "styled-components";
import MainContainer from "../../components/MainContainer";
import StyledContainer from "../../components/StyledContainer";
import Print from "./Print";
import { products } from "./Prints";

const Home = () => (
  <MainContainer>
    <h1 className="visually-hidden">Woodblock prints of tree rings</h1>
    <StyledContainer>
      {products.map((product, i) => (
        <ProductCard key={product.id}>
          {/* The first row is above the fold, so load it straight away. */}
          <Print product={product} eager={i < 3} />
        </ProductCard>
      ))}
    </StyledContainer>
  </MainContainer>
);

const ProductCard = styled.div`
  margin: 0.275rem 0.625rem;
`;

export default Home;
