import { Link } from "react-router-dom";
import MainContainer from "../components/MainContainer";
import StyledContainer from "../components/StyledContainer";

const NotFound = () => (
  <MainContainer>
    <StyledContainer>
      <div style={{ textAlign: "center", marginTop: "2rem" }}>
        <h1>Page not found</h1>
        <p style={{ marginTop: "1rem" }}>
          That page doesn&rsquo;t exist.{" "}
          <Link to="/" style={{ color: "var(--red)" }}>
            See the prints
          </Link>
          .
        </p>
      </div>
    </StyledContainer>
  </MainContainer>
);

export default NotFound;
