import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Search } from "@mui/icons-material";

const Info = styled.div`
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.2);
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s ease;
  opacity: 0;
  cursor: pointer;
`;

const ProductContainer = styled.div`
  flex: 1;
  margin: 5px;
  min-width: 280px;
  height: 350px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5fbfd;
  position: relative;
  &:hover ${Info} {
    opacity: 1;
  }
`;

const InfoWrapper = styled.div`
  padding: 10px;
  display: flex;
  flex-direction: column;
`;

const Title = styled.h3`
  font-weight: 200;
  text-align: center;
  height: 76px;
`;

const Desc = styled.p`
  margin: 20px 20px;
  text-align: center;
`;

const Sev = styled.p`
  text-align: center;
  /* color: ${({ Type }) =>
    (Type === "Low" && "green") || (Type === "Medium" && "yellow") || "red"}; */
  color: ${(props) => props.color};
`;

const Icon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 70%;
  background-color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 10px;
  transition: all 0.25s ease;
  &:hover {
    background-color: #e9f5f5;
    transform: scale(1.1);
  }
`;

export const Report = (props) => {
  const location = useLocation();
  let endpoint = location.pathname.split("/")[1];
  //if added another/better category field this would not be buggy on homepage..
  if (endpoint === "") {
    endpoint = "reports";
  }

  const id = location.pathname.split("/")[2];

  const [report, setReport] = useState({});

  const [statistic, setStatistic] = useState({});
  const utcDate = props.item.timestamp;
  const localDate = new Date(utcDate).toLocaleDateString("UTC", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });

  useEffect(() => {
    const getReport = async () => {
      try {
      } catch {
        console.log("error occured on get report");
      }
    };
    getReport();
  }, [id]);

  let color = "green";
  if (props.item.severity === "Medium") {
    color = "orange";
  } else if (props.item.severity === "High") {
    color = "red";
  }

  let message = "";
  if (props.item) {
    if (props.item.message.length > 60) {
      message = props.item.message.slice(0, 60);
    } else {
      message = props.item.message;
    }
  }

  return (
    <ProductContainer>
      <InfoWrapper>
        <Title>{props.item.type}</Title>
        <Desc>{message}</Desc>
        <Desc>{localDate}</Desc>
        <Sev color={color}>{props.item.severity}</Sev>
      </InfoWrapper>
      <Info>
        <Icon>
          <Link to={`/reports/${props.item._id}`}>
            <Search style={{ color: "black" }} />
          </Link>
        </Icon>
      </Info>
    </ProductContainer>
  );
};

export default Report;
