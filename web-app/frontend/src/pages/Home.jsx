import { Container, Row, Col } from "react-bootstrap";
import { Footer } from "../components/Footer";
import styled from "styled-components";
import Reports from "../components/Reports";
import Statistics from "../components/Statistics";
import Navbar from "../components/Navbar";

const ASHeader = styled.h1`
  padding-top: 20px;
  font-weight: 225;
`;
const Div = styled.div``;
const Home = () => (
  <Div>
    <Navbar />
    <Container>
      <Row>
        <Col>
          <ASHeader>Recent Reports</ASHeader>
          <Reports amount={4} />
          <ASHeader>Recent Statistics</ASHeader>
          <Statistics amount={4} />
        </Col>
      </Row>
      <Footer />
    </Container>
  </Div>
);

export default Home;
