import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import About from './Components/About'
import Form from './Components/Form'
import Navbar from './Components/Navbar'


function App() {
  const [mode, setMode] = useState("light");

  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      document.body.className = "bg-dark text-light";
    } else {
      setMode("light");
      document.body.className = "bg-light text-dark";
    }
  };
  return (
    <>
      {/* <About/> */}
      <BrowserRouter>
      <Navbar title="Logo" GoHome ="Home" mode={mode} toggleMode={toggleMode}/>
      <Routes>
        <Route path="/" element={< Form mode={mode}/>} />
        <Route path="/about" element={<About mode={mode}/>} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
