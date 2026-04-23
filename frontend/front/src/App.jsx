import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import UserDashboard from './pages/UserDashboard'
import DoctorDashboard from './pages/DoctorDashboard'
import Login from './pages/Login'
import Register from './pages/Register'
import ProtectedRoute from './components/ProtectedRoute'
import  UpdateDoctor  from './pages/UpdateDoctor'
import Home from './pages/Home'
import AppointmentCard from './components/AppointmentCard'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Adminappointments from './components/Adminappointments'
import AdminDashboard from './pages/AdminDashboard'
import Homet from './pages/Homet'
import Homett from './pages/Homett'
import Homer from './pages/Homer'
import Forestt from './pages/forestt'
import Foresttt from './pages/Foresttt'
import Forestttt from './pages/Forestttt'


function App() {
  const [count, setCount] = useState(0)

  return (
    
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/h" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/ac" element={<AppointmentCard />} />
        <Route path="/update" element={<UpdateDoctor />} />
        <Route path="/services" element={<Services/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/aap" element={<Adminappointments/>} />
        <Route path="/ht" element={<Homet/>} />
        <Route path="/htt" element={<Homett/>} />
        <Route path="/hr" element={<Homer/>} />
        <Route path="/f" element={<Forestt/>} />
        <Route path="/fr" element={<Foresttt/>} />
        <Route path="/frr" element={<Forestttt/>} />
        <Route
          path="/user"
          element={
            <ProtectedRoute allowedRoles={["patient"]}>
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctor"
                    element={
            <ProtectedRoute allowedRoles={["doctor"]}>
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    
    </BrowserRouter>
  );
}

export default App
