import styled from "styled-components";
import { Row, Col, Container } from "react-bootstrap";
import { Button } from "@mui/material";
import { Footer } from "../components/Footer";
import SystemParameters from "../components/SystemParameters";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const Header = styled.h1`
  font-weight: 200;
  text-align: center;
  padding-top: 20px;
`;

const Div = styled.div``;

const OutterButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
`;

const ColourDiv = styled.div`
  color: black;
`;

const System = () => (
  <Div>
    <Navbar />
    <Container>
      <Header>System Parameters</Header>
      <Row>
        <Col>
          <SystemParameters></SystemParameters>
        </Col>
      </Row>
      <Row>
        <OutterButtonContainer>
          <Link
            to={`/system-parameters/new`}
            style={{ textDecoration: "none" }}
          >
            <ColourDiv>
              <Button variant="outlined" color="inherit">
                New Parameter
              </Button>
            </ColourDiv>
          </Link>
        </OutterButtonContainer>
      </Row>
      <Footer />
    </Container>
  </Div>
);

export default System;
