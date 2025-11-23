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

const DateDiv = styled.p`
  text-align: center;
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

export const SystemParameter = (props) => {
  const location = useLocation();
  let endpoint = location.pathname.split("/")[1];
  if (endpoint === "" || endpoint === "system") {
    endpoint = "system-parameters";
  }

  const id = location.pathname.split("/")[2];

  const [report, setReport] = useState({});

  const utcDate = props.item.lastEdited;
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
        console.log("error occured on get system parameter");
      }
    };
    getReport();
  }, [id]);

  return (
    <ProductContainer>
      <InfoWrapper>
        <Title>{props.item.parameterName}</Title>
        <Desc>{props.item.parameterValue}</Desc>
        <DateDiv>Last Edited: {localDate}</DateDiv>
      </InfoWrapper>
      <Info>
        <Icon>
          <Link to={`/system-parameters/${props.item._id}`}>
            <Search style={{ color: "black" }} />
          </Link>
        </Icon>
      </Info>
    </ProductContainer>
  );
};

export default SystemParameter;
