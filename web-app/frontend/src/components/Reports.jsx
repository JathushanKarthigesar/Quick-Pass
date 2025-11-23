import { useEffect, useState } from "react";
import Report from "./Report";
import styled from "styled-components";
import { Button } from "@mui/material";
import { privateRequest } from "../requestHelper";

const ParametersContainer = styled.div`
  padding: 20px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
`;

const ColourDiv = styled.div`
  color: black;
`;

const Div = styled.div``;

const OutterButtonContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
`;

export const Reports = (props) => {
  const [reports, setReports] = useState([]);
  const [next, setNext] = useState("");

  useEffect(() => {
    const getReports = async () => {
      try {
        let res;
        if (props.amount) {
          res = await privateRequest.get(`/reports?number=${props.amount}`);
        } else {
          res = await privateRequest.get("/reports");
          setNext(res.data.next);
        }
        setReports(res.data.reports);
      } catch (err) {}
    };
    getReports();
  }, []);

  const handlePreviousClick = () => {
    const previousPage = async () => {
      const res = await privateRequest.get(
        "/reports?next=" + next + "&sort=reverse"
      );
      if (res.data.next != null) {
        setNext(res.data.next);
        setReports(res.data.reports);
      }
    };
    previousPage();
  };

  const handleNextClick = () => {
    const nextPage = async () => {
      const res = await privateRequest.get("/reports?next=" + next);
      if (res.data.next != null) {
        setNext(res.data.next);
        setReports(res.data.reports);
      }
    };
    nextPage();
  };

  return (
    <Div>
      <ParametersContainer>
        {reports.map((item) => (
          <Report item={item} key={item._id} type={props.type}></Report>
        ))}
      </ParametersContainer>
      {!props.amount && (
        <OutterButtonContainer>
          <Button
            variant="outlined"
            color="inherit"
            onClick={handlePreviousClick}
          >
            Previous
          </Button>
          <Button variant="outlined" color="inherit" onClick={handleNextClick}>
            Next
          </Button>
        </OutterButtonContainer>
      )}
    </Div>
  );
};

export default Reports;
