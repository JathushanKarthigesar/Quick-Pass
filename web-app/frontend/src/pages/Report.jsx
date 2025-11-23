import React from "react";
import { Button, Card } from "@mui/material";
import styled from "styled-components";
import { privateRequest } from "../requestHelper";
import Footer from "../components/Footer";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

const Container = styled.div`
  padding: 0 4em 0 4em;
  margin-top: 10px;
`;

const Wrapper = styled.div`
  padding: 50px 10px 50px 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

const InfoContainer = styled.div`
  flex: 1;
  width: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

const ButtonContainer = styled.div`
  flex: 1;
  padding: 0px 50px;
  width: fit-content;
`;

const Title = styled.h1`
  font-weight: 200;
  width: fit-content;
`;

const Desc = styled.p`
  width: fit-content;
`;

const Div = styled.div``;

export const Report = () => {
  const location = useLocation();
  const endpoint = location.pathname.split("/")[1] + "/";
  const id = location.pathname.split("/")[2];

  const [report, setReport] = useState({});

  useEffect(() => {
    const getReport = async () => {
      try {
        const res = await privateRequest.get(endpoint + "/find/" + id);
        setReport(res.data);
      } catch {
        console.log("error occured on get report");
      }
    };
    getReport();
  }, [id]);

  const handleDeleteClick = () => {
    console.log("delete report method");
    const deleteReport = async () => {
      const res = await privateRequest.delete(endpoint + id);
      console.log(res);
      setReport({ type: "Deleted" });
    };
    deleteReport();
  };

  return (
    <Div>
      <Navbar />
      <Container>
        <Card variant="outlined">
          <Wrapper>
            <InfoContainer>
              <Title>{report.type}</Title>
              <Desc>{report.message}</Desc>
            </InfoContainer>
            <ButtonContainer onClick={handleDeleteClick}>
              <Button variant="outlined" color="inherit">
                Delete
              </Button>
            </ButtonContainer>
          </Wrapper>
        </Card>
        <Footer></Footer>
      </Container>
    </Div>
  );
};

export default Report;
