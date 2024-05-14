import React,{ useState, useEffect } from 'react'
//import { signers } from '@hyperledger/fabric-gateway';
//import * as crypto from 'crypto';
//import { Buffer } from 'node:buffer';

// import * as asn1js from "asn1js";
// import { getCrypto, getAlgorithmParameters, CertificationRequest, AttributeTypeAndValue, CryptoEngineAlgorithmParams, ICryptoEngine } from "pkijs/build";
// import { arrayBufferToString, toBase64 } from "pvutils";
// https://github.com/PeculiarVentures/PKI.js/blob/31c10e9bb879cac59d710102adf4fd7bd61cd66c/src/CryptoEngine.js#L1300
const hashAlg = "SHA-256";
const signAlg = "ECDSA";




export default function Test() {
  const [responseData, setResponseData] = useState('');

  const handleClick = async () => {
    const domainName = 'http://localhost:4000/transaction/v1'
    const proposalUrl = domainName + '/proposal';
    const endorsementUrl = domainName + '/endorse';
    const submitUrl = domainName + '/submit';  
    const commitSubmitUrl = domainName + '/commitstatus';

    // info that can be fetched from db
    // const MspId = "p2epro"
    // const PeerEndpoint = "128.199.21.50:7050"
    // const GatewayPeer = "nginx.p2epl.com"
    // const ServerTlsCert = "-----BEGIN CERTIFICATE-----\nMIIDVjCCAv2gAwIBAgIUW7i8+HG+dub2xTx6Qe1Sx76ymZswCgYIKoZIzj0EAwIw\ngZ8xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1VdHRhciBQcmFkZXNoMS8wLQYDVQQH\nEyY3dGggRmxvb3IgRkMtMTkgU2VjLTE2QSBGaWxtQ2l0eSBOb2lkYTEaMBgGA1UE\nChMRUDJFIFBybyBQdnQuIEx0ZC4xEzARBgNVBAsTCkthbHB0YW50cmExFjAUBgNV\nBAMMDXAyZXByb19UTFNfQ0EwHhcNMjMwNjA4MDcwMjAwWhcNMjQwNjA3MDgxMzAw\nWjCBmDELMAkGA1UEBhMCSU4xFjAUBgNVBAgTDVV0dGFyIFByYWRlc2gxLzAtBgNV\nBAcTJjd0aCBGbG9vciBGQy0xOSBTZWMtMTZBIEZpbG1DaXR5IE5vaWRhMRowGAYD\nVQQKExFQMkUgUHJvIFB2dC4gTHRkLjEPMA0GA1UECxMGY2xpZW50MRMwEQYDVQQD\nEwpjbGllbnRhcHAxMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE358gbwS/kRPL\nLWEAIj4TC7rYauIJmxLOQeB+jOmA37ecJPDcv4cIrJq5qJ5PtzJ+y6XMWNBiUSw3\nAzsYEmnhzaOCARowggEWMA4GA1UdDwEB/wQEAwIDqDAdBgNVHSUEFjAUBggrBgEF\nBQcDAQYIKwYBBQUHAwIwDAYDVR0TAQH/BAIwADAdBgNVHQ4EFgQUROp71sqc8qQY\nmD6LFeJs7xDNAo8wHwYDVR0jBBgwFoAUZSZrc9Yfbwj1cR4AnwCWfOc+FLwwOAYD\nVR0RBDEwL4IJbG9jYWxob3N0ghRjbGllbnRhcHAxLnAyZXBsLmNvbYIAhwR/AAAB\nhwSd9WqoMF0GCCoDBAUGBwgBBFF7ImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoi\nIiwiaGYuRW5yb2xsbWVudElEIjoiY2xpZW50YXBwMSIsImhmLlR5cGUiOiJjbGll\nbnQifX0wCgYIKoZIzj0EAwIDRwAwRAIgAknxO1MatL6IXLIInp0gjDTO1CjLawRu\niu3kWJFzeHICIB7kGDWDp95xuXRi7lJPOSNS3dPPHehpLqYjItZ6wtC6\n-----END CERTIFICATE-----"
    // const ServerTlsKey = "-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQg2dTmNQYc2jAbhsHo\noQVAgNMAYyWXwxvccJPC5rdBiN+hRANCAATfnyBvBL+RE8stYQAiPhMLuthq4gmb\nEs5B4H6M6YDft5wk8Ny/hwismrmonk+3Mn7LpcxY0GJRLDcDOxgSaeHN\n-----END PRIVATE KEY-----"
    // const TlsCert = "-----BEGIN CERTIFICATE-----\nMIICnjCCAkSgAwIBAgIUDJf8QbWwq5fGohRz62pPsn8l940wCgYIKoZIzj0EAwIwgZ8xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1VdHRhciBQcmFkZXNoMS8wLQYDVQQHEyY3dGggRmxvb3IgRkMtMTkgU2VjLTE2QSBGaWxtQ2l0eSBOb2lkYTEaMBgGA1UEChMRUDJFIFBybyBQdnQuIEx0ZC4xEzARBgNVBAsTCkthbHB0YW50cmExFjAUBgNVBAMMDXAyZXByb19UTFNfQ0EwHhcNMjMwNjA4MDcwMjAwWhcNMzgwNjA0MDcwMjAwWjCBnzELMAkGA1UEBhMCSU4xFjAUBgNVBAgTDVV0dGFyIFByYWRlc2gxLzAtBgNVBAcTJjd0aCBGbG9vciBGQy0xOSBTZWMtMTZBIEZpbG1DaXR5IE5vaWRhMRowGAYDVQQKExFQMkUgUHJvIFB2dC4gTHRkLjETMBEGA1UECxMKS2FscHRhbnRyYTEWMBQGA1UEAwwNcDJlcHJvX1RMU19DQTBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABESPX7TPPMTwVcNFEx1Y8O/2idy/XKxDBGUdBSN/neOXJd8RY+ye8PZ7lTheba69hU9yTl3qAqrark8zugR1wXqjXDBaMA4GA1UdDwEB/wQEAwIBBjASBgNVHRMBAf8ECDAGAQH/AgEBMB0GA1UdDgQWBBRlJmtz1h9vCPVxHgCfAJZ85z4UvDAVBgNVHREEDjAMhwR/AAABhwSd9WqoMAoGCCqGSM49BAMCA0gAMEUCIQCxXMzQ7/ynHfLARqMNheHIJ4sNV2g3fS6GOUKxlQmm6wIgHKRq4T03+CYwtwJViVuf0SfIKEN1biu2in1mGhxhuoQ=\n-----END CERTIFICATE-----"

    // info that is stored in extension 
    // const Cert = "-----BEGIN CERTIFICATE-----\nMIIDRTCCAuugAwIBAgIUHt1BaQVCXUsGszh3T43Jp4acuSkwCgYIKoZIzj0EAwIw\ngZcxCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1VdHRhciBQcmFkZXNoMS8wLQYDVQQH\nEyY3dGggRmxvb3IgRkMtMTkgU2VjLTE2QSBGaWxtQ2l0eSBOb2lkYTEaMBgGA1UE\nChMRUDJFIFBybyBQdnQuIEx0ZC4xDzANBgNVBAsTBmNsaWVudDESMBAGA1UEAxMJ\naW50LWFkbWluMB4XDTIzMDYwODA3MDMwMFoXDTI1MDMwODA0MzcwMFowgbwxCzAJ\nBgNVBAYTAklOMRYwFAYDVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3Vy\nIExvY2FsaXR5MRowGAYDVQQKExFZb3VyIE9yZ2FuaXphdGlvbjEuMA0GA1UECxMG\nY2xpZW50MA0GA1UECxMGcDJlcHJvMA4GA1UECxMHY2xpZW50czExMC8GA1UEAxMo\nNDNlYmMxNTZmMGJiM2NlMWNmYzU0MDBhNDM1YTU1OTRlNDQyMmRkMTBZMBMGByqG\nSM49AgEGCCqGSM49AwEHA0IABLjS3KpTnu3B+HUeRoy6kYxWdNc+OhcQUAa2IkCN\nRidhA07lnNUzspnmOl1xOnA1F2uPFOpYgoK71/ABISy+Q7ijge0wgeowDgYDVR0P\nAQH/BAQDAgeAMAwGA1UdEwEB/wQCMAAwHQYDVR0OBBYEFASbdgVGt3sKtP055u1S\nsUx2HUWWMB8GA1UdIwQYMBaAFEKdpKZZaCajnc2cSWofZixM0mxsMIGJBggqAwQF\nBgcIAQR9eyJhdHRycyI6eyJoZi5BZmZpbGlhdGlvbiI6InAyZXByby5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiNDNlYmMxNTZmMGJiM2NlMWNmYzU0MDBhNDM1\nYTU1OTRlNDQyMmRkMSIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAJjbUpDL3dJyShv8RlBJdQpcpIgfGusa6kYc2S/724WGAiBuDZ49VcFk\n62CXzmdWCfVVRA9rPtehqBpPTCWHZRI6iQ==\n-----END CERTIFICATE-----\n"
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgHQi0by3J2eYLiP5+el4rDX1/jLvSg6Cjpso8QQFahs6hRANCAAS40tyqU57twfh1HkaMupGMVnTXPjoXEFAGtiJAjUYnYQNO5ZzVM7KZ5jpdcTpwNRdrjxTqWIKCu9fwASEsvkO4\n-----END PRIVATE KEY-----";
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEuNLcqlOe7cH4dR5GjLqRjFZ01z46FxBQBrYiQI1GJ2EDTuWc1TOymeY6XXE6cDUXa48U6liCgrvX8AEhLL5DuA==\n-----END PUBLIC KEY-----";

    const privateKeyString = localStorage.getItem('pemPrivateKey');
    const publicKeyString = localStorage.getItem('pemPublicKey');
    const enrollmentID = localStorage.getItem('enrollmentID');
    const Cert = localStorage.getItem('cert');

    //info that is provided by Dapp user
    const ChannelName = "kalp"
    const ChainCodeName = "myipr"
    const TransactionName = "CreateNIU"
    const assetValue = 'Assetgaurav2034'
    const transactionParams =["{\"id\":\"" + assetValue + "\",\"docType\":\"ASSET-MYIPR\",\"name\":\"People$1111111111 1111111111111111111111111111\",\"type\":\"Real Estate\",\"desc\":\"Real 1111111\",\"status\":\"COMPLETED\",\"assetDigest\":\"" + assetValue + "\",\"uri\":\"12345678914\",\"account\":[\""+ enrollmentID + "\"],\"location\":\"Dubai\",\"address\":\"Jabelali\"}"] 

    // const ChainCodeName = "kyc"
    // const TransactionName = "CreateKycV1"
    // const transactionParams =[`{"docType":"kyc","userId":"acc9dfd5c335e133305cb0705ef6d79d91f68eb0","kycId":"acc9dfd5c335e133305cb0705ef6d79d91f68eb0","kycHash":"","isAbove18":true,"isAbove21":true,"isAbove60":false,"gender":"Male","kycProvider":"OneTrust","region":"APAC","country":"India"}`] 

    // const ChainCodeName = "krc20"
    // const TransactionName = "Initialize"
    // const transactionParams =["POC-Test","POCT","8"] 
    //{   "chainCodeName": "krc",   "channelName": "kalptantra",   "transactionName": "Initialize",   "transactionType": "submit",   "transactionParams": {     "name": "POC-Test",     "symbol": "POCT",     "decimals": "8",     "account": ["b007f8590468c3fe430c4633c2b2434deb743a61"]   } }
    // const dummyTransactionParams = ["{\"id\":\"Assetgaurav109\",\"docType\":\"ASSET-MYIPR\",\"name\":\"People$1111111111 1111111111111111111111111111\",\"type\":\"Real Estate\",\"desc\":\"Real 1111111\",\"status\":\"COMPLETED\",\"assetDigest\":\"Assetgaurav109\",\"uri\":\"12345678914\",\"account\":[\"cbd63aa04757afe5bb7f82988df60056bd84c3a8\"],\"location\":\"Dubai\",\"address\":\"Jabelali\"}"]
    // if (transactionParams[0]==dummyTransactionParams[0]){
    //   console.log("gaurav transaction param are proper")
    // }
    console.log("enrollmentID",enrollmentID)
    console.log("transactionParams",transactionParams)
    console.log("privateKeyString",privateKeyString)
    console.log("publicKeyString",publicKeyString)
    console.log("Cert",Cert)

    const transaction = {
      // mspId: MspId,
      // peerEndpoint: PeerEndpoint,
      // gatewayPeer: GatewayPeer,
      // serverTlsCert:ServerTlsCert,
      // serverTlsKey:ServerTlsKey,
      // tlsCert:TlsCert,
      enrollmentID:enrollmentID,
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
        const responseData = await response.json();
        console.log('responseData',responseData)
        if (!response.ok){
          return [null,responseData.message.error]
        }else{
          return [responseData,null]
        }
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

  async function exportPrivateKeyAsPem(cryptoKey) {
    // Export the key
    const exportedKey = await crypto.subtle.exportKey('pkcs8', cryptoKey);

    // Convert the exported key to PEM format
    const exportedAsString = String.fromCharCode.apply(null, new Uint8Array(exportedKey));
    const exportedAsBase64 = btoa(exportedAsString);
    const pemExportedKey = `-----BEGIN PRIVATE KEY-----\n${exportedAsBase64}\n-----END PRIVATE KEY-----\n`;

    return pemExportedKey;
  }


  function decodeBase64String(base64String) {
    const base64Table = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      // Prepare a map for reverse lookup
      const decodeMap = {};
      for (let i = 0; i < base64Table.length; i++) {
          decodeMap[base64Table[i]] = i;
      }
      decodeMap['='] = 0;
  
      // Decode Base64 string
      const data = new Uint8Array(base64String.length);
      let j = 0;
      for (let i = 0; i < base64String.length; i += 4) {
          const b1 = decodeMap[base64String[i]];
          const b2 = decodeMap[base64String[i + 1]];
          const b3 = decodeMap[base64String[i + 2]];
          const b4 = decodeMap[base64String[i + 3]];
          data[j] = (b1 << 2) | (b2 >> 4);
          j++;
          if (base64String[i + 2] !== '=') {
              data[j] = (b2 << 4) | (b3 >> 2);
              j++;
          }
          if (base64String[i + 3] !== '=') {
              data[j] = (b3 << 6) | b4;
              j++;
          }
      }
  
      return data.slice(0, j);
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

  /**
 * Greets a person with their name and age.
 * @param {CryptoKey} privateKey - The name of the person.
 */
  async function SignUsingElliptic(privateKey,hashedBytesArray){
    const elliptic = require('elliptic');
    const { KEYUTIL } = require('jsrsasign');
    const privateKeyPem = await exportPrivateKeyAsPem(privateKey)
    console.log(`gaurav experiment privateKeyPEM ${privateKeyPem}`);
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
      return signatureHex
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

    var [proposalData,err] = await restCall(proposalUrl,transaction).catch(error => {console.error('Error fetching data:', error,error.stack);})
    if (err != null){
      return err
    }
    console.log(`proposalData `, proposalData.toString());
    var sigr = ""
    var sigs = ""
    var signatureHex=""
    const nvalue = GetNValueForEcdsa()

    var proposal = JSON.stringify(proposalData);
    console.log(`proposal ${proposal}`);
    var proposalMessage = proposalData.message.proposal
    console.log(`proposalMessage ${proposalMessage}`);
    //proposal = "Cr0KCmgIAxoLCO7DnK8GEN3Xx0AiCmthbHB0YW50cmEqQGE0NzIzMGNmNjE2YTBlNzQwZDgyOGY4MWNiMjQyYTQ1YjRjYTdiNzlmNjlhYWNhYjc3MTliMTc0ZTg0YTljNzg6CRIHEgVteWlwchLQCQqzCQoGcDJlcHJvEqgJLS0tLS1CRUdJTiBDRVJUSUZJQ0FURS0tLS0tCk1JSURSRENDQXV1Z0F3SUJBZ0lVS1F3UnNGZGhHVzZEQTNMLzdPWDVQaXdjM1Bjd0NnWUlLb1pJemowRUF3SXcKZ1pjeEN6QUpCZ05WQkFZVEFrbE9NUll3RkFZRFZRUUlFdzFWZEhSaGNpQlFjbUZrWlhOb01TOHdMUVlEVlFRSApFeVkzZEdnZ1JteHZiM0lnUmtNdE1Ua2dVMlZqTFRFMlFTQkdhV3h0UTJsMGVTQk9iMmxrWVRFYU1CZ0dBMVVFCkNoTVJVREpGSUZCeWJ5QlFkblF1SUV4MFpDNHhEekFOQmdOVkJBc1RCbU5zYVdWdWRERVNNQkFHQTFVRUF4TUoKYVc1MExXRmtiV2x1TUI0WERUSXpNRFl3T0RBM01ETXdNRm9YRFRJMU1ERXhNekUxTlRZd01Gb3dnYnd4Q3pBSgpCZ05WQkFZVEFrbE9NUll3RkFZRFZRUUlFdzFaYjNWeUlGQnliM1pwYm1ObE1SWXdGQVlEVlFRSEV3MVpiM1Z5CklFeHZZMkZzYVhSNU1Sb3dHQVlEVlFRS0V4RlpiM1Z5SUU5eVoyRnVhWHBoZEdsdmJqRXVNQTBHQTFVRUN4TUcKWTJ4cFpXNTBNQTBHQTFVRUN4TUdjREpsY0hKdk1BNEdBMVVFQ3hNSFkyeHBaVzUwY3pFeE1DOEdBMVVFQXhNbwpZMkprTmpOaFlUQTBOelUzWVdabE5XSmlOMlk0TWprNE9HUm1OakF3TlRaaVpEZzBZek5oT0RCWk1CTUdCeXFHClNNNDlBZ0VHQ0NxR1NNNDlBd0VIQTBJQUJGN0d5Z1k0b2FHNlBLZWhBMmt4TzN3dWlTLzcvMVlDMFI2Y0xwTnkKVHR1SVgxSzVrWjlKbC85TG4vd2JxUlJqU0tlZC9uUG4yRkZ0Mng5c2FDMU5KZlNqZ2Uwd2dlb3dEZ1lEVlIwUApBUUgvQkFRREFnZUFNQXdHQTFVZEV3RUIvd1FDTUFBd0hRWURWUjBPQkJZRUZISGloMDZaWnhESndSTTNJWko3CitnTDI4b0Y4TUI4R0ExVWRJd1FZTUJhQUZFS2RwS1paYUNham5jMmNTV29mWml4TTBteHNNSUdKQmdncUF3UUYKQmdjSUFRUjlleUpoZEhSeWN5STZleUpvWmk1QlptWnBiR2xoZEdsdmJpSTZJbkF5WlhCeWJ5NWpiR2xsYm5SegpJaXdpYUdZdVJXNXliMnhzYldWdWRFbEVJam9pWTJKa05qTmhZVEEwTnpVM1lXWmxOV0ppTjJZNE1qazRPR1JtCk5qQXdOVFppWkRnMFl6TmhPQ0lzSW1obUxsUjVjR1VpT2lKamJHbGxiblFpZlgwd0NnWUlLb1pJemowRUF3SUQKUndBd1JBSWdOMDdQM2hsWHA2dTBjQ3hlSUtJNTkvUWkvQ3JldVp6eEtTTUVHRTJjcWdvQ0lBaGRFbGRpa0FKTwpOSWJRQVZkSlVWb1d3ZUgzbWJ4RXRyVjVhV3hRY3pwTAotLS0tLUVORCBDRVJUSUZJQ0FURS0tLS0tChIYR1gr2z0CjzquSdYFrhnqZ37GLzLn1qq2EtkCCtYCCtMCEgcSBW15aXByGscCCglDcmVhdGVOSVUKuQJ7ImlkIjoiQXNzZXRnYXVyYXYxMDkiLCJkb2NUeXBlIjoiQVNTRVQtTVlJUFIiLCJuYW1lIjoiUGVvcGxlJDExMTExMTExMTEgMTExMTExMTExMTExMTExMTExMTExMTExMTExMSIsInR5cGUiOiJSZWFsIEVzdGF0ZSIsImRlc2MiOiJSZWFsIDExMTExMTEiLCJzdGF0dXMiOiJDT01QTEVURUQiLCJhc3NldERpZ2VzdCI6IkFzc2V0Z2F1cmF2MTA5IiwidXJpIjoiMTIzNDU2Nzg5MTQiLCJhY2NvdW50IjpbImNiZDYzYWEwNDc1N2FmZTViYjdmODI5ODhkZjYwMDU2YmQ4NGMzYTgiXSwibG9jYXRpb24iOiJEdWJhaSIsImFkZHJlc3MiOiJKYWJlbGFsaSJ9"
    const proposalBytes = decodeBase64String(proposalMessage);
    console.log("proposalBytes", proposalBytes);

    // const hashedProposalByte =  await hashByteArray(proposalBytes)
    // console.log(`hashedProposalByte ${hashedProposalByte}`);

    var sigr,sigs = await SignUsingElliptic(privateKey,proposalBytes)
    console.log(`sigr ${sigr} sigs ${sigs}`);
    const signedProposal = {
      signedR:sigr,
      signedS:sigs,
      proposal:proposalMessage,
    }
    console.log("signedProposal",signedProposal)
    var endorseData;
    [endorseData,err] = await restCall(endorsementUrl,signedProposal).catch(error => {console.error('Error fetching data:', error,error.stack);})
    if (err != null){
      return err
    }
    var endorseDataMessage = endorseData.message.endorse
    console.log(`endorseData ${endorseData}`);
    console.log(`endorseDataMessage ${endorseDataMessage}`);

    // const endorseProposal = JSON.stringify(endorseData);
    // console.log(`endorseProposal ${endorseProposal}`);
    const endorsedProposalBytes = decodeBase64String(endorseDataMessage);
    console.log("endorsedProposalBytes", endorsedProposalBytes);
    // const hashedEndorsedProposalByte =  hashByteArray(endorsedProposalBytes)
    // console.log(`hashedEndorsedProposalByte ${hashedEndorsedProposalByte}`);
    var sigr,sigs = await SignUsingElliptic(privateKey,endorsedProposalBytes)
    console.log(`sigr ${sigr} sigs ${sigs}`);

    const signedEndorsedProposal = {
      signedR:sigr,
      signedS:sigs,
      endorse:endorseDataMessage,
    }
    console.log("signedEndorsedProposal",signedEndorsedProposal)
    var commitData
    [commitData,err] = await restCall(submitUrl,signedEndorsedProposal).catch(error => {console.error('Error fetching data:', error,error.stack);})
    if (err != null){
      return err
    }
    var commitMessage = commitData.message.submit
    console.log(`commitData ${commitData}`);
    console.log(`commitMessage ${commitMessage}`);

    // const commitProposal = JSON.stringify(commitData);
    // console.log(`commitProposal ${commitProposal}`);
    const commitProposalBytes = decodeBase64String(commitMessage);
    console.log("commitProposalBytes", commitProposalBytes);
    // const hashedCommitProposalByte =  hashByteArray(commitProposalBytes)
    // console.log(`hashedCommitProposalByte ${hashedCommitProposalByte}`);
    var sigr,sigs = await SignUsingElliptic(privateKey,commitProposalBytes)
    console.log(`signatureHex ${signatureHex}`);
    const signedCommitProposal = {
      signedR:sigr,
      signedS:sigs,
      submit:commitMessage,
    }
    console.log("signedCommitProposal",signedCommitProposal)
    var statusData
    [statusData,err] = await restCall(commitSubmitUrl,signedCommitProposal).catch(error => {console.error('Error fetching data:', error,error.stack);})
    if (err != null){
      return err
    }
    console.log(`statusData ${statusData}`);
  };

  const handleClickEvaluate = async () => {
    const domainName = 'http://localhost:4000/transaction/v1'
    const proposalUrl = domainName + '/proposal';
    const evaluateUrl = domainName + '/evaluate';
    const submitUrl = domainName + '/submit';  
    const commitSubmitUrl = domainName + '/commitstatus';

    const privateKeyString = localStorage.getItem('pemPrivateKey');
    const publicKeyString = localStorage.getItem('pemPublicKey');
    const enrollmentID = localStorage.getItem('enrollmentID');
    const Cert = localStorage.getItem('cert');

    //info that is provided by Dapp user
    const ChannelName = "kalp"
    const ChainCodeName = "myipr"
    const TransactionName = "IsMinted"
    const assetValue = 'Assetgaurav2034'
    const transactionParams =["Assetgaurav2034","ASSET-MYIPR"] 
    // const dummyTransactionParams = ["{\"id\":\"Assetgaurav109\",\"docType\":\"ASSET-MYIPR\",\"name\":\"People$1111111111 1111111111111111111111111111\",\"type\":\"Real Estate\",\"desc\":\"Real 1111111\",\"status\":\"COMPLETED\",\"assetDigest\":\"Assetgaurav109\",\"uri\":\"12345678914\",\"account\":[\"cbd63aa04757afe5bb7f82988df60056bd84c3a8\"],\"location\":\"Dubai\",\"address\":\"Jabelali\"}"]
    // if (transactionParams[0]==dummyTransactionParams[0]){
    //   console.log("gaurav transaction param are proper")
    // }
    console.log("enrollmentID",enrollmentID)
    console.log("transactionParams",transactionParams)
    console.log("privateKeyString",privateKeyString)
    console.log("publicKeyString",publicKeyString)
    console.log("Cert",Cert)

    const transaction = {
      // mspId: MspId,
      // peerEndpoint: PeerEndpoint,
      // gatewayPeer: GatewayPeer,
      // serverTlsCert:ServerTlsCert,
      // serverTlsKey:ServerTlsKey,
      // tlsCert:TlsCert,
      enrollmentID:enrollmentID,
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
        const responseData = await response.json();
        console.log('responseData',responseData)
        if (!response.ok){
          return [null,responseData.message.error]
        }else{
          return [responseData,null]
        }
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

  async function exportPrivateKeyAsPem(cryptoKey) {
    // Export the key
    const exportedKey = await crypto.subtle.exportKey('pkcs8', cryptoKey);

    // Convert the exported key to PEM format
    const exportedAsString = String.fromCharCode.apply(null, new Uint8Array(exportedKey));
    const exportedAsBase64 = btoa(exportedAsString);
    const pemExportedKey = `-----BEGIN PRIVATE KEY-----\n${exportedAsBase64}\n-----END PRIVATE KEY-----\n`;

    return pemExportedKey;
  }


  function decodeBase64String(base64String) {
    const base64Table = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      // Prepare a map for reverse lookup
      const decodeMap = {};
      for (let i = 0; i < base64Table.length; i++) {
          decodeMap[base64Table[i]] = i;
      }
      decodeMap['='] = 0;
  
      // Decode Base64 string
      const data = new Uint8Array(base64String.length);
      let j = 0;
      for (let i = 0; i < base64String.length; i += 4) {
          const b1 = decodeMap[base64String[i]];
          const b2 = decodeMap[base64String[i + 1]];
          const b3 = decodeMap[base64String[i + 2]];
          const b4 = decodeMap[base64String[i + 3]];
          data[j] = (b1 << 2) | (b2 >> 4);
          j++;
          if (base64String[i + 2] !== '=') {
              data[j] = (b2 << 4) | (b3 >> 2);
              j++;
          }
          if (base64String[i + 3] !== '=') {
              data[j] = (b3 << 6) | b4;
              j++;
          }
      }
  
      return data.slice(0, j);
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

  /**
 * Greets a person with their name and age.
 * @param {CryptoKey} privateKey - The name of the person.
 */
  async function SignUsingElliptic(privateKey,hashedBytesArray){
    const elliptic = require('elliptic');
    const { KEYUTIL } = require('jsrsasign');
    const privateKeyPem = await exportPrivateKeyAsPem(privateKey)
    console.log(`gaurav experiment privateKeyPEM ${privateKeyPem}`);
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
      return signatureHex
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

    var [proposalData,err] = await restCall(proposalUrl,transaction).catch(error => {console.error('Error fetching data:', error,error.stack);})
    if (err != null){
      return err
    }
    var proposalDataMessage = proposalData.message.proposal;
    console.log(`proposalData `, proposalData.toString());
    console.log(`proposalData message`, proposalDataMessage);
    var sigr = ""
    var sigs = ""
    var signatureHex=""
    const nvalue = GetNValueForEcdsa()

    var proposal = JSON.stringify(proposalDataMessage);
    console.log(`proposal ${proposalDataMessage}`);
    //proposal = "Cr0KCmgIAxoLCO7DnK8GEN3Xx0AiCmthbHB0YW50cmEqQGE0NzIzMGNmNjE2YTBlNzQwZDgyOGY4MWNiMjQyYTQ1YjRjYTdiNzlmNjlhYWNhYjc3MTliMTc0ZTg0YTljNzg6CRIHEgVteWlwchLQCQqzCQoGcDJlcHJvEqgJLS0tLS1CRUdJTiBDRVJUSUZJQ0FURS0tLS0tCk1JSURSRENDQXV1Z0F3SUJBZ0lVS1F3UnNGZGhHVzZEQTNMLzdPWDVQaXdjM1Bjd0NnWUlLb1pJemowRUF3SXcKZ1pjeEN6QUpCZ05WQkFZVEFrbE9NUll3RkFZRFZRUUlFdzFWZEhSaGNpQlFjbUZrWlhOb01TOHdMUVlEVlFRSApFeVkzZEdnZ1JteHZiM0lnUmtNdE1Ua2dVMlZqTFRFMlFTQkdhV3h0UTJsMGVTQk9iMmxrWVRFYU1CZ0dBMVVFCkNoTVJVREpGSUZCeWJ5QlFkblF1SUV4MFpDNHhEekFOQmdOVkJBc1RCbU5zYVdWdWRERVNNQkFHQTFVRUF4TUoKYVc1MExXRmtiV2x1TUI0WERUSXpNRFl3T0RBM01ETXdNRm9YRFRJMU1ERXhNekUxTlRZd01Gb3dnYnd4Q3pBSgpCZ05WQkFZVEFrbE9NUll3RkFZRFZRUUlFdzFaYjNWeUlGQnliM1pwYm1ObE1SWXdGQVlEVlFRSEV3MVpiM1Z5CklFeHZZMkZzYVhSNU1Sb3dHQVlEVlFRS0V4RlpiM1Z5SUU5eVoyRnVhWHBoZEdsdmJqRXVNQTBHQTFVRUN4TUcKWTJ4cFpXNTBNQTBHQTFVRUN4TUdjREpsY0hKdk1BNEdBMVVFQ3hNSFkyeHBaVzUwY3pFeE1DOEdBMVVFQXhNbwpZMkprTmpOaFlUQTBOelUzWVdabE5XSmlOMlk0TWprNE9HUm1OakF3TlRaaVpEZzBZek5oT0RCWk1CTUdCeXFHClNNNDlBZ0VHQ0NxR1NNNDlBd0VIQTBJQUJGN0d5Z1k0b2FHNlBLZWhBMmt4TzN3dWlTLzcvMVlDMFI2Y0xwTnkKVHR1SVgxSzVrWjlKbC85TG4vd2JxUlJqU0tlZC9uUG4yRkZ0Mng5c2FDMU5KZlNqZ2Uwd2dlb3dEZ1lEVlIwUApBUUgvQkFRREFnZUFNQXdHQTFVZEV3RUIvd1FDTUFBd0hRWURWUjBPQkJZRUZISGloMDZaWnhESndSTTNJWko3CitnTDI4b0Y4TUI4R0ExVWRJd1FZTUJhQUZFS2RwS1paYUNham5jMmNTV29mWml4TTBteHNNSUdKQmdncUF3UUYKQmdjSUFRUjlleUpoZEhSeWN5STZleUpvWmk1QlptWnBiR2xoZEdsdmJpSTZJbkF5WlhCeWJ5NWpiR2xsYm5SegpJaXdpYUdZdVJXNXliMnhzYldWdWRFbEVJam9pWTJKa05qTmhZVEEwTnpVM1lXWmxOV0ppTjJZNE1qazRPR1JtCk5qQXdOVFppWkRnMFl6TmhPQ0lzSW1obUxsUjVjR1VpT2lKamJHbGxiblFpZlgwd0NnWUlLb1pJemowRUF3SUQKUndBd1JBSWdOMDdQM2hsWHA2dTBjQ3hlSUtJNTkvUWkvQ3JldVp6eEtTTUVHRTJjcWdvQ0lBaGRFbGRpa0FKTwpOSWJRQVZkSlVWb1d3ZUgzbWJ4RXRyVjVhV3hRY3pwTAotLS0tLUVORCBDRVJUSUZJQ0FURS0tLS0tChIYR1gr2z0CjzquSdYFrhnqZ37GLzLn1qq2EtkCCtYCCtMCEgcSBW15aXByGscCCglDcmVhdGVOSVUKuQJ7ImlkIjoiQXNzZXRnYXVyYXYxMDkiLCJkb2NUeXBlIjoiQVNTRVQtTVlJUFIiLCJuYW1lIjoiUGVvcGxlJDExMTExMTExMTEgMTExMTExMTExMTExMTExMTExMTExMTExMTExMSIsInR5cGUiOiJSZWFsIEVzdGF0ZSIsImRlc2MiOiJSZWFsIDExMTExMTEiLCJzdGF0dXMiOiJDT01QTEVURUQiLCJhc3NldERpZ2VzdCI6IkFzc2V0Z2F1cmF2MTA5IiwidXJpIjoiMTIzNDU2Nzg5MTQiLCJhY2NvdW50IjpbImNiZDYzYWEwNDc1N2FmZTViYjdmODI5ODhkZjYwMDU2YmQ4NGMzYTgiXSwibG9jYXRpb24iOiJEdWJhaSIsImFkZHJlc3MiOiJKYWJlbGFsaSJ9"
    const proposalBytes = decodeBase64String(proposalDataMessage);
    console.log("proposalBytes", proposalBytes);

    // const hashedProposalByte =  await hashByteArray(proposalBytes)
    // console.log(`hashedProposalByte ${hashedProposalByte}`);

    var sigr,sigs = await SignUsingElliptic(privateKey,proposalBytes)
    console.log(`sigr ${sigr} sigs ${sigs}`);
    const signedProposal = {
      signedR:sigr,
      signedS:sigs,
      proposal:proposalDataMessage,
    }
    console.log("signedProposal",signedProposal)
    var evaluateData;
    [evaluateData,err] = await restCall(evaluateUrl,signedProposal).catch(error => {console.error('Error fetching data:', error,error.stack);})
    if (err != null){
      return err
    }
    console.log(`evaluateData ${evaluateData}`);
  };

  const handleClickCreateKeys = async () => {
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

    async function generateKeyPairUsingCryptoSubtle() {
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
          return null,null
      }
    }

    async function generateKeyPairUsingEC() {
      const { KEYUTIL } = require('jsrsasign');

      // Generate ECDSA key pair
      const ecKeypair = KEYUTIL.generateKeypair("EC", "secp256r1");
      return ecKeypair.pubKeyObj,ecKeypair.prvKeyObj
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

  async function exportPrivateKeyAsPem(cryptoKey) {
    // Export the key
    const exportedKey = await crypto.subtle.exportKey('pkcs8', cryptoKey);

    // Convert the exported key to PEM format
    const exportedAsString = String.fromCharCode.apply(null, new Uint8Array(exportedKey));
    const exportedAsBase64 = btoa(exportedAsString);
    const pemExportedKey = `-----BEGIN PRIVATE KEY-----\n${exportedAsBase64}\n-----END PRIVATE KEY-----\n`;

    return pemExportedKey;
  }


  function decodeBase64String(base64String) {
    const base64Table = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      // Prepare a map for reverse lookup
      const decodeMap = {};
      for (let i = 0; i < base64Table.length; i++) {
          decodeMap[base64Table[i]] = i;
      }
      decodeMap['='] = 0;
  
      // Decode Base64 string
      const data = new Uint8Array(base64String.length);
      let j = 0;
      for (let i = 0; i < base64String.length; i += 4) {
          const b1 = decodeMap[base64String[i]];
          const b2 = decodeMap[base64String[i + 1]];
          const b3 = decodeMap[base64String[i + 2]];
          const b4 = decodeMap[base64String[i + 3]];
          data[j] = (b1 << 2) | (b2 >> 4);
          j++;
          if (base64String[i + 2] !== '=') {
              data[j] = (b2 << 4) | (b3 >> 2);
              j++;
          }
          if (base64String[i + 3] !== '=') {
              data[j] = (b3 << 6) | b4;
              j++;
          }
      }
  
      return data.slice(0, j);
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

  function encodeToString(src) {
    const dst = new Uint8Array(src.length * 2); // Each byte will be represented by 2 characters in hexadecimal
    for (let i = 0; i < src.length; i++) {
      const byte = src[i];
      dst[i * 2] = (byte >> 4) & 0xf; // High nibble
      dst[i * 2 + 1] = byte & 0xf;     // Low nibble
    }
    return Array.from(dst)
      .map(byte => byte.toString(16))
      .join('');
  }

/**
 * getEnrollmentId
@param {string} pemPublicKey - Provide PEM format public key.
*/
async function GetEnrollmentId(pemPublicKey) {
  try {
    console.log("gaurav gaurav getEnrollmentId",pemPublicKey)
    const regex = /-----BEGIN PUBLIC KEY-----\r?\n|\r?\n?-----END PUBLIC KEY-----\r?\n?|\r?\n/g;
    var pemPublicKeyString = pemPublicKey.replace(regex, '');
    console.log("gaurav pemPublicKeyString",pemPublicKeyString);
    const pemPublicKeyBytes = decodeBase64String(pemPublicKeyString);
    console.log("pemPublicKeyBytes",pemPublicKeyBytes);
    const hashedPemPublicKey = await hashByteArrayV1(pemPublicKeyBytes);
    console.log("hashedPemPublicByte",hashedPemPublicKey);
    const initialEnrollmentId = encodeToString(hashedPemPublicKey);
    console.log("initialEnrollmentId",initialEnrollmentId);
    const enrollmentID = initialEnrollmentId.slice(-40);
    console.log("enrollmentID",enrollmentID);
    return enrollmentID 
  } catch (error) {
    throw Error("An error occurred while getting enrollmentId : " + error);
  }
}

async function hashByteArrayV1(uint8Array) {
  console.log("hashByteArrayV1 uint8Array.buffer",uint8Array.buffer)
  // Convert Uint8Array to ArrayBuffer
  const buffer = uint8Array.buffer.slice(uint8Array.byteOffset, uint8Array.byteOffset + uint8Array.byteLength);

  console.log("hashByteArrayV1 buffer",buffer)

  // Use SubtleCrypto to create a hash
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
  console.log("hashByteArrayV1 hashBuffer",hashBuffer)

  // Convert the hash ArrayBuffer to Uint8Array
  const hashUint8Array = new Uint8Array(hashBuffer);
  console.log("hashByteArrayV1 hashUint8Array",hashUint8Array)

  return hashUint8Array;
}

    function createCSR(enrollmentID ,privateKeyPem ,publicKeyPem){
      const jsrsasign = require('jsrsasign');
      var csr = new jsrsasign.KJUR.asn1.csr.CertificationRequest({
        subject: {str:`/CN=${enrollmentID}/O=Your Organization/postalCode=Your Postal Code/L=Your Locality/ST=Your Province/C=IN`},
        sbjpubkey: publicKeyPem,
        sigalg: "SHA256withECDSA",
        sbjprvkey: privateKeyPem
      });
      var pem = csr.getPEM();
      return pem
    }

    // function createCSR(privateKey, enrollmentId) {
    //   const jsrsasign = require('jsrsasign');
    //     const csr = new jsrsasign.KJUR.asn1.csr.CSRInfo();
    
    //     csr.setSubjectByParam({
    //         str: `/CN=${enrollmentId}/O=Your Organization/POSTALCODE=Your Postal Code/L=Your Locality/ST=Your Province/C=IN`
    //     });
      
    //     csr.setSignatureAlgByParam({
    //         'name': 'SHA256withECDSA' // 'SHA256withRSA'
    //     });
      
    //     csr.sign(privateKey);

    //     const csrPemString = csr.getPEMString();
    //     console.log("csrPemString",csrPemString)
      
    //     return csrPemString;
    // }

// function createCSR(privateKey, enrollmentId) {
//   const forge = require('node-forge');
//     const csr = forge.pki.createCertificationRequest();
//     //csr.publicKey = forge.pki.publicKeyToPem(privateKey.publicKey);
//     //console.log("csr.publicKey",csr.publicKey)
//     csr.setSubject([{
//         name: 'commonName',
//         value: enrollmentId
//     }, {
//         name: 'organizationName',
//         value: 'Your Organization'
//     }, {
//         name: 'localityName',
//         value: 'Your Locality'
//     }, {
//         name: 'stateOrProvinceName',
//         value: 'Your Province'
//     }, {
//         name: 'countryName',
//         value: 'IN'
//     }]);

//     csr.sign(privateKey);

//     return forge.pki.certificationRequestToPem(csr);
// }

// async function createCSR (enrollmentID,privateKey,publicKey) {
//   var subj = 
//   { 
//     commonName:enrollmentID,
//     organizationName: "Your Organization",
//     localityName : "Your Locality",
//     stateOrProvinceName:"Your Province",
//     countryName :"IN" 
//   }
//   const pkcs10 = new CertificationRequest();
//   pkcs10.version = 0;
//   // list of OID reference: http://oidref.com/2.5.4
//   if (subj.country) {
//       pkcs10.subject.typesAndValues.push(new AttributeTypeAndValue({
//           type: "2.5.4.6", // countryName
//           value: new asn1js.PrintableString({ value: subj.countryName })
//       }));
//   }
//   if (subj.state) {
//       pkcs10.subject.typesAndValues.push(new AttributeTypeAndValue({
//           type: "2.5.4.8", // stateOrProvinceName
//           value: new asn1js.Utf8String({ value: subj.stateOrProvinceName })
//       }));
//   }
//   if (subj.city) {
//       pkcs10.subject.typesAndValues.push(new AttributeTypeAndValue({
//           type: "2.5.4.7", // locality
//           value: new asn1js.Utf8String({ value: subj.localityName })
//       }));
//   }
//   if (subj.organization) {
//       pkcs10.subject.typesAndValues.push(new AttributeTypeAndValue({
//           type: "2.5.4.10", // organizationName
//           value: new asn1js.Utf8String({ value: subj.organizationName })
//       }));
//   }
//   pkcs10.subject.typesAndValues.push(new AttributeTypeAndValue({
//       type: "2.5.4.3", // commonName
//       value: new asn1js.Utf8String({ value: subj.commonName })
//   }));

//   // add attributes to make CSR valid
//   // Attributes must be "a0:00" if empty
//   pkcs10.attributes = [];

//   await pkcs10.subjectPublicKeyInfo.importKey(publicKey);
//   // signing final PKCS#10 request
//   await pkcs10.sign(privateKey,"SHA-256");

//   return pkcs10.toSchema().toBER(false);
// }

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
        Authorization:"f5b1aca0717e01d0dbca408d281e9e5145250acb146ff9f0844d53e95aab30b5",
        "Content-Type": "application/json",
      };
      const body = {
        enrollmentid: enrollmentID,
        secret: encryptedWord,
        maxenrollments: "-1",
        channel:"kalpstagenet"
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
            Authorization:"f5b1aca0717e01d0dbca408d281e9e5145250acb146ff9f0844d53e95aab30b5",
            "Content-Type": "application/json",
          };
          const body = {
            enrollmentid: enrollmentID,
            secret: encryptedWord,
            csr: Csr,
            channel:"kalpstagenet"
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
              
              var pubcert = responseData.response.pubcert;
              console.log("pubcert",pubcert);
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

    const keyPair = await generateKeyPairUsingCryptoSubtle();
    console.log("gaurav privateKeyCrypto",keyPair.privateKey,"publicKeyCrypto",keyPair.publicKey)
    const privateKeyCrypto = keyPair.privateKey
    const publicKeyCrypto = keyPair.publicKey

    // const privateKeyString = `-----BEGIN PRIVATE KEY-----
    // MIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQg7oQmvDCC5h4sj2rm
    // Ceq7g9duFUPh61eqRIOYeJysUCKhRANCAARexsoGOKGhujynoQNpMTt8Lokv+/9W
    // AtEenC6Tck7biF9SuZGfSZf/S5/8G6kUY0innf5z59hRbdsfbGgtTSX0
    // -----END PRIVATE KEY-----`;
    // const publicKeyString = `-----BEGIN PUBLIC KEY-----
    // MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEXsbKBjihobo8p6EDaTE7fC6JL/v/
    // VgLRHpwuk3JO24hfUrmRn0mX/0uf/BupFGNIp53+c+fYUW3bH2xoLU0l9A==
    // -----END PUBLIC KEY-----`;
    // console.log("privateKeyString",privateKeyString)
    // console.log("publicKeyString",publicKeyString)
    // const { KEYUTIL } = require('jsrsasign');
    // var publicKeyEC = KEYUTIL.getKey(publicKeyString);
    // var privateKeyEC = KEYUTIL.getKey(privateKeyString);
    // console.log("privateKeyEC",privateKeyEC,"publicKeyEC",publicKeyEC)
    // const privateKeyCrypto = await importPrivateKey(privateKeyString)
    // .catch(error => {
    //     console.error('Error:', error);
    // });
    // if (privateKeyCrypto==null){
    //   return 
    // }
    // console.log('privateKeyCrypto:', privateKeyCrypto);

    // const publicKeyCrypto = await importPublicKey(publicKeyString)
    // .catch(error => {
    //     console.error('Error:', error);
    // });
    // if (publicKeyCrypto==null){
    //   return 
    // }
    // console.log('publicKeyCrypto:', publicKeyCrypto);

    var pemPublicKey = await exportPublicKeyToPem(publicKeyCrypto)
    //pemPublicKey = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEp+Fkmt+j46hat0Z1DNHtMDE/R5k/\nqjdOHsOQVKyPeslupuC7p/cgsfk69gnUGm8tzWa0OyIfCoswF85oH/iLEA==\n-----END PUBLIC KEY-----\n"
    console.log("pemPublicKey",pemPublicKey)
    var pemPrivateKey = await exportPrivateKeyAsPem(privateKeyCrypto)
    //pemPublicKey = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEp+Fkmt+j46hat0Z1DNHtMDE/R5k/\nqjdOHsOQVKyPeslupuC7p/cgsfk69gnUGm8tzWa0OyIfCoswF85oH/iLEA==\n-----END PUBLIC KEY-----\n"
    console.log("pemPrivateKey",pemPrivateKey)

    var pemPublicKey = await exportPublicKeyToPem(publicKeyCrypto)
    console.log("pemPublicKey",pemPublicKey);

    const enrollmentID = await GetEnrollmentId(pemPublicKey)
    console.log("enrollmentId",enrollmentID)

    const csr = createCSR(enrollmentID,pemPrivateKey,pemPublicKey)
    console.log("csr",csr)
    
    const cert = await RegisterKeys(privateKeyCrypto,publicKeyCrypto,enrollmentID,csr)
    console.log("cert",cert)

    localStorage.setItem('pemPrivateKey', pemPrivateKey);
    localStorage.setItem('pemPublicKey', pemPublicKey);
    localStorage.setItem('enrollmentID', enrollmentID);
    localStorage.setItem('cert', cert);

  }

  const handleClickCreateKyc = async () => {
    function decodeBase64String(base64String) {
      const base64Table = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
        // Prepare a map for reverse lookup
        const decodeMap = {};
        for (let i = 0; i < base64Table.length; i++) {
            decodeMap[base64Table[i]] = i;
        }
        decodeMap['='] = 0;
    
        // Decode Base64 string
        const data = new Uint8Array(base64String.length);
        let j = 0;
        for (let i = 0; i < base64String.length; i += 4) {
            const b1 = decodeMap[base64String[i]];
            const b2 = decodeMap[base64String[i + 1]];
            const b3 = decodeMap[base64String[i + 2]];
            const b4 = decodeMap[base64String[i + 3]];
            data[j] = (b1 << 2) | (b2 >> 4);
            j++;
            if (base64String[i + 2] !== '=') {
                data[j] = (b2 << 4) | (b3 >> 2);
                j++;
            }
            if (base64String[i + 3] !== '=') {
                data[j] = (b3 << 6) | b4;
                j++;
            }
        }
    
        return data.slice(0, j);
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
  
    function encodeToString(src) {
      const dst = new Uint8Array(src.length * 2); // Each byte will be represented by 2 characters in hexadecimal
      for (let i = 0; i < src.length; i++) {
        const byte = src[i];
        dst[i * 2] = (byte >> 4) & 0xf; // High nibble
        dst[i * 2 + 1] = byte & 0xf;     // Low nibble
      }
      return Array.from(dst)
        .map(byte => byte.toString(16))
        .join('');
    }

    function removePublicKeyHeaders(publicKeyPem) {
      // Regular expression to match the headers and newline characters
      const regex = /-----BEGIN PUBLIC KEY-----\r?\n|\r?\n?-----END PUBLIC KEY-----\r?\n?|\r?\n/g;
      // Replace the matched headers and newlines with an empty string
      return publicKeyPem.replace(regex, '');
    }
  
      // code to get the enrollmentID

      async function hashByteArrayV1(uint8Array) {
        console.log("hashByteArrayV1 uint8Array.buffer",uint8Array.buffer)
        // Convert Uint8Array to ArrayBuffer
        const buffer = uint8Array.buffer.slice(uint8Array.byteOffset, uint8Array.byteOffset + uint8Array.byteLength);
      
        console.log("hashByteArrayV1 buffer",buffer)
      
        // Use SubtleCrypto to create a hash
        const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
        console.log("hashByteArrayV1 hashBuffer",hashBuffer)
      
        // Convert the hash ArrayBuffer to Uint8Array
        const hashUint8Array = new Uint8Array(hashBuffer);
        console.log("hashByteArrayV1 hashUint8Array",hashUint8Array)
      
        return hashUint8Array;
      }

/**
 * getEnrollmentId
@param {string} pemPublicKey - Provide PEM format public key.
*/
async function getEnrollmentId(pemPublicKey) {
  try {
    console.log("gaurav gaurav getEnrollmentId",pemPublicKey)
    const regex = /-----BEGIN PUBLIC KEY-----\r?\n|\r?\n?-----END PUBLIC KEY-----\r?\n?|\r?\n/g;
    var pemPublicKeyString = pemPublicKey.replace(regex, '');
    console.log("gaurav pemPublicKeyString",pemPublicKeyString);
    const pemPublicKeyBytes = decodeBase64String(pemPublicKeyString);
    console.log("pemPublicKeyBytes",pemPublicKeyBytes);
    const hashedPemPublicKey = await hashByteArrayV1(pemPublicKeyBytes);
    console.log("hashedPemPublicByte",hashedPemPublicKey);
    const initialEnrollmentId = encodeToString(hashedPemPublicKey);
    console.log("initialEnrollmentId",initialEnrollmentId);
    const enrollmentID = initialEnrollmentId.slice(-40);
    console.log("enrollmentID",enrollmentID);
    return enrollmentID 
  } catch (error) {
    throw Error("An error occurred while getting enrollmentId : " + error);
  }
}

      const pemPublicKey = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAESCWxC7BJxDxbRu3C2I63dFFQJTNz2DKozmr96dI8GuqFFG9XWVTl8NJ46bEiIp3JBFgl2NLm8MmesENSrQLMmg==\n-----END PUBLIC KEY-----\n"
      getEnrollmentId(pemPublicKey);


  }

  const handleClickGetBalance = async () => {
    async function getRestCall(url){
        try{
        const response = await fetch(url)
          const responseData = await response.json();
          console.log('responseData',responseData)
          if (!response.ok){
            return [null,responseData.error]
          }else{
            return [responseData,null]
          }
        }catch(error){
        console.error('There was a problem with the fetch operation:', error);
        };
    }
    
    async function restCall(url,message){
      try {
        console.log(`url ${url} message ${message}`);
        const response = await fetch(url,{
          method: 'POST',
          headers: { 'Content-Type': 'application/json'  },
          body: JSON.stringify(message), 
        });
        const responseData = await response.json();
        console.log('responseData',responseData)
        if (!response.ok){
          return [null,responseData.error]
        }else{
          return [responseData,null]
        }
      }catch(error){
        console.error('Error fetching data:', error , error.stack);
      }
    }

    const domainName = 'http://localhost:4000/transaction'
    const balanceUrl = domainName + '/balance/cc9b59f4aa53751efdf35131d878f2582e4a9086';


    var [amount,error] = await getRestCall(balanceUrl).catch(error => {console.error('Error fetching data:', error,error.stack);})
    if (error!=null){
      console.log("unable to fetch kyc info",error)
    }else{
      console.log("successfully created kyc",amount)
    }


  }
  // Fetch data on component mount (optional)
  useEffect(() => {
    //handleClick(); // If you want to automatically fetch data on mount
  }, []);

  return (
    <div>
      <button onClick={handleClick}>Fetch Data!</button>
      <button onClick={handleClickEvaluate}>EvaluateData</button>
      <button onClick={handleClickCreateKeys}>Create and Register keys</button>
      <button onClick={handleClickCreateKyc}>Create Kyc</button>
      <button onClick={handleClickGetBalance}>Get Balance</button>
      <p>{responseData}</p>
    </div>
  );
}
