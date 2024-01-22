/* global chrome */
import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import noteContext from "../context/noteContext";
import "../css/Login.css";
import bcrypt from "bcryptjs";
import CryptoJS from "crypto-js";
import axios from "axios";

export default function Login() {
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
  };

  const handleLoginClick = async () => {
    try {
      if (!password) {
        setErrorMessage("Please enter your password.");
        return;
      }

      const storedPassword = localStorage.getItem("Password");

      if (!storedPassword) {
        setErrorMessage("No password stored. Please sign up first.");
        return;
      }

      const isMatch = await bcrypt.compare(password, storedPassword);
      const publicCertificate = localStorage.getItem("publicCertificate");
      if (isMatch && publicCertificate) {
        navigate("/HomePage");
      }

      if (isMatch && !publicCertificate) {
        const secret = localStorage.getItem("secret");
        const enrollmentId = localStorage.getItem("enrollmentId");
        const csr = localStorage.getItem("csr");
        const endpoint = "https://dev-userreg-gov.p2eppl.com/v1/pki/enrollCsr";
        const headers = {
          Authorization:
            "f5b1aca0717e01d0dbca408d281e9e5145250acb146ff9f0844d53e95aab30b5",
          "Content-Type": "application/json",
        };
        const body = {
          enrollmentid: enrollmentId,
          secret: secret,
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

            // const kycendpoint = "http://157.245.110.1:3000/v1/kyc/create";
            // const kycheaders = {
            //   Authorization:
            //     "f5b1aca0717e01d0dbca408d281e9e5145250acb146ff9f0844d53e95aab30b5",
            //   "Content-Type": "application/json",
            // };
            // const kycbody = {
            //   invokerid: "73982BCA66ABBEC0B57D5C552907D0A8F78EEC34",
            //   userid: enrollmentId,
            //   userid: enrollmentId,
            //   kychash:"14c5637b314270119c34b84bde543e70"
            // };
            // try {
            //   const response = await fetch(kycendpoint, {
            //     method: "POST",
            //     headers: kycheaders,
            //     body: JSON.stringify(kycbody),
            //   });
            //   if(response.ok){
            //     const responseData = await response.json();
            //     console.log(`resposne is ${responseData}`)
            //     navigate("/HomePage");
            //   }
            //   else{
            //     console.log("something went wrong")
            //   }
            // }catch(error){
            //   console.log(error.message)
            // }
            navigate("/HomePage");
          } else {
            console.log("something went wrong");
          }
        } catch (err) {
          console.log(err.message);
        }
      } else {
        setErrorMessage("Incorrect password. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setErrorMessage("An error occurred while logging in.");
    }
  };

  return (
    <>
      <div className="mb-3">
        <h1>Wallet</h1>
        <div className="mb-3">
          <h2>Login</h2>
          <div className="mb-3">
            <label for="exampleInputPassword1" className="form-label">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              id="exampleInputPassword1"
              value={password}
              defaultFunction1
              onChange={handlePasswordChange}
              required
            />
          </div>
          {errorMessage && <p className="error">{errorMessage}</p>}
          <div className="d-flex justify-content-center align-items-center">
            <button
              type="submit"
              className="btn btn-primary"
              onClick={handleLoginClick}
            >
              {" "}
              Login
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
