import styled from "styled-components";
import { Row, Col, Container } from "react-bootstrap";
import { Footer } from "../components/Footer";
import Statistics from "../components/Statistics";
import Navbar from "../components/Navbar";

const Header = styled.h1`
  font-weight: 200;
  text-align: center;
  padding-top: 20px;
`;

const Div = styled.div``;

const Statistic = () => (
  <Div>
    <Navbar />
    <Container>
      <Header>Statistics</Header>
      <Row>
        <Col>
          <Statistics></Statistics>
        </Col>
      </Row>
      <Footer />
    </Container>
  </Div>
);

export default Statistic;
