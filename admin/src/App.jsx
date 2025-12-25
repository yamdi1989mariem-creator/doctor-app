import React from 'react'
import Login from './pages/login'
import { ToastContainer, toast } from 'react-toastify';
import { useContext } from 'react';
import { AdminContext } from './context/AdminContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import {Route,Routes} from 'react-router-dom';
import Dashbord from './pages/Admin/Dashbord';
import AllApointments from './pages/Admin/AllApointments';
import AddDoctor from './pages/Admin/AddDoctor';
import DoctorsList from './pages/Admin/DoctorsList';
import { DoctorContext } from './context/DoctorContext';
import DoctorDashbord from './pages/Doctor/DoctorDashbord';
import DoctorAppointments from './pages/Doctor/DoctorAppointments';
import DoctorProfile from './pages/Doctor/DoctorProfile';





const App = () => {

  const{ aToken } = useContext(AdminContext)
  const  { dToken } = useContext(DoctorContext)
 


  return aToken || dToken ? (
    <div className='bg-[#F8F9FD]'>
      <ToastContainer/>
      <Navbar/>
      <div className='flex items-start'>
      <Sidebar/>
       <Routes>
        {/* Admin Route */}
         <Route path='/' element={<></>} />
         <Route path='/admin-dashbord' element={<Dashbord/>} />
         <Route path='/all-apointments' element={<AllApointments/>} />
         <Route path='/add-doctor' element={<AddDoctor/>} />
         <Route path='/doctor-list' element={<DoctorsList/>} />

         {/* Doctor Route */}
         <Route path='/doctor-dashbord' element={<DoctorDashbord/>} />
         <Route path='/doctor-apointments' element={<DoctorAppointments/>} />
          <Route path='/doctor-profile' element={<DoctorProfile/>} />
         

       </Routes>
      </div>
    </div>
  ) : (
    <>
         <Login/>
      <ToastContainer/>
    </>
  )
}

export default App

