import React from 'react';
import { Outlet } from 'react-router-dom'; 
import Navbar from './Navbar';

const Dashboard = () => {
  return (
    <div>
      <Navbar />
      <div className="content">
        <Outlet /> 
      </div>
    </div>
  );
};

export default Dashboard;
