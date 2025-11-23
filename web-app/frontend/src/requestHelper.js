import axios from "axios";

const BASE_URL = "https://quickpass-ottawa-api.azurewebsites.net/v1/";

const user = JSON.parse(localStorage.getItem("persist:root"))?.currentUser;
let TOKEN = "";
if (user) {
  TOKEN = JSON.parse(user)?.token;
}

export const publicRequest = axios.create({
  baseURL: BASE_URL,
});

export const privateRequest = axios.create({
  baseURL: BASE_URL,
  headers: { Token: `Bearer ${TOKEN}` },
});
