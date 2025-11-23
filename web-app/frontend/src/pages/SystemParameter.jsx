import React from "react";
import { useEffect, useState } from "react";
import {
  Button,
  Card,
  Stack,
  TextField,
  Alert,
  AlertTitle,
} from "@mui/material";
import styled from "styled-components";
import { privateRequest } from "../requestHelper";
import { useForm } from "../components/useForm";
import Footer from "../components/Footer";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const Container = styled.div`
  padding: 0 4em 0 4em;
  margin-top: 10px;
`;

const OutterButtonContainer = styled.div`
  margin-top: 20px;
  margin-bottom: -20px;
  display: flex;
  justify-content: space-between;
  flex-direction: row;
  width: 15em;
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

const ButtonContainer = styled.div``;

const Div = styled.div``;

export const SystemParameter = () => {
  const location = useLocation();
  let navigate = useNavigate();
  const endpoint = location.pathname.split("/")[1] + "/";
  const id = location.pathname.split("/")[2];
  const [showSuccess, setShowSuccess] = useState(false);

  const validate = (fieldValues = values) => {
    let temp = { ...errors };
    if ("parameterName" in fieldValues) {
      temp.parameterName = fieldValues.parameterName
        ? ""
        : "This field is required.";
    }
    if ("parameterValue" in fieldValues) {
      temp.parameterValue = fieldValues.parameterValue
        ? ""
        : "This field is required.";
    }
    setErrors({
      ...temp,
    });

    if (fieldValues == values) return Object.values(temp).every((x) => x == "");
  };

  const { values, setValues, errors, setErrors, handleInputChange, resetForm } =
    useForm(
      {
        _id: "",
        parameterName: "",
        parameterValue: "",
        lastEdited: new Date(),
        __v: 0,
      },
      validate
    );

  useEffect(() => {
    const getValues = async () => {
      try {
        const res = await privateRequest.get(endpoint + "/find/" + id);
        setValues(res.data);
      } catch {
        console.log("error occured on get parameter");
      }
    };
    getValues();
  }, [id]);

  const handleDeleteClick = (e) => {
    const deleteSystemParameter = async () => {
      const res = await privateRequest.delete(endpoint + id);
      setValues({
        _id: "",
        parameterName: "",
        parameterValue: "",
        lastEdited: "",
        __v: 0,
      });
      //CAN CHANGE THIS TO JUST REFER YOU TO GO BACK?
      navigate("/system");
    };
    deleteSystemParameter();
  };

  const handleSubmitClick = (e) => {
    if (validate()) {
      if (id === "new") {
        const newSystemParameter = async () => {
          delete values._id;
          const res = await privateRequest.post(endpoint, values);
          if (res.status == 200) {
            setShowSuccess(true);
          }
          resetForm();
        };
        newSystemParameter();
      } else {
        const editSystemParameter = async () => {
          const res = await privateRequest.put(endpoint + id, values);
          resetForm();
        };
        editSystemParameter();
      }
    }
  };

  return (
    <Div>
      <Navbar />
      <Container>
        {showSuccess ? (
          <Alert severity="success" style={{ marginBottom: "15px" }}>
            <AlertTitle>Success</AlertTitle>
            <strong>System Parameter Saved!</strong>
          </Alert>
        ) : null}
        <Card variant="outlined">
          <Wrapper>
            <InfoContainer>
              <Stack spacing={2}>
                <TextField
                  id="outlined-name"
                  label="Parameter Name"
                  name="parameterName"
                  error={errors.parameterName}
                  value={values.parameterName}
                  onChange={handleInputChange}
                />
                <TextField
                  id="outlined-name"
                  label="Value"
                  name="parameterValue"
                  error={errors.parameterValue}
                  value={values.parameterValue}
                  onChange={handleInputChange}
                />
              </Stack>
            </InfoContainer>
            <OutterButtonContainer>
              <ButtonContainer onClick={handleDeleteClick}>
                <Button variant="outlined" color="inherit">
                  Delete
                </Button>
              </ButtonContainer>
              <ButtonContainer onClick={handleSubmitClick}>
                <Button variant="outlined" color="inherit">
                  Submit
                </Button>
              </ButtonContainer>
            </OutterButtonContainer>
          </Wrapper>
        </Card>

        <Footer></Footer>
      </Container>
    </Div>
  );
};

export default SystemParameter;
