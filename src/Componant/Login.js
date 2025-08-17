import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import '../Css/Login.css';

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [LoginMessage, setLoginMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {

    const isAuthenticated = localStorage.getItem('authToken');
    if(isAuthenticated){
      navigate('/dashboard');
    }
  },[navigate]);


  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "" || password === "") {
      setError("Please fill in both fields.");
      return;
    }

    fetch('http://localhost:5000/api/login',{
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        AdminId: username,
        Password: password,
      }),
    })
      .then((response) => {
        if(!response.ok){
          response.json().then((data)=>{
            setLoginMessage(data.Message);
          });
        } else {
          response.json().then((data)=>{
            setLoginMessage(data.Message);
            localStorage.setItem("authToken", data.token);
            navigate("/Dashboard")
          });
        }
      })
   
  };
  useEffect(() => {
    // This can be used for fetching initial data if needed.
    console.log("Component mounted or updated");
  }, []); // This will only run once on component mount.

  return (
    <div className="login-container">
      <h1>Login Page</h1>
      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {error && <p className="error-message">{error}</p>}
        <button type="submit" className="login-button">
          Login
        </button>
        <label>{LoginMessage}</label>
      </form>
    </div>
  );
};

export default LoginPage;


