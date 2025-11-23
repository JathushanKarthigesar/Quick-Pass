import { Link } from "react-router-dom";
import { Row, Col } from "react-bootstrap";
import { Footer } from "../components/Footer";
import Navbar from "../components/Navbar";
import styled from "styled-components";

const Wrapper = styled.div`
  justify-content: center;
  padding: 10px;
`;
const Heading2 = styled.h2`
  justify-content: center;
  text-align: center;
`;

const Container = styled.div``;

const Heading1 = styled.h1`
  justify-content: center;
  text-align: center;
`;
const Par = styled.p`
  justify-content: center;
  text-align: center;
`;

const Div = styled.div``;

const Button = styled.button`
  position: absolute;
  padding: 10px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid grey;
  border-radius: 5px;
  background-color: ${(props) => (props.type === "filled" ? "white" : "white")};
  color: ${(props) => props.type === "filled" && "black"};
  &:hover {
    background-color: #61dafb;
    transform: scale(1.1);
  }
  left: 48.5%;
`;
const NotFound = () => {
  let notfound = "PAGE NOT FOUND";
  let please = "Please return to the homepage";
  let Home = "Home";
  if (window.lang === "fr") {
    notfound = "PAGE NON TROUVÉE";
    please = "Veuillez retourner à la page d'accueil";
    Home = "Domicile";
  }
  if (window.lang === "en") {
    notfound = "PAGE NOT FOUND";
    please = "Please return to the homepage";
    Home = "Home";
  }
  return (
    <Div>
      <Navbar />
      <Wrapper>
        <Container>
          <Row>
            <Col>
              <Heading2>404</Heading2>
              <Heading1>{notfound}</Heading1>
              <Par>{please}</Par>
              <Link to="/">
                <Button>{Home}</Button>
              </Link>
            </Col>
          </Row>
        </Container>
        <br />
        <br />
        <br />
        <br />
        <Footer />
      </Wrapper>
    </Div>
  );
};

export default NotFound;
