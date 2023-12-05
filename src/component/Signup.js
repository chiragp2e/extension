/* global chrome */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CryptoJS from 'crypto-js';
import "../css/Signup.css";
import noteContext from '../context/noteContext';
import bcrypt from 'bcryptjs';
import randomstring from "randomstring"

export default function Signup() {
  
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [socket, setSocket] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();
  const saltRounds = 10;
   

  //useEffect use to call api . Over here we are calling our websocket 
  useEffect(() => {

    console.log("start 1st page ")
      // Check if the user has already created an account
    const hasAccount =  localStorage.getItem('Password');
      if (hasAccount) {
        navigate('/Login');
      }
      const newSocket = new WebSocket('ws://localhost:5000/ws');
      setSocket(newSocket);
      newSocket.onopen = () => {
      };
      newSocket.onmessage = (event) => {
        const response = JSON.parse(event.data); 
        console.log(`actual response is ${JSON.stringify(response)}`);
        const enrollmentId = response.enrollmentId; 
        const preivateKey = response.preivateKey; 
        const csr = response.csr; 
        console.log(`enrollment id is : ${enrollmentId}`);
        localStorage.setItem('enrollmentId', enrollmentId);
        localStorage.setItem('csr', csr);
        localStorage.setItem('preivateKey', preivateKey);
      };
      
      return () => {
        newSocket.close();
      };
    }, [navigate]);

    //sendMessage call websocket which take keygen parameter 
    const sendMessage = async() => { 
        if (socket && socket.readyState === WebSocket.OPEN) {      
            const messageObject = "keygen"
            console.log(`finla messageobject is :${messageObject}`)
            socket.send(messageObject);
          }
    }


    //Now below we are calling our registeration api and also encrypting our private key by password
  const callAPI = async (secret) => {
    
    const enrollmentId= localStorage.getItem('enrollmentId') 
    console.log(`enroll is :${enrollmentId}`)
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
       
        try {
          const salt = await bcrypt.genSalt(saltRounds);
          const hashedPassword = await bcrypt.hash(password, salt);
          console.log(`final encrypt password is :${hashedPassword}`)
          localStorage.setItem('Password', hashedPassword);
        
        } catch (error) {
          console.error('Error hashing password:', error);
          throw new Error('Could not hash the password');
        }
        const privateKey = localStorage.getItem('preivateKey')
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
              localStorage.removeItem('preivateKey')
              localStorage.setItem('privateKey', ciphertext);
              localStorage.setItem('key', derivedKey);
              localStorage.setItem('iv', derivediv);
            }
            encryptAESCBC(plaintext,key,iv)
            console.log('Private Key:', privateKey);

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

      //calling the websocket api over here (only for right now)
      //if you get the error say ("required") it is because this is not the best way to deal with node api 
      // and websocket api in a sigle button . 
      //Just double click on it and you are good to go 
      //below is temporary we will work on this 
      await sendMessage()
    } catch (error) {
      console.error('Error:', error);
      setErrorMessage('Failed to register. Please try again.'); 
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!password.trim()) {
      setErrorMessage('Please enter  password.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match');
      return;
    }

    // Call the API with user inputs for enrollmentid and secret
    callAPI(password);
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