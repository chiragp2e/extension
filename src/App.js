import './App.css';
import React, { useState } from 'react';
import Signup from './component/Signup.js';
import Asset from './component/Asset.js';
import Login from './component/Login.js';
import HomePage from './component/HomePage.js';
import Mkey from './component/key';
import { MemoryRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Test from './component/Test.js';

function App() {
  // <Route exact path="/" element={<Popup/>} />
  // <Route exact path="/Popup1" element={<Popup1/>} />       
  // <Route exact path="/Sign" element={<Sign/>}/>
  // <Route exact path="/key" element={<Mkey/>}/>
  // <Route exact path="/Asset" element={<Asset />} /> 
  return (
    <>
      <Router>
        <Routes>
        <Route exact path="/" element={<Signup/>} />
        <Route exact path="/Login" element={<Login/>} />       
        <Route exact path="/HomePage" element={<HomePage/>}/>  
        <Route exact path="/Asset" element={<Asset />} />  
        </Routes>
      </Router>
    </>
  );
}

export default App;
