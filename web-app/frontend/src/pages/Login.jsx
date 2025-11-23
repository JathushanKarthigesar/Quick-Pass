import React, { useState } from "react";
import styled from "styled-components";
import { login } from "../redux/apicalls";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import logo from "./../logo.png"; // with import

const Container = styled.div`
  width: 100vw;
  height: 75vh;
  background-size: cover;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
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
const QuickPass = styled.h1`
  font-size: 60px;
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
  align-items: center;
  flex-direction: column;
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
  &:disabled {
    color: grey;
    cursor: not-allowed;
  }
`;

const Error = styled.span`
  color: red;
`;

const Register = styled.span`
  color: blue;
  &:hover {
    cursor: pointer;
  }
`;

const ImageDiv = styled.div``;

const Login = () => {
  let navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  //let currentUser = useSelector((state)=> state.currentUser);
  const { isFetching, error, currentUser } = useSelector((state) => state.user);

  useEffect(() => {
    //catching if user is logged in and sending them to dashboard
    if (currentUser) {
      navigate(`/`);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    login(dispatch, { username, password });
  };

  return (
    <Container>
      <QuickPass>QuickPass System</QuickPass>
      <ImageDiv>
        <img src={logo} />
      </ImageDiv>
      <Wrapper>
        <TitleDiv>
          <Title>Login to an Account</Title>
        </TitleDiv>
        <Form>
          <Input
            placeholder="username"
            onChange={(e) => setUsername(e.target.value)}
          />
          <Input
            placeholder="password"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </Form>
        <ButtonDiv>
          <Button onClick={handleLogin} disabled={isFetching}>
            Login
          </Button>
          <Register onClick={() => navigate(`/register`)}>Register</Register>
          {error && <Error>Something went wrong</Error>}
        </ButtonDiv>
      </Wrapper>
    </Container>
  );
};

export default Login;
