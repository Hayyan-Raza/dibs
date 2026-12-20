import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Feed from "./Components/Feed";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import LandingPage from './Pages/LandingPage'
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element= {<LandingPage/> } />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    
    </>
  );
}

export default App;
