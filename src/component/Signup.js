/* global chrome */
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CryptoJS from "crypto-js";
import "../css/Signup.css";
import noteContext from "../context/noteContext";
import bcrypt from "bcryptjs";
import randomstring from "randomstring";

export default function Signup() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [socket, setSocket] = useState(null);
  const [socketReady, setSocketReady] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const saltRounds = 10;
  
  const callAPI = async () => {
    
    const enrollmentId = localStorage.getItem("enrollmentId");
    console.log(`enroll is :${enrollmentId}`);

    // class WordEncryptor {
    //   encryptWord(word) {
    //     const baseCharacterSet =
    //       "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+-=[]{}|;:,.<>?0123456789";
    //     const baseLength = baseCharacterSet.length;

    //     // Function to get a random character from a given character set
    //     const getRandomChar = (charSet) => {
    //       return charSet.charAt(Math.floor(Math.random() * charSet.length));
    //     };

    //     // Randomly generate characters to meet encryption criteria
    //     let encryptedString = word;
    //     encryptedString += getRandomChar("ABCDEFGHIJKLMNOPQRSTUVWXYZ"); // Uppercase
    //     encryptedString += getRandomChar("abcdefghijklmnopqrstuvwxyz"); // Lowercase
    //     encryptedString += getRandomChar("!@#$%^&*+-="); // Special character
    //     encryptedString += getRandomChar("0123456789"); // Number

    //     const remainingLength = Math.max(
    //       8 - 4,
    //       Math.floor(Math.random() * (16 - 4 + 1))
    //     ); // Ensuring minimum length is 8

    //     for (let i = 0; i < remainingLength; i++) {
    //       encryptedString += getRandomChar(baseCharacterSet);
    //     }

    //     // Shuffle the characters to create a random string
    //     encryptedString = encryptedString
    //       .split("")
    //       .sort(() => Math.random() - 0.5)
    //       .join("");
    //     return encryptedString;
    //   }
    // }
    class WordEncryptor {
      constructor(seed) {
        this.seed = seed;
      }
    
      // Improved pseudorandom number generator based on seed
      getRandom() {
        const x = Math.sin(this.seed++) * 10000;
        return x - Math.floor(x);
      }
    
      encryptWord(word) {
        const baseCharacterSet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+-=[]{}|;:,.<>?0123456789';
        const specialCharacters = '!@#$%^&*+-='
        
        // Set seed as part of the input to ensure consistent output
        let encryptedString = `${word}${this.seed}`;
    
        // Function to get a random character from a given character set
        const getRandomChar = (charSet) => {
          const index = Math.floor(this.getRandom() * charSet.length);
          return charSet.charAt(index);
        };
    
        // Randomly generate characters to meet encryption criteria
        encryptedString += getRandomChar('ABCDEFGHIJKLMNOPQRSTUVWXYZ'); // Uppercase
        encryptedString += getRandomChar('abcdefghijklmnopqrstuvwxyz'); // Lowercase
        encryptedString += getRandomChar(specialCharacters); // Special character
        encryptedString += getRandomChar('0123456789'); // Number
    
        const minLength = 8;
        const maxLength = 16;
        let remainingLength = Math.floor(this.getRandom() * (maxLength - minLength + 1)) + minLength;
    
        for (let i = 0; i < remainingLength; i++) {
          encryptedString += getRandomChar(baseCharacterSet);
        }
    
        // Shuffle the characters to create a random string
        encryptedString = encryptedString.split('').sort(() => this.getRandom() - 0.5).join('');
    
        // Trim to ensure the length is within the desired range
        encryptedString = encryptedString.slice(0, maxLength);
    
        return encryptedString;
      }
    }

    const privateKey = localStorage.getItem("privateKey");
    const word = privateKey;
    const encryptor = new WordEncryptor(90);
    //const encryptor = new WordEncryptor();
    const encryptedWord = encryptor.encryptWord(enrollmentId);
    localStorage.setItem("secret", encryptedWord);
    console.log(encryptedWord);

    const endpoint = "https://dev-userreg-gov.p2eppl.com/v1/pki/register";
    const headers = {
      Authorization:
        "f5b1aca0717e01d0dbca408d281e9e5145250acb146ff9f0844d53e95aab30b5",
      "Content-Type": "application/json",
    };
    const body = {
      invokerid: "5239272AB9849607A2270191C1C549A6E40B8AB4",
      enrollmentid: enrollmentId,
      secret: encryptedWord,
      role: "client",
      affiliation: "p2epro.clients",
      maxenrollments: "-1",
    };
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: headers,
        body: JSON.stringify(body),
      });
      console.log(`response is ${response.status}`)
      if (response.ok || response.status == 500) {
        try {
          const salt = await bcrypt.genSalt(saltRounds);
          const hashedPassword = await bcrypt.hash(password, salt);
          console.log(`final encrypt password is :${hashedPassword}`);
          localStorage.setItem("Password", hashedPassword);
        } catch (error) {
          console.error("Error hashing password:", error);
          throw new Error("Could not hash the password");
        }
        const privateKey = localStorage.getItem("privateKey");
        function convertToRandomAlphanumeric(inputString, length) {
          const alphanumericChars = "abcdefghijklmnopqrstuvwxyz0123456789";
          let alphanumericString = "";

          for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(
              Math.random() * alphanumericChars.length
            );
            alphanumericString += alphanumericChars.charAt(randomIndex);
          }

          return alphanumericString;
        }
        const originalString = password;
        const randomAlphanumericString = convertToRandomAlphanumeric(
          originalString,
          16
        );
        console.log(`Original String: ${originalString}`);
        console.log(`Random Alphanumeric String: ${randomAlphanumericString}`);

        const derivedKey = CryptoJS.PBKDF2(randomAlphanumericString, "salt", {
          keySize: 256 / 64,
          iterations: 2,
        }).toString();
        const derivediv = CryptoJS.PBKDF2(randomAlphanumericString, "salt", {
          keySize: 256 / 128,
          iterations: 1,
        }).toString();
        const key = CryptoJS.enc.Utf8.parse(derivedKey);
        const iv = CryptoJS.enc.Utf8.parse(derivediv);
        console.log(`iv is ${derivediv}`);
        let plaintext = privateKey;
        function encryptAESCBC(plaintext, key, iv) {
          const cipher = CryptoJS.AES.encrypt(plaintext, key, { iv: iv });
          const ciphertext = cipher.toString();
          console.log(`ciphertext : ${ciphertext}`);
          localStorage.removeItem("privateKey");
          localStorage.setItem("privateKey", ciphertext);
          localStorage.setItem("key", derivedKey);
          localStorage.setItem("iv", derivediv);
        }
        encryptAESCBC(plaintext, key, iv);
        console.log("Private Key:", privateKey);
        const csr = localStorage.getItem("csr");
        const endpoint = "https://dev-userreg-gov.p2eppl.com/v1/pki/enrollCsr";
        const headers = {
          Authorization:
            "f5b1aca0717e01d0dbca408d281e9e5145250acb146ff9f0844d53e95aab30b5",
          "Content-Type": "application/json",
        };
        const body = {
          enrollmentid: enrollmentId,
          secret: encryptedWord,
          csr: csr,
        };
        try {
          const response = await fetch(endpoint, {
            method: "POST",
            headers: headers,
            body: JSON.stringify(body),
          });
          if (response.ok) {
            const responseData = await response.json();
            const res = JSON.stringify(responseData);
            console.log(`data is :${res}`);
            
            const { pubcert } = responseData.message.response;
            console.log(`public certificate is ${pubcert}`);
            localStorage.setItem("publicCertificate", pubcert);
            navigate("/HomePage");
          } else {
            console.log("something went wrong");
          }
        } catch (err) {
          console.log(err.message);
        }
        // navigate("/Login");
      } else {
        const errorData = await response.json();
        console.log("Error Object:", JSON.stringify(errorData));
        const err = JSON.stringify(errorData);
        let formattedErrorMessage = err
          .replace(/enrollmentid/g, "Name")
          .replace(/secret/g, "Password");
        formattedErrorMessage = formattedErrorMessage.replace(
          /\$min/g,
          "8 characters"
        );
        formattedErrorMessage = formattedErrorMessage.replace(/'s/g, "");
        formattedErrorMessage = formattedErrorMessage.replace(/["{}]/g, "");

        const errorParts = formattedErrorMessage.split(",");

        const formattedErrors = errorParts.map((error, index) => {
          // Removing 'Name:' and 'Password:' prefixes and capitalizing the first letter
          let formattedError = error.split(":")[1]; // Get the part after ':'
          formattedError =
            formattedError.charAt(0).toUpperCase() + formattedError.slice(1);
          return `${index + 1}) ${formattedError.trim()}`;
        });

        const joinedErrors = formattedErrors.join("\n");
        setErrorMessage(joinedErrors);
      }
     // await sendMessage();
    } catch (error) {
      console.error("Error:", error);
      setErrorMessage("Failed to register. Please try again.");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,}$/;

    if (!password.trim()) {
      setErrorMessage("Please enter a password.");
      return;
    }

    if (password.length < 8) {
      setErrorMessage("Password must be at least 8 characters long.");
      return;
    }

    if (!password.match(passwordRegex)) {
      setErrorMessage(
        "Password must contain at least 1 lowercase letter, 1 uppercase letter, 1 digit, and 1 special character."
      );
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match");
      return;
    }
    else {
      if(localStorage.getItem('publicCertificate')){
        console.log("right inside")
        async function createPassword(){
          const salt = await bcrypt.genSalt(saltRounds);
          const hashedPassword = await  bcrypt.hash(password, salt);
          console.log(`final encrypt password is :${hashedPassword}`);
          localStorage.setItem("Password", hashedPassword);
          navigate("/Login");
        }
        createPassword()
      }
      else{
        console.log("wrong inside")
        callAPI();
      }
      
    }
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
            <label htmlFor="exampleInputPassword1" className="form-label">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              id="exampleInputPassword1"
              value={password}
              onChange={handlePasswordChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputPassword2" className="form-label">
              Confirm Password
            </label>
            <input
              type="password"
              className="form-control"
              id="exampleInputPassword2"
              value={confirmPassword}
              onChange={handleConfirmPasswordChange}
              required
            />
          </div>
          <div className="d-flex justify-content-center align-items-center">
            <button type="submit" className="btn btn-primary">
              Submit
            </button>
          </div>
          {errorMessage &&
            errorMessage.split("\n").map((error, index) => (
              <p key={index} className="error">
                {error}
              </p>
            ))}
        </form>
      </div>
    </>
  );
}
