import React from 'react';
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import '../Css/Navbar.css';


const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('authToken');
      navigate('/login')
  };

  return (
    <div>
   <nav className="navbar">
      <div className="logo">Attendance</div>
      <ul className="nav-links">
        <li><Link to="/add-candidate">Add Candidate</Link></li>

        <li><Link to="/candidate-list">Candidate List</Link></li>

        <li><Link to="/attendance-status">Attendance Status</Link></li>

        <li><Link to="/attendance-regularization-request">Attendance Regularization Request</Link></li>

        <li><Link to="/leave-request">Leave Request</Link></li>
        
      </ul>
      <button className="button" onClick={handleLogout}>Log Out</button>
    </nav>
    </div>
  );
}

export default Navbar;





