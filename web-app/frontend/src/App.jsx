import "./App.css";
import React, { Fragment } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ReportsPage from "./pages/ReportsPage";
import SystemPage from "./pages/SystemPage";
import StatisticPage from "./pages/StatisticsPage";
import Report from "./pages/Report";
import NotFound from "./pages/NotFound";
import PrivateRoute from "./components/PrivateRoute";
import SystemParameter from "./pages/SystemParameter";
import Statistic from "./pages/Statistic";

const App = () => {
  return (
    <div className="">
      <Router>
        <Fragment>
          <Routes>
            <Route exact path="/" element={<PrivateRoute />}>
              <Route exact path="/" element={<Home />} />
            </Route>
            <Route exact path="/login" element={<Login />} />
            <Route exact path="/register" element={<Register />} />
            <Route exact path="/reports" element={<PrivateRoute />}>
              <Route exact path="/reports" element={<ReportsPage />} />
            </Route>
            <Route exact path="/system" element={<PrivateRoute />}>
              <Route exact path="/system" element={<SystemPage />} />
            </Route>
            <Route exact path="/statistics" element={<PrivateRoute />}>
              <Route exact path="/statistics" element={<StatisticPage />} />
            </Route>
            <Route path="/reports/:id" element={<PrivateRoute />}>
              <Route exact path="/reports/:id" element={<Report />} />
            </Route>
            <Route path="/system-parameters/:id" element={<PrivateRoute />}>
              <Route
                exact
                path="/system-parameters/:id"
                element={<SystemParameter />}
              />
            </Route>
            <Route path="/statistics/:id" element={<PrivateRoute />}>
              <Route exact path="/statistics/:id" element={<Statistic />} />
            </Route>
            <Route path="*" element={<PrivateRoute />}>
              <Route exact path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Fragment>
      </Router>
    </div>
  );
};

export default App;
