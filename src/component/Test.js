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
    const assetValue = "Assetgaurav5014";
    const transactionParams = [
      '{"id":"' +
        assetValue +
        '","docType":"ASSET-MYIPR","name":"People$1111111111 1111111111111111111111111111","type":"Real Estate","desc":"Real 1111111","status":"COMPLETED","assetDigest":"' +
        assetValue +
        '","uri":"12345678914","account":["' +
        enrollmentId +
        '"],"location":"Dubai","address":"Jabelali"}',
    ];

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
    const domainName = "https://dev-kalp-gateway.p2eppl.com/transaction/v1";
    const proposalUrl = domainName + "/proposal";
    const evaluateUrl = domainName + "/evaluate";
    const submitUrl = domainName + "/submit";
    const commitSubmitUrl = domainName + "/commitstatus";

    const privateKeyString = localStorage.getItem("privateKey");
    const publicKeyString = localStorage.getItem("publicKey");
    const enrollmentId = localStorage.getItem("enrollmentId");
    const cert = localStorage.getItem("cert");

    //info that is provided by Dapp user
    const channelName = "kalp";
    const chainCodeName = "myipr";
    const transactionName = "IsMinted";
    const transactionParams = ["Assetgaurav5012", "ASSET-MYIPR"];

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
    const seed = await getSeedPhrase();
    console.log(`seed is ${seed}`);
    const { pemPublicKey, pemPrivateKey } = await getKeyPair(seed);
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

  const handleClickCreateKyc = async () => {
    function decodeBase64String(base64String) {
      const base64Table =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      // Prepare a map for reverse lookup
      const decodeMap = {};
      for (let i = 0; i < base64Table.length; i++) {
        decodeMap[base64Table[i]] = i;
      }
      decodeMap["="] = 0;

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
        if (base64String[i + 2] !== "=") {
          data[j] = (b2 << 4) | (b3 >> 2);
          j++;
        }
        if (base64String[i + 3] !== "=") {
          data[j] = (b3 << 6) | b4;
          j++;
        }
      }

      return data.slice(0, j);
    }

    async function hashByteArray(uint8Array) {
      // Convert Uint8Array to ArrayBuffer
      const buffer = uint8Array.buffer.slice(
        uint8Array.byteOffset,
        uint8Array.byteOffset + uint8Array.byteLength
      );

      // Use SubtleCrypto to create a hash
      const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);

      // Convert the hash ArrayBuffer to Uint8Array
      const hashUint8Array = new Uint8Array(hashBuffer);

      return hashUint8Array;
    }

    function encodeToString(src) {
      const dst = new Uint8Array(src.length * 2); // Each byte will be represented by 2 characters in hexadecimal
      for (let i = 0; i < src.length; i++) {
        const byte = src[i];
        dst[i * 2] = (byte >> 4) & 0xf; // High nibble
        dst[i * 2 + 1] = byte & 0xf; // Low nibble
      }
      return Array.from(dst)
        .map((byte) => byte.toString(16))
        .join("");
    }

    function removePublicKeyHeaders(publicKeyPem) {
      // Regular expression to match the headers and newline characters
      const regex =
        /-----BEGIN PUBLIC KEY-----\r?\n|\r?\n?-----END PUBLIC KEY-----\r?\n?|\r?\n/g;
      // Replace the matched headers and newlines with an empty string
      return publicKeyPem.replace(regex, "");
    }

    // code to get the enrollmentID

    async function hashByteArrayV1(uint8Array) {
      console.log("hashByteArrayV1 uint8Array.buffer", uint8Array.buffer);
      // Convert Uint8Array to ArrayBuffer
      const buffer = uint8Array.buffer.slice(
        uint8Array.byteOffset,
        uint8Array.byteOffset + uint8Array.byteLength
      );

      console.log("hashByteArrayV1 buffer", buffer);

      // Use SubtleCrypto to create a hash
      const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);
      console.log("hashByteArrayV1 hashBuffer", hashBuffer);

      // Convert the hash ArrayBuffer to Uint8Array
      const hashUint8Array = new Uint8Array(hashBuffer);
      console.log("hashByteArrayV1 hashUint8Array", hashUint8Array);

      return hashUint8Array;
    }

    /**
 * getEnrollmentId
@param {string} pemPublicKey - Provide PEM format public key.
*/
    async function getEnrollmentId(pemPublicKey) {
      try {
        console.log("gaurav gaurav getEnrollmentId", pemPublicKey);
        const regex =
          /-----BEGIN PUBLIC KEY-----\r?\n|\r?\n?-----END PUBLIC KEY-----\r?\n?|\r?\n/g;
        var pemPublicKeyString = pemPublicKey.replace(regex, "");
        console.log("gaurav pemPublicKeyString", pemPublicKeyString);
        const pemPublicKeyBytes = decodeBase64String(pemPublicKeyString);
        console.log("pemPublicKeyBytes", pemPublicKeyBytes);
        const hashedPemPublicKey = await hashByteArrayV1(pemPublicKeyBytes);
        console.log("hashedPemPublicByte", hashedPemPublicKey);
        const initialEnrollmentId = encodeToString(hashedPemPublicKey);
        console.log("initialEnrollmentId", initialEnrollmentId);
        const enrollmentID = initialEnrollmentId.slice(-40);
        console.log("enrollmentID", enrollmentID);
        return enrollmentID;
      } catch (error) {
        throw Error("An error occurred while getting enrollmentId : " + error);
      }
    }

    const pemPublicKey =
      "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAESCWxC7BJxDxbRu3C2I63dFFQJTNz2DKozmr96dI8GuqFFG9XWVTl8NJ46bEiIp3JBFgl2NLm8MmesENSrQLMmg==\n-----END PUBLIC KEY-----\n";
    getEnrollmentId(pemPublicKey);
  };

  const handleClickGetBalance = async () => {
    async function getRestCall(url) {
      try {
        const response = await fetch(url);
        const responseData = await response.json();
        console.log("responseData", responseData);
        if (!response.ok) {
          return [null, responseData.error];
        } else {
          return [responseData, null];
        }
      } catch (error) {
        console.error("There was a problem with the fetch operation:", error);
      }
    }

    async function restCall(url, message) {
      try {
        console.log(`url ${url} message ${message}`);
        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(message),
        });
        const responseData = await response.json();
        console.log("responseData", responseData);
        if (!response.ok) {
          return [null, responseData.error];
        } else {
          return [responseData, null];
        }
      } catch (error) {
        console.error("Error fetching data:", error, error.stack);
      }
    }

    const domainName = "http://localhost:4000/transaction";
    const balanceUrl =
      domainName + "/balance/cc9b59f4aa53751efdf35131d878f2582e4a9086";

    var [amount, error] = await getRestCall(balanceUrl).catch((error) => {
      console.error("Error fetching data:", error, error.stack);
    });
    if (error != null) {
      console.log("unable to fetch kyc info", error);
    } else {
      console.log("successfully created kyc", amount);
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
      <button onClick={handleClickCreateKyc}>Create Kyc</button>
      <button onClick={handleClickGetBalance}>Get Balance</button>
      <p>{responseData}</p>
    </div>
  );
}
