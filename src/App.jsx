import React from 'react'

import './App.css'
import {Route, Routes} from "react-router-dom";
import Home from "./pages/Home/Home.jsx";
import CurriculumVitae from "./pages/CurriculumVitae/CurriculumVitae.jsx";
import Projects from "./pages/Projects/Projects.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import Tech from "./pages/Tech/Tech.jsx";

function App() {


  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cv" element={<CurriculumVitae />} />
        <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/skill" element={<Tech />} />
      </Routes>
    </>
  )
}

export default App
