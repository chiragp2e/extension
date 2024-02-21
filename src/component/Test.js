import React,{ useState, useEffect } from 'react'
//import { signers } from '@hyperledger/fabric-gateway';
//import * as crypto from 'crypto';
//import { Buffer } from 'node:buffer';



export default function Test() {
  const [responseData, setResponseData] = useState('');

  const handleClick = async () => {
    const proposalUrl = 'http://localhost:9000/transaction/proposalbytes'; // Replace with your actual URL
    const endorsementUrl = 'http://localhost:9000/transaction/transactionbytes';

    const messageObject = {
      mspId: "p2epro",
      peerEndpoint: "128.199.21.50:7050",
      gatewayPeer: "nginx.p2epl.com",
      chainCodeName: "myipr",
      channelName:"kalptantra",
      serverTlsCert:"-----BEGIN CERTIFICATE-----\nMIIDVjCCAv2gAwIBAgIUW7i8+HG+dub2xTx6Qe1Sx76ymZswCgYIKoZIzj0EAwIw\ngZ8xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1VdHRhciBQcmFkZXNoMS8wLQYDVQQH\nEyY3dGggRmxvb3IgRkMtMTkgU2VjLTE2QSBGaWxtQ2l0eSBOb2lkYTEaMBgGA1UE\nChMRUDJFIFBybyBQdnQuIEx0ZC4xEzARBgNVBAsTCkthbHB0YW50cmExFjAUBgNV\nBAMMDXAyZXByb19UTFNfQ0EwHhcNMjMwNjA4MDcwMjAwWhcNMjQwNjA3MDgxMzAw\nWjCBmDELMAkGA1UEBhMCSU4xFjAUBgNVBAgTDVV0dGFyIFByYWRlc2gxLzAtBgNV\nBAcTJjd0aCBGbG9vciBGQy0xOSBTZWMtMTZBIEZpbG1DaXR5IE5vaWRhMRowGAYD\nVQQKExFQMkUgUHJvIFB2dC4gTHRkLjEPMA0GA1UECxMGY2xpZW50MRMwEQYDVQQD\nEwpjbGllbnRhcHAxMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE358gbwS/kRPL\nLWEAIj4TC7rYauIJmxLOQeB+jOmA37ecJPDcv4cIrJq5qJ5PtzJ+y6XMWNBiUSw3\nAzsYEmnhzaOCARowggEWMA4GA1UdDwEB/wQEAwIDqDAdBgNVHSUEFjAUBggrBgEF\nBQcDAQYIKwYBBQUHAwIwDAYDVR0TAQH/BAIwADAdBgNVHQ4EFgQUROp71sqc8qQY\nmD6LFeJs7xDNAo8wHwYDVR0jBBgwFoAUZSZrc9Yfbwj1cR4AnwCWfOc+FLwwOAYD\nVR0RBDEwL4IJbG9jYWxob3N0ghRjbGllbnRhcHAxLnAyZXBsLmNvbYIAhwR/AAAB\nhwSd9WqoMF0GCCoDBAUGBwgBBFF7ImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoi\nIiwiaGYuRW5yb2xsbWVudElEIjoiY2xpZW50YXBwMSIsImhmLlR5cGUiOiJjbGll\nbnQifX0wCgYIKoZIzj0EAwIDRwAwRAIgAknxO1MatL6IXLIInp0gjDTO1CjLawRu\niu3kWJFzeHICIB7kGDWDp95xuXRi7lJPOSNS3dPPHehpLqYjItZ6wtC6\n-----END CERTIFICATE-----",
      //serverTlsCert:"-----BEGIN CERTIFICATE-----\nMIIDVjCCAv2gAwIBAgIUW7i8+HG+dub2xTx6Qe1Sx76ymZswCgYIKoZIzj0EAwIw\ngZ8xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1VdHRhciBQcmFkZXNoMS8wLQYDVQQH\nEyY3dGggRmxvb3IgRkMtMTkgU2VjLTE2QSBGaWxtQ2l0eSBOb2lkYTEaMBgGA1UE\nChMRUDJFIFBybyBQdnQuIEx0ZC4xEzARBgNVBAsTCkthbHB0YW50cmExFjAUBgNV\nBAMMDXAyZXByb19UTFNfQ0EwHhcNMjMwNjA4MDcwMjAwWhcNMjQwNjA3MDgxMzAw\nWjCBmDELMAkGA1UEBhMCSU4xFjAUBgNVBAgTDVV0dGFyIFByYWRlc2gxLzAtBgNV\nBAcTJjd0aCBGbG9vciBGQy0xOSBTZWMtMTZBIEZpbG1DaXR5IE5vaWRhMRowGAYD\nVQQKExFQMkUgUHJvIFB2dC4gTHRkLjEPMA0GA1UECxMGY2xpZW50MRMwEQYDVQQD\nEwpjbGllbnRhcHAxMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE358gbwS/kRPL\nLWEAIj4TC7rYauIJmxLOQeB+jOmA37ecJPDcv4cIrJq5qJ5PtzJ+y6XMWNBiUSw3\nAzsYEmnhzaOCARowggEWMA4GA1UdDwEB/wQEAwIDqDAdBgNVHSUEFjAUBggrBgEF\nBQcDAQYIKwYBBQUHAwIwDAYDVR0TAQH/BAIwADAdBgNVHQ4EFgQUROp71sqc8qQY\nmD6LFeJs7xDNAo8wHwYDVR0jBBgwFoAUZSZrc9Yfbwj1cR4AnwCWfOc+FLwwOAYD\nVR0RBDEwL4IJbG9jYWxob3N0ghRjbGllbnRhcHAxLnAyZXBsLmNvbYIAhwR/AAAB\nhwSd9WqoMF0GCCoDBAUGBwgBBFF7ImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoi\nIiwiaGYuRW5yb2xsbWVudElEIjoiY2xpZW50YXBwMSIsImhmLlR5cGUiOiJjbGll\nbnQifX0wCgYIKoZIzj0EAwIDRwAwRAIgAknxO1MatL6IXLIInp0gjDTO1CjLawRu\niu3kWJFzeHICIB7kGDWDp95xuXRi7lJPOSNS3dPPHehpLqYjItZ6wtC6\n-----END CERTIFICATE-----",
      serverTlsKey:"-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQg2dTmNQYc2jAbhsHo\noQVAgNMAYyWXwxvccJPC5rdBiN+hRANCAATfnyBvBL+RE8stYQAiPhMLuthq4gmb\nEs5B4H6M6YDft5wk8Ny/hwismrmonk+3Mn7LpcxY0GJRLDcDOxgSaeHN\n-----END PRIVATE KEY-----",
      //serverTlsKey:"-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQg2dTmNQYc2jAbhsHo\noQVAgNMAYyWXwxvccJPC5rdBiN+hRANCAATfnyBvBL+RE8stYQAiPhMLuthq4gmb\nEs5B4H6M6YDft5wk8Ny/hwismrmonk+3Mn7LpcxY0GJRLDcDOxgSaeHN\n-----END PRIVATE KEY-----",
      tlsCert:"-----BEGIN CERTIFICATE-----\nMIICnjCCAkSgAwIBAgIUDJf8QbWwq5fGohRz62pPsn8l940wCgYIKoZIzj0EAwIwgZ8xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1VdHRhciBQcmFkZXNoMS8wLQYDVQQHEyY3dGggRmxvb3IgRkMtMTkgU2VjLTE2QSBGaWxtQ2l0eSBOb2lkYTEaMBgGA1UEChMRUDJFIFBybyBQdnQuIEx0ZC4xEzARBgNVBAsTCkthbHB0YW50cmExFjAUBgNVBAMMDXAyZXByb19UTFNfQ0EwHhcNMjMwNjA4MDcwMjAwWhcNMzgwNjA0MDcwMjAwWjCBnzELMAkGA1UEBhMCSU4xFjAUBgNVBAgTDVV0dGFyIFByYWRlc2gxLzAtBgNVBAcTJjd0aCBGbG9vciBGQy0xOSBTZWMtMTZBIEZpbG1DaXR5IE5vaWRhMRowGAYDVQQKExFQMkUgUHJvIFB2dC4gTHRkLjETMBEGA1UECxMKS2FscHRhbnRyYTEWMBQGA1UEAwwNcDJlcHJvX1RMU19DQTBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABESPX7TPPMTwVcNFEx1Y8O/2idy/XKxDBGUdBSN/neOXJd8RY+ye8PZ7lTheba69hU9yTl3qAqrark8zugR1wXqjXDBaMA4GA1UdDwEB/wQEAwIBBjASBgNVHRMBAf8ECDAGAQH/AgEBMB0GA1UdDgQWBBRlJmtz1h9vCPVxHgCfAJZ85z4UvDAVBgNVHREEDjAMhwR/AAABhwSd9WqoMAoGCCqGSM49BAMCA0gAMEUCIQCxXMzQ7/ynHfLARqMNheHIJ4sNV2g3fS6GOUKxlQmm6wIgHKRq4T03+CYwtwJViVuf0SfIKEN1biu2in1mGhxhuoQ=\n-----END CERTIFICATE-----",
      //tlsCert:"-----BEGIN CERTIFICATE-----\nMIICnjCCAkSgAwIBAgIUDJf8QbWwq5fGohRz62pPsn8l940wCgYIKoZIzj0EAwIwgZ8xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1VdHRhciBQcmFkZXNoMS8wLQYDVQQHEyY3dGggRmxvb3IgRkMtMTkgU2VjLTE2QSBGaWxtQ2l0eSBOb2lkYTEaMBgGA1UEChMRUDJFIFBybyBQdnQuIEx0ZC4xEzARBgNVBAsTCkthbHB0YW50cmExFjAUBgNVBAMMDXAyZXByb19UTFNfQ0EwHhcNMjMwNjA4MDcwMjAwWhcNMzgwNjA0MDcwMjAwWjCBnzELMAkGA1UEBhMCSU4xFjAUBgNVBAgTDVV0dGFyIFByYWRlc2gxLzAtBgNVBAcTJjd0aCBGbG9vciBGQy0xOSBTZWMtMTZBIEZpbG1DaXR5IE5vaWRhMRowGAYDVQQKExFQMkUgUHJvIFB2dC4gTHRkLjETMBEGA1UECxMKS2FscHRhbnRyYTEWMBQGA1UEAwwNcDJlcHJvX1RMU19DQTBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABESPX7TPPMTwVcNFEx1Y8O/2idy/XKxDBGUdBSN/neOXJd8RY+ye8PZ7lTheba69hU9yTl3qAqrark8zugR1wXqjXDBaMA4GA1UdDwEB/wQEAwIBBjASBgNVHRMBAf8ECDAGAQH/AgEBMB0GA1UdDgQWBBRlJmtz1h9vCPVxHgCfAJZ85z4UvDAVBgNVHREEDjAMhwR/AAABhwSd9WqoMAoGCCqGSM49BAMCA0gAMEUCIQCxXMzQ7/ynHfLARqMNheHIJ4sNV2g3fS6GOUKxlQmm6wIgHKRq4T03+CYwtwJViVuf0SfIKEN1biu2in1mGhxhuoQ=\n-----END CERTIFICATE-----",
      cert:"-----BEGIN CERTIFICATE-----\nMIIDRDCCAuugAwIBAgIUKQwRsFdhGW6DA3L/7OX5Piwc3PcwCgYIKoZIzj0EAwIw\ngZcxCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1VdHRhciBQcmFkZXNoMS8wLQYDVQQH\nEyY3dGggRmxvb3IgRkMtMTkgU2VjLTE2QSBGaWxtQ2l0eSBOb2lkYTEaMBgGA1UE\nChMRUDJFIFBybyBQdnQuIEx0ZC4xDzANBgNVBAsTBmNsaWVudDESMBAGA1UEAxMJ\naW50LWFkbWluMB4XDTIzMDYwODA3MDMwMFoXDTI1MDExMzE1NTYwMFowgbwxCzAJ\nBgNVBAYTAklOMRYwFAYDVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3Vy\nIExvY2FsaXR5MRowGAYDVQQKExFZb3VyIE9yZ2FuaXphdGlvbjEuMA0GA1UECxMG\nY2xpZW50MA0GA1UECxMGcDJlcHJvMA4GA1UECxMHY2xpZW50czExMC8GA1UEAxMo\nY2JkNjNhYTA0NzU3YWZlNWJiN2Y4Mjk4OGRmNjAwNTZiZDg0YzNhODBZMBMGByqG\nSM49AgEGCCqGSM49AwEHA0IABF7GygY4oaG6PKehA2kxO3wuiS/7/1YC0R6cLpNy\nTtuIX1K5kZ9Jl/9Ln/wbqRRjSKed/nPn2FFt2x9saC1NJfSjge0wgeowDgYDVR0P\nAQH/BAQDAgeAMAwGA1UdEwEB/wQCMAAwHQYDVR0OBBYEFHHih06ZZxDJwRM3IZJ7\n+gL28oF8MB8GA1UdIwQYMBaAFEKdpKZZaCajnc2cSWofZixM0mxsMIGJBggqAwQF\nBgcIAQR9eyJhdHRycyI6eyJoZi5BZmZpbGlhdGlvbiI6InAyZXByby5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiY2JkNjNhYTA0NzU3YWZlNWJiN2Y4Mjk4OGRm\nNjAwNTZiZDg0YzNhOCIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nRwAwRAIgN07P3hlXp6u0cCxeIKI59/Qi/CreuZzxKSMEGE2cqgoCIAhdEldikAJO\nNIbQAVdJUVoWweH3mbxEtrV5aWxQczpL\n-----END CERTIFICATE-----\n",
      //cert: "-----BEGIN CERTIFICATE-----\nMIIC0zCCAnqgAwIBAgIUY9nujhiziURoSPPWOHvk1EcMObYwCgYIKoZIzj0EAwIw\ngZcxCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1VdHRhciBQcmFkZXNoMS8wLQYDVQQH\nEyY3dGggRmxvb3IgRkMtMTkgU2VjLTE2QSBGaWxtQ2l0eSBOb2lkYTEaMBgGA1UE\nChMRUDJFIFBybyBQdnQuIEx0ZC4xDzANBgNVBAsTBmNsaWVudDESMBAGA1UEAxMJ\naW50LWFkbWluMB4XDTIzMDYwODA3MDMwMFoXDTI0MTEzMDA4NDgwMFowSTEuMA0G\nA1UECxMGY2xpZW50MA0GA1UECxMGcDJlcHJvMA4GA1UECxMHY2xpZW50czEXMBUG\nA1UEAxMOZWxsaWVzaW1vbmpoMjMwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAAR2\nMGEzIjPumDG1NdpKugdnc6zMgRW+3yDBntj/ArrA9FgPseGjIsdxf0o0tHYtmQ6T\n0E4kQnTlEKBcb3ZPQrOxo4HwMIHtMA4GA1UdDwEB/wQEAwIHgDAMBgNVHRMBAf8E\nAjAAMB0GA1UdDgQWBBS9ZjsgBPj/RCymksvev04/e8MXvDAfBgNVHSMEGDAWgBRC\nnaSmWWgmo53NnElqH2YsTNJsbDAcBgNVHREEFTATghFQcmFkZWVwLXRlc3Qtbm9k\nZTBvBggqAwQFBgcIAQRjeyJhdHRycyI6eyJoZi5BZmZpbGlhdGlvbiI6InAyZXBy\nby5jbGllbnRzIiwiaGYuRW5yb2xsbWVudElEIjoiZWxsaWVzaW1vbmpoMjMiLCJo\nZi5UeXBlIjoiY2xpZW50In19MAoGCCqGSM49BAMCA0cAMEQCIA3ckmsx/RcqDKip\ngRuGJLW870W9dOG86OhHn6LYqYNMAiA0QKt6Lo/KZpsvs8FlvMAnywLe3f5BhtPl\np3SOkKumBw==\n-----END CERTIFICATE-----\n",
      //privateKey:"wtysmp0ebf0vuhj2NIynQTAGh51HpSHf/04m1Phtpm8JjO38XFxDQnY1SkzXQaJgXII5fH5T+1/Sl6XHWUTPhRN1/l0iES+wkyYnQK94kV4D8AZS+Jo3BV2smfz7dzUs2dpt5rpkQ1kQAtNMkMNXPmX7paXtApdsk3dmD/kyuv/Fy6Y3ScEY7HP/RcPRmmFKdFt2RjZToO+U4+rpAs+ehFmBlS8UPDkyIcKtKVeSW9gW7rKz1CVvIFQudkeVl+3ZxSPH8Kc1TtWSzl4vnw47rWG+4RCUrCpfeazv9mkfTlX5jUR7cPhvb5JLNegnAyinFNrdSq20qjMdJLeb",
      //privateKey:`${iv}${privateKey}`,
      //key: "636f5f27842b22ee5c3e06891f643d0c",
      key:"d6e9284edc3aab8ff279db02600b553a",
      transactionName: "CreateNIU",
      transactionType: "submit",
      transactionParams:["{\"id\":\"Assetgaurav102\",\"docType\":\"ASSET-MYIPR\",\"name\":\"People$1111111111 1111111111111111111111111111\",\"type\":\"Real Estate\",\"desc\":\"Real 1111111\",\"status\":\"COMPLETED\",\"assetDigest\":\"Assetgaurav102\",\"uri\":\"12345678914\",\"account\":[\"cbd63aa04757afe5bb7f82988df60056bd84c3a8\"],\"location\":\"Dubai\",\"address\":\"Jabelali\"}"],
      //transactionParams: ["{\"id\":\"gh12387\",\"docType\":\"ASSET-MYIPR\",\"name\":\"q\",\"type\":\"Real Estate\",\"desc\":\"Real 1111111\",\"status\":\"COMPLETED\",\"assetDigest\":\"zbv6ai9\",\"uri\":\"12345678914\",\"account\":[\"elliesimonjh23\"],\"location\":\"Dubai\",\"address\":\"Jabelali\"}"]
    };

      
    console.log(`the following is messageObject ${messageObject}`);
    try {
      const response = await fetch(proposalUrl,{
        method: 'POST', // Change to GET method
        headers: { 'Content-Type': 'application/json'  }, // Add content type header
        body: JSON.stringify(messageObject), // Stringify JSON object for body
      });
      const data = await response.json();
      console.log(`the following is data ${data}`);
          //signing the transaction
    const privateKeyPem = "-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQg7oQmvDCC5h4sj2rm\nCeq7g9duFUPh61eqRIOYeJysUCKhRANCAARexsoGOKGhujynoQNpMTt8Lokv+/9W\nAtEenC6Tck7biF9SuZGfSZf/S5/8G6kUY0innf5z59hRbdsfbGgtTSX0\n-----END PRIVATE KEY-----\n";
    /*const privateKey = crypto.createPrivateKey(privateKeyPem);
    console.log("private key",privateKey)
    const signer = signers.newPrivateKeySigner(privateKey);
    const signatureBytes = await signer(data)*/

    const EC = require('elliptic').ec;
    const ec = new EC('secp256k1'); // 256-bit curve: `secp256k1`
    //const cryptoJS = require("crypto-js");
    const privateKey = ec.keyFromPrivate(privateKeyPem)
    //const publicKey = ec.keyFromPrivate(pub)
    console.log(`the following is privateKey ${privateKey}`);

    var crypto = require('crypto');
    let secret = crypto.createHash('sha256').update('password').digest('hex');
    let keyPair = ec.keyFromSecret(secret);

    //let msgHash = cryptoJS.SHA256(msg).toString();
    let dataHash = data.toString()
    console.log(`the following is dataHash ${dataHash}`);
    let signature = ec.sign(dataHash, privateKey, "hex", {canonical: true});
    console.log(`(r=${signature.r}, s=${signature.s}, v=${signature.recoveryParam})`);
    const der = signature.toDER().toString();
    // var Buffer = require('buffer/').Buffer
		// const signedBuf = Buffer.from(der);
    // const orginalBuf = Buffer.from(data)

    //create request to send signed value
    console.log("r",signature.r.toString(),"s",signature.s.toString()); 
    const endorsementMessageObject = {
      //signedProposalBytes:der,
      signedR:signature.r.toString(),
      signedS:signature.s.toString(),
      OriginalProposalBytes:data
    }

      try {
        const response = await fetch(endorsementUrl,{
          method: 'POST', // Change to GET method
          headers: { 'Content-Type': 'application/json'  }, // Add content type header
          body: JSON.stringify(endorsementMessageObject), // Stringify JSON object for body
        });
        const data = await response.json();
        console.log(`the following is data ${data}`);
      }
      catch (error) {
        console.error('Error fetching data:', error);
        //setResponseData('Error fetching data');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      //setResponseData('Error fetching data');
    }
  
  };

  // Fetch data on component mount (optional)
  useEffect(() => {
    handleClick(); // If you want to automatically fetch data on mount
  }, []);

  return (
    <div>
      <button onClick={handleClick}>Fetch Data!</button>
      <p>{responseData}</p>
    </div>
  );
}
