import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Home from "./components/Home";
import Contact from "./components/Contact";
import Qualification from "./components/Qualification";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Skills from "./components/Skills";
import NavbarComp from "./components/Navbar";
import Education from "./components/Education";
import Experience from "./components/Experience";

function App() {
  return (
    <BrowserRouter>
      <NavbarComp />
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Parent route for Qualification */}
        <Route path="qualification" element={<Qualification />}>
          {/* Redirect /qualification to /qualification/education */}
          <Route index element={<Navigate to="education" replace />} />
          <Route path="education" element={<Education />} />
          <Route path="experience" element={<Experience />} />
        </Route>

        <Route path="/skills" element={<Skills />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      {/* <fOOTER></fOOTER> */}
    </BrowserRouter>
  );
}

export default App;
