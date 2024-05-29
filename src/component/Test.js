import React, { useState, useEffect } from "react";
//import { signers } from '@hyperledger/fabric-gateway';
//import * as crypto from 'crypto';
//import { Buffer } from 'node:buffer';

// import * as asn1js from "asn1js";
// import { getCrypto, getAlgorithmParameters, CertificationRequest, AttributeTypeAndValue, CryptoEngineAlgorithmParams, ICryptoEngine } from "pkijs/build";
// import { arrayBufferToString, toBase64 } from "pvutils";
// https://github.com/PeculiarVentures/PKI.js/blob/31c10e9bb879cac59d710102adf4fd7bd61cd66c/src/CryptoEngine.js#L1300
import {
  Network,
  register,
  createCsr,
  getEnrollmentId,
  getKeyPair,
  getSeedPhrase,
  submitTransaction,
  evaluateTransaction,
  registerAndEnrollUser,
  getRandSvalue,
} from "test-kalp-wallet-package";
const hashAlg = "SHA-256";
const signAlg = "ECDSA";

export default function Test() {
  const [responseData, setResponseData] = useState("");

  const handleClick = async () => {
    const privateKeyString = localStorage.getItem("privateKey");
    const publicKeyString = localStorage.getItem("publicKey");
    const enrollmentId = localStorage.getItem("enrollmentId");
    const cert = localStorage.getItem("cert");

    //info that is provided by Dapp user
    const channelName = "kalp";
    const chainCodeName = "myipr";
    const transactionName = "CreateNIU";
    const assetValue = "Assetgaurav5059";
    const transactionParams = [
      '{"id":"' +
        assetValue +
        '","docType":"ASSET-MYIPR","name":"People$1111111111 1111111111111111111111111111","type":"Real Estate","desc":"Real 1111111","status":"COMPLETED","assetDigest":"' +
        assetValue +
        '","uri":"12345678914","account":["' +
        enrollmentId +
        '"],"location":"Dubai","address":"Jabelali"}',
    ];
    // const transactionName = "TransferNIU";
    // const transactionParams = ["[\"d1b0dbb12d5cb17c59b690d3aaad44162c1e650d\"]","[\"c928d1b4b50c266e54a02e06ff2f234878e5cf6f\"]","Assetnitss5014","ASSET-MYIPR","1",""];


    // const chainCodeName = "nftm";
    // const transactionName = "TransferNFTM";
    // const transactionParams = ["[\"d1b0dbb12d5cb17c59b690d3aaad44162c1e650d\"]","[\"c928d1b4b50c266e54a02e06ff2f234878e5cf6f\"]","test0010","1"];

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
    console.log("enrollmentID", enrollmentId);
    console.log("transactionParams", transactionParams);
    console.log("privateKeyString", privateKeyString);
    console.log("publicKeyString", publicKeyString);
    console.log("Cert", cert);

    try {
      const makeTransaction = await submitTransaction(
        Network.Stagenet,
        enrollmentId,
        privateKeyString,
        cert,
        channelName,
        chainCodeName,
        transactionName,
        transactionParams
      );
      const result = JSON.stringify(makeTransaction);
      console.log(`transaction data2: ${result}`);
    } catch (error) {
      console.log(`error happenned while submitting transaction`,error)
    }
  };

  const handleClickEvaluate = async () => {
    const privateKeyString = localStorage.getItem("privateKey");
    const publicKeyString = localStorage.getItem("publicKey");
    const enrollmentId = localStorage.getItem("enrollmentId");
    const cert = localStorage.getItem("cert");

    //info that is provided by Dapp user
    const channelName = "kalp";
    const chainCodeName = "myipr";
    const transactionName = "IsMinted";
    const transactionParams = ["Assetgaurav5044", "ASSET-MYIPR"];
    // const transactionName = "TransferNIU";
    // const transactionParams = ["[\"d1b0dbb12d5cb17c59b690d3aaad44162c1e650d\"]","[\"c928d1b4b50c266e54a02e06ff2f234878e5cf6f\"]","Assetnitss5014","ASSET-MYIPR","1",""];

    // const chainCodeName = "koot"
    // const transactionName = "GetBalance"
    // const transactionParams =[`{"walletID": "NitinGaurav-01"}`]
    // const dummyTransactionParams = ["{\"id\":\"Assetgaurav109\",\"docType\":\"ASSET-MYIPR\",\"name\":\"People$1111111111 1111111111111111111111111111\",\"type\":\"Real Estate\",\"desc\":\"Real 1111111\",\"status\":\"COMPLETED\",\"assetDigest\":\"Assetgaurav109\",\"uri\":\"12345678914\",\"account\":[\"cbd63aa04757afe5bb7f82988df60056bd84c3a8\"],\"location\":\"Dubai\",\"address\":\"Jabelali\"}"]
    // if (transactionParams[0]==dummyTransactionParams[0]){
    //   console.log("gaurav transaction param are proper")
    // }
    console.log("enrollmentID", enrollmentId);
    console.log("transactionParams", transactionParams);
    console.log("privateKeyString", privateKeyString);
    console.log("publicKeyString", publicKeyString);
    console.log("Cert", cert);

    try{
    const balance = await evaluateTransaction(
      Network.Stagenet,
      enrollmentId,
      privateKeyString,
      cert,
      channelName,
      chainCodeName,
      transactionName,
      transactionParams
    );
    console.log(`final response forevaluateTransaction :${balance}`);
  }catch(error){
    console.log(`error happenned while evaluating transaction`,error)
  }
  };

  const handleClickCreateKeys = async () => {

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
    
    //const seed = await getSeedPhrase();
    //console.log(`seed is ${seed}`);
    var keyPair  = await generateKeyPairUsingCryptoSubtle();
    const privateKeyCrypto = keyPair.privateKey
    const publicKeyCrypto = keyPair.publicKey

    var pemPublicKey = await exportPublicKeyToPem(publicKeyCrypto)
    var pemPrivateKey = await exportPrivateKeyAsPem(privateKeyCrypto)
  // const seed = await getSeedPhrase();
  // console.log(`seed is ${seed}`);
  // const { pemPublicKey, pemPrivateKey } = await getKeyPair(seed);
    console.log(`public is ${pemPublicKey}`);
    console.log(`private is ${pemPrivateKey}`);
    const enrollmentID = await getEnrollmentId(pemPublicKey);
    console.log("EnrollmentId:", enrollmentID);
    const createCSRKey = createCsr(enrollmentID, pemPrivateKey, pemPublicKey);
    localStorage.setItem("enrollmentId", enrollmentID);
    localStorage.setItem("csr", createCSRKey);
    localStorage.setItem("privateKey", pemPrivateKey);
    localStorage.setItem("publicKey", pemPublicKey);
    try {
      const enrollmentID = localStorage.getItem("enrollmentId");
      const createCSRKey = localStorage.getItem("csr");
      console.log(`enrollment id is :${enrollmentID} and csr:${createCSRKey}`);
      const certificate = await registerAndEnrollUser(
        Network.Stagenet,
        enrollmentID,
        createCSRKey
      );
      console.log(`register data :${certificate}`);
      localStorage.setItem("cert", certificate);
    } catch (error) {
      throw Error(error);
    }
  };

  const handleClickCreateRS = async () =>{
    try{
    const stringToBeSigned="CAN86if+mmSmYgPvebOuEpkbA0Vr992jAde5dK10mFo=";
    const privateKeyString = localStorage.getItem("privateKey");
    const [sigr, sigs] = await getRandSvalue(privateKeyString, stringToBeSigned);
    console.log(`generated r and s ${sigr} ${sigs}`)
    }catch(error){
      console.log(`error while generating r and s `)
    }
  }

  const handleClickGetBalance = async () => {
    const privateKeyString = localStorage.getItem("privateKey");
    const publicKeyString = localStorage.getItem("publicKey");
    const enrollmentId = localStorage.getItem("enrollmentId");
    const cert = localStorage.getItem("cert");

    //info that is provided by Dapp user
    const channelName = "kalp";
    const chainCodeName = "kalpacc";
    const transactionName = "GetBalanceForAccount";
    const transactionParams = [enrollmentId];

    try{
    const balance = await evaluateTransaction(
      Network.Stagenet,
      enrollmentId,
      privateKeyString,
      cert,
      channelName,
      chainCodeName,
      transactionName,
      transactionParams
    );
    console.log(`got the balance :${balance}`);
  }catch(error){
    console.log(`got the error while fetching balance`,error)
  }
  };
  // Fetch data on component mount (optional)
  useEffect(() => {
    //handleClick(); // If you want to automatically fetch data on mount
  }, []);

  return (
    <div>
      <button onClick={handleClick}>Write Transaction!</button>
      <button onClick={handleClickEvaluate}>EvaluateData</button>
      <button onClick={handleClickCreateKeys}>Create and Register keys</button>
      <button onClick={handleClickCreateRS}>Create R and S</button>
      <button onClick={handleClickGetBalance}>Get Balance</button>
      <p>{responseData}</p>
    </div>
  );
}
