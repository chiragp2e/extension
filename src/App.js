import "./App.css";
import React, { useState } from "react";
import Signup from "./component/Signup.js";
import Asset from "./component/Asset.js";
import Start from "./component/Start.js";
import Login from "./component/Login.js";
import HomePage from "./component/HomePage.js";
import NoteState from "./context/NoteState.js";
import { MemoryRouter as Router, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <>
      <NoteState>
        <Router>
          <Routes>
            <Route exact path="/" element={<Start />} />
            <Route exact path="/Signup" element={<Signup />} />
            <Route exact path="/Login" element={<Login />} />
            <Route exact path="/HomePage" element={<HomePage />} />
            <Route exact path="/Asset" element={<Asset />} />
          </Routes>
        </Router>
      </NoteState>
    </>
  );
}

export default App;
