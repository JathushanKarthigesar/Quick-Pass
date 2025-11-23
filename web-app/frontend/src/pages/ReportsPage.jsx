import { Container, Row, Col } from "react-bootstrap";
import Footer from "../components/Footer";
import Reports from "../components/Reports";
import Navbar from "../components/Navbar";
import styled from "styled-components";

const Header = styled.h1`
  font-weight: 200;
  text-align: center;
  padding-top: 20px;
`;

const Div = styled.div``;

const ReportsPage = () => (
  <Div>
    <Navbar />
    <Container>
      <Header>Reports</Header>
      <Row>
        <Col>
          <Reports />
        </Col>
      </Row>
      <Footer />
    </Container>
  </Div>
);

export default ReportsPage;
