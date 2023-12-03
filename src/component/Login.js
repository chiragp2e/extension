/* global chrome */
import React, { useState, useEffect ,useContext} from 'react';
import { useNavigate } from 'react-router-dom';
import noteContext from '../context/noteContext';
import "../css/Login.css";
import bcrypt from 'bcryptjs';
import CryptoJS from 'crypto-js';

export default function Login() {
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();  
  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
  };
  
  const handleLoginClick = async () => {
    try {
      if (!password) {
        setErrorMessage('Please enter your password.');
        return;
      }
  
      const storedPassword = localStorage.getItem('Password');
  
      if (!storedPassword) {
        setErrorMessage('No password stored. Please sign up first.');
        return;
      }
  
      const isMatch = await bcrypt.compare(password, storedPassword);
  
      if (isMatch) {
        chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
          if(message.type === "FORM_SEND_TO_POPUP"){
            const derivedKey = CryptoJS.PBKDF2(password, 'salt', {
              keySize: 256 / 64,
              iterations: 2
            }).toString()
            localStorage.setItem('key', derivedKey);
              navigate('/HomePage');
         }
         });
         const derivedKey = CryptoJS.PBKDF2(password, 'salt', {
          keySize: 256 / 64,
          iterations: 2
        }).toString()
        localStorage.setItem('key', derivedKey);
        navigate('/HomePage');
      } else {
        setErrorMessage('Incorrect password. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      setErrorMessage('An error occurred while logging in.');
    }
  };
  
  
  return (
    <>
        <div className="mb-3">
        <h1>Wallet</h1>
        <div className="mb-3">
          <h2>Login</h2>
          <div className="mb-3">
            <label for="exampleInputPassword1" className="form-label">Password</label>
            <input type="password" className="form-control" id="exampleInputPassword1" value={password}defaultFunction1
                  onChange={handlePasswordChange}
                  required />
          </div>
          {errorMessage && <p className="error">{errorMessage}</p>}
          <div className="d-flex justify-content-center align-items-center" >
          <button type="submit" className="btn btn-primary" onClick={handleLoginClick}> Login</button>
          </div>
        </div>
      </div>
    </>
  );
}
