import { useEffect, useState } from "react";
import Statistic from "./Statistic";
import styled from "styled-components";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import { Button, IconButton } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { privateRequest } from "../requestHelper";

const ParametersContainer = styled.div`
  padding: 20px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
`;

const TableDiv = styled.div`
  height: 800px;
  width: 100%;
`;

const Div = styled.div``;

const OutterButtonContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
`;

export const Statistics = (props) => {
  const [statistics, setStatistics] = useState([]);
  const [next, setNext] = useState("");
  const [selectionModel, setSelectionModel] = useState([]);
  const columns = [
    { headerName: "Statistic Type", field: "statisticType", width: 500 },
    { headerName: "Value", field: "value", width: 300 },
    {
      headerName: "Timestamp",
      field: "timestamp",
      width: 300,
      valueGetter: (params) =>
        `${new Date(params.row.timestamp).toLocaleDateString("UTC", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        })}`,
    },
    {
      field: "delete",
      width: 75,
      sortable: false,
      disableColumnMenu: true,
      renderHeader: () => {
        return (
          <IconButton
            onClick={() => {
              //A better solution to this is implementing a batch delete endpoint.
              selectionModel.forEach((id) => {
                let res;
                const deleteStatistic = async () => {
                  try {
                    res = await privateRequest.delete("/statistics/" + id);
                  } catch (err) {
                    console.log("error occured on delete statistic");
                  }
                  if (res.status === 200) {
                    const filteredStatistics = statistics.filter((ele) => {
                      return ele._id !== id;
                    });
                    setStatistics(filteredStatistics);
                  }
                };
                deleteStatistic();
              });
            }}
          >
            <DeleteOutlinedIcon />
          </IconButton>
        );
      },
    },
  ];

  useEffect(() => {
    const getStatistics = async () => {
      try {
        let res;
        if (props.amount) {
          res = await privateRequest.get(`/statistics?number=${props.amount}`);
        } else {
          res = await privateRequest.get("/statistics");
          setNext(res.data.next);
        }
        setStatistics(res.data.statistics);
      } catch (err) {}
    };
    getStatistics();
  }, []);

  const handlePreviousClick = () => {
    const previousPage = async () => {
      const res = await privateRequest.get(
        "/statistics?next=" + next + "&sort=reverse"
      );
      if (res.data.next != null) {
        setNext(res.data.next);
        setStatistics(res.data.statistics);
      }
    };
    previousPage();
  };

  const handleNextClick = () => {
    const nextPage = async () => {
      const res = await privateRequest.get("/statistics?next=" + next);
      if (res.data.next != null) {
        setNext(res.data.next);
        setStatistics(res.data.statistics);
      }
    };
    nextPage();
  };

  return (
    <Div>
      <ParametersContainer>
        {props.amount &&
          statistics.map((item) => (
            <Statistic item={item} key={item._id} type={props.type}></Statistic>
          ))}
        {!props.amount && (
          <TableDiv>
            <DataGrid
              rows={statistics}
              columns={columns}
              pagesize={20}
              getRowId={(row) => row._id}
              checkboxSelection
              paginationMode="server"
              hideFooterPagination="true"
              hideFooter="true"
              onSelectionModelChange={(id) => {
                setSelectionModel(id);
                const selectedIDs = new Set(id);
              }}
            ></DataGrid>
          </TableDiv>
        )}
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

export default Statistics;
