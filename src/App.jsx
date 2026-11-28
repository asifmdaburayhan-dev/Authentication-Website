import { useState } from 'react'
import { Routes, Route } from "react-router";
import './App.css'
import Navbar from './Components/Navbar';
import Home from './pages/Home';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import UserProfile from './pages/UserProfile';
import Footer from './Components/Footer';
import Login from './pages/Login';


function App() {

  return (
    <>
      <div>
        <Navbar/>

        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/Login' element={<Login/>}></Route>
          <Route path='/Register' element={<Register/>}></Route>
          <Route path='/ForgotPassword' element={<ForgotPassword/>}></Route>
          <Route path='/UserProfile' element={<UserProfile/>}></Route>
          {/* <Route path='/NotFound' element={<NotFound/>}></Route> */}
        </Routes>

       
        <Footer/>
        
      </div>

       
    </>
  )
}

export default App
