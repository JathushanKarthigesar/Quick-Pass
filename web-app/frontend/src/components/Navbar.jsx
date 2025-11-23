import MasksIcon from "@mui/icons-material/Masks";
import { ExitToApp } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { logout } from "../redux/apicalls";
import { useDispatch, useSelector } from "react-redux";

const Navbar = () => {
  let Reports = "Reports";
  let System = "System";
  const dispatch = useDispatch();

  const handleLogout = (e) => {
    e.preventDefault();
    logout(dispatch);
  };

  return (
    <nav className="navbar">
      <Link to="/">
        <MasksIcon
          style={{ fill: "white", fontSize: "56px", margin: "0 5px 0 5px" }}
          fontSize="inherit"
        />
      </Link>
      <h1>Quick Pass System</h1>
      <div className="links">
        {/* <Link to="/">{Home}</Link> */}
        <Link to="/reports">{Reports}</Link>
        <Link to="/system">{System}</Link>
        <Link to="/statistics">Statistics</Link>
        <Link to="/home" onClick={handleLogout}>
          <ExitToApp style={{ fill: "white" }} />
        </Link>
      </div>
      <div></div>
    </nav>
  );
};

export default Navbar;
