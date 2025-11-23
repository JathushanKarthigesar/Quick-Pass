import React, { useState } from "react";
import styled from "styled-components";
import { register } from "../redux/apicalls";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Container = styled.div`
  width: 100vw;
  height: 75vh;
  /* background-color: linear-gradient(
      rgba(255, 255, 255, 0.5),
      rgba(255, 255, 255, 0.5)
    ) */
  background-size: cover;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Wrapper = styled.div`
  width: 40%;
  padding: 20px;
  background-color: #f5f5f5;
`;

const Title = styled.h1`
  font-size: 24px;
  font-weight: 300;
`;

const Form = styled.form`
  display: flex;
  flex-wrap: wrap;
`;

const Input = styled.input`
  flex: 1;
  min-width: 40%;
  margin: 20px 10px 0px 0px;
  padding: 10px;
`;
const ButtonDiv = styled.div`
  margin-top: 10px;
  width: 100%;
  justify-content: center;
  display: flex;
`;

const TitleDiv = styled.div`
  width: 100%;
  justify-content: center;
  display: flex;
`;

const Button = styled.button`
  width: 40%;
  border: none;
  padding: 10px 20px;
  background-color: #037bfc;
  color: white;
  cursor: pointer;
`;

const Register = () => {
  let navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const dispatch = useDispatch();
  const { isFetching, error } = useSelector((state) => state.user);

  const handleRegister = (e) => {
    e.preventDefault();
    register(dispatch, { username, email, password });
    if (!error) {
      navigate(`/login`);
    }
  };

  return (
    <Container>
      <Wrapper>
        <TitleDiv>
          <Title>Register an Account</Title>
        </TitleDiv>
        <Form>
          <Input
            placeholder="username"
            onChange={(e) => setUsername(e.target.value)}
          />
          <Input
            placeholder="email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            placeholder="password"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <Input
            placeholder="confirm password"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </Form>
        <ButtonDiv>
          <Button onClick={handleRegister} disabled={isFetching}>
            Register
          </Button>
        </ButtonDiv>
      </Wrapper>
    </Container>
  );
};

export default Register;
