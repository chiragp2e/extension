/* global chrome */
import React, { useState, useEffect} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import "../css/HomePage.css"


export default function Sign() {
  const [alert, setAlert] = useState("Connected");
  const [responseMessage, setResponseMessage] = useState("No asset Created");
  const navigate = useNavigate();

  const setAllertFunction = () =>{
    setAlert("Disconnected")
    localStorage.removeItem('key');
    navigate('/Login');
  }
 

  const enrollmentId = localStorage.getItem('enrollmentId')
  window.sendMessageToBackground("POPUP_TO_BACKGROUND", enrollmentId);

  console.log("from frontend incoming")
 

  const handleCreateAsset = async () => {
    const itemsCreated = JSON.parse(localStorage.getItem('assets')) || [];
    console.log("All Items Created:", itemsCreated);
    const formattedItems = itemsCreated.map((item, index) => `${index + 1}) ${item}`);
    setResponseMessage(formattedItems.join('<br />'));
  };
  
  useEffect(() => {
    handleCreateAsset();   
      chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
        console.log(`message is ${message.type}`)
        if (message.type === "FORM_SEND_TO_POPUP") {
          navigate('/Asset');
        }
      });
  }, []);
  const downloadJSON = () => {
    
    const enrollmentId = localStorage.getItem('enrollmentId')
    const privateKey = localStorage.getItem('privateKey')
    const iv = localStorage.getItem('iv')
    const csr = localStorage.getItem('csr')
    const key = localStorage.getItem('key')
    const secret = localStorage.getItem('secret')
    const publicCertificate = localStorage.getItem('publicCertificate')
    const assets =  localStorage.getItem('assets')
    const data = {
      enrollmentId: enrollmentId,
      privateKey: privateKey,
      iv:iv,
      csr:csr,
      key:key,
      publicCertificate:publicCertificate,
      secret:secret,
      assets:assets
    };

    // Convert data to a JSON string
    const jsonData = JSON.stringify(data, null, 2);

    // Create a Blob containing the JSON data
    const blob = new Blob([jsonData], { type: 'application/json' });

    // Create a URL for the Blob object
    const url = window.URL.createObjectURL(blob);

    // Create a temporary anchor element
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'data.json');

    // Programmatically trigger a click on the anchor element
    document.body.appendChild(link);
    link.click();

    // Clean up: remove the temporary anchor and revoke the object URL
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };
  
  //<button type="button" className="btn btn-outline-success ml-2" onClick={createKey} style={{ margin: '20px  7rem' }}>Enter Key</button>
  return (
    <div className="mb-3">
    <div class="form-check form-switch">
    <input class="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckChecked" checked onClick={setAllertFunction}/>
    <label class="form-check-label" for="flexSwitchCheckChecked">{alert}</label>
    <button onClick={downloadJSON}>Export Data</button>
  </div>
    <h1 style={{ margin: '20px  6rem' }}>Kalp Wallet</h1>
    <div className="wallet-logo">Kalp</div>
    <div class="card" style={{ width: '20rem',height: '12rem' }}>
        <div className="card-body">
          <h5 className="card-title">Total asset</h5>
          <h6 className="card-subtitle mb-2 text-body-secondary" dangerouslySetInnerHTML={{ __html: responseMessage }}></h6>
        </div>
      </div>
  </div>
  );
}

