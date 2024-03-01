import React,{ useState, useEffect } from 'react'
//import { signers } from '@hyperledger/fabric-gateway';
//import * as crypto from 'crypto';
//import { Buffer } from 'node:buffer';



export default function Test() {
  const [responseData, setResponseData] = useState('');

  const handleClick = async () => {
    const proposalUrl = 'http://localhost:4000/transaction/proposalbytes'; // Replace with your actual URL
    const endorsementUrl = 'http://localhost:4000/transaction/transactionbytes';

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
      transactionParams:["{\"id\":\"Assetgaurav107\",\"docType\":\"ASSET-MYIPR\",\"name\":\"People$1111111111 1111111111111111111111111111\",\"type\":\"Real Estate\",\"desc\":\"Real 1111111\",\"status\":\"COMPLETED\",\"assetDigest\":\"Assetgaurav107\",\"uri\":\"12345678914\",\"account\":[\"cbd63aa04757afe5bb7f82988df60056bd84c3a8\"],\"location\":\"Dubai\",\"address\":\"Jabelali\"}"],
      //transactionParams: ["{\"id\":\"gh12387\",\"docType\":\"ASSET-MYIPR\",\"name\":\"q\",\"type\":\"Real Estate\",\"desc\":\"Real 1111111\",\"status\":\"COMPLETED\",\"assetDigest\":\"zbv6ai9\",\"uri\":\"12345678914\",\"account\":[\"elliesimonjh23\"],\"location\":\"Dubai\",\"address\":\"Jabelali\"}"]
    };      
    console.log(`the following is messageObject ${messageObject}`);

    //getting proposal bytes from golang middleware
    try {
      const response = await fetch(proposalUrl,{
        method: 'POST', // Change to GET method
        headers: { 'Content-Type': 'application/json'  }, // Add content type header
        body: JSON.stringify(messageObject), // Stringify JSON object for body
      });
      const data = await response.json();
      console.log(`the following is data ${data}`);
    
    //const privateKeyPEM = "-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQg7oQmvDCC5h4sj2rm\nCeq7g9duFUPh61eqRIOYeJysUCKhRANCAARexsoGOKGhujynoQNpMTt8Lokv+/9W\nAtEenC6Tck7biF9SuZGfSZf/S5/8G6kUY0innf5z59hRbdsfbGgtTSX0\n-----END PRIVATE KEY-----\n";
    
    // Getting CryptoKey object for private key
    async function importPrivateKey(pem) {
      try {
          // Convert the PEM string to ArrayBuffer
          const pemString = pem.replace('-----BEGIN PRIVATE KEY-----', '').replace('-----END PRIVATE KEY-----', '');
          const binaryString = atob(pemString);
          const bytes = new Uint8Array(binaryString.length);
          for (let i = 0; i < binaryString.length; i++) {
              bytes[i] = binaryString.charCodeAt(i);
          }
          const privateKeyData = bytes.buffer;
  
          // Import the private key
          const privateKey = await crypto.subtle.importKey(
              "pkcs8",
              privateKeyData,
              {
                  name: "ECDSA",
                  namedCurve: "P-256" // Assuming ECDSA with P-256 curve
              },
              true,
              ["sign"]
          );
  
          return privateKey;
      } catch (error) {
          console.error('Error importing private key:', error);
      }
  }
  
  // Usage
  const privateKeyString = `-----BEGIN PRIVATE KEY-----
  MIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQg7oQmvDCC5h4sj2rm
  Ceq7g9duFUPh61eqRIOYeJysUCKhRANCAARexsoGOKGhujynoQNpMTt8Lokv+/9W
  AtEenC6Tck7biF9SuZGfSZf/S5/8G6kUY0innf5z59hRbdsfbGgtTSX0
  -----END PRIVATE KEY-----`;
  
  const privateKey = await importPrivateKey(privateKeyString)
      .catch(error => {
          console.error('Error:', error);
      });

    console.log('gaurav private CryptoKey object created:', privateKey);

    
    // Getting cryptoKey object for public key 
    async function importPublicKey(pem) {
      try {
          // Convert the PEM string to ArrayBuffer
          const pemString = pem.replace('-----BEGIN PUBLIC KEY-----', '').replace('-----END PUBLIC KEY-----', '');
          const binaryString = atob(pemString);
          const bytes = new Uint8Array(binaryString.length);
          for (let i = 0; i < binaryString.length; i++) {
              bytes[i] = binaryString.charCodeAt(i);
          }
          const publicKeyData = bytes.buffer;
        
          // Import the public key
          const publicKey = await crypto.subtle.importKey(
              "spki",
              publicKeyData,
              {
                  name: "ECDSA",
                  namedCurve: "P-256" // Assuming ECDSA with P-256 curve
              },
              true,
              ["verify"]
          );
            
          return publicKey;
      } catch (error) {
          console.error('Error importing public key:', error);
      }
    }

    // Usage
    const publicKeyString = `-----BEGIN PUBLIC KEY-----
    MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEXsbKBjihobo8p6EDaTE7fC6JL/v/
    VgLRHpwuk3JO24hfUrmRn0mX/0uf/BupFGNIp53+c+fYUW3bH2xoLU0l9A==
    -----END PUBLIC KEY-----`;

    const publicKey = await importPublicKey(publicKeyString)
      .catch(error => {
          console.error('Error:', error);
      });

    console.log('gaurav public CryptoKey object created:', publicKey);

  const encoder = new TextEncoder();
  const message = "Hello, World!"
  const newdata = encoder.encode(message);

    // Sign the message
  console.log(`the following is proposalBytes ${data}`);
  const proposalBytesString = JSON.stringify(data);
  console.log(`the following is proposalBytesString ${proposalBytesString}`);
  const newProposalBytes = encoder.encode(proposalBytesString);
  const myUint8Array = new Uint8Array([10,190,10,10,105,8,3,26,12,8,160,251,134,175,6,16,188,248,133,186,3,34,10,107,97,108,112,116,97,110,116,114,97,42,64,57,48,51,52,97,56,55,55,102,49,98,50,51,98,100,53,100,100,53,50,55,49,56,57,99,49,100,100,50,99,55,51,49,55,50,102,54,102,97,53,100,56,50,50,102,53,51,100,53,48,98,57,98,100,101,48,53,101,101,50,49,100,100,98,58,9,18,7,18,5,109,121,105,112,114,18,208,9,10,179,9,10,6,112,50,101,112,114,111,18,168,9,45,45,45,45,45,66,69,71,73,78,32,67,69,82,84,73,70,73,67,65,84,69,45,45,45,45,45,10,77,73,73,68,82,68,67,67,65,117,117,103,65,119,73,66,65,103,73,85,75,81,119,82,115,70,100,104,71,87,54,68,65,51,76,47,55,79,88,53,80,105,119,99,51,80,99,119,67,103,89,73,75,111,90,73,122,106,48,69,65,119,73,119,10,103,90,99,120,67,122,65,74,66,103,78,86,66,65,89,84,65,107,108,79,77,82,89,119,70,65,89,68,86,81,81,73,69,119,49,86,100,72,82,104,99,105,66,81,99,109,70,107,90,88,78,111,77,83,56,119,76,81,89,68,86,81,81,72,10,69,121,89,51,100,71,103,103,82,109,120,118,98,51,73,103,82,107,77,116,77,84,107,103,85,50,86,106,76,84,69,50,81,83,66,71,97,87,120,116,81,50,108,48,101,83,66,79,98,50,108,107,89,84,69,97,77,66,103,71,65,49,85,69,10,67,104,77,82,85,68,74,70,73,70,66,121,98,121,66,81,100,110,81,117,73,69,120,48,90,67,52,120,68,122,65,78,66,103,78,86,66,65,115,84,66,109,78,115,97,87,86,117,100,68,69,83,77,66,65,71,65,49,85,69,65,120,77,74,10,97,87,53,48,76,87,70,107,98,87,108,117,77,66,52,88,68,84,73,122,77,68,89,119,79,68,65,51,77,68,77,119,77,70,111,88,68,84,73,49,77,68,69,120,77,122,69,49,78,84,89,119,77,70,111,119,103,98,119,120,67,122,65,74,10,66,103,78,86,66,65,89,84,65,107,108,79,77,82,89,119,70,65,89,68,86,81,81,73,69,119,49,90,98,51,86,121,73,70,66,121,98,51,90,112,98,109,78,108,77,82,89,119,70,65,89,68,86,81,81,72,69,119,49,90,98,51,86,121,10,73,69,120,118,89,50,70,115,97,88,82,53,77,82,111,119,71,65,89,68,86,81,81,75,69,120,70,90,98,51,86,121,73,69,57,121,90,50,70,117,97,88,112,104,100,71,108,118,98,106,69,117,77,65,48,71,65,49,85,69,67,120,77,71,10,89,50,120,112,90,87,53,48,77,65,48,71,65,49,85,69,67,120,77,71,99,68,74,108,99,72,74,118,77,65,52,71,65,49,85,69,67,120,77,72,89,50,120,112,90,87,53,48,99,122,69,120,77,67,56,71,65,49,85,69,65,120,77,111,10,89,50,74,107,78,106,78,104,89,84,65,48,78,122,85,51,89,87,90,108,78,87,74,105,78,50,89,52,77,106,107,52,79,71,82,109,78,106,65,119,78,84,90,105,90,68,103,48,89,122,78,104,79,68,66,90,77,66,77,71,66,121,113,71,10,83,77,52,57,65,103,69,71,67,67,113,71,83,77,52,57,65,119,69,72,65,48,73,65,66,70,55,71,121,103,89,52,111,97,71,54,80,75,101,104,65,50,107,120,79,51,119,117,105,83,47,55,47,49,89,67,48,82,54,99,76,112,78,121,10,84,116,117,73,88,49,75,53,107,90,57,74,108,47,57,76,110,47,119,98,113,82,82,106,83,75,101,100,47,110,80,110,50,70,70,116,50,120,57,115,97,67,49,78,74,102,83,106,103,101,48,119,103,101,111,119,68,103,89,68,86,82,48,80,10,65,81,72,47,66,65,81,68,65,103,101,65,77,65,119,71,65,49,85,100,69,119,69,66,47,119,81,67,77,65,65,119,72,81,89,68,86,82,48,79,66,66,89,69,70,72,72,105,104,48,54,90,90,120,68,74,119,82,77,51,73,90,74,55,10,43,103,76,50,56,111,70,56,77,66,56,71,65,49,85,100,73,119,81,89,77,66,97,65,70,69,75,100,112,75,90,90,97,67,97,106,110,99,50,99,83,87,111,102,90,105,120,77,48,109,120,115,77,73,71,74,66,103,103,113,65,119,81,70,10,66,103,99,73,65,81,82,57,101,121,74,104,100,72,82,121,99,121,73,54,101,121,74,111,90,105,53,66,90,109,90,112,98,71,108,104,100,71,108,118,98,105,73,54,73,110,65,121,90,88,66,121,98,121,53,106,98,71,108,108,98,110,82,122,10,73,105,119,105,97,71,89,117,82,87,53,121,98,50,120,115,98,87,86,117,100,69,108,69,73,106,111,105,89,50,74,107,78,106,78,104,89,84,65,48,78,122,85,51,89,87,90,108,78,87,74,105,78,50,89,52,77,106,107,52,79,71,82,109,10,78,106,65,119,78,84,90,105,90,68,103,48,89,122,78,104,79,67,73,115,73,109,104,109,76,108,82,53,99,71,85,105,79,105,74,106,98,71,108,108,98,110,81,105,102,88,48,119,67,103,89,73,75,111,90,73,122,106,48,69,65,119,73,68,10,82,119,65,119,82,65,73,103,78,48,55,80,51,104,108,88,112,54,117,48,99,67,120,101,73,75,73,53,57,47,81,105,47,67,114,101,117,90,122,120,75,83,77,69,71,69,50,99,113,103,111,67,73,65,104,100,69,108,100,105,107,65,74,79,10,78,73,98,81,65,86,100,74,85,86,111,87,119,101,72,51,109,98,120,69,116,114,86,53,97,87,120,81,99,122,112,76,10,45,45,45,45,45,69,78,68,32,67,69,82,84,73,70,73,67,65,84,69,45,45,45,45,45,10,18,24,56,242,41,3,20,185,65,204,17,2,139,114,61,100,229,200,253,139,147,66,98,146,168,131,18,217,2,10,214,2,10,211,2,18,7,18,5,109,121,105,112,114,26,199,2,10,9,67,114,101,97,116,101,78,73,85,10,185,2,123,34,105,100,34,58,34,65,115,115,101,116,103,97,117,114,97,118,49,48,55,34,44,34,100,111,99,84,121,112,101,34,58,34,65,83,83,69,84,45,77,89,73,80,82,34,44,34,110,97,109,101,34,58,34,80,101,111,112,108,101,36,49,49,49,49,49,49,49,49,49,49,32,49,49,49,49,49,49,49,49,49,49,49,49,49,49,49,49,49,49,49,49,49,49,49,49,49,49,49,49,34,44,34,116,121,112,101,34,58,34,82,101,97,108,32,69,115,116,97,116,101,34,44,34,100,101,115,99,34,58,34,82,101,97,108,32,49,49,49,49,49,49,49,34,44,34,115,116,97,116,117,115,34,58,34,67,79,77,80,76,69,84,69,68,34,44,34,97,115,115,101,116,68,105,103,101,115,116,34,58,34,65,115,115,101,116,103,97,117,114,97,118,49,48,55,34,44,34,117,114,105,34,58,34,49,50,51,52,53,54,55,56,57,49,52,34,44,34,97,99,99,111,117,110,116,34,58,91,34,99,98,100,54,51,97,97,48,52,55,53,55,97,102,101,53,98,98,55,102,56,50,57,56,56,100,102,54,48,48,53,54,98,100,56,52,99,51,97,56,34,93,44,34,108,111,99,97,116,105,111,110,34,58,34,68,117,98,97,105,34,44,34,97,100,100,114,101,115,115,34,58,34,74,97,98,101,108,97,108,105,34,125]);
  
  async function hashUint8Array(uint8Array) {
    // Convert Uint8Array to ArrayBuffer
    const buffer = uint8Array.buffer.slice(uint8Array.byteOffset, uint8Array.byteOffset + uint8Array.byteLength);
  
    // Use SubtleCrypto to create a hash
    const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
  
    // Convert the hash ArrayBuffer to Uint8Array
    const hashUint8Array = new Uint8Array(hashBuffer);
  
    return hashUint8Array;
  }
  
  const hashedUint8Array = await hashUint8Array(myUint8Array)
    //.then(hash => console.log(`the following is hashedUint8Array ${hash}`))
    //.catch(error => console.error(error));
  console.log(`the following is hashedUint8Array ${hashedUint8Array}`);
  console.log(`the following is newProposalBytes ${newProposalBytes}`);
  console.log(`the following is myUint8Array ${myUint8Array}`);
  var sigr = ""
  var sigs = ""
  var signatureHex = ""
  // const signature = await window.crypto.subtle.sign(
  //     {
  //         name: "ECDSA",
  //         hash: {name: "SHA-256"},
  //     },
  //     privateKey,
  //     myUint8Array,
  // );

  // console.log(`(r=${signature.r}, s=${signature.s}, v=${signature.recoveryParam})`);
  // // Export the public key
  // const exportedPublicKey = await window.crypto.subtle.exportKey(
  //     "spki",
  //     publicKey
  // );
  // // Convert signature and public key to Hex strings
  // signatureHex = Array.from(new Uint8Array(signature)).map(b => b.toString(16).padStart(2, '0')).join('');
  // const publicKeyHex = Array.from(new Uint8Array(exportedPublicKey)).map(b => b.toString(16).padStart(2, '0')).join('');
  // console.log(`gaurav Signature: ${signatureHex}`);
  // console.log(`gaurav Public Key: ${publicKeyHex}`);

  const elliptic = require('elliptic');
  const { KEYUTIL } = require('jsrsasign');

  async function exportPrivateKeyAsPem(cryptoKey) {
    // Export the key
    const exportedKey = await crypto.subtle.exportKey('pkcs8', cryptoKey);

    // Convert the exported key to PEM format
    const exportedAsString = String.fromCharCode.apply(null, new Uint8Array(exportedKey));
    const exportedAsBase64 = btoa(exportedAsString);
    const pemExportedKey = `-----BEGIN PRIVATE KEY-----\n${exportedAsBase64}\n-----END PRIVATE KEY-----\n`;

    return pemExportedKey;
  }

  const privateKeyPem = await exportPrivateKeyAsPem(privateKey);

  console.log(`gaurav experiment privateKeyPEM ${privateKeyPem}`);
  const { prvKeyHex } = KEYUTIL.getKey(privateKeyPem); // convert the pem encoded key to hex encoded private key

  const EC = elliptic.ec;
  const ecdsaCurve = elliptic.curves['p256'];
  const Buffer = require('buffer').Buffer

  const ecdsa = new EC(ecdsaCurve);

  const curveParams = ecdsa.curve;
  const nvalue = curveParams.n;
  console.log("Value of N:", nvalue.toString());

  const signKey = ecdsa.keyFromPrivate(prvKeyHex, 'hex');
  const sig = ecdsa.sign(Buffer.from(hashedUint8Array), signKey);
  console.log(`(r=${sig.r}, s=${sig.s}, v=${sig.recoveryParam})`);
  // now we have the signature, next we should send the signed transaction proposal to the peer
  const signature = Buffer.from(sig.toDER());
  sigr = sig.r.toString()
  sigs = sig.s.toString()
  console.log(`(r=${sigr}, s=${sigs})`);

  const endorsementMessageObject = {
    nValue:nvalue.toString(),
    signedR:sigr,
    signedS:sigs,
    signatureHex:signatureHex,
    OriginalProposalBytes:"Cr4KCmkIAxoMCKD7hq8GELz4hboDIgprYWxwdGFudHJhKkA5MDM0YTg3N2YxYjIzYmQ1ZGQ1MjcxODljMWRkMmM3MzE3MmY2ZmE1ZDgyMmY1M2Q1MGI5YmRlMDVlZTIxZGRiOgkSBxIFbXlpcHIS0AkKswkKBnAyZXBybxKoCS0tLS0tQkVHSU4gQ0VSVElGSUNBVEUtLS0tLQpNSUlEUkRDQ0F1dWdBd0lCQWdJVUtRd1JzRmRoR1c2REEzTC83T1g1UGl3YzNQY3dDZ1lJS29aSXpqMEVBd0l3CmdaY3hDekFKQmdOVkJBWVRBa2xPTVJZd0ZBWURWUVFJRXcxVmRIUmhjaUJRY21Ga1pYTm9NUzh3TFFZRFZRUUgKRXlZM2RHZ2dSbXh2YjNJZ1JrTXRNVGtnVTJWakxURTJRU0JHYVd4dFEybDBlU0JPYjJsa1lURWFNQmdHQTFVRQpDaE1SVURKRklGQnlieUJRZG5RdUlFeDBaQzR4RHpBTkJnTlZCQXNUQm1Oc2FXVnVkREVTTUJBR0ExVUVBeE1KCmFXNTBMV0ZrYldsdU1CNFhEVEl6TURZd09EQTNNRE13TUZvWERUSTFNREV4TXpFMU5UWXdNRm93Z2J3eEN6QUoKQmdOVkJBWVRBa2xPTVJZd0ZBWURWUVFJRXcxWmIzVnlJRkJ5YjNacGJtTmxNUll3RkFZRFZRUUhFdzFaYjNWeQpJRXh2WTJGc2FYUjVNUm93R0FZRFZRUUtFeEZaYjNWeUlFOXlaMkZ1YVhwaGRHbHZiakV1TUEwR0ExVUVDeE1HClkyeHBaVzUwTUEwR0ExVUVDeE1HY0RKbGNISnZNQTRHQTFVRUN4TUhZMnhwWlc1MGN6RXhNQzhHQTFVRUF4TW8KWTJKa05qTmhZVEEwTnpVM1lXWmxOV0ppTjJZNE1qazRPR1JtTmpBd05UWmlaRGcwWXpOaE9EQlpNQk1HQnlxRwpTTTQ5QWdFR0NDcUdTTTQ5QXdFSEEwSUFCRjdHeWdZNG9hRzZQS2VoQTJreE8zd3VpUy83LzFZQzBSNmNMcE55ClR0dUlYMUs1a1o5SmwvOUxuL3dicVJSalNLZWQvblBuMkZGdDJ4OXNhQzFOSmZTamdlMHdnZW93RGdZRFZSMFAKQVFIL0JBUURBZ2VBTUF3R0ExVWRFd0VCL3dRQ01BQXdIUVlEVlIwT0JCWUVGSEhpaDA2Wlp4REp3Uk0zSVpKNworZ0wyOG9GOE1COEdBMVVkSXdRWU1CYUFGRUtkcEtaWmFDYWpuYzJjU1dvZlppeE0wbXhzTUlHSkJnZ3FBd1FGCkJnY0lBUVI5ZXlKaGRIUnljeUk2ZXlKb1ppNUJabVpwYkdsaGRHbHZiaUk2SW5BeVpYQnlieTVqYkdsbGJuUnoKSWl3aWFHWXVSVzV5YjJ4c2JXVnVkRWxFSWpvaVkySmtOak5oWVRBME56VTNZV1psTldKaU4yWTRNams0T0dSbQpOakF3TlRaaVpEZzBZek5oT0NJc0ltaG1MbFI1Y0dVaU9pSmpiR2xsYm5RaWZYMHdDZ1lJS29aSXpqMEVBd0lEClJ3QXdSQUlnTjA3UDNobFhwNnUwY0N4ZUlLSTU5L1FpL0NyZXVaenhLU01FR0UyY3Fnb0NJQWhkRWxkaWtBSk8KTkliUUFWZEpVVm9Xd2VIM21ieEV0clY1YVd4UWN6cEwKLS0tLS1FTkQgQ0VSVElGSUNBVEUtLS0tLQoSGDjyKQMUuUHMEQKLcj1k5cj9i5NCYpKogxLZAgrWAgrTAhIHEgVteWlwchrHAgoJQ3JlYXRlTklVCrkCeyJpZCI6IkFzc2V0Z2F1cmF2MTA3IiwiZG9jVHlwZSI6IkFTU0VULU1ZSVBSIiwibmFtZSI6IlBlb3BsZSQxMTExMTExMTExIDExMTExMTExMTExMTExMTExMTExMTExMTExMTEiLCJ0eXBlIjoiUmVhbCBFc3RhdGUiLCJkZXNjIjoiUmVhbCAxMTExMTExIiwic3RhdHVzIjoiQ09NUExFVEVEIiwiYXNzZXREaWdlc3QiOiJBc3NldGdhdXJhdjEwNyIsInVyaSI6IjEyMzQ1Njc4OTE0IiwiYWNjb3VudCI6WyJjYmQ2M2FhMDQ3NTdhZmU1YmI3ZjgyOTg4ZGY2MDA1NmJkODRjM2E4Il0sImxvY2F0aW9uIjoiRHViYWkiLCJhZGRyZXNzIjoiSmFiZWxhbGkifQ==",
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
    console.log('Error fetching data:', error.stack);
    //setResponseData('Error fetching data');
  }
  
  
  };

  const handleClickEndorse = async () => {
    const endorsementSubmitUrl = 'http://localhost:4000/transaction/result';  

    try {
    //const privateKeyPEM = "-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQg7oQmvDCC5h4sj2rm\nCeq7g9duFUPh61eqRIOYeJysUCKhRANCAARexsoGOKGhujynoQNpMTt8Lokv+/9W\nAtEenC6Tck7biF9SuZGfSZf/S5/8G6kUY0innf5z59hRbdsfbGgtTSX0\n-----END PRIVATE KEY-----\n";

    // Getting CryptoKey object for private key
    async function importPrivateKey(pem) {
      try {
          // Convert the PEM string to ArrayBuffer
          const pemString = pem.replace('-----BEGIN PRIVATE KEY-----', '').replace('-----END PRIVATE KEY-----', '');
          const binaryString = atob(pemString);
          const bytes = new Uint8Array(binaryString.length);
          for (let i = 0; i < binaryString.length; i++) {
              bytes[i] = binaryString.charCodeAt(i);
          }
          const privateKeyData = bytes.buffer;

          // Import the private key
          const privateKey = await crypto.subtle.importKey(
              "pkcs8",
              privateKeyData,
              {
                  name: "ECDSA",
                  namedCurve: "P-256" // Assuming ECDSA with P-256 curve
              },
              true,
              ["sign"]
          );

          return privateKey;
      } catch (error) {
          console.error('Error importing private key:', error);
      }
  }

  // Usage
  const privateKeyString = `-----BEGIN PRIVATE KEY-----
  MIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQg7oQmvDCC5h4sj2rm
  Ceq7g9duFUPh61eqRIOYeJysUCKhRANCAARexsoGOKGhujynoQNpMTt8Lokv+/9W
  AtEenC6Tck7biF9SuZGfSZf/S5/8G6kUY0innf5z59hRbdsfbGgtTSX0
  -----END PRIVATE KEY-----`;

  const privateKey = await importPrivateKey(privateKeyString)
      .catch(error => {
          console.error('Error:', error);
      });

    console.log('gaurav private CryptoKey object created:', privateKey);


    // Getting cryptoKey object for public key 
    async function importPublicKey(pem) {
      try {
          // Convert the PEM string to ArrayBuffer
          const pemString = pem.replace('-----BEGIN PUBLIC KEY-----', '').replace('-----END PUBLIC KEY-----', '');
          const binaryString = atob(pemString);
          const bytes = new Uint8Array(binaryString.length);
          for (let i = 0; i < binaryString.length; i++) {
              bytes[i] = binaryString.charCodeAt(i);
          }
          const publicKeyData = bytes.buffer;

          // Import the public key
          const publicKey = await crypto.subtle.importKey(
              "spki",
              publicKeyData,
              {
                  name: "ECDSA",
                  namedCurve: "P-256" // Assuming ECDSA with P-256 curve
              },
              true,
              ["verify"]
          );

          return publicKey;
      } catch (error) {
          console.error('Error importing public key:', error);
      }
    }

    // Usage
    const publicKeyString = `-----BEGIN PUBLIC KEY-----
    MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEXsbKBjihobo8p6EDaTE7fC6JL/v/
    VgLRHpwuk3JO24hfUrmRn0mX/0uf/BupFGNIp53+c+fYUW3bH2xoLU0l9A==
    -----END PUBLIC KEY-----`;

    const publicKey = await importPublicKey(publicKeyString)
      .catch(error => {
          console.error('Error:', error);
      });

    console.log('gaurav public CryptoKey object created:', publicKey);

  const myUint8Array = new Uint8Array([197,146,203,198,75,140,111,232,67,173,112,203,228,164,44,190,250,56,151,98,253,15,189,231,159,36,229,152,177,202,215,6]);

  // async function hashUint8Array(uint8Array) {
  //   // Convert Uint8Array to ArrayBuffer
  //   const buffer = uint8Array.buffer.slice(uint8Array.byteOffset, uint8Array.byteOffset + uint8Array.byteLength);

  //   // Use SubtleCrypto to create a hash
  //   const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);

  //   // Convert the hash ArrayBuffer to Uint8Array
  //   const hashUint8Array = new Uint8Array(hashBuffer);

  //   return hashUint8Array;
  // }

  // const hashedUint8Array = await hashUint8Array(myUint8Array)

  // console.log(`the following is hashedUint8Array ${hashedUint8Array}`);
  console.log(`the following is myUint8Array ${myUint8Array}`);

  const elliptic = require('elliptic');
  const { KEYUTIL } = require('jsrsasign');

  async function exportPrivateKeyAsPem(cryptoKey) {
    // Export the key
    const exportedKey = await crypto.subtle.exportKey('pkcs8', cryptoKey);

    // Convert the exported key to PEM format
    const exportedAsString = String.fromCharCode.apply(null, new Uint8Array(exportedKey));
    const exportedAsBase64 = btoa(exportedAsString);
    const pemExportedKey = `-----BEGIN PRIVATE KEY-----\n${exportedAsBase64}\n-----END PRIVATE KEY-----\n`;

    return pemExportedKey;
  }

  const privateKeyPem = await exportPrivateKeyAsPem(privateKey);

  console.log(`gaurav experiment privateKeyPEM ${privateKeyPem}`);
  const { prvKeyHex } = KEYUTIL.getKey(privateKeyPem); // convert the pem encoded key to hex encoded private key

  const EC = elliptic.ec;
  const ecdsaCurve = elliptic.curves['p256'];
  const Buffer = require('buffer').Buffer

  const ecdsa = new EC(ecdsaCurve);

  const curveParams = ecdsa.curve;
  const nvalue = curveParams.n;
  console.log("Value of N:", nvalue.toString());

  const signKey = ecdsa.keyFromPrivate(prvKeyHex, 'hex');
  const sig = ecdsa.sign(Buffer.from(myUint8Array), signKey);
  console.log(`(r=${sig.r}, s=${sig.s}, v=${sig.recoveryParam})`);
  // now we have the signature, next we should send the signed transaction proposal to the peer
  const signature = Buffer.from(sig.toDER());
  const sigr = sig.r.toString()
  const sigs = sig.s.toString()
  console.log(`(r=${sigr}, s=${sigs})`);

  const endorsementSubmitObject = {
    nValue:nvalue.toString(),
    signedR:sigr,
    signedS:sigs,
    signatureHex:"",
    originalTransactionBytes:"xZLLxkuMb+hDrXDL5KQsvvo4l2L9D73nnyTlmLHK1wY=",
  }

    try {
      const response = await fetch(endorsementSubmitUrl,{
        method: 'POST', // Change to GET method
        headers: { 'Content-Type': 'application/json'  }, // Add content type header
        body: JSON.stringify(endorsementSubmitObject), // Stringify JSON object for body
      });
      const data = await response.json();
      console.log(`the following is data ${data}`);
    }
    catch (error) {
      console.error('Error fetching data:', error);
      //setResponseData('Error fetching data');
    }

  } catch (error) {
    console.log('Error fetching data:', error.stack);
    //setResponseData('Error fetching data');
  }


  };

  const handleClickCommit = async () => {
    const commitSubmitUrl = 'http://localhost:4000/transaction/commit';  

    try {
    //const privateKeyPEM = "-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQg7oQmvDCC5h4sj2rm\nCeq7g9duFUPh61eqRIOYeJysUCKhRANCAARexsoGOKGhujynoQNpMTt8Lokv+/9W\nAtEenC6Tck7biF9SuZGfSZf/S5/8G6kUY0innf5z59hRbdsfbGgtTSX0\n-----END PRIVATE KEY-----\n";

    // Getting CryptoKey object for private key
    async function importPrivateKey(pem) {
      try {
          // Convert the PEM string to ArrayBuffer
          const pemString = pem.replace('-----BEGIN PRIVATE KEY-----', '').replace('-----END PRIVATE KEY-----', '');
          const binaryString = atob(pemString);
          const bytes = new Uint8Array(binaryString.length);
          for (let i = 0; i < binaryString.length; i++) {
              bytes[i] = binaryString.charCodeAt(i);
          }
          const privateKeyData = bytes.buffer;

          // Import the private key
          const privateKey = await crypto.subtle.importKey(
              "pkcs8",
              privateKeyData,
              {
                  name: "ECDSA",
                  namedCurve: "P-256" // Assuming ECDSA with P-256 curve
              },
              true,
              ["sign"]
          );

          return privateKey;
      } catch (error) {
          console.error('Error importing private key:', error);
      }
  }

  // Usage
  const privateKeyString = `-----BEGIN PRIVATE KEY-----
  MIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQg7oQmvDCC5h4sj2rm
  Ceq7g9duFUPh61eqRIOYeJysUCKhRANCAARexsoGOKGhujynoQNpMTt8Lokv+/9W
  AtEenC6Tck7biF9SuZGfSZf/S5/8G6kUY0innf5z59hRbdsfbGgtTSX0
  -----END PRIVATE KEY-----`;

  const privateKey = await importPrivateKey(privateKeyString)
      .catch(error => {
          console.error('Error:', error);
      });

    console.log('gaurav private CryptoKey object created:', privateKey);


    // Getting cryptoKey object for public key 
    async function importPublicKey(pem) {
      try {
          // Convert the PEM string to ArrayBuffer
          const pemString = pem.replace('-----BEGIN PUBLIC KEY-----', '').replace('-----END PUBLIC KEY-----', '');
          const binaryString = atob(pemString);
          const bytes = new Uint8Array(binaryString.length);
          for (let i = 0; i < binaryString.length; i++) {
              bytes[i] = binaryString.charCodeAt(i);
          }
          const publicKeyData = bytes.buffer;

          // Import the public key
          const publicKey = await crypto.subtle.importKey(
              "spki",
              publicKeyData,
              {
                  name: "ECDSA",
                  namedCurve: "P-256" // Assuming ECDSA with P-256 curve
              },
              true,
              ["verify"]
          );

          return publicKey;
      } catch (error) {
          console.error('Error importing public key:', error);
      }
    }

    // Usage
    const publicKeyString = `-----BEGIN PUBLIC KEY-----
    MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEXsbKBjihobo8p6EDaTE7fC6JL/v/
    VgLRHpwuk3JO24hfUrmRn0mX/0uf/BupFGNIp53+c+fYUW3bH2xoLU0l9A==
    -----END PUBLIC KEY-----`;

    const publicKey = await importPublicKey(publicKeyString)
      .catch(error => {
          console.error('Error:', error);
      });

    console.log('gaurav public CryptoKey object created:', publicKey);

  const myUint8Array = new Uint8Array([197,146,203,198,75,140,111,232,67,173,112,203,228,164,44,190,250,56,151,98,253,15,189,231,159,36,229,152,177,202,215,6]);

  // async function hashUint8Array(uint8Array) {
  //   // Convert Uint8Array to ArrayBuffer
  //   const buffer = uint8Array.buffer.slice(uint8Array.byteOffset, uint8Array.byteOffset + uint8Array.byteLength);

  //   // Use SubtleCrypto to create a hash
  //   const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);

  //   // Convert the hash ArrayBuffer to Uint8Array
  //   const hashUint8Array = new Uint8Array(hashBuffer);

  //   return hashUint8Array;
  // }

  // const hashedUint8Array = await hashUint8Array(myUint8Array)

  // console.log(`the following is hashedUint8Array ${hashedUint8Array}`);
  console.log(`the following is myUint8Array ${myUint8Array}`);

  const elliptic = require('elliptic');
  const { KEYUTIL } = require('jsrsasign');

  async function exportPrivateKeyAsPem(cryptoKey) {
    // Export the key
    const exportedKey = await crypto.subtle.exportKey('pkcs8', cryptoKey);

    // Convert the exported key to PEM format
    const exportedAsString = String.fromCharCode.apply(null, new Uint8Array(exportedKey));
    const exportedAsBase64 = btoa(exportedAsString);
    const pemExportedKey = `-----BEGIN PRIVATE KEY-----\n${exportedAsBase64}\n-----END PRIVATE KEY-----\n`;

    return pemExportedKey;
  }

  const privateKeyPem = await exportPrivateKeyAsPem(privateKey);

  console.log(`gaurav experiment privateKeyPEM ${privateKeyPem}`);
  const { prvKeyHex } = KEYUTIL.getKey(privateKeyPem); // convert the pem encoded key to hex encoded private key

  const EC = elliptic.ec;
  const ecdsaCurve = elliptic.curves['p256'];
  const Buffer = require('buffer').Buffer

  const ecdsa = new EC(ecdsaCurve);

  const curveParams = ecdsa.curve;
  const nvalue = curveParams.n;
  console.log("Value of N:", nvalue.toString());

  const signKey = ecdsa.keyFromPrivate(prvKeyHex, 'hex');
  const sig = ecdsa.sign(Buffer.from(myUint8Array), signKey);
  console.log(`(r=${sig.r}, s=${sig.s}, v=${sig.recoveryParam})`);
  // now we have the signature, next we should send the signed transaction proposal to the peer
  const signature = Buffer.from(sig.toDER());
  const sigr = sig.r.toString()
  const sigs = sig.s.toString()
  console.log(`(r=${sigr}, s=${sigs})`);

  const endorsementSubmitObject = {
    nValue:nvalue.toString(),
    signedR:sigr,
    signedS:sigs,
    signatureHex:"",
    originalTransactionBytes:"",
  }

    try {
      const response = await fetch(commitSubmitUrl,{
        method: 'POST', // Change to GET method
        headers: { 'Content-Type': 'application/json'  }, // Add content type header
        body: JSON.stringify(endorsementSubmitObject), // Stringify JSON object for body
      });
      const data = await response.json();
      console.log(`the following is data ${data}`);
    }
    catch (error) {
      console.error('Error fetching data:', error);
      //setResponseData('Error fetching data');
    }

  } catch (error) {
    console.log('Error fetching data:', error.stack);
    //setResponseData('Error fetching data');
  }


  };

  // Fetch data on component mount (optional)
  useEffect(() => {
    //handleClick(); // If you want to automatically fetch data on mount
  }, []);

  return (
    <div>
      <button onClick={handleClick}>Fetch Data!</button>
      <button onClick={handleClickEndorse}>Fetch  endorsement submit!</button>
      <button onClick={handleClickCommit}>Fetch  commit submit!</button>
      <p>{responseData}</p>
    </div>
  );
}
