 /* global chrome */
 import React, { useState, useEffect } from 'react';
 import { useNavigate } from 'react-router-dom';
 import { Button, Spinner } from 'react-bootstrap';
 import "../css/Asset.css"
 
 export default function Asset(props) {
   const [response, setResponse] = useState('');
   const [socket, setSocket] = useState(null);
   const [isSocketOpen, setIsSocketOpen] = useState(false);
   const [id, setId] = useState(null);
   const [assetDigest, setAssetDigest] = useState(null);
   const [fullData, setfullData] = useState(null);
   const [loading, setLoading] = useState(false);
 
   const navigate = useNavigate();
 
   useEffect(() => {
     const newSocket = new WebSocket('ws://localhost:5000/ws');
     setSocket(newSocket);
 
     chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.type === "FORM_SEND_TO_POPUP") {
        let assetId = message.content.id;
        let assetDigest =  message.content.assetDigest;
        let fullData = message.content.fullData;
        console.log("Content from frontend in 4th page:", assetId);
      }
    });
    
     newSocket.onopen = () => {
       setIsSocketOpen(true);
     };
 
     newSocket.onmessage = (event) => {
      setLoading(false); 
       const response = event.data;
       setResponse(response);
       console.log(`response is :${response}`)
       const assetIdMatch = response.match(/with asset id: (\w+)/);       
       console.log(assetIdMatch)
       if (assetIdMatch) {
         const assetId = assetIdMatch[1];
         const existingAssets = JSON.parse(localStorage.getItem('assets')) || [];
        existingAssets.push(assetId);
        localStorage.setItem('assets', JSON.stringify(existingAssets));
       } else {
         console.error('Unable to extract asset id from the response.');
       }
       setTimeout(() => {      
          navigate('/HomePage');
      }, 5000);
     };
     return () => {
       newSocket.close();
     };

   }, []); 
   chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
     if (message.type === "FORM_SEND_TO_POPUP") {
       let assetId = message.content.id;
       let assetDigest =  message.content.assetDigest;
       let fullData = message.content.fullData;
       console.log("Content from background script:", assetId);
       console.log("Content from background script for full data :", fullData);
       setId(assetId)
       setAssetDigest(assetDigest)
       setfullData(fullData)
     }
   });
   chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "FORM_SEND_TO_POPUP") {
      let fullData = message.content.fullData;
      console.log("Content from frontend in 1st page:", fullData);
    }
  });
 
 // Get the current array of assets from local storage (or initialize an empty array)
   const privateKey = localStorage.getItem('privateKey');
   const iv = localStorage.getItem('iv');
   const key = localStorage.getItem('key');
   const sendMessage = async() => { 
    handleClick()
     const myId = id
     console.log(`asset Id : ${myId}`)
     console.log(`asset Digest : ${assetDigest}`)
     console.log(`asset Digest : ${JSON.stringify(fullData)}`);
     if (socket && socket.readyState === WebSocket.OPEN) {      
      
         const messageObject = {      
          //chainCodeName : myipr   
          //store serial or invoker id 
          chainCodeName: "kyc",
          channelName: "kalptantra",
          //privateKey: privateKey,
          //privateKey:"d3435c789edf7211nvr8lOQz0Tsnd+TMyYzf5Kc0CDkeg9ho73ALTOUWmaEogyP8GbphMGIWXpehqhYVWEBAqeIetcEy1ahdmOFwGyk6K8dOnStrC2UE/JEgEvJUbsiEFA/JXL0ArRnfzAQrsr2M3bt+lXdRrz2mHqOSkVqGwX/zW37WpzZ/DFOeMRn9qG1VXddO3jB+RaavFoLTRc44V8B09RXBO+WcZ9oTTRKZglQOrRI1yDmXg7fuSTxx+tkNnjiNdS21F3XTlQFT9yuU9KEmxMpYpJlZon04s8LYVxPruFlaIVxEav2Wamzi01vLV0aX2rWgJVdbyxIE",
          privateKey:`${iv}${privateKey}`,
          // iv:iv,
          key:key,
          key:"636f5f27842b22ee5c3e06891f643d0c",
          transactionName: "CreateKyc",
          //chainCodeName:
          transactionType: "submit",
          transactionParams: [myId,assetDigest, "5"],
         };
         socket.send(JSON.stringify(messageObject));
     } else {
       console.error('WebSocket is not ready to send a message.');
     }
   };
   const backSign = () =>{
     navigate('/HomePage');
   };
    const handleClick = () => {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
      }, 9000); 
    };
 
   return (
    <>
      <div className="mb-3">
        <h1>Transaction</h1>
      </div>
      <div className="card" style={{ width: '20rem' }}>
        <div className="card-body">
          <h5 className="card-title">Transaction Details: </h5>
          <h6 className="card-subtitle mb-2 text-body-secondary">{response}</h6>
          <p className="card-text">Your asset Id: {id}</p>
          <p className="card-text">Your assetDigest: {assetDigest}</p>
        </div>
      </div>

      <div className="mb-3" style={{ margin: '10px' }}>
        <button type="button" className="btn btn-outline-danger mr-2" onClick={backSign} style={{ margin: '20px  10px' }}>Cancel</button>
        <button type="button" className="btn btn-outline-success ml-2" onClick={sendMessage} disabled={loading} style={{ margin: '20px  25px' }}>
          {loading ? (
            <>
              <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" />
              Loading...
            </>
          ) : (
            'Sign Transaction'
          )}
        </button>
      </div>
    </>
   );
 }