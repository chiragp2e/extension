 /* global chrome */
 import React, { useState, useEffect,useContext} from 'react';
 import { useNavigate } from 'react-router-dom';
 import { Button, Spinner } from 'react-bootstrap';
 import noteContext from '../context/noteContext';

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

   const a = useContext(noteContext)
   const fullDatas =  JSON.stringify(a);
   console.log(`the following is fulldata ${fullDatas}`)
   
   const jsonString = Array.isArray(a) ? a[0] : a;

    console.log(`the following is noteContext ${JSON.stringify(jsonString)}`);
    const parsedData = JSON.parse(jsonString);
    console.log(parsedData); 
    const assetId = parsedData.id
    const assetDigests = parsedData.assetDigest
    console.log(`id: ${assetId}`);
    console.log(`docType: ${assetDigests}`);

    const setrringData = () =>{
      setId(assetId)
      setAssetDigest(assetDigests)
      setfullData(fullDatas)
    }
    useEffect(() => {
      setrringData();
    }, []); //

    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "FORM_SEND_TO_POPUP") {
      let fullData = message.content.fullData;
      console.log("Content from frontend in Homepage page:", fullData);
    }
  });
  
   chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "FORM_SEND_TO_POPUP") {
      let assetId = message.content.id;
      let assetDigest =  message.content.assetDigest;
      console.log("Content from frontend in 4th page:", assetId);

    }
  });

   useEffect(() => {
     const newSocket = new WebSocket('ws://localhost:5000/ws');
     setSocket(newSocket);
     chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.type === "FORM_SEND_TO_POPUP") {
        let assetId = message.content.id;
        console.log("Content from frontend in 4th page:", assetId);
      }
    });
    
     newSocket.onopen = () => {
       setIsSocketOpen(true);
     };
 
     newSocket.onmessage = (event) => {
      setLoading(false); 
       const response = event.data;
       console.log(`actual response is ${response}`)
       if (response.includes('transaction committed successfully with asset id')) {
        // Extract the asset ID from the response
        const startIndex = response.indexOf('{"id":"') + '{"id":"'.length;
        const endIndex = response.indexOf('"', startIndex);
        const assetId = response.substring(startIndex, endIndex);

        const formattedResponse = `Transaction committed successfully with asset id: "${assetId}"`;
        setResponse(formattedResponse);
        console.log(`Response is: ${formattedResponse}`);
    } else if (response.includes('rpc error: code = Aborted desc = failed to endorse transaction')) {
        const errorResponse = 'Signing transaction failed';
        setResponse(errorResponse);
        console.log(`Response is: ${errorResponse}`);
    } else {
        // Handle other response types as needed
        setResponse(response);
        console.log(`Response is: ${response}`);
    }
      //  const assetIdMatch = response.match(/with asset id: (\w+)/);       
      const assetIdMatch = response.match(/"id":"(\w+)"/);
       console.log(`assetIdMatch  is : ${assetIdMatch}`)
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
      //  setId(assetId)
      //  setAssetDigest(assetDigest)
      //  setfullData(fullData)
     }
   });
 
 // Get the current array of assets from local storage (or initialize an empty array)
   const privateKey = localStorage.getItem('privateKey');
   const iv = localStorage.getItem('iv');
   const key = localStorage.getItem('key');
   const cert = localStorage.getItem('cert');
   const sendMessage = async() => { 
    handleClick()
     const myId = id
     console.log(`asset Id : ${myId}`)
     console.log(`asset Digest : ${assetDigest}`)
     console.log(`fullData : ${JSON.stringify(fullData)}`);
     if (socket && socket.readyState === WebSocket.OPEN) {      
      
         const messageObject = {      
          //chainCodeName : myipr   
          //store serial or invoker id 
          mspId:"p2epro",
          peerEndpoint:"157.245.97.228:7051",
          gatewayPeer:"peer1.p2epl.com",
          chainCodeName: "myipr",
          channelName: "kalptantra",
          tlsCert:"-----BEGIN CERTIFICATE-----\nMIICnjCCAkSgAwIBAgIUDJf8QbWwq5fGohRz62pPsn8l940wCgYIKoZIzj0EAwIwgZ8xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1VdHRhciBQcmFkZXNoMS8wLQYDVQQHEyY3dGggRmxvb3IgRkMtMTkgU2VjLTE2QSBGaWxtQ2l0eSBOb2lkYTEaMBgGA1UEChMRUDJFIFBybyBQdnQuIEx0ZC4xEzARBgNVBAsTCkthbHB0YW50cmExFjAUBgNVBAMMDXAyZXByb19UTFNfQ0EwHhcNMjMwNjA4MDcwMjAwWhcNMzgwNjA0MDcwMjAwWjCBnzELMAkGA1UEBhMCSU4xFjAUBgNVBAgTDVV0dGFyIFByYWRlc2gxLzAtBgNVBAcTJjd0aCBGbG9vciBGQy0xOSBTZWMtMTZBIEZpbG1DaXR5IE5vaWRhMRowGAYDVQQKExFQMkUgUHJvIFB2dC4gTHRkLjETMBEGA1UECxMKS2FscHRhbnRyYTEWMBQGA1UEAwwNcDJlcHJvX1RMU19DQTBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABESPX7TPPMTwVcNFEx1Y8O/2idy/XKxDBGUdBSN/neOXJd8RY+ye8PZ7lTheba69hU9yTl3qAqrark8zugR1wXqjXDBaMA4GA1UdDwEB/wQEAwIBBjASBgNVHRMBAf8ECDAGAQH/AgEBMB0GA1UdDgQWBBRlJmtz1h9vCPVxHgCfAJZ85z4UvDAVBgNVHREEDjAMhwR/AAABhwSd9WqoMAoGCCqGSM49BAMCA0gAMEUCIQCxXMzQ7/ynHfLARqMNheHIJ4sNV2g3fS6GOUKxlQmm6wIgHKRq4T03+CYwtwJViVuf0SfIKEN1biu2in1mGhxhuoQ=\n-----END CERTIFICATE-----",
          cert:cert,
          //privateKey: privateKey,
          //privateKey:"9bcylgkwj0jpq3emniNoD5vrtwiIhNVZGVGhn4UG7t1wfLk2iQ1QF4t3HiCdgfAYJaLggQMwJNjh7RRR6oor1ZWqoaF+MgskpIvTJDEq/dpAQyVPJq+5BkglxPuanxl0wqicnCBxbKq985NOc9PKXycIEDN+8+29TUGJN8YmttAlgwa3PbYUJM6up6A71NM/3sxSHtoxV6fd6SPwxfLV1vzz42j5quzX0IVXrRAecYQcevE2t6e5Qk3bx9BYhgO/y4LNqfY2jUZHhc5m0Uoy1VNC0f4vGNeGm8agGeFsSF59eoEkMhz6qY3vUyZl+AWwFVbJPAkYWUIl0znF",
          privateKey:`${iv}${privateKey}`,
          //key: "636f5f27842b22ee5c3e06891f643d0c",
          key:key,
          transactionName: "CreateNIU",
          //chainCodeName:
          transactionType: "submit",
          //transactionParams: [myId,assetDigest, "5"],
          //transactionParams: ["{\"id\":\"Asset2u\",\"docType\":\"ASSET-MYIPR\",\"name\":\"People$1111111111 1111111111111111111111111111\",\"type\":\"Real Estate\",\"desc\":\"Real 1111111\",\"status\":\"COMPLETED\",\"assetDigest\":\"Asset2u\",\"uri\":\"12345678914\",\"account\":[\"NewTestUser2\"],\"location\":\"Dubai\",\"address\":\"Jabelali\"}"]
          transactionParams:fullData
         };
         console.log(`finla messageobject is :${messageObject}`)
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