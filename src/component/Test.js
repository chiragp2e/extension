import React,{ useState, useEffect } from 'react'
//import { signers } from '@hyperledger/fabric-gateway';
//import * as crypto from 'crypto';
//import { Buffer } from 'node:buffer';



export default function Test() {
  const [responseData, setResponseData] = useState('');

  const handleClick = async () => {
    const domainName = 'http://localhost:4000/kalp-gateway'
    const proposalUrl = domainName + '/proposal';
    const endorsementUrl = domainName + '/endorse';
    const submitUrl = domainName + '/submit';  
    const commitSubmitUrl = domainName + '/commit';

    // info that can be fetched from db
    const MspId = "p2epro"
    const PeerEndpoint = "128.199.21.50:7050"
    const GatewayPeer = "nginx.p2epl.com"
    const ServerTlsCert = "-----BEGIN CERTIFICATE-----\nMIIDVjCCAv2gAwIBAgIUW7i8+HG+dub2xTx6Qe1Sx76ymZswCgYIKoZIzj0EAwIw\ngZ8xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1VdHRhciBQcmFkZXNoMS8wLQYDVQQH\nEyY3dGggRmxvb3IgRkMtMTkgU2VjLTE2QSBGaWxtQ2l0eSBOb2lkYTEaMBgGA1UE\nChMRUDJFIFBybyBQdnQuIEx0ZC4xEzARBgNVBAsTCkthbHB0YW50cmExFjAUBgNV\nBAMMDXAyZXByb19UTFNfQ0EwHhcNMjMwNjA4MDcwMjAwWhcNMjQwNjA3MDgxMzAw\nWjCBmDELMAkGA1UEBhMCSU4xFjAUBgNVBAgTDVV0dGFyIFByYWRlc2gxLzAtBgNV\nBAcTJjd0aCBGbG9vciBGQy0xOSBTZWMtMTZBIEZpbG1DaXR5IE5vaWRhMRowGAYD\nVQQKExFQMkUgUHJvIFB2dC4gTHRkLjEPMA0GA1UECxMGY2xpZW50MRMwEQYDVQQD\nEwpjbGllbnRhcHAxMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE358gbwS/kRPL\nLWEAIj4TC7rYauIJmxLOQeB+jOmA37ecJPDcv4cIrJq5qJ5PtzJ+y6XMWNBiUSw3\nAzsYEmnhzaOCARowggEWMA4GA1UdDwEB/wQEAwIDqDAdBgNVHSUEFjAUBggrBgEF\nBQcDAQYIKwYBBQUHAwIwDAYDVR0TAQH/BAIwADAdBgNVHQ4EFgQUROp71sqc8qQY\nmD6LFeJs7xDNAo8wHwYDVR0jBBgwFoAUZSZrc9Yfbwj1cR4AnwCWfOc+FLwwOAYD\nVR0RBDEwL4IJbG9jYWxob3N0ghRjbGllbnRhcHAxLnAyZXBsLmNvbYIAhwR/AAAB\nhwSd9WqoMF0GCCoDBAUGBwgBBFF7ImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoi\nIiwiaGYuRW5yb2xsbWVudElEIjoiY2xpZW50YXBwMSIsImhmLlR5cGUiOiJjbGll\nbnQifX0wCgYIKoZIzj0EAwIDRwAwRAIgAknxO1MatL6IXLIInp0gjDTO1CjLawRu\niu3kWJFzeHICIB7kGDWDp95xuXRi7lJPOSNS3dPPHehpLqYjItZ6wtC6\n-----END CERTIFICATE-----"
    const ServerTlsKey = "-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQg2dTmNQYc2jAbhsHo\noQVAgNMAYyWXwxvccJPC5rdBiN+hRANCAATfnyBvBL+RE8stYQAiPhMLuthq4gmb\nEs5B4H6M6YDft5wk8Ny/hwismrmonk+3Mn7LpcxY0GJRLDcDOxgSaeHN\n-----END PRIVATE KEY-----"
    const TlsCert = "-----BEGIN CERTIFICATE-----\nMIICnjCCAkSgAwIBAgIUDJf8QbWwq5fGohRz62pPsn8l940wCgYIKoZIzj0EAwIwgZ8xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1VdHRhciBQcmFkZXNoMS8wLQYDVQQHEyY3dGggRmxvb3IgRkMtMTkgU2VjLTE2QSBGaWxtQ2l0eSBOb2lkYTEaMBgGA1UEChMRUDJFIFBybyBQdnQuIEx0ZC4xEzARBgNVBAsTCkthbHB0YW50cmExFjAUBgNVBAMMDXAyZXByb19UTFNfQ0EwHhcNMjMwNjA4MDcwMjAwWhcNMzgwNjA0MDcwMjAwWjCBnzELMAkGA1UEBhMCSU4xFjAUBgNVBAgTDVV0dGFyIFByYWRlc2gxLzAtBgNVBAcTJjd0aCBGbG9vciBGQy0xOSBTZWMtMTZBIEZpbG1DaXR5IE5vaWRhMRowGAYDVQQKExFQMkUgUHJvIFB2dC4gTHRkLjETMBEGA1UECxMKS2FscHRhbnRyYTEWMBQGA1UEAwwNcDJlcHJvX1RMU19DQTBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABESPX7TPPMTwVcNFEx1Y8O/2idy/XKxDBGUdBSN/neOXJd8RY+ye8PZ7lTheba69hU9yTl3qAqrark8zugR1wXqjXDBaMA4GA1UdDwEB/wQEAwIBBjASBgNVHRMBAf8ECDAGAQH/AgEBMB0GA1UdDgQWBBRlJmtz1h9vCPVxHgCfAJZ85z4UvDAVBgNVHREEDjAMhwR/AAABhwSd9WqoMAoGCCqGSM49BAMCA0gAMEUCIQCxXMzQ7/ynHfLARqMNheHIJ4sNV2g3fS6GOUKxlQmm6wIgHKRq4T03+CYwtwJViVuf0SfIKEN1biu2in1mGhxhuoQ=\n-----END CERTIFICATE-----"

    // info that is stored in extension 
    const Cert = "-----BEGIN CERTIFICATE-----\nMIIDRDCCAuugAwIBAgIUKQwRsFdhGW6DA3L/7OX5Piwc3PcwCgYIKoZIzj0EAwIw\ngZcxCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1VdHRhciBQcmFkZXNoMS8wLQYDVQQH\nEyY3dGggRmxvb3IgRkMtMTkgU2VjLTE2QSBGaWxtQ2l0eSBOb2lkYTEaMBgGA1UE\nChMRUDJFIFBybyBQdnQuIEx0ZC4xDzANBgNVBAsTBmNsaWVudDESMBAGA1UEAxMJ\naW50LWFkbWluMB4XDTIzMDYwODA3MDMwMFoXDTI1MDExMzE1NTYwMFowgbwxCzAJ\nBgNVBAYTAklOMRYwFAYDVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3Vy\nIExvY2FsaXR5MRowGAYDVQQKExFZb3VyIE9yZ2FuaXphdGlvbjEuMA0GA1UECxMG\nY2xpZW50MA0GA1UECxMGcDJlcHJvMA4GA1UECxMHY2xpZW50czExMC8GA1UEAxMo\nY2JkNjNhYTA0NzU3YWZlNWJiN2Y4Mjk4OGRmNjAwNTZiZDg0YzNhODBZMBMGByqG\nSM49AgEGCCqGSM49AwEHA0IABF7GygY4oaG6PKehA2kxO3wuiS/7/1YC0R6cLpNy\nTtuIX1K5kZ9Jl/9Ln/wbqRRjSKed/nPn2FFt2x9saC1NJfSjge0wgeowDgYDVR0P\nAQH/BAQDAgeAMAwGA1UdEwEB/wQCMAAwHQYDVR0OBBYEFHHih06ZZxDJwRM3IZJ7\n+gL28oF8MB8GA1UdIwQYMBaAFEKdpKZZaCajnc2cSWofZixM0mxsMIGJBggqAwQF\nBgcIAQR9eyJhdHRycyI6eyJoZi5BZmZpbGlhdGlvbiI6InAyZXByby5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiY2JkNjNhYTA0NzU3YWZlNWJiN2Y4Mjk4OGRm\nNjAwNTZiZDg0YzNhOCIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nRwAwRAIgN07P3hlXp6u0cCxeIKI59/Qi/CreuZzxKSMEGE2cqgoCIAhdEldikAJO\nNIbQAVdJUVoWweH3mbxEtrV5aWxQczpL\n-----END CERTIFICATE-----\n"
    const privateKeyString = `-----BEGIN PRIVATE KEY-----
    MIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQg7oQmvDCC5h4sj2rm
    Ceq7g9duFUPh61eqRIOYeJysUCKhRANCAARexsoGOKGhujynoQNpMTt8Lokv+/9W
    AtEenC6Tck7biF9SuZGfSZf/S5/8G6kUY0innf5z59hRbdsfbGgtTSX0
    -----END PRIVATE KEY-----`;
    const publicKeyString = `-----BEGIN PUBLIC KEY-----
    MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEXsbKBjihobo8p6EDaTE7fC6JL/v/
    VgLRHpwuk3JO24hfUrmRn0mX/0uf/BupFGNIp53+c+fYUW3bH2xoLU0l9A==
    -----END PUBLIC KEY-----`;

    //info that is provided by Dapp user
    const ChannelName = "kalptantra"
    const ChainCodeName = "myipr"
    const TransactionName = "CreateNIU"
    const assetValue = 'Assetgaurav109'
    const transactionParams =["{\"id\":\"" + assetValue + "\",\"docType\":\"ASSET-MYIPR\",\"name\":\"People$1111111111 1111111111111111111111111111\",\"type\":\"Real Estate\",\"desc\":\"Real 1111111\",\"status\":\"COMPLETED\",\"assetDigest\":\"" + assetValue + "\",\"uri\":\"12345678914\",\"account\":[\"cbd63aa04757afe5bb7f82988df60056bd84c3a8\"],\"location\":\"Dubai\",\"address\":\"Jabelali\"}"] 
    const dummyTransactionParams = ["{\"id\":\"Assetgaurav109\",\"docType\":\"ASSET-MYIPR\",\"name\":\"People$1111111111 1111111111111111111111111111\",\"type\":\"Real Estate\",\"desc\":\"Real 1111111\",\"status\":\"COMPLETED\",\"assetDigest\":\"Assetgaurav109\",\"uri\":\"12345678914\",\"account\":[\"cbd63aa04757afe5bb7f82988df60056bd84c3a8\"],\"location\":\"Dubai\",\"address\":\"Jabelali\"}"]
    if (transactionParams[0]==dummyTransactionParams[0]){
      console.log("gaurav transaction param are proper")
    }

    //info that we are not certain about 
    const Key="d6e9284edc3aab8ff279db02600b553a"
    const TransactionType = "submit"

    const transaction = {
      mspId: MspId,
      peerEndpoint: PeerEndpoint,
      gatewayPeer: GatewayPeer,
      serverTlsCert:ServerTlsCert,
      serverTlsKey:ServerTlsKey,
      tlsCert:TlsCert,
      cert:Cert,
      channelName:ChannelName,
      chainCodeName: ChainCodeName,
      transactionName: TransactionName,
      transactionParams:transactionParams,
    };

    console.log(`transaction ${JSON.stringify(transaction)}`);

    async function restCall(url,message){
      try {
        console.log(`url ${url} message ${message}`);
        const response = await fetch(url,{
          method: 'POST',
          headers: { 'Content-Type': 'application/json'  },
          body: JSON.stringify(message), 
        });
        const responseData = response.toString();
        return responseData
      }catch(error){
        console.error('Error fetching data:', error , error.stack);
      }
    }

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

  function exportPrivateKeyAsPem(cryptoKey) {
    // Export the key
    const exportedKey = crypto.subtle.exportKey('pkcs8', cryptoKey);

    // Convert the exported key to PEM format
    const exportedAsString = String.fromCharCode.apply(null, new Uint8Array(exportedKey));
    const exportedAsBase64 = btoa(exportedAsString);
    const pemExportedKey = `-----BEGIN PRIVATE KEY-----\n${exportedAsBase64}\n-----END PRIVATE KEY-----\n`;

    return pemExportedKey;
  }

  

  function decodeBase64String(base64String) {
    const base64Table = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      const decodeMap = {};
      for (let i = 0; i < base64Table.length; i++) {
          decodeMap[base64Table[i]] = i;
      }
      decodeMap['='] = 0;
  
      const data = [];
      let j = 0;
      for (let i = 0; i < base64String.length; i += 4) {
          const b1 = decodeMap[base64String[i]];
          const b2 = decodeMap[base64String[i+1]];
          const b3 = decodeMap[base64String[i+2]];
          const b4 = decodeMap[base64String[i+3]];
  
          data[j++] = (b1 << 2) | (b2 >> 4);
          if (base64String[i+2] !== '=') {
              data[j++] = ((b2 & 0xf) << 4) | (b3 >> 2);
          }
          if (base64String[i+3] !== '=') {
              data[j++] = ((b3 & 0x3) << 6) | b4;
          }
      }
  
      return new Uint8Array(data);
  }

  async function hashByteArray(uint8Array) {
    // Convert Uint8Array to ArrayBuffer
    const buffer = uint8Array.buffer.slice(uint8Array.byteOffset, uint8Array.byteOffset + uint8Array.byteLength);
  
    // Use SubtleCrypto to create a hash
    const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
  
    // Convert the hash ArrayBuffer to Uint8Array
    const hashUint8Array = new Uint8Array(hashBuffer);
  
    return hashUint8Array;
  }

  function GetNValueForEcdsa(){
    const elliptic = require('elliptic');
    const EC = elliptic.ec;
    const ecdsaCurve = elliptic.curves['p256'];
    const nvalue = new EC(ecdsaCurve).curve.n.toString();
    console.log("N:", nvalue);
    return nvalue
  }

  function SignUsingElliptic(privateKey,hashedBytesArray){
    const elliptic = require('elliptic');
    const { KEYUTIL } = require('jsrsasign');
    const privateKeyPem = exportPrivateKeyAsPem(privateKey)
    const { prvKeyHex } = KEYUTIL.getKey(privateKeyPem); // convert the pem encoded key to hex encoded private key

    const EC = elliptic.ec;
    const ecdsaCurve = elliptic.curves['p256'];
    const Buffer = require('buffer').Buffer
    const ecdsa = new EC(ecdsaCurve);

    const signKey = ecdsa.keyFromPrivate(prvKeyHex, 'hex');
    const sig = ecdsa.sign(Buffer.from(hashedBytesArray), signKey);
    const signature = Buffer.from(sig.toDER());
    sigr = sig.r.toString()
    sigs = sig.s.toString()
    console.log(`(r=${sigr}, s=${sigs})`);
    return sigr,sigs
  }

  async function SignUsingCryptoSubtle(privateKey,bytesArray){
      const signature = await window.crypto.subtle.sign(
      {
          name: "ECDSA",
          hash: {name: "SHA-256"},
      },
      privateKey,
      bytesArray,
      );
      signatureHex = Array.from(new Uint8Array(signature)).map(b => b.toString(16).padStart(2, '0')).join('');
      console.log(`signatureHex: ${signatureHex}`);
  }

    const privateKey = await importPrivateKey(privateKeyString)
    .catch(error => {
        console.error('Error:', error);
    });
    if (privateKey==null){
      return 
    }
    console.log('privateKey:', privateKey);

    const publicKey = await importPublicKey(publicKeyString)
    .catch(error => {
        console.error('Error:', error);
    });
    if (publicKey==null){
      return 
    }
    console.log('publicKey:', publicKey);

    // const proposalData = await restCall(proposalUrl,transaction).catch(error => {console.error('Error fetching data:', error,error.stack);})
    // if (proposalData == null){
    //   return 
    // }
    // console.log(`proposalData `, proposalData.toString());

    try {
      var url= proposalUrl;
      var message=transaction
      console.log(`url ${url} message ${message}`);
      const response = await fetch(url,{
        method: 'POST',
        headers: { 'Content-Type': 'application/json'  },
        body: JSON.stringify(message), 
      });
      const responseData = await response.json();
      const proposalData = responseData


    var sigr = ""
    var sigs = ""
    const nvalue = GetNValueForEcdsa()

    const proposal = JSON.stringify(proposalData);
    console.log(`proposal ${proposal}`);
    const proposalBytes = decodeBase64String(proposal);
    console.log("proposalBytes", proposalBytes);
    const hashedProposalByte =  hashByteArray(proposalBytes)
    console.log(`hashedProposalByte ${hashedProposalByte}`);

    var signatureHex = await SignUsingCryptoSubtle(privateKey,proposalBytes)
    console.log(`signatureHex ${signatureHex}`); 
    const signedProposal = {
      nValue:nvalue,
      signedR:sigr,
      signedS:sigs,
      signatureHex:signatureHex,
      OriginalProposalBytes:proposal,
    }
    const endorseData = await restCall(endorsementUrl,signedProposal).catch(error => {console.error('Error fetching data:', error,error.stack);})
    if (endorseData == null){
      return 
    }
    console.log(`endorseData ${endorseData}`);

    const endorseProposal = JSON.stringify(endorseData);
    console.log(`endorseProposal ${endorseProposal}`);
    const endorsedProposalBytes = decodeBase64String(endorseProposal);
    console.log("endorsedProposalBytes", endorsedProposalBytes);
    const hashedEndorsedProposalByte =  hashByteArray(endorsedProposalBytes)
    console.log(`hashedEndorsedProposalByte ${hashedEndorsedProposalByte}`);
    var signatureHex = await SignUsingCryptoSubtle(privateKey,endorsedProposalBytes)
    console.log(`signatureHex ${signatureHex}`);
    const signedEndorsedProposal = {
      nValue:nvalue,
      signedR:sigr,
      signedS:sigs,
      signatureHex:signatureHex,
      originalTransactionBytes:endorseProposal,
    }
    const commitData = await restCall(submitUrl,signedEndorsedProposal).catch(error => {console.error('Error fetching data:', error,error.stack);})
    if (commitData == null){
      return 
    }
    console.log(`commitData ${commitData}`);

    const commitProposal = JSON.stringify(commitData);
    console.log(`commitProposal ${commitProposal}`);
    const commitProposalBytes = decodeBase64String(commitProposal);
    console.log("commitProposalBytes", commitProposalBytes);
    const hashedCommitProposalByte =  hashByteArray(commitProposalBytes)
    console.log(`hashedCommitProposalByte ${hashedCommitProposalByte}`);
    var signatureHex = await SignUsingCryptoSubtle(privateKey,commitProposalBytes)
    console.log(`signatureHex ${signatureHex}`);
    const signedCommitProposal = {
      nValue:nvalue,
      signedR:sigr,
      signedS:sigs,
      signatureHex:signatureHex,
      originalCommitBytes:commitProposal,
    }
    const statusData = await restCall(commitSubmitUrl,signedCommitProposal).catch(error => {console.error('Error fetching data:', error,error.stack);})
    if (commitData == null){
      return 
    }
    console.log(`statusData ${statusData}`);
  }catch(error){
    console.error('Error fetching data:', error , error.stack);
  }
  };

  const handleClickCreateKeys = async () => {
    async function generateKeyPair() {
      try {
          const keyPair = await window.crypto.subtle.generateKey(
              {
                  name: "ECDSA",
                  namedCurve: "P-256", // or "P-384" or "P-521"
              },
              true, // whether the key is extractable (i.e., can be used in exportKey)
              ["sign", "verify"] // key usages
          );
  
          return keyPair;
      } catch (err) {
          console.error("Error generating key pair:", err);
      }
    }

    async function exportPublicKeyToPem(publicKey) {
      try {
          // Export the public key
          const exportedKey = await crypto.subtle.exportKey("spki", publicKey);
  
          // Convert ArrayBuffer to base64-encoded string
          const exportedAsString = Array.from(new Uint8Array(exportedKey))
              .map(byte => String.fromCharCode(byte))
              .join('');
          const exportedAsBase64 = btoa(exportedAsString);
  
          // Format the PEM string
          const pemString = `-----BEGIN PUBLIC KEY-----\n${exportedAsBase64}\n-----END PUBLIC KEY-----`;
  
          return pemString;
      } catch (error) {
          console.error('Error exporting public key:', error);
      }
  }

  function createHash(str, algorithm = 'sha256') {
    return crypto.subtle.digest(algorithm, new TextEncoder().encode(str))
        .then(buffer => {
            const hashArray = Array.from(new Uint8Array(buffer));
            return hashArray.map(byte => byte.toString(16).padStart(2, '0')).join('');
        });
  }

    // code to get the enrollmentID
    async function GetEnrollmentId(publicKey){
      const pemPublicKey = await exportPublicKeyToPem(publicKey)
      const enrollmentID = await createHash(pemPublicKey);
      return enrollmentID 
    }

    function createCSR(privateKey, enrollmentId) {
      const jsrsasign = require('jsrsasign');
        const csr = new jsrsasign.KJUR.asn1.csr.CSRInfo();
    
        csr.setSubjectByParam({
            str: `/CN=${enrollmentId}/O=Your Organization/POSTALCODE=Your Postal Code/L=Your Locality/ST=Your Province/C=IN`
        });
      
        csr.setSignatureAlgByParam({
            'name': 'SHA256withECDSA' // 'SHA256withRSA'
        });
      
        csr.sign(privateKey);
      
        return csr.getPEMString();
    }

    async function RegisterKeys(privateKey,publicKey,enrollmentID,Csr){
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

      const encryptor = new WordEncryptor(90);
      const encryptedWord = encryptor.encryptWord(enrollmentID);
      console.log("secret",encryptedWord);
  
      const endpoint = "https://dev-userreg-gov.p2eppl.com/v1/pki/register";
      const headers = {
        Authorization:
          "f5b1aca0717e01d0dbca408d281e9e5145250acb146ff9f0844d53e95aab30b5",
        "Content-Type": "application/json",
      };
      const body = {
        invokerid: "5239272AB9849607A2270191C1C549A6E40B8AB4",
        enrollmentid: enrollmentID,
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
          const endpoint = "https://dev-userreg-gov.p2eppl.com/v1/pki/enrollCsr";
          const headers = {
            Authorization:
              "f5b1aca0717e01d0dbca408d281e9e5145250acb146ff9f0844d53e95aab30b5",
            "Content-Type": "application/json",
          };
          const body = {
            enrollmentid: enrollmentID,
            secret: encryptedWord,
            csr: Csr,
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
              return pubcert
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
        }
       // await sendMessage();
      } catch (error) {
        console.error("Error:", error);
      }
  }

    const keyPair = await generateKeyPair();
    const privateKey = keyPair.privateKey
    const publicKey = keyPair.publicKey
    console.log("privateKey",privateKey,"publicKey",publicKey)

    const enrollmentID = await GetEnrollmentId(publicKey)
    console.log("enrollmentId",enrollmentID)

    const Csr = createCSR(privateKey,enrollmentID)
    console.log("enrollmentId",enrollmentID)
    
    const cert = await RegisterKeys(privateKey,publicKey,enrollmentID,Csr)
    console.log("cert",cert)

  }

  // Fetch data on component mount (optional)
  useEffect(() => {
    //handleClick(); // If you want to automatically fetch data on mount
  }, []);

  return (
    <div>
      <button onClick={handleClick}>Fetch Data!</button>
      <button onClick={handleClickCreateKeys}>Create and Register keys</button>
      <p>{responseData}</p>
    </div>
  );
}
