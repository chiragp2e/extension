/* global chrome */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CryptoJS from 'crypto-js';
import "../css/Signup.css";
import bcrypt from 'bcryptjs';
import randomstring from "randomstring"

export default function Signup() {
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();
  const saltRounds = 10;

  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "SIMPLE_MESSAGE") {
      console.log("Received message in background script:", message);
    }
  });


  useEffect(() => {

    console.log("start 1st page ")
      // Check if the user has already created an account
    const hasAccount = localStorage.getItem('Name') && localStorage.getItem('Password');
      if (hasAccount) {
        navigate('/Login');
      }
      chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
        if(message.type === "FORM_SEND_TO_POPUP"){
          if (hasAccount) {
            navigate('/Login');
          }
       }
       });
    }, [navigate]);

    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.type === "FORM_SEND_TO_POPUP") {
        let fullData = message.content.fullData;
        console.log("Content from frontend in 1st page:", fullData);
      }
    });

    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.type === "FROM_BACKGROUND_TO_FRONTEND") {
      console.log("get data from background")
      }
    });
  const callAPI = async (enrollmentId, secret) => {
    const endpoint = 'http://165.22.223.151:3000/v1/pki/register';
    const headers = {
      'Authorization': 'f5b1aca0717e01d0dbca408d281e9e5145250acb146ff9f0844d53e95aab30b5',
      'Content-Type': 'application/json'
    };
    const body = {
      "invokerid": "5239272AB9849607A2270191C1C549A6E40B8AB4",
      "enrollmentid": enrollmentId,
      "secret": secret,
      "role": "client",
      "affiliation": "p2epro.clients",
      "maxenrollments": "-1"
    };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(body)
      });

      if (response.ok) {
        navigate('/Login'); // Move to the next page upon successful API response
        localStorage.setItem('Name', userName);
        try {
          const salt = await bcrypt.genSalt(saltRounds);
          const hashedPassword = await bcrypt.hash(password, salt);
          console.log(`final encrypt password is :${hashedPassword}`)
          localStorage.setItem('Password', hashedPassword);
        } catch (error) {
          console.error('Error hashing password:', error);
          throw new Error('Could not hash the password');
        }
        // Store userName and password in local storage after successful API call

        const endpoint = 'http://165.22.223.151:3000/v1/pki/enroll';
        const headers = {
          'Authorization': 'f5b1aca0717e01d0dbca408d281e9e5145250acb146ff9f0844d53e95aab30b5',
          'Content-Type': 'application/json'
        };
        const body = {
          "enrollmentid": userName,
          "secret": password
        };
        try {
          const response = await fetch(endpoint, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify(body)
          });
    
          if (response.ok) {
            const responseData = await response.json();
            const res = JSON.stringify(responseData);
            console.log(`data is :${res}`)
            const { pubcert, privateKey,enrollmentid,serial } = responseData.message.response;
            console.log(`pubcert is :${pubcert}`)
            console.log(` privateKey is :${privateKey}`)
            console.log(` enrollmentid is :${enrollmentid}`)
            console.log(` serial is :${serial}`)
            localStorage.setItem('publicCertificate', pubcert);


            function convertToRandomAlphanumeric(inputString, length) {
              const alphanumericChars = 'abcdefghijklmnopqrstuvwxyz0123456789';
              let alphanumericString = '';
            
              for (let i = 0; i < length; i++) {
                const randomIndex = Math.floor(Math.random() * alphanumericChars.length);
                alphanumericString += alphanumericChars.charAt(randomIndex);
              }
            
              return alphanumericString;
            }
            
            const originalString = secret;
            const randomAlphanumericString = convertToRandomAlphanumeric(originalString, 16);
            console.log(`Original String: ${originalString}`);
            console.log(`Random Alphanumeric String: ${randomAlphanumericString}`);

            const derivedKey = CryptoJS.PBKDF2(secret, 'salt', {
              keySize: 256 / 64,
              iterations: 2
            }).toString()
            const derivediv = CryptoJS.PBKDF2(randomAlphanumericString, 'salt', {
              keySize: 256 / 128,
              iterations: 1
            }).toString()
            const key = CryptoJS.enc.Utf8.parse(derivedKey);
            const iv = CryptoJS.enc.Utf8.parse(derivediv);
            console.log(`iv is ${derivediv}`)
            let plaintext = privateKey;
            function encryptAESCBC(plaintext, key, iv) {
              const cipher = CryptoJS.AES.encrypt(plaintext, key, { iv: iv });
              const ciphertext = cipher.toString();
              console.log(`ciphertext : ${ciphertext}`)
              localStorage.setItem('privateKey', ciphertext);
              localStorage.setItem('key', derivedKey);
              localStorage.setItem('iv', derivediv);
            }
            encryptAESCBC(plaintext,key,iv)
            console.log('Private Key:', privateKey);

          }
      }catch(error){
        console.log(`error is :${error.message}`)
      }
      }
       else {
        const errorData = await response.json(); 
        console.log('Error Object:', JSON.stringify(errorData));
          const err = JSON.stringify(errorData);
          let formattedErrorMessage = err.replace(/enrollmentid/g, 'Name').replace(/secret/g, 'Password');
          formattedErrorMessage = formattedErrorMessage.replace(/\$min/g, '8 characters');
          formattedErrorMessage = formattedErrorMessage.replace(/'s/g, '');
          formattedErrorMessage = formattedErrorMessage.replace(/["{}]/g, '');

          const errorParts = formattedErrorMessage.split(',');

          const formattedErrors = errorParts.map((error, index) => {
            // Removing 'Name:' and 'Password:' prefixes and capitalizing the first letter
            let formattedError = error.split(':')[1]; // Get the part after ':'
            formattedError = formattedError.charAt(0).toUpperCase() + formattedError.slice(1);
            return `${index + 1}) ${formattedError.trim()}`;
          });

          const joinedErrors = formattedErrors.join('\n');
          setErrorMessage(joinedErrors);
      }
    } catch (error) {
      console.error('Error:', error);
      setErrorMessage('Failed to register. Please try again.'); 
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!userName.trim() || !password.trim()) {
      setErrorMessage('Please enter both username and password.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match');
      return;
    }

    // Call the API with user inputs for enrollmentid and secret
    callAPI(userName, password);
  };

  const handleUserNameChange = (event) => {
    setUserName(event.target.value);
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
  };

  const handleConfirmPasswordChange = (event) => {
    setConfirmPassword(event.target.value);
  };

  return (
    <>
      <div className="mb-3">
        <h1>Sign up</h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">Name</label>
            <input type="text" className="form-control" id="exampleInputEmail1" value={userName} onChange={handleUserNameChange} required/>
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
            <input type="password" className="form-control" id="exampleInputPassword1" value={password}
            onChange={handlePasswordChange}
            required/>
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputPassword2" className="form-label">Confirm Password</label>
            <input type="password" className="form-control" id="exampleInputPassword2" value={confirmPassword}
            onChange={handleConfirmPasswordChange}
            required />
          </div>
          <div className="d-flex justify-content-center align-items-center">
            <button type="submit" className="btn btn-primary">Submit</button>
          </div>
          {errorMessage && errorMessage.split('\n').map((error, index) => (
            <p key={index} className="error">{error}</p>
          ))}
        </form>
      </div>
    </>
  );
}
