import { BrowserRouter, Routes, Route  } from "react-router-dom";
import Dashboard from './Componant/Dashboard';
import Login from './Componant/Login'; 
import AddCandidate from './Componant/AddCandidate';
import CandidateList from './Componant/CandidateList';
import AttendanceStatus  from './Componant/AttendanceStatus';
import AttendanceRegularizationRequest from './Componant/AttendanceRegularizationRequest';
import LeaveRequest from './Componant/LeaveRequest';
import PrivateRoute from "./Componant/PrivateRoute";
import ProtectedLoginRoute from './Componant/ProtectedLoginRoute';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/login' element={<ProtectedLoginRoute><Login/></ProtectedLoginRoute>}/>

        <Route path='/dashboard' element={<PrivateRoute><Dashboard/></PrivateRoute>}/>
          <Route path="/add-candidate" element={<PrivateRoute><AddCandidate/></PrivateRoute>}/>
          <Route path="/candidate-list" element={<PrivateRoute><CandidateList/></PrivateRoute>}/>
          <Route path="/attendance-status" element={<PrivateRoute><AttendanceStatus/></PrivateRoute>}/>
          <Route path="/attendance-regularization-request" element={<PrivateRoute><AttendanceRegularizationRequest/></PrivateRoute>}/>
          <Route path= "/leave-request" element={<PrivateRoute><LeaveRequest/></PrivateRoute>}/>
        </Routes>
      
    </BrowserRouter>
    
  );
}

export default App;
