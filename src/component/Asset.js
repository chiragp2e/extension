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
   const [loading, setLoading] = useState(false);
 
   const navigate = useNavigate();
 
   useEffect(() => {
     const newSocket = new WebSocket('ws://localhost:5000/ws');
     setSocket(newSocket);
 
     chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.type === "FORM_SEND_TO_POPUP") {
        let assetId = message.content.id;
        let assetDigest =  message.content.assetDigest;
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
       console.log("Content from background script:", assetId);
       setId(assetId)
       setAssetDigest(assetDigest)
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
     if (socket && socket.readyState === WebSocket.OPEN) {      
         const messageObject = {
           chainCodeName: "kyc",
           channelName: "kalptantra",
           //privateKey: "kGwDZsocKIzGeoQaaxDtnOl9NbmAPJP6bBV8bRLtqCMneYzUz+/DNqw0OL32awR1M7Ucc9pim5aEEYElwtER31moqWVbzfj9sjW69GC903GLOA3NM3E1rmtYFvppdE4eP7EbMCxe4PK9iw6uAGL0J9YOgcxf9XVeEP5HoLC3xmt8SZv3vXyCv2Toa4P7xLqGuP1L3TH6yfbOEkyMxrRBqSOSq2QEEaujI4nAvdAKckV4sZX7aOth3zjpjsVxlUZgiEfXME2BcAn3r6i2/VfE63NoiFbcm+foSNCPKqtOqeBPAx79uj5wRL+Xa691ITYciL4vg/YdxNiyqg6cwyFpVg==",
           //privateKey: privateKey,
           privateKey:`${iv}tz0ETjQAJLGJScOeNqbht/1n75T+Piq6rms01q4G5VYd1DisPJVTmMAKH8EJ8hRRSQV9dreMdKxPIEbxM1UsT5PNn5KfzjrTIiU2dK6aIMTOsdoCCyUP4JqGxkPoTzroT4SFDRH/XXiVClPGtZGROBt0Dn5SoyHNsqd5li/Z39fpriQiUWSJW9XoXu13ZSg5ryA+UQ1avatTcf0+8KnGZ15hRwRpo44Kz+dHjYOEImBms35KUw/LDBwjhq4TcqnyndktNpwcfWsyQZkLa8e1tT3SGG49lWE/TvRPTAN7BlWKowe+uKTEnZO9+xdzQshy`,
          //  iv:iv,
           key:key,
           transactionName: "CreateKyc",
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