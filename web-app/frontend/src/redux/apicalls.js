import { publicRequest } from "../requestHelper";
import {
  loginStart,
  loginSuccess,
  loginFailure,
  registerFailure,
  registerStart,
  registerSuccess,
  logoutStart,
  logoutSuccess,
  logoutFailure,
} from "./userRedux";

export const login = async (dispatch, user) => {
  dispatch(loginStart);
  try {
    const res = await publicRequest.post("/auth/login", user);
    dispatch(loginSuccess(res.data));
    //very stupid workaround if time should figure out better way of doing this
    window.location.href = "/";
  } catch (err) {
    dispatch(loginFailure());
  }
};

export const register = async (dispatch, user) => {
  dispatch(registerStart);
  try {
    const res = await publicRequest.post("/auth/register", user);
    dispatch(registerSuccess());
  } catch (err) {
    dispatch(registerFailure());
  }
};

export const logout = async (dispatch) => {
  dispatch(logoutStart);
  try {
    dispatch(logoutSuccess());
  } catch (err) {
    dispatch(logoutFailure());
  }
};
