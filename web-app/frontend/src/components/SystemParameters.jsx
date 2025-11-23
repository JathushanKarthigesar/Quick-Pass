import { useEffect, useState } from "react";
import SystemParameter from "./SystemParameter";
import styled from "styled-components";
import { privateRequest } from "../requestHelper";

const ParametersContainer = styled.div`
  padding: 20px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
`;

export const SystemParameters = (props) => {
  const [systemparameters, setSystemParameters] = useState([]);

  useEffect(() => {
    const getSystemParameters = async () => {
      try {
        let res;
        if (props.amount) {
          res = await privateRequest.get(
            `/system-parameters?number=${props.amount}`
          );
        } else {
          res = await privateRequest.get("/system-parameters");
        }
        setSystemParameters(res.data.systemparameter);
      } catch (err) {}
    };
    getSystemParameters();
  }, []);
  return (
    <ParametersContainer>
      {systemparameters.map((item) => (
        <SystemParameter
          item={item}
          key={item._id}
          type={props.type}
        ></SystemParameter>
      ))}
    </ParametersContainer>
  );
};

export default SystemParameters;
