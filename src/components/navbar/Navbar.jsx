import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <div className="sidebar">
      <div className="profile">
        <img src="https://i.pravatar.cc/100" alt="Admin" />
        <h3>Karthi Madesh</h3>
        <p className="admin">Admin</p>
      </div>

      <ul className="menu">
        <li><Link to="/">🏠 Home</Link></li>
        <li><Link to="/students">🎓 Students</Link></li>
        <li><Link to="/payment">💳 Payment</Link></li>
        <li><Link to="/report">📊 Report</Link></li>
        <li><Link to="/settings">⚙️ Settings</Link></li>
      </ul>

      <button className="logout" onClick={() => alert("Logged out!")}>
        Logout ⏎
      </button>
    </div>
  );
}

export default Navbar;
