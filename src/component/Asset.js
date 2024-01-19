/* global chrome */
import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Spinner } from "react-bootstrap";
import noteContext from "../context/noteContext";

import "../css/Asset.css";

export default function Asset(props) {
  const [response, setResponse] = useState("");
  const [socket, setSocket] = useState(null);
  const [isSocketOpen, setIsSocketOpen] = useState(false);
  const [id, setId] = useState(null);
  const [assetDigest, setAssetDigest] = useState(null);
  const [fullData, setfullData] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const a = useContext(noteContext);
  const mspId = a[0];
  const peerEndpoint = a[1];
  const gatewayPeer = a[2];
  const chainCodeName = a[3];
  const channelName = a[4];
  const serverTlsCert = a[5];
  const serverTlsKey= a[6];
  const tlsCert = a[7];
  const transactionName = a[8];
  const transactionType = a[9];
  const fullDatas = a[10];
  console.log(`mspid is ${mspId}`)
  console.log(`2 ${peerEndpoint}`)
  console.log(` 3 ${gatewayPeer}`)
  console.log(`4 ${chainCodeName}`)
  console.log(`5 ${channelName}`)
  console.log(`6 ${serverTlsCert}`)
  console.log(`7 ${serverTlsKey}`)
  console.log(`8 ${tlsCert}`)
  console.log(`9 ${transactionName}`)
  console.log(`10 ${transactionType}`)

  console.log(`the following is fulldata ${fullDatas}`);

  const jsonString = Array.isArray(a) ? a[10] : a;

  console.log(`the following is noteContext ${JSON.stringify(jsonString)}`);
  const parsedData = JSON.parse(jsonString);
  console.log(parsedData);
  const assetId = parsedData.id;
  const assetDigests = parsedData.assetDigest;
  console.log(`id: ${assetId}`);
  console.log(`docType: ${assetDigests}`);

  const setrringData = () => {
    setId(assetId);
    setAssetDigest(assetDigests);
    setfullData(fullDatas);
    console.log(`fulldata done`)
  };
  useEffect(() => {
    setrringData();
  }, []); 

  // Get the current array of assets from local storage (or initialize an empty array)
  const privateKey = localStorage.getItem("privateKey");
  const iv = localStorage.getItem("iv");
  const key = localStorage.getItem("key");
  const cert = localStorage.getItem("publicCertificate");
  const sendMessage = async () => {
    handleClick();
    const myId = id;
    console.log(`the following is fulldata ${fullData}`);
    if (socket && socket.readyState === WebSocket.OPEN) {
      const data = fullData
      console.log(`full data is ${data}`)
      const messageObject = {
        mspId: mspId,
        peerEndpoint: peerEndpoint,
        gatewayPeer: gatewayPeer,
        chainCodeName: chainCodeName,
        channelName:channelName,
        serverTlsCert:serverTlsCert,
        //serverTlsCert:"-----BEGIN CERTIFICATE-----\nMIIDVjCCAv2gAwIBAgIUW7i8+HG+dub2xTx6Qe1Sx76ymZswCgYIKoZIzj0EAwIw\ngZ8xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1VdHRhciBQcmFkZXNoMS8wLQYDVQQH\nEyY3dGggRmxvb3IgRkMtMTkgU2VjLTE2QSBGaWxtQ2l0eSBOb2lkYTEaMBgGA1UE\nChMRUDJFIFBybyBQdnQuIEx0ZC4xEzARBgNVBAsTCkthbHB0YW50cmExFjAUBgNV\nBAMMDXAyZXByb19UTFNfQ0EwHhcNMjMwNjA4MDcwMjAwWhcNMjQwNjA3MDgxMzAw\nWjCBmDELMAkGA1UEBhMCSU4xFjAUBgNVBAgTDVV0dGFyIFByYWRlc2gxLzAtBgNV\nBAcTJjd0aCBGbG9vciBGQy0xOSBTZWMtMTZBIEZpbG1DaXR5IE5vaWRhMRowGAYD\nVQQKExFQMkUgUHJvIFB2dC4gTHRkLjEPMA0GA1UECxMGY2xpZW50MRMwEQYDVQQD\nEwpjbGllbnRhcHAxMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE358gbwS/kRPL\nLWEAIj4TC7rYauIJmxLOQeB+jOmA37ecJPDcv4cIrJq5qJ5PtzJ+y6XMWNBiUSw3\nAzsYEmnhzaOCARowggEWMA4GA1UdDwEB/wQEAwIDqDAdBgNVHSUEFjAUBggrBgEF\nBQcDAQYIKwYBBQUHAwIwDAYDVR0TAQH/BAIwADAdBgNVHQ4EFgQUROp71sqc8qQY\nmD6LFeJs7xDNAo8wHwYDVR0jBBgwFoAUZSZrc9Yfbwj1cR4AnwCWfOc+FLwwOAYD\nVR0RBDEwL4IJbG9jYWxob3N0ghRjbGllbnRhcHAxLnAyZXBsLmNvbYIAhwR/AAAB\nhwSd9WqoMF0GCCoDBAUGBwgBBFF7ImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoi\nIiwiaGYuRW5yb2xsbWVudElEIjoiY2xpZW50YXBwMSIsImhmLlR5cGUiOiJjbGll\nbnQifX0wCgYIKoZIzj0EAwIDRwAwRAIgAknxO1MatL6IXLIInp0gjDTO1CjLawRu\niu3kWJFzeHICIB7kGDWDp95xuXRi7lJPOSNS3dPPHehpLqYjItZ6wtC6\n-----END CERTIFICATE-----",
        serverTlsKey:serverTlsKey,
        //serverTlsKey:"-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQg2dTmNQYc2jAbhsHo\noQVAgNMAYyWXwxvccJPC5rdBiN+hRANCAATfnyBvBL+RE8stYQAiPhMLuthq4gmb\nEs5B4H6M6YDft5wk8Ny/hwismrmonk+3Mn7LpcxY0GJRLDcDOxgSaeHN\n-----END PRIVATE KEY-----",
        tlsCert:tlsCert,
        //tlsCert:"-----BEGIN CERTIFICATE-----\nMIICnjCCAkSgAwIBAgIUDJf8QbWwq5fGohRz62pPsn8l940wCgYIKoZIzj0EAwIwgZ8xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1VdHRhciBQcmFkZXNoMS8wLQYDVQQHEyY3dGggRmxvb3IgRkMtMTkgU2VjLTE2QSBGaWxtQ2l0eSBOb2lkYTEaMBgGA1UEChMRUDJFIFBybyBQdnQuIEx0ZC4xEzARBgNVBAsTCkthbHB0YW50cmExFjAUBgNVBAMMDXAyZXByb19UTFNfQ0EwHhcNMjMwNjA4MDcwMjAwWhcNMzgwNjA0MDcwMjAwWjCBnzELMAkGA1UEBhMCSU4xFjAUBgNVBAgTDVV0dGFyIFByYWRlc2gxLzAtBgNVBAcTJjd0aCBGbG9vciBGQy0xOSBTZWMtMTZBIEZpbG1DaXR5IE5vaWRhMRowGAYDVQQKExFQMkUgUHJvIFB2dC4gTHRkLjETMBEGA1UECxMKS2FscHRhbnRyYTEWMBQGA1UEAwwNcDJlcHJvX1RMU19DQTBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABESPX7TPPMTwVcNFEx1Y8O/2idy/XKxDBGUdBSN/neOXJd8RY+ye8PZ7lTheba69hU9yTl3qAqrark8zugR1wXqjXDBaMA4GA1UdDwEB/wQEAwIBBjASBgNVHRMBAf8ECDAGAQH/AgEBMB0GA1UdDgQWBBRlJmtz1h9vCPVxHgCfAJZ85z4UvDAVBgNVHREEDjAMhwR/AAABhwSd9WqoMAoGCCqGSM49BAMCA0gAMEUCIQCxXMzQ7/ynHfLARqMNheHIJ4sNV2g3fS6GOUKxlQmm6wIgHKRq4T03+CYwtwJViVuf0SfIKEN1biu2in1mGhxhuoQ=\n-----END CERTIFICATE-----",
        cert:cert,
        //cert: "-----BEGIN CERTIFICATE-----\nMIIC0zCCAnqgAwIBAgIUY9nujhiziURoSPPWOHvk1EcMObYwCgYIKoZIzj0EAwIw\ngZcxCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1VdHRhciBQcmFkZXNoMS8wLQYDVQQH\nEyY3dGggRmxvb3IgRkMtMTkgU2VjLTE2QSBGaWxtQ2l0eSBOb2lkYTEaMBgGA1UE\nChMRUDJFIFBybyBQdnQuIEx0ZC4xDzANBgNVBAsTBmNsaWVudDESMBAGA1UEAxMJ\naW50LWFkbWluMB4XDTIzMDYwODA3MDMwMFoXDTI0MTEzMDA4NDgwMFowSTEuMA0G\nA1UECxMGY2xpZW50MA0GA1UECxMGcDJlcHJvMA4GA1UECxMHY2xpZW50czEXMBUG\nA1UEAxMOZWxsaWVzaW1vbmpoMjMwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAAR2\nMGEzIjPumDG1NdpKugdnc6zMgRW+3yDBntj/ArrA9FgPseGjIsdxf0o0tHYtmQ6T\n0E4kQnTlEKBcb3ZPQrOxo4HwMIHtMA4GA1UdDwEB/wQEAwIHgDAMBgNVHRMBAf8E\nAjAAMB0GA1UdDgQWBBS9ZjsgBPj/RCymksvev04/e8MXvDAfBgNVHSMEGDAWgBRC\nnaSmWWgmo53NnElqH2YsTNJsbDAcBgNVHREEFTATghFQcmFkZWVwLXRlc3Qtbm9k\nZTBvBggqAwQFBgcIAQRjeyJhdHRycyI6eyJoZi5BZmZpbGlhdGlvbiI6InAyZXBy\nby5jbGllbnRzIiwiaGYuRW5yb2xsbWVudElEIjoiZWxsaWVzaW1vbmpoMjMiLCJo\nZi5UeXBlIjoiY2xpZW50In19MAoGCCqGSM49BAMCA0cAMEQCIA3ckmsx/RcqDKip\ngRuGJLW870W9dOG86OhHn6LYqYNMAiA0QKt6Lo/KZpsvs8FlvMAnywLe3f5BhtPl\np3SOkKumBw==\n-----END CERTIFICATE-----\n",
        //privateKey:"wtysmp0ebf0vuhj2NIynQTAGh51HpSHf/04m1Phtpm8JjO38XFxDQnY1SkzXQaJgXII5fH5T+1/Sl6XHWUTPhRN1/l0iES+wkyYnQK94kV4D8AZS+Jo3BV2smfz7dzUs2dpt5rpkQ1kQAtNMkMNXPmX7paXtApdsk3dmD/kyuv/Fy6Y3ScEY7HP/RcPRmmFKdFt2RjZToO+U4+rpAs+ehFmBlS8UPDkyIcKtKVeSW9gW7rKz1CVvIFQudkeVl+3ZxSPH8Kc1TtWSzl4vnw47rWG+4RCUrCpfeazv9mkfTlX5jUR7cPhvb5JLNegnAyinFNrdSq20qjMdJLeb",
        privateKey:`${iv}${privateKey}`,
        //key: "636f5f27842b22ee5c3e06891f643d0c",
        key:key,
        transactionName: transactionName,
        transactionType: transactionType,
        transactionParams:fullData,
        //transactionParams: ["{\"id\":\"gh12387\",\"docType\":\"ASSET-MYIPR\",\"name\":\"q\",\"type\":\"Real Estate\",\"desc\":\"Real 1111111\",\"status\":\"COMPLETED\",\"assetDigest\":\"zbv6ai9\",\"uri\":\"12345678914\",\"account\":[\"elliesimonjh23\"],\"location\":\"Dubai\",\"address\":\"Jabelali\"}"]
      };
      console.log(`the following is fulldata ${data}`);
      console.log(`finla messageobject is :${messageObject}`);
      socket.send(JSON.stringify(messageObject));
    } else {
      console.error("WebSocket is not ready to send a message.");
    }
  };
  useEffect(() => {
    const newSocket = new WebSocket("ws://localhost:5000/ws");
    setSocket(newSocket);
    newSocket.onopen = () => {
      setIsSocketOpen(true);
    };

    newSocket.onmessage = (event) => {
      setLoading(false);
      const response = event.data;
      console.log(`actual response is ${response}`);
      if (
        response.includes("transaction committed successfully with asset id")
      ) {
        // Extract the asset ID from the response
        const startIndex = response.indexOf('{"id":"') + '{"id":"'.length;
        const endIndex = response.indexOf('"', startIndex);
        const assetId = response.substring(startIndex, endIndex);

        const formattedResponse = `Transaction committed successfully with asset id: "${assetId}"`;
        setResponse(formattedResponse);
        console.log(`Response is: ${formattedResponse}`);
      } else if (
        response.includes(
          "rpc error: code = Aborted desc = failed to endorse transaction"
        )
      ) {
        const errorResponse = "Signing transaction failed";
        setResponse(errorResponse);
        console.log(`Response is: ${errorResponse}`);
      } else {
        // Handle other response types as needed
        setResponse(response);
        console.log(`Response is: ${response}`);
      }
      
      const assetIdMatch = response.match(/"id":"(\w+)"/);
      console.log(`assetIdMatch  is : ${assetIdMatch}`);
      if (assetIdMatch) {
        const assetId = assetIdMatch[1];
        const existingAssets = JSON.parse(localStorage.getItem("assets")) || [];
        existingAssets.push(assetId);
        localStorage.setItem("assets", JSON.stringify(existingAssets));
      } else {
        console.error("Unable to extract asset id from the response.");
      }
      setTimeout(() => {
        navigate("/HomePage");
      }, 5000);
    };
    return () => {
      newSocket.close();
    };
  }, []);
  const backSign = () => {
    navigate("/HomePage");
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
      <div className="card" style={{ width: "20rem" }}>
        <div className="card-body">
          <h5 className="card-title">Transaction Details: </h5>
          <h6 className="card-subtitle mb-2 text-body-secondary">{response}</h6>
          <p className="card-text">Your asset Id: {id}</p>
          <p className="card-text">Your assetDigest: {assetDigest}</p>
        </div>
      </div>

      <div className="mb-3" style={{ margin: "10px" }}>
        <button
          type="button"
          className="btn btn-outline-danger mr-2"
          onClick={backSign}
          style={{ margin: "20px  10px" }}
        >
          Cancel
        </button>
        <button
          type="button"
          className="btn btn-outline-success ml-2"
          onClick={sendMessage}
          disabled={loading}
          style={{ margin: "20px  25px" }}
        >
          {loading ? (
            <>
              <Spinner
                as="span"
                animation="border"
                size="sm"
                role="status"
                aria-hidden="true"
              />
              Loading...
            </>
          ) : (
            "Sign Transaction"
          )}
        </button>
      </div>
    </>
  );
}






