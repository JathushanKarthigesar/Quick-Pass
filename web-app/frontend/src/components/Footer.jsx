import React from "react";
import { Container, Col, Row } from "react-bootstrap";
import styled from "styled-components";
import { LocationOn, Email, Phone } from "@mui/icons-material";

const Logo = styled.h1``;

const Desc = styled.p`
  margin: 20px 0px;
`;

const SocialIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  color: white;
  background-color: #${(props) => props.color};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20px;
`;

const Header = styled.h1`
  margin-bottom: 15px;
`;

const Links = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
`;
const Link = styled.li`
  width: 50%;
`;

const Contacts = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
`;

const Contact = styled.li``;

const SMediaContainer = styled.div`
  display: flex;
`;

export const Footer = () => {
  return (
    <Container>
      <hr />
      <Row>
        <Col>
          <Logo>QuickPass</Logo>
          <Desc>
            The QuickPass system's objective is to provide an automated
            real-time system that can allow and/or restrict visitors to enter a
            facility based on COVID-19 guidelines. This system will use three
            forms of user input for the verification: the user's temperature,
            the presence of a facial covering and the government-mandated QR
            code. With these three factors, the system decides whether the
            visitor meets the location's requirements to enter the premises.
            This project allows for mandates to be followed correctly while also
            decreasing transmission by increasing the distance between people as
            a person doesn't have to physically do the checks.
          </Desc>
          <SMediaContainer>
            {/* <SocialIcon color="DE5246">
              <Google />
            </SocialIcon> */}
          </SMediaContainer>
        </Col>
        <Col>
          <Header>Useful Links</Header>
          <Links>
            <Link>
              {" "}
              <a href="https://github.com/HenryChen666/QuickPass">
                Project Git{" "}
              </a>{" "}
            </Link>
            <Link>
              <a href="https://github.com/ccard038">Dev Git Account</a>
            </Link>
            <Link>
              <a href="https://docs.google.com/document/d/1mkgYE8VaveG8CeTna_gsPAnN-Clbkgo5/edit?usp=sharing&ouid=115163241262077348359&rtpof=true&sd=true">
                {" "}
                Project Final Report
              </a>
            </Link>
            <Link>
              <a href="https://1drv.ms/p/s!Au3T2UjZBlLugg7qL8CqUVaH3Uq1?e=wQNag5">
                Final Presentation
              </a>
            </Link>
          </Links>
        </Col>
        <Col>
          <Header>Contact Info</Header>
          <Contacts>
            <Contact>
              <LocationOn />
              &nbsp; University of Ottawa, Ontario, Canada
            </Contact>
            <Contact>
              <Email />
              &nbsp; ccard038@uottawa.ca
            </Contact>
            <Contact>
              <Phone />
              &nbsp; (226)-507-0766
            </Contact>
            <Contact>
              <Email />
              &nbsp; zchen229@uottawa.ca
            </Contact>
          </Contacts>
        </Col>
      </Row>
    </Container>
  );
};

export default Footer;
