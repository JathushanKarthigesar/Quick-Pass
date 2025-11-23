const express = require("express");
const app = express();
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

//routes
const userRoute = require("./routes/user");
const authRoute = require("./routes/auth");
const reportingRoute = require("./routes/reporting");
const statisticRoute = require("./routes/statisitics");
const parameterRoute = require("./routes/system-parameter");

dotenv.config();

mongoose
  .connect(process.env.RESTWEBSITE_DB_URI)
  .then(() => console.log("db connected"))
  .catch((err) => {
    console.log(err);
  });

//allowing cross origin requests for the front end, also allowing express json to be used
app.use(cors());
app.use(express.json());

//routes
app.use("/v1/users", userRoute);
app.use("/v1/auth", authRoute);
app.use("/v1/reports", reportingRoute);
app.use("/v1/statistics", statisticRoute);
app.use("/v1/system-parameters", parameterRoute);

//start the application
app.listen(process.env.PORT || 8000, () => {
  console.log("running on port " + process.env.PORT);
  console.log("Backend running");
});
