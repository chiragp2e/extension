import React, { useState, useEffect } from "react";
import { ethers } from "ethers";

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
  getKeyPairFromSeedPhrase,
  getSeedPhrase,
  submitTransaction,
  evaluateTransaction,
  getRandSvalue,
} from "test-kalp-wallet-package";
const hashAlg = "SHA-256";
const signAlg = "ECDSA";


export default function Test() {
  const [responseData, setResponseData] = useState("");

  const P256_SIGN_CURVE = "p256";
  const SECP256R1_SIGN_CURVE = "secp256r1";
  const EXPORT_PUBLIC_KEY_FORMAT = "spki";
  const KEY_PAIR_FORMAT_TYPE = "hex";
  const EXPORT_PRIVATE_KEY_FORMAT = "pkcs8";
  const PRIVATE_KEY_TYPE = "PKCS8PRV";
  
  //For getting secret
  const BASE_CHARACTER_SET =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+-=[]{}|;:,.<>?0123456789";
  const SPECIAL_CHARACTERS = "!@#$%^&*+-=";
  const UPPER_CASE_CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const LOWER_CASE_CHARACTERS = "abcdefghijklmnopqrstuvwxyz";
  const NUMBERS = "0123456789";
  
  //For registration and certificates
  const AUTHORIZATION_KEY =
    "f5b1aca0717e01d0dbca408d281e9e5145250acb146ff9f0844d53e95aab30b5";
  const CONTENT_TYPE = "application/json";
  const MAX_ENROLLMENTS = "-1";

  // const URL_CHANNEL_NAME = "intmainnet-mailabs"; 
  // const NETWORK_GOVERNANCE_BASE_URL = "https://stg-userreg-gov.p2eppl.com/v1"

  // const URL_CHANNEL_NAME = "prod-testnet"; 
  // const NETWORK_GOVERNANCE_BASE_URL = "https://ngl-userreg-test.kalp.network/v1"

  // const URL_CHANNEL_NAME = "kalpstagenet"; 
  // const NETWORK_GOVERNANCE_BASE_URL = "https://stg-userreg-gov.p2eppl.com/v1"

  // const URL_CHANNEL_NAME = "kalpchaintwo"; 
  // const NETWORK_GOVERNANCE_BASE_URL = "https://ngl-mumbai-userreg.kalp.network/v1"

  const NETWORK_GOVERNANCE_BASE_URL = "https://stg-userreg-gov.p2eppl.com/v1"
  const URL_CHANNEL_NAME = "kalp-loadnet"

  // const URL_CHANNEL_NAME = "kalp-devnet";
  // const NETWORK_GOVERNANCE_BASE_URL = "https://stg-userreg-gov.p2eppl.com/v1"

// new testnet
  // const URL_CHANNEL_NAME = "prod-testnet";
  // const NETWORK_GOVERNANCE_BASE_URL = "https://ngl-userreg-test.kalp.network/v1"

  // const URL_CHANNEL_NAME = "prod-test-mainnet";
  // const NETWORK_GOVERNANCE_BASE_URL = "https://ngl-userreg-test.kalp.network/v1"

  const REGISTER_URL = "/pki/register";
  const ENROLL_CSR_URL = "/pki/enrollCsr";
  const BASE_64_TABLE =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  
  // Read and write function
  const SIGN = "sign";
  const KEY_FORMAT = "raw";
  const SIGN_ALGORITHM = "ECDSA";
  const NAMED_CURVE = "P-256";
  const VERIFY_OPERATION = "verify";
  const HASH_ALGORITHM = "SHA-256";
  const SIGNATURE_ALGORITHM = "SHA256withECDSA";
  const BEGIN_PRIVATE_KEY = "-----BEGIN PRIVATE KEY-----";
  const END_PRIVATE_KEY = "-----END PRIVATE KEY-----";

  // const KALP_GATEWAY_BASE_URL = "https://rpc-mumbai-newtest.kalp.network/transaction/v1";
  // const KALP_GATEWAY_BASE_URL = "https://rpc-mumbai-test.kalp.network/transaction/v1";
  // const KALP_GATEWAY_BASE_URL = "http://localhost:3000/transaction/v1"
  // const KALP_GATEWAY_BASE_URL = "https://rpc-mumbai.kalp.network/transaction/v1"
  // const KALP_GATEWAY_BASE_URL = "https://intmainnet-kalp-gateway.p2eppl.com/transaction/v1"
  // const KALP_GATEWAY_BASE_URL = "https://dev-kalp-gateway.p2eppl.com/transaction/v1"
  const KALP_GATEWAY_BASE_URL = "https://loadnet-kalp-gateway.p2eppl.com/transaction/v1"
  
      /**
       * Environment variable for the network you need to connect .
       */
      const Network = {
        Stagenet: "STAGENET",
        Testnet: "TESTNET",
        Mainnet: "MAINNET",
      };
 
      
      /**
       * GetNetworkGovernanceUrl - Outputs the base url of network governance layer
      @param {string} environment - provide environment detail in string format.
      */
      function GetNetworkGovernanceUrl(environment) {
        switch (environment) {
          case Network.Stagenet:
            return NETWORK_GOVERNANCE_BASE_URL;
          default:
            throw Error(
              "An error occurred while getting network governance url :" +
                "invalid environment variable passed"
            );
        }
      }
      
      /**
       * GetNetworkGovernanceUrl - Outputs the base url of kalp gateway
      @param {string} environment - provide environment detail in string format.
      */
      function GetKalpGatewayUrl(environment) {
        switch (environment) {
          case Network.Stagenet:
            return KALP_GATEWAY_BASE_URL;
          default:
            throw Error(
              "An error occurred while getting kalp gateway url :" +
                "invalid environment variable passed"
            );
        }
      }
      
      /**
       * registerAndEnrollUser
      @param {string} network - provide network to which you want to register to.
      @param {string} enrollmentID - provide enrollment id in string.
      @param {string} csr - Provide certificate.
      */
      async function registerAndEnrollUser(network, enrollmentID, csr) {
        try {
          if (enrollmentID.length !== 40) {
            throw Error("Invalid enrollment ID: Must be 40 characters long.");
          }
      
          const encryptedWord = await getSecret(enrollmentID);
          const networkGovernanceBaseUrl = GetNetworkGovernanceUrl(network);
          const endpoint = networkGovernanceBaseUrl + REGISTER_URL;
          const headers = {
            Authorization: AUTHORIZATION_KEY,
          };
          const body = {
            enrollmentid: enrollmentID,
            secret: encryptedWord,
            maxenrollments: MAX_ENROLLMENTS,
            channel: URL_CHANNEL_NAME,
            // role: "admin"
          };
          const response = await fetch(endpoint, {
            method: "POST",
            headers: headers,
            body: JSON.stringify(body),
          });
          if (!response.ok) {
            const jsonData = await response.json();
            const finalResponse = JSON.stringify(jsonData);
            throw Error(
              "An error occurred while doing user registration" + finalResponse
            );
          } else {
            const endpoint = networkGovernanceBaseUrl + ENROLL_CSR_URL;
            const headers = {
              Authorization: AUTHORIZATION_KEY,
            };
            const body = {
              enrollmentid: enrollmentID,
              secret: encryptedWord,
              csr: csr,
              channel: URL_CHANNEL_NAME,
            };
            const response = await fetch(endpoint, {
              method: "POST",
              headers: headers,
              body: JSON.stringify(body),
            });
            if (!response.ok) {
              const jsonData = await response.json();
              const finalResponse = JSON.stringify(jsonData);
              throw Error(
                "An error occurred while getting certificate" + finalResponse
              );
            } else {
              const responseData = await response.json();
              const cert = responseData.response.pubcert;
              return cert;
            }
          }
        } catch (error) {
          throw Error("An error occurred in user registration process " + error);
        }
      }
      
      /**
       * register
      @param {string} network - provide network to which you want to register to.
      @param {string} enrollmentID - provide enrollment id in string format.
      @param {string} csr - Provide certificate.
      */
      async function register(network, enrollmentID, encryptedWord) {
        try {
          if (enrollmentID.length !== 40) {
            throw Error("Invalid enrollment ID: Must be 40 characters long.");
          }
          const networkGovernanceBaseUrl = GetNetworkGovernanceUrl(network);
          const endpoint = networkGovernanceBaseUrl + REGISTER_URL;
          const headers = {
            Authorization: AUTHORIZATION_KEY,
          };
          const body = {
            enrollmentid: enrollmentID,
            secret: encryptedWord,
            maxenrollments: MAX_ENROLLMENTS,
            channel: URL_CHANNEL_NAME,
          };
          const response = await fetch(endpoint, {
            method: "POST",
            headers: headers,
            body: JSON.stringify(body),
          });
          if (!response.ok) {
            const jsonData = await response.json();
            const finalResponse = JSON.stringify(jsonData);
            throw Error(
              "An error occurred while doing user registration" + finalResponse
            );
          }
          const jsonData = await response.json();
          const responseData = JSON.stringify(jsonData);
          return responseData;
        } catch (error) {
          throw Error("An error occurred while doing user registration" + error);
        }
      }
      
      /**
       * enrollCsr
      @param {string} network - provide network to which you want to register to.
      @param {string} enrollmentID - provide enrollment id in string format.
      @param {string} encryptedWord - provide secret in string format.
      @param {string} csr - Provide certificate.
      */
      async function enrollCsr(network, enrollmentID, encryptedWord, csr) {
        try {
          const networkGovernanceBaseUrl = GetNetworkGovernanceUrl(network);
          const endpoint = networkGovernanceBaseUrl + ENROLL_CSR_URL;
          const headers = {
            Authorization: AUTHORIZATION_KEY,
          };
          const body = {
            enrollmentid: enrollmentID,
            secret: encryptedWord,
            csr: csr,
            channel: URL_CHANNEL_NAME,
          };
          const response = await fetch(endpoint, {
            method: "POST",
            headers: headers,
            body: JSON.stringify(body),
          });
          if (!response.ok) {
            const jsonData = await response.json();
            const finalResponse = JSON.stringify(jsonData);
            throw Error(
              "An error occurred while getting certificate" + finalResponse
            );
          } else {
            const responseData = await response.json();
            const cert = responseData.response.pubcert;
            return cert;
          }
        } catch (error) {
          throw Error("An error occurred while getting certificate" + error);
        }
      }
      
      /**
       * getSecret
      @param {string} enrollmentID - provide enrollment id in string format.
      */
      async function getSecret(enrollmentID) {
        try {
          function bufferToHex(buffer) {
            return Array.from(new Uint8Array(buffer))
              .map((b) => b.toString(16).padStart(2, "0"))
              .join("");
          }
          // Encode the input string as a Uint8Array
          const encoder = new TextEncoder();
          const data = encoder.encode(enrollmentID);
      
          // Hash the input using SHA-256
          const hashBuffer = await crypto.subtle.digest("SHA-256", data);
          const hash = bufferToHex(hashBuffer);
      
          // Define character sets
          const upperCaseLetters = UPPER_CASE_CHARACTERS;
          const lowerCaseLetters = LOWER_CASE_CHARACTERS;
          const specialCharacters = SPECIAL_CHARACTERS;
          const numbers = NUMBERS;
      
          // Combine all characters into one string
          const allCharacters =
            upperCaseLetters + lowerCaseLetters + specialCharacters + numbers;
      
          // Function to get a character from allCharacters based on hash value
          function getCharFromHash(hash, index) {
            const charIndex =
              parseInt(hash.slice(index * 2, index * 2 + 2), 16) %
              allCharacters.length;
            return allCharacters[charIndex];
          }
      
          // Ensure at least one character from each set is included
          let uniqueString = "";
          uniqueString +=
            upperCaseLetters[
              parseInt(hash.slice(0, 2), 16) % upperCaseLetters.length
            ];
          uniqueString +=
            lowerCaseLetters[
              parseInt(hash.slice(2, 4), 16) % lowerCaseLetters.length
            ];
          uniqueString +=
            specialCharacters[
              parseInt(hash.slice(4, 6), 16) % specialCharacters.length
            ];
          uniqueString += numbers[parseInt(hash.slice(6, 8), 16) % numbers.length];
      
          // Fill the rest of the string with characters from the hash
          for (let i = 4; i < 16; i++) {
            uniqueString += getCharFromHash(hash, i);
          }
          return uniqueString;
        } catch (error) {
          throw Error(
            "An error occurred while getting secret from enrollment ID " + error
          );
        }
      }
      
      /**
       * submitTransaction
      @param {string} network - provide network to which you want to submit transaction.
      @param {string} enrollmentID - provide enrollment id in string.
      @param {string} pemPrivateKey - Provide PEM format private key.
      @param {string} cert - Provide certificate.
      @param {string} channelName - provide channelName in string.
      @param {string} chainCodeName - provide chainCodeName in string.
      @param {string} transactionName - provide transactionName in string.
      @param {Array} transactionParams - Provide transactionParams in an array.
      */
      async function submitTransaction(
        network,
        enrollmentID,
        pemPrivateKey,
        cert,
        channelName,
        chainCodeName,
        transactionName,
        transactionParams
      ) {
        try {
          // console.log("hello transaction")
          // const domainName = "https://rpc-mumbai-test.kalp.network/transaction/v1";
          // const domainName = "http://localhost:3000/transaction/v1";
          // const domainName = "http://13.235.184.29:4000/transaction/v1";
          // const domainName = "https://rpc-mumbai-newtest.kalp.network/transaction/v1";
          // const domainName = "https://rpc-mumbai.kalp.network/transaction/v1";
          // const domainName = "https://intmainnet-kalp-gateway.p2eppl.com/transaction/v1"
          const domainName = "https://loadnet-kalp-gateway.p2eppl.com/transaction/v1"
          // console.log("hello transaction 1233", transaction)
      
          const proposalUrl = domainName + "/proposal";
          const endorsementUrl = domainName + "/endorse";
          const submitUrl = domainName + "/submit";
          const commitSubmitUrl = domainName + "/commitstatus";
          const privateKeyString = pemPrivateKey;
          //try change name from privatekey to pemPrivate key
          const transaction = {
            enrollmentID: enrollmentID,
            cert: cert,
            channelName: channelName,
            chainCodeName: chainCodeName,
            transactionName: transactionName,
            transactionParams: transactionParams,
          };
          //proposal
          var proposalData = await restCall(proposalUrl, transaction);
      
          var sigr = "";
          var sigs = "";
          const proposal = proposalData.message.proposal;
          const proposalBytes = await decodeBase64String(proposal);
          [sigr, sigs] = await signUsingElliptic(privateKeyString, proposalBytes);
          const signedProposal = {
            signedR: sigr,
            signedS: sigs,
            proposal: proposal,
          };
          //endorse
          var endorseData = await restCall(endorsementUrl, signedProposal);
      
          const endorse = endorseData.message.endorse;
          const endorsedProposalBytes = await decodeBase64String(endorse);
          [sigr, sigs] = await signUsingElliptic(
            privateKeyString,
            endorsedProposalBytes
          );
          const signedEndorsedProposal = {
            signedR: sigr,
            signedS: sigs,
            endorse: endorse,
          };
          //submit
          var submitData = await restCall(submitUrl, signedEndorsedProposal);
          const submit = submitData.message.submit;
          const submitProposalBytes = await decodeBase64String(submit);
          [sigr, sigs] = await signUsingElliptic(
            privateKeyString,
            submitProposalBytes
          );
          const signedCommitProposal = {
            signedR: sigr,
            signedS: sigs,
            submit: submit,
          };
          //commitstatus
          var statusData = await restCall(commitSubmitUrl, signedCommitProposal);
          function getTransactionId(statusData) {
            return statusData.message.transaction_id;
          }
          const transactionId = getTransactionId(statusData);
          return transactionId;
        } catch (error) {
          throw Error("An error occurred while submiting transaction " + error);
        }
      }
      /**
       * evaluateTransaction
      @param {string} network - provide network to which you want to evaluate transaction.
      @param {string} enrollmentID - provide enrollment id in string.
      @param {string} privateKeyString - Provide PEM format private key.
      @param {string} cert - Provide certificate.
      @param {string} channelName - provide channelName in string.
      @param {string} chainCodeName - provide chainCodeName in string.
      @param {string} transactionName - provide transactionName in string.
      @param {Array} transactionParams - Provide transactionParams in an array.
      */
      async function evaluateTransaction(
        network,
        enrollmentID,
        privateKeyString,
        cert,
        channelName,
        chainCodeName,
        transactionName,
        transactionParams
      ) {
        try {
          const domainName = GetKalpGatewayUrl(network);
          const proposalUrl = domainName + "/proposal";
          const evaluateUrl = domainName + "/evaluate";
          const transaction = {
            enrollmentID: enrollmentID,
            cert: cert,
            channelName: channelName,
            chainCodeName: chainCodeName,
            transactionName: transactionName,
            transactionParams: transactionParams,
          };
      
          const evaluateTransactionValue = await evaluateSignedTransaction(
            privateKeyString,
            proposalUrl,
            evaluateUrl,
            transaction
          );
          return evaluateTransactionValue;
        } catch (error) {
          throw Error("An error occurred while evaluating transaction :" + error);
        }
      }
      
      /**
       * evaluateTransaction
      @param {string} network - provide network to which you want to evaluate balance for.
      @param {string} enrollmentID - provide enrollment id in string.
      @param {string} privateKeyString - Provide PEM format private key.
      @param {string} cert - Provide certificate.
      @param {string} channelName - provide channelName in string.
      @param {string} chainCodeName - provide chainCodeName in string.
      @param {string} transactionName - provide transactionName in string.
      @param {Array} transactionParams - Provide transactionParams (enrollment id) in an array.
      */
      const evaluateBalance = async (
        network,
        enrollmentID,
        privateKeyString,
        cert,
        channelName,
        chainCodeName,
        transactionNameBalance,
        transactionParamsBalance
      ) => {
        try {
          const domainName = GetKalpGatewayUrl(network);
          const proposalUrl = domainName + "/proposal";
          const evaluateUrl = domainName + "/evaluate";
          const transaction = {
            enrollmentID: enrollmentID,
            cert: cert,
            channelName: channelName,
            chainCodeName: chainCodeName,
            transactionName: transactionNameBalance,
            transactionParams: transactionParamsBalance,
          };
      
          const balance = await evaluateSignedTransaction(
            privateKeyString,
            proposalUrl,
            evaluateUrl,
            transaction
          );
          return balance;
        } catch (error) {
          throw Error("An error occurred while getting balance :" + error);
        }
      };
      
      //Common logic for Evaluate transaction function
      async function evaluateSignedTransaction(
        privateKeyString,
        proposalUrl,
        evaluateUrl,
        transaction
      ) {
        try {
          var proposalData = await restCall(proposalUrl, transaction);
          var sigr = "";
          var sigs = "";
          const proposal = proposalData.message.proposal;
          const proposalBytes = await decodeBase64String(proposal);
          [sigr, sigs] = await signUsingElliptic(privateKeyString, proposalBytes);
          const signedProposal = {
            signedR: sigr,
            signedS: sigs,
            proposal: proposal,
          };
          var evaluateData;
          evaluateData = await restCall(evaluateUrl, signedProposal);
      
          const transactionEvaluate = evaluateData.message.evaluate;
          return transactionEvaluate;
        } catch (error) {
          throw Error("An error occurred while evaluateSignedTransaction :" + error);
        }
      }
      
      //restCall
      async function restCall(url, message) {
        try {
          const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": CONTENT_TYPE },
            body: JSON.stringify(message),
          });
          const responseData = await response.json();
          if (!response.ok) {
            if (responseData !== null || "") {
              throw Error(
                `An error occurred while pinging url: ${url},  message: ${JSON.stringify(
                  responseData
                )}`
              );
            }
            throw Error(`An error occurred while pinging url: ${url}`);
          } else {
            return responseData;
          }
        } catch (error) {
          throw Error("An error occurred in restCall :" + error);
        }
      }
      
      //base64string => []bytes , similar to golang
      async function decodeBase64String(base64String) {
        try {
          const base64Table = BASE_64_TABLE;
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
        } catch (error) {
          throw Error("An error occurred in decodeBase64String function:" + error);
        }
      }
      
      //exportPrivateKeyAsPem
      async function exportPrivateKeyAsPem(privateKey) {
        try {
          // Export the key
          const exportedKey = await crypto.subtle.exportKey(
            EXPORT_PRIVATE_KEY_FORMAT,
            privateKey
          );
      
          // Convert the exported key to PEM format
          const exportedAsString = String.fromCharCode.apply(
            null,
            new Uint8Array(exportedKey)
          );
          const exportedAsBase64 = btoa(exportedAsString);
          const pemExportedKey = `-----BEGIN PRIVATE KEY-----\n${exportedAsBase64}\n-----END PRIVATE KEY-----\n`;
      
          return pemExportedKey;
        } catch (error) {
          throw Error(
            "An error occurred in exportPrivateKeyAsPem function :" + error
          );
        }
      }
      
      //importPrivateKey
      async function importPrivateKey(pem) {
        try {
          const pemString = pem
            .replace(BEGIN_PRIVATE_KEY, "")
            .replace(END_PRIVATE_KEY, "");
          const binaryString = atob(pemString);
          const bytes = new Uint8Array(binaryString.length);
          for (let i = 0; i < binaryString.length; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }
          const privateKeyData = bytes.buffer;
          // Import the private key
          const privateKey = await crypto.subtle.importKey(
            EXPORT_PRIVATE_KEY_FORMAT,
            privateKeyData,
            {
              name: SIGN_ALGORITHM,
              namedCurve: NAMED_CURVE, // Assuming ECDSA with P-256 curve
            },
            true,
            [SIGN]
          );
          return privateKey;
        } catch (error) {
          throw Error("An error occurred in importPrivateKey function :" + error);
        }
      }
      
      //signUsingElliptic
      async function signUsingElliptic(privateKeyString, hashedBytesArray) {
        try {
          const elliptic = require("elliptic");
          const { KEYUTIL } = require("jsrsasign");
          const { prvKeyHex } = KEYUTIL.getKey(privateKeyString);
          const EC = elliptic.ec;
          const ecdsaCurve = elliptic.curves[P256_SIGN_CURVE];
          const Buffer = require("buffer").Buffer;
          const ecdsa = new EC(ecdsaCurve);
          const signKey = ecdsa.keyFromPrivate(prvKeyHex, KEY_PAIR_FORMAT_TYPE);
          const sig = ecdsa.sign(Buffer.from(hashedBytesArray), signKey);
          var sigr = "";
          var sigs = "";
          sigr = sig.r.toString();
          sigs = sig.s.toString();
          return [sigr, sigs];
        } catch (error) {
          throw Error("An error occurred in signUsingElliptic function:" + error);
        }
      }
      
      /**
       * createRandSUsingPrivateKey
      @param {string} privateKeyString - Provide PEM format private key.
      @param {string} proposal - Proposal in string format.
      */
      async function getRandSvalue(privateKeyString, proposal) {
        try {
          const privateKey = await importPrivateKey(privateKeyString);
          var sigr = "";
          var sigs = "";
          const proposalBytes = await decodeBase64String(proposal);
          [sigr, sigs] = await signUsingElliptic(privateKey, proposalBytes);
          return [sigr, sigs];
        } catch (error) {
          throw Error("An error occurred while getting R and S value :" + error);
        }
      }
      const [inputValue, setInputValue] = useState('');

      const handleInputChange = (event) => {
        setInputValue(event.target.value);
      };

      const [inputValueWorkflow, setInputValueWorkflow] = useState('');

      const handleInputChangeWorkflow = (event) => {
        setInputValueWorkflow(event.target.value);
      };

      const [inputValueGetChainCode, setInputValueGetChainCode] = useState('');

      const handleInputChangeGetChainCode = (event) => {
        setInputValueGetChainCode(event.target.value);
      };

      const handleInputChangeGetWorkflowStatus = (event) => {
        setInputValueGetWorkflowStatus(event.target.value);
      };

      const readFileAsText = (file) => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          
          reader.onload = (e) => {
            const text = e.target.result;
            resolve(text);
          };
      
          reader.onerror = (e) => reject(e);
          
          reader.readAsText(file);
        });
      };
    
      const handleRechargeFromFile = async (event) => {
        console.log(`recharge from file called`);
     
        var linesArray = [];
        const file = event.target.files[0];
        if (!file) return;
      
        try {
          console.log("Reading file...");
          const text = await readFileAsText(file); // Wait for the file to be read
      
          linesArray = text.split("\n");
          console.log(`File found, lines: ${linesArray.length}`);
        } catch (error) {
          console.error("Error reading file:", error);
        }
     
        const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
        const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
        const cert =  "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUVbc/NXhJDtDBk//bDucP9pYKAE8wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAyMjE1MjMwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDBiODc5NzA0\nMzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAAQBmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeX\ncWZuz58HRipultAwG3u7XDrjsDXgQNe/4Ljwo4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgx\nOWU3MWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAJhNjbzg+C4ZKZurtOXwCMdx7avwgB+MU5UK6x6aGie7AiADkAw5jXNg\n+DuJ3vGoci9SW8gS9hvpEFvCXVG1bzGKDg==\n-----END CERTIFICATE-----";
        const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";
     
        // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
        // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
        // const cert = "-----BEGIN CERTIFICATE-----\nMIIDYjCCAwigAwIBAgIUeNWXXy34IUrkrF6bNT1+OcYi7bMwCgYIKoZIzj0EAwIw\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxGjAYBgNVBAMTEW1haWxhYnMtaW50LWFkbWluMB4XDTI0MDQwMzEy\nNDYwMFoXDTI1MTIxNjE2MzUwMFowgb0xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\nb3VyIE9yZ2FuaXphdGlvbjEvMA0GA1UECxMGY2xpZW50MA4GA1UECxMHY2xpZW50\nczAOBgNVBAsTB21haWxhYnMxMTAvBgNVBAMTKDBiODc5NzA0MzNiMjI0OTRmYWZm\nMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAAQB\nmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeXcWZuz58HRipultAw\nG3u7XDrjsDXgQNe/4Ljwo4HuMIHrMA4GA1UdDwEB/wQEAwIHgDAMBgNVHRMBAf8E\nAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAfBgNVHSMEGDAWgBQL\nV8Mle4nas0fsRK5Am2uPqDP0EjCBigYIKgMEBQYHCAEEfnsiYXR0cnMiOnsiaGYu\nQWZmaWxpYXRpb24iOiJtYWlsYWJzLmNsaWVudHMiLCJoZi5FbnJvbGxtZW50SUQi\nOiIwYjg3OTcwNDMzYjIyNDk0ZmFmZjFjYzdhODE5ZTcxYmRkYzc4ODBjIiwiaGYu\nVHlwZSI6ImNsaWVudCJ9fTAKBggqhkjOPQQDAgNIADBFAiEAinj+oWyE/Ykw/nvA\ngyYHXztATLfxK/+dObVMLdjcyj4CIFkqUuqBf+EOc1H5SpD/yGJeNqi2qj5g703Y\nZyTCCiMR\n-----END CERTIFICATE-----\n"
        // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";
     
        const channelName = "kalp"
        const chainCodeName = "klp-f02611a93e-cc"
        for (let index = 0; index < linesArray.length; index++) {
          const walletID = linesArray[index];
          if (walletID == "") {
            continue;
          }
          var balance;
          try{balance = await evaluateTransaction(
            Network.Stagenet,
            enrollmentId,
            privateKeyString,
            cert,
            channelName,
            chainCodeName,
            "BalanceOf",
            [walletID]
          );
          console.log(`final response forevaluateTransaction :${balance}`);
        }catch(error){
          console.log(`error happenned while evaluating transaction`,error)
        }
          balance = parseInt(balance, 10);
     
          if (balance < 10000000000000000000) {
            try {
              const makeTransaction = await submitTransaction(
                Network.Stagenet,
                enrollmentId,
                privateKeyString,
                cert,
                channelName,
                chainCodeName,
                "Transfer",
                [walletID, "10000000000000000000000"]
              );
              const result = JSON.stringify(makeTransaction);
              console.log(`transaction data2: ${makeTransaction}`);
            } catch (error) {
              console.log(`error happenned while submitting transaction`,error)
            }
          }
        };
     
      };
      const handleClickKYC = async () => {
     
        // const privateKeyString = "-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgVc2oc5pW7mejdQlY\nchLukxn+KgxDV1bMehrKkXGt37ChRANCAATm5xxYD9r5pp9IXvd5OWDiKe++eH6k\n+P0+mkp0OKIQSfX4WClMeExQ8fF9rvG4nNe37QGJ0tA1/iySxWjfJfIw\n-----END PRIVATE KEY-----\n"
        // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE5uccWA/a+aafSF73eTlg4invvnh+\npPj9PppKdDiiEEn1+FgpTHhMUPHxfa7xuJzXt+0BidLQNf4sksVo3yXyMA==\n-----END PUBLIC KEY-----\n";
        // const enrollmentId = "78b8bb4998813f39a582c0a29be132f24a653832";
        // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDazCCAxGgAwIBAgIUZGvFgQwqM4glZ1u7Puo4eTnTMdEwCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MDQwMzA3NDgwMFowgboxCzAJBgNVBAYTAlVTMREwDwYD\nVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJFIExBQlMgTExDICAxMDA3IE4gT3Jh\nbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIgV2lsbWluZ3RvbiBVLlMgMTk4MDEx\nETAPBgNVBAoTCE1BSSBMYWJzMQ4wDAYDVQQLEwVhZG1pbjEjMCEGA1UEAwwaa2Fs\ncF9zdGFnZW5ldDEtc3VwZXItYWRtaW4wWTATBgcqhkjOPQIBBggqhkjOPQMBBwNC\nAATm5xxYD9r5pp9IXvd5OWDiKe++eH6k+P0+mkp0OKIQSfX4WClMeExQ8fF9rvG4\nnNe37QGJ0tA1/iySxWjfJfIwo4H0MIHxMA4GA1UdDwEB/wQEAwIHgDAMBgNVHRMB\nAf8EAjAAMB0GA1UdDgQWBBSnnyxRvy7HMHHluNJwuhfiTHC/DjAfBgNVHSMEGDAW\ngBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzAUBgNVHREEDTALgglsb2NhbGhvc3QwewYI\nKgMEBQYHCAEEb3siYXR0cnMiOnsiYWRtaW4iOiJ0cnVlIiwiaGYuQWZmaWxpYXRp\nb24iOiIiLCJoZi5FbnJvbGxtZW50SUQiOiJrYWxwX3N0YWdlbmV0MS1zdXBlci1h\nZG1pbiIsImhmLlR5cGUiOiJhZG1pbiJ9fTAKBggqhkjOPQQDAgNIADBFAiEAjrW9\nFNkmc06bd7rIi1N56OHnpeZCwoMB6pIoAEtyJyUCIDxYp7fB/KqoRCimOtIgsKtd\nmuMi4I/EeXuukHBuNWeB\n-----END CERTIFICATE-----\n";
          const privateKeyString = localStorage.getItem("privateKey");
          const publicKeyString = localStorage.getItem("publicKey");
          const cert = localStorage.getItem("cert");
          const enrollmentId = localStorage.getItem("enrollmentId");
   
          // const privateKeyString = "-----BEGIN PRIVATE KEY-----\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCDUjOSbZ1Gwo2cNro+z\ne8AjnlTxBzqeraYpAAcg3+7GTQ==\n-----END PRIVATE KEY-----"
          // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEQ3sc3rb04jQdgmabysd4jyjMRpd5FS/VasgTRm3fuw95RLQRb4OLltHYYWZ7lVTcs6oJe2xiKV1L+VrOjfjcPw==\n-----END PUBLIC KEY-----";
          // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDcDCCAxagAwIBAgIUNVDRCRrAwG/oW3xLKdK+k0eLqR0wCgYIKoZIzj0EAwIw\ngbcxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxHzAdBgNVBAMTFmthbHBjaGFpbnR3by1pbnQtYWRtaW4wHhcNMjMw\nNzE0MTUyNjAwWhcNMjYwMjA1MDc0NzAwWjCBwTELMAkGA1UEBhMCSU4xFjAUBgNV\nBAgTDVlvdXIgUHJvdmluY2UxFjAUBgNVBAcTDVlvdXIgTG9jYWxpdHkxGjAYBgNV\nBAoTEVlvdXIgT3JnYW5pemF0aW9uMTMwDAYDVQQLEwVhZG1pbjAOBgNVBAsTB2Ns\naWVudHMwEwYDVQQLEwxrYWxwY2hhaW50d28xMTAvBgNVBAMTKGU0MmJiODZhNTEy\nMGU3N2ZlNDc5ZjMzODdkMjU0MWExZWU2OTIyOTkwWTATBgcqhkjOPQIBBggqhkjO\nPQMBBwNCAARDexzetvTiNB2CZpvKx3iPKMxGl3kVL9VqyBNGbd+7D3lEtBFvg4uW\n0dhhZnuVVNyzqgl7bGIpXUv5Ws6N+Nw/o4HzMIHwMA4GA1UdDwEB/wQEAwIHgDAM\nBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBSzPwWMAECQTe4+yTirT33J1yQTZjAfBgNV\nHSMEGDAWgBR6/OGSO67mMKMm5BtBCqEq4JfDizCBjwYIKgMEBQYHCAEEgYJ7ImF0\ndHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscGNoYWludHdvLmNsaWVudHMiLCJo\nZi5FbnJvbGxtZW50SUQiOiJlNDJiYjg2YTUxMjBlNzdmZTQ3OWYzMzg3ZDI1NDFh\nMWVlNjkyMjk5IiwiaGYuVHlwZSI6ImFkbWluIn19MAoGCCqGSM49BAMCA0gAMEUC\nIQCMMhY7dKOC7lfBg17A9KN4BBRQ0XDzhc1nyN1hddxADwIgKifLKwsuTkM/G9sj\njdS4Y9o4f1yyzI5cOZP/C5sOI14=\n-----END CERTIFICATE-----";
          // const enrollmentId = "e42bb86a5120e77fe479f3387d2541a1ee692299";
      
        const channelName = "kalptwo";
        const chainCodeName = "kyc"
        const transactionName = "CreateKyc"
        // const transactionParams =[`{"docType":"kyc","userId":"${inputValue}","kycId":"${inputValue}","kycHash":"","isAbove18":true,"isAbove21":true,"isAbove60":false,"gender":"Male","kycProvider":"OneTrust","region":"APAC","country":"India"}`]
        const transactionParams =[`${inputValue}`,`${inputValue}`,""]
        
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
          console.log(`transaction data2: ${makeTransaction}`);
        } catch (error) {
          console.log(`error happenned while submitting transaction`,error)
        }
      };
  

      const handleTriggerWorkflow = async () => {
        const privateKeyString = localStorage.getItem("privateKey");
        const publicKeyString = localStorage.getItem("publicKey");
        const cert = localStorage.getItem("cert");
        const enrollmentId = localStorage.getItem("enrollmentId");
 
        const channelName = "kalp-loadnet";
        // const channelName = "kalptantra";
    

    
        const chainCodeName = inputValueWorkflow;
        const transactionName = "TriggerWorkflow";
        const transactionParams = [];
    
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
          console.log(`transaction data2: ${makeTransaction}`);
        } catch (error) {
          console.log(`error happenned while submitting transaction`,error)
        }
      };

      const testRPCCall = async () => {
        const contractAddress = "0xc15738e70e23f8545928f12a0c2a263812bf708f";
 
        const abi = [
            {
                "anonymous": false,
                "inputs": [
                    {
                        "indexed": false,
                        "internalType": "string",
                        "name": "message",
                        "type": "string"
                    },
                    {
                        "indexed": false,
                        "internalType": "string",
                        "name": "yaml",
                        "type": "string"
                    }
                ],
                "name": "WorkflowDeployed",
                "type": "event"
            },
            {
                "anonymous": false,
                "inputs": [
                    {
                        "indexed": false,
                        "internalType": "string",
                        "name": "message",
                        "type": "string"
                    },
                    {
                        "indexed": false,
                        "internalType": "string",
                        "name": "yaml",
                        "type": "string"
                    }
                ],
                "name": "WorkflowSaved",
                "type": "event"
            },
            {
                "anonymous": false,
                "inputs": [
                    {
                        "indexed": false,
                        "internalType": "string",
                        "name": "message",
                        "type": "string"
                    },
                    {
                        "indexed": false,
                        "internalType": "address",
                        "name": "chaincodeAddress",
                        "type": "address"
                    }
                ],
                "name": "WorkflowTriggered",
                "type": "event"
            },
            {
                "inputs": [
                    {
                        "internalType": "string",
                        "name": "yaml",
                        "type": "string"
                    }
                ],
                "name": "deployWorkflow",
                "outputs": [],
                "stateMutability": "nonpayable",
                "type": "function"
            },
            {
                "inputs": [
                    {
                        "internalType": "string",
                        "name": "yaml",
                        "type": "string"
                    }
                ],
                "name": "saveWorkflow",
                "outputs": [],
                "stateMutability": "nonpayable",
                "type": "function"
            },
            {
                "inputs": [
                    {
                        "internalType": "address",
                        "name": "chaincodeAddress",
                        "type": "address"
                    }
                ],
                "name": "triggerWorkflow",
                "outputs": [],
                "stateMutability": "nonpayable",
                "type": "function"
            }
        ]
        const args = [`Name: 1min-1min-mudit-81
Trigger:
  TriggerSourceContract: NA
  TriggerChainID: NA
  TriggerEventName: NA
  TriggerEventFilter: NA
  TriggerSourceContractABI: NA
  RecurringSourceContract: NA
  RecurringChainID: NA
  RecurringEventName: NA
  RecurringEventFilter: NA
  RecurringSourceContractABI: NA
  RepeatEvery: 1m
  ExecuteAfter: immediate
  ExpiresIn: 1781796603
  Meta: NA
  ActionStatusNotificationPOSTURL: https://workflow-notification-test.kalp.network/push_notification
  ActionStatusNotificationAPIKey: NA
Actions:
  - Name: push_notification
    Type: post
    APIEndpoint: https://workflow-notification-test.kalp.network/push_notification
    APIPayload:
      msg: push noti
      wf: 10min-10min-mudit-1
    TargetContract: NA
    TargetFunction: NA
    TargetParams:
      NA
    ChainID: NA
    EncodedABI: NA
    Bytecode: NA
    Metadata: NA
    RetriesUntilSuccess: 5
Execution:
  Mode: parallel`];
        const iface = new ethers.Interface(abi);
 
        const data = iface.encodeFunctionData("deployWorkflow", args);
 
        await callContract(contractAddress, data);
    }
 
    async function callContract(contractAddress, data) {
        const signer = await getSigner();
 
        const tx = await signer.sendTransaction({
            to: contractAddress,
            data: data, // encoded above
            // gasLimit: 200000n // optional: adjust depending on function
        });
 
        console.log("Tx sent:", tx.hash);
 
        const receipt = await tx.wait();
        console.log("Tx confirmed:", receipt.transactionHash);
    }
    
    async function getSigner() {
        if (!window.ethereum) {
            throw new Error("MetaMask not installed!");
        }
 
        // Request wallet connection
        await window.ethereum.request({ method: "eth_requestAccounts" });
 
        const provider = new ethers.BrowserProvider(window.ethereum); // ethers v6
        return await provider.getSigner();
    }

  const handleClick = async () => {
    // const privateKeyString = localStorage.getItem("privateKey");
    // const publicKeyString = localStorage.getItem("publicKey");
    // const cert = localStorage.getItem("cert");
    // const enrollmentId = localStorage.getItem("enrollmentId");

    //Kalp Foundation for integration mainnet
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDYjCCAwigAwIBAgIUSfdFAV8uKF9s8Qe2E3ur4blEBhgwCgYIKoZIzj0EAwIw\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxGjAYBgNVBAMTEW1haWxhYnMtaW50LWFkbWluMB4XDTI0MDUyNzEy\nMDcwMFoXDTI1MTExMzA3NTEwMFowgb0xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\nb3VyIE9yZ2FuaXphdGlvbjEvMA0GA1UECxMGY2xpZW50MA4GA1UECxMHY2xpZW50\nczAOBgNVBAsTB21haWxhYnMxMTAvBgNVBAMTKDBiODc5NzA0MzNiMjI0OTRmYWZm\nMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAAQB\nmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeXcWZuz58HRipultAw\nG3u7XDrjsDXgQNe/4Ljwo4HuMIHrMA4GA1UdDwEB/wQEAwIHgDAMBgNVHRMBAf8E\nAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAfBgNVHSMEGDAWgBQP\nomAYvecJRvp4yFWVdUYay/PaaTCBigYIKgMEBQYHCAEEfnsiYXR0cnMiOnsiaGYu\nQWZmaWxpYXRpb24iOiJtYWlsYWJzLmNsaWVudHMiLCJoZi5FbnJvbGxtZW50SUQi\nOiIwYjg3OTcwNDMzYjIyNDk0ZmFmZjFjYzdhODE5ZTcxYmRkYzc4ODBjIiwiaGYu\nVHlwZSI6ImNsaWVudCJ9fTAKBggqhkjOPQQDAgNIADBFAiEAwx1w30W0qMhjXuvH\nuNAvhm3R4mTlnk0UwyrhsfnQzD8CIDK4r98jmD84ZyiOc2O0dpqrcRnCgXCOu/pZ\nPd7nPdO9\n-----END CERTIFICATE-----\n";
 
 
    // Kalp Foundation
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgVc2oc5pW7mejdQlY\nchLukxn+KgxDV1bMehrKkXGt37ChRANCAATm5xxYD9r5pp9IXvd5OWDiKe++eH6k\n+P0+mkp0OKIQSfX4WClMeExQ8fF9rvG4nNe37QGJ0tA1/iySxWjfJfIw\n-----END PRIVATE KEY-----\n"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE5uccWA/a+aafSF73eTlg4invvnh+\npPj9PppKdDiiEEn1+FgpTHhMUPHxfa7xuJzXt+0BidLQNf4sksVo3yXyMA==\n-----END PUBLIC KEY-----\n";
    // const enrollmentId = "78b8bb4998813f39a582c0a29be132f24a653832";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDazCCAxGgAwIBAgIUZGvFgQwqM4glZ1u7Puo4eTnTMdEwCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MDQwMzA3NDgwMFowgboxCzAJBgNVBAYTAlVTMREwDwYD\nVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJFIExBQlMgTExDICAxMDA3IE4gT3Jh\nbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIgV2lsbWluZ3RvbiBVLlMgMTk4MDEx\nETAPBgNVBAoTCE1BSSBMYWJzMQ4wDAYDVQQLEwVhZG1pbjEjMCEGA1UEAwwaa2Fs\ncF9zdGFnZW5ldDEtc3VwZXItYWRtaW4wWTATBgcqhkjOPQIBBggqhkjOPQMBBwNC\nAATm5xxYD9r5pp9IXvd5OWDiKe++eH6k+P0+mkp0OKIQSfX4WClMeExQ8fF9rvG4\nnNe37QGJ0tA1/iySxWjfJfIwo4H0MIHxMA4GA1UdDwEB/wQEAwIHgDAMBgNVHRMB\nAf8EAjAAMB0GA1UdDgQWBBSnnyxRvy7HMHHluNJwuhfiTHC/DjAfBgNVHSMEGDAW\ngBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzAUBgNVHREEDTALgglsb2NhbGhvc3QwewYI\nKgMEBQYHCAEEb3siYXR0cnMiOnsiYWRtaW4iOiJ0cnVlIiwiaGYuQWZmaWxpYXRp\nb24iOiIiLCJoZi5FbnJvbGxtZW50SUQiOiJrYWxwX3N0YWdlbmV0MS1zdXBlci1h\nZG1pbiIsImhmLlR5cGUiOiJhZG1pbiJ9fTAKBggqhkjOPQQDAgNIADBFAiEAjrW9\nFNkmc06bd7rIi1N56OHnpeZCwoMB6pIoAEtyJyUCIDxYp7fB/KqoRCimOtIgsKtd\nmuMi4I/EeXuukHBuNWeB\n-----END CERTIFICATE-----\n";
 
 
    //KALP GATEWAY ADMIN
    // const publicKeyString  = "-----BEGIN PUBLIC KEY-----\r\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEShoCN2MsPdzILs3X3U1pvKvSpB0zo75zjWpm1TZto28\/77nFklv0WYQ614TQlRv\/im2j5ngd+EwUTQCKIaNE6A==\r\n-----END PUBLIC KEY-----"
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCAsxFJ6Q+aX5+3CR4co\r\n7IZHBWbF3HFbSWN7iwf4caop2g==\r\n-----END PRIVATE KEY-----";
    // const enrollmentId = "e39d634dd2cfd8675a1b3a87b3d66f525b18c603";
    // const cert =  "-----BEGIN CERTIFICATE-----\r\nMIIDdDCCAxugAwIBAgIUCYt7g6EolTCsVaL4UMjWJAogdcMwCgYIKoZIzj0EAwIw\r\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\r\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\r\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\r\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\r\nMDQwMzA3NDIwMFoXDTI1MTAxMzE2MTQwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\r\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\r\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\r\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKGUzOWQ2MzRk\r\nZDJjZmQ4Njc1YTFiM2E4N2IzZDY2ZjUyNWIxOGM2MDMwWTATBgcqhkjOPQIBBggq\r\nhkjOPQMBBwNCAARKGgI3Yyw93MguzdfdTWm8q9KkHTOjvnONambVNm2jbz\/vucWS\r\nW\/RZhDrXhNCVG\/+KbaPmeB34TBRNAIoho0Too4H1MIHyMA4GA1UdDwEB\/wQEAwIH\r\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBSRY3RxdL1bFk2Aixtrg0FjLdHufDAf\r\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\r\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\r\nIiwiaGYuRW5yb2xsbWVudElEIjoiZTM5ZDYzNGRkMmNmZDg2NzVhMWIzYTg3YjNk\r\nNjZmNTI1YjE4YzYwMyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\r\nRwAwRAIgUVQcTkCvrqz00CCsxcZx0xgsrxMuWEC3hlWzTEXpTSUCIFg52KAfHnmr\r\n+\/6ZpX4+ltQJCcnJDItVIvQrXufAqdMl\r\n-----END CERTIFICATE-----";
 
    //KALP FAUCET
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCNZS6UGnkjh3Kd+\/we\r\nTXEY2yR8acqvGMt8WWhcMmLm\/w==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\r\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEypzWRkWzCxGX4Zz8mKdm9v3V+GL2YhY0JVpi+nqR4\/Mif4Lqy6F8saASOdhaxvI422bDX9xRm\/Yo9jyxHA7u1w==\r\n-----END PUBLIC KEY-----";
    // const enrollmentId = "3be105a8d48e99fdba89366b3e2af4134f198a2d";
    // const cert =  "-----BEGIN CERTIFICATE-----\r\nMIIDdTCCAxugAwIBAgIUekafUOu9uO9gOxdsltk1zYcyOzcwCgYIKoZIzj0EAwIw\r\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\r\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\r\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\r\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\r\nMDQwMzA3NDIwMFoXDTI1MTAxMjAyMjgwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\r\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\r\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\r\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDNiZTEwNWE4\r\nZDQ4ZTk5ZmRiYTg5MzY2YjNlMmFmNDEzNGYxOThhMmQwWTATBgcqhkjOPQIBBggq\r\nhkjOPQMBBwNCAATKnNZGRbMLEZfhnPyYp2b2\/dX4YvZiFjQlWmL6epHj8yJ\/gurL\r\noXyxoBI52FrG8jjbZsNf3FGb9ij2PLEcDu7Xo4H1MIHyMA4GA1UdDwEB\/wQEAwIH\r\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBTm2zP+dYLTmh7HS5XWF1P9eID8CDAf\r\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\r\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\r\nIiwiaGYuRW5yb2xsbWVudElEIjoiM2JlMTA1YThkNDhlOTlmZGJhODkzNjZiM2Uy\r\nYWY0MTM0ZjE5OGEyZCIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\r\nSAAwRQIhAJIaLNTBLMID6MAsApGTesX+p3b6GGel5MLRabpZqfc+AiAv998OM9Kb\r\nG1ASWVKTxDNxdaTEaETEkxGosaiaos0G\/A==\r\n-----END CERTIFICATE-----";
    
 
    // KALP GATEWAY ADMIN
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCDCrEuALxhO92zPYgFw\nxiv2/+ilPfFbpos6Sqzi60gl4Q==\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEKMIAcV6F3oHj21WQhQuk+T2TVGdfjarIjdMedScLxtsOBILwLul+YPAbimFwVJOpWNl3OAxF4th8fcaqagL2Ww==\n-----END PUBLIC KEY-----";
    // const enrollmentId = "88016ab3510adc3905d858e08d3c08d8a78041bd";
    // const cert =  "-----BEGIN CERTIFICATE-----\r\nMIIDdTCCAxugAwIBAgIUAP8cfLrqVgqOCK53jI7Qd3IYqqQwCgYIKoZIzj0EAwIw\r\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\r\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\r\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\r\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\r\nMDQwMzA3NDIwMFoXDTI1MTAyMzA3MjkwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\r\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\r\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\r\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDg4MDE2YWIz\r\nNTEwYWRjMzkwNWQ4NThlMDhkM2MwOGQ4YTc4MDQxYmQwWTATBgcqhkjOPQIBBggq\r\nhkjOPQMBBwNCAAQowgBxXoXegePbVZCFC6T5PZNUZ1+NqsiN0x51JwvG2w4EgvAu\r\n6X5g8BuKYXBUk6lY2Xc4DEXi2Hx9xqpqAvZbo4H1MIHyMA4GA1UdDwEB\/wQEAwIH\r\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBQk0gCs6hmX+AnA58IT1K+3kNVBHjAf\r\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\r\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\r\nIiwiaGYuRW5yb2xsbWVudElEIjoiODgwMTZhYjM1MTBhZGMzOTA1ZDg1OGUwOGQz\r\nYzA4ZDhhNzgwNDFiZCIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\r\nSAAwRQIhAMAohyYgmrmNohTnOikwliAbfJFGZzbovGehn4tz3Mh0AiBUDuhcVkf9\r\nEXyYVK0kclT4mmJ9iDa9Y3xGTqeKIW0jDQ==\r\n-----END CERTIFICATE-----";
    
 
    // BRIDGE ADMIN
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCA6Nf1kiSi9QZ9dWXfI\r\ncSw6ISdmpqT37vPoyTC1JNAVYg==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\r\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAESDeKCb++590re0g9yhLjLxw7XoD3xbmjcHafeU9cnry9KwUkaxhUVEYPtRClMb7A9AvHrRS4fhImcg0M7n08TA==\r\n-----END PUBLIC KEY-----";
    // const enrollmentId = "7aaf07011bf81043918b214b3b592ed067dd6f21";
    // const cert =  "-----BEGIN CERTIFICATE-----\r\nMIIDdTCCAxugAwIBAgIUKbc9bXEPs1KMgdAVd6UYs3CWwlkwCgYIKoZIzj0EAwIw\r\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\r\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\r\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\r\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\r\nMDQwMzA3NDIwMFoXDTI1MTAxMTE2NDcwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\r\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\r\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\r\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDdhYWYwNzAx\r\nMWJmODEwNDM5MThiMjE0YjNiNTkyZWQwNjdkZDZmMjEwWTATBgcqhkjOPQIBBggq\r\nhkjOPQMBBwNCAARIN4oJv77n3St7SD3KEuMvHDtegPfFuaNwdp95T1yevL0rBSRr\r\nGFRURg+1EKUxvsD0C8etFLh+EiZyDQzufTxMo4H1MIHyMA4GA1UdDwEB\/wQEAwIH\r\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBRBL3klrNCEvl6WiR6aZGzpZPq50jAf\r\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\r\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\r\nIiwiaGYuRW5yb2xsbWVudElEIjoiN2FhZjA3MDExYmY4MTA0MzkxOGIyMTRiM2I1\r\nOTJlZDA2N2RkNmYyMSIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\r\nSAAwRQIhAIQNIAMp+7iQuxF+QfwF3Qq17u\/GJ0UbI8NwA1r3h4VZAiBVxIcsIcsy\r\nmV2QiW2MP\/QLagMIb0+GjVPQMLEAZpbOAw==\r\n-----END CERTIFICATE-----";
    
    // GAS FEE ADMIN
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCuC\/sFPDMS1MPvrAOc\r\nTd6Nl8prI\/TSV7Qz2wGQvc5g5w==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\r\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEoEqjAas2fvhsGwp+r3Oe3HLf1phjMERicGhSwF4HQoDRKu8ntm5XBZo8VFk8MpLKAy1\/9icqL0q6SyxMCC1O5g==\r\n-----END PUBLIC KEY-----";
    // const enrollmentId = "a507762a6338ec90301c608c9de74895ef78402d";
    // const cert =  "-----BEGIN CERTIFICATE-----\r\nMIIDdTCCAxugAwIBAgIUMyFCW1ps7GVlefKV4pcAYOY3AIAwCgYIKoZIzj0EAwIw\r\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\r\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\r\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\r\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\r\nMDQwMzA3NDIwMFoXDTI1MTAxMjAyMDcwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\r\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\r\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\r\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKGE1MDc3NjJh\r\nNjMzOGVjOTAzMDFjNjA4YzlkZTc0ODk1ZWY3ODQwMmQwWTATBgcqhkjOPQIBBggq\r\nhkjOPQMBBwNCAASgSqMBqzZ++GwbCn6vc57cct\/WmGMwRGJwaFLAXgdCgNEq7ye2\r\nblcFmjxUWTwyksoDLX\/2JyovSrpLLEwILU7mo4H1MIHyMA4GA1UdDwEB\/wQEAwIH\r\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBTfl4AOdcEAMicGGG9YcZDTneOMjDAf\r\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\r\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\r\nIiwiaGYuRW5yb2xsbWVudElEIjoiYTUwNzc2MmE2MzM4ZWM5MDMwMWM2MDhjOWRl\r\nNzQ4OTVlZjc4NDAyZCIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\r\nSAAwRQIhANefG6ae3LjALf8EnuOeKKTZupJnIdOenOc4Gghyk5j4AiB0tFAnToIB\r\nvBOBPQyyyjn2b9x2CtJr9lpx3zkxutXLDw==\r\n-----END CERTIFICATE-----";
    
    // const channelName = "kalp";
    // const chainCodeName = "koot"
    // const transactionName = "InitializeWallet"
    // const transactionParams =["Assetgaurav50951212121212121212121"]
    
    // const channelName = "intmainnet";
    // const channelName = "kalp-loadnet";
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\n-----END PUBLIC KEY-----";
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDYDCCAwagAwIBAgIUEJCcj0aOJUXKLtOi6XbjRQms0pQwCgYIKoZIzj0EAwIw\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxGjAYBgNVBAMTEWxvYWRuZXQtaW50LWFkbWluMB4XDTI1MDMyMTEx\nNTQwMFoXDTI2MDMyNDExNTQwMFowgbwxCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\nb3VyIE9yZ2FuaXphdGlvbjEuMAwGA1UECxMFYWRtaW4wDgYDVQQLEwdjbGllbnRz\nMA4GA1UECxMHbG9hZG5ldDExMC8GA1UEAxMoMGI4Nzk3MDQzM2IyMjQ5NGZhZmYx\nY2M3YTgxOWU3MWJkZGM3ODgwYzBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABAGY\nvufqrpTwK9FyfEqQfQzWIWIGqitbdBsB+xmrgfq9QohpV5dxZm7PnwdGKm6W0DAb\ne7tcOuOwNeBA17/guPCjge0wgeowDgYDVR0PAQH/BAQDAgeAMAwGA1UdEwEB/wQC\nMAAwHQYDVR0OBBYEFAPHx9w+8ivIDTXLgfBs3rAy95n6MB8GA1UdIwQYMBaAFD2t\nBYv5SxrtBCRbFk19bTllee7eMIGJBggqAwQFBgcIAQR9eyJhdHRycyI6eyJoZi5B\nZmZpbGlhdGlvbiI6ImxvYWRuZXQuY2xpZW50cyIsImhmLkVucm9sbG1lbnRJRCI6\nIjBiODc5NzA0MzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMiLCJoZi5U\neXBlIjoiYWRtaW4ifX0wCgYIKoZIzj0EAwIDSAAwRQIhANJm5dOULGjxoPJxkoJO\nRGxYr5c2JlGAtk9n6W5j3fSCAiAlc1hMQP/gRW/ncoZm4qFTBgGpRr4Bb08Kdu7q\nsYr6NQ==\n-----END CERTIFICATE-----\n";
    // const channelName = "kalptwo"
    // const chainCodeName = "myipr";
    // const transactionName = "CreateNIU";
    // const assetValue = "Assetgaurav5091";
    // const transactionParams = [
    //   '{"id":"' +
    //     assetValue +
    //     '","docType":"ASSET-MYIPR","name":"People$1111111111 1111111111111111111111111111","type":"Real Estate","desc":"Real 1111111","status":"COMPLETED","assetDigest":"' +
    //     assetValue +
    //     '","uri":"12345678914","account":["' +
    //     enrollmentId +
    //     '"],"location":"Dubai","address":"Jabelali"}',
    // ];
 
    // const channelName = "intmainnet";
    // const chainCodeName = "newcc";
    // const transactionName = "mint";
    // const transactionParams = [
    //   "1000000000000000"
    // ];

    // new testnet foundation
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\n-----END PUBLIC KEY-----";
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";
    // const cert =  "-----BEGIN CERTIFICATE-----\r\nMIIDXzCCAwagAwIBAgIUEdyG5n04NiIN5Ivz8P0W7bed3T0wCgYIKoZIzj0EAwIw\r\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\r\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\r\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\r\nEwZjbGllbnQxGjAYBgNVBAMTEW1haWxhYnMtaW50LWFkbWluMB4XDTI1MDUwODEz\r\nMDgwMFoXDTI2MDUxNDEzMzQwMFowgbwxCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\r\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\r\nb3VyIE9yZ2FuaXphdGlvbjEuMAwGA1UECxMFYWRtaW4wDgYDVQQLEwdjbGllbnRz\r\nMA4GA1UECxMHbWFpbGFiczExMC8GA1UEAxMoMGI4Nzk3MDQzM2IyMjQ5NGZhZmYx\r\nY2M3YTgxOWU3MWJkZGM3ODgwYzBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABAGY\r\nvufqrpTwK9FyfEqQfQzWIWIGqitbdBsB+xmrgfq9QohpV5dxZm7PnwdGKm6W0DAb\r\ne7tcOuOwNeBA17\/guPCjge0wgeowDgYDVR0PAQH\/BAQDAgeAMAwGA1UdEwEB\/wQC\r\nMAAwHQYDVR0OBBYEFAPHx9w+8ivIDTXLgfBs3rAy95n6MB8GA1UdIwQYMBaAFOkE\r\nlijqYLEag\/4hKKdcz4UKagfaMIGJBggqAwQFBgcIAQR9eyJhdHRycyI6eyJoZi5B\r\nZmZpbGlhdGlvbiI6Im1haWxhYnMuY2xpZW50cyIsImhmLkVucm9sbG1lbnRJRCI6\r\nIjBiODc5NzA0MzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMiLCJoZi5U\r\neXBlIjoiYWRtaW4ifX0wCgYIKoZIzj0EAwIDRwAwRAIgc86Y7yhrgNXTeugZ72xb\r\nQNZt0ygAc8PmHDXXWN4slWACIBK7vV2e2fQWoEx48EY2RrxAFOIJLER\/drIEnBJ5\r\nOwGr\r\n-----END CERTIFICATE-----\r\n";
 
    // new testnet gateway admin
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCC8YKUWOOijd/K5Gqcr\nwA4xDUHlg1niw4AuyoKkfM6dLw==\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEiGmenVSx32wUyvG3A+dpDupelrosb3e2qSHjiauf5VzbeTx23i9B1POyOdlPXymI/MnspCWYk4vyQhj2OI8OkQ==\n-----END PUBLIC KEY-----";
    // const cert =  "-----BEGIN CERTIFICATE-----\r\nMIIDXzCCAwagAwIBAgIUFENuO04EBvoB+gKz0iq9r1Gf++QwCgYIKoZIzj0EAwIw\r\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\r\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\r\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\r\nEwZjbGllbnQxGjAYBgNVBAMTEW1haWxhYnMtaW50LWFkbWluMB4XDTI1MDUwODEz\r\nMDgwMFoXDTI2MDUxNDEzMzgwMFowgbwxCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\r\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\r\nb3VyIE9yZ2FuaXphdGlvbjEuMAwGA1UECxMFYWRtaW4wDgYDVQQLEwdjbGllbnRz\r\nMA4GA1UECxMHbWFpbGFiczExMC8GA1UEAxMoNjdjMzBmY2IyMjMxODJmZWYxYzQ3\r\nMWEyNjUyN2JmYzRjNTBkMDkzYzBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABIhp\r\nnp1Usd9sFMrxtwPnaQ7qXpa6LG93tqkh44mrn+Vc23k8dt4vQdTzsjnZT18piPzJ\r\n7KQlmJOL8kIY9jiPDpGjge0wgeowDgYDVR0PAQH\/BAQDAgeAMAwGA1UdEwEB\/wQC\r\nMAAwHQYDVR0OBBYEFPtk4bUeGDmoFk9rGfaxxUujFN+MMB8GA1UdIwQYMBaAFOkE\r\nlijqYLEag\/4hKKdcz4UKagfaMIGJBggqAwQFBgcIAQR9eyJhdHRycyI6eyJoZi5B\r\nZmZpbGlhdGlvbiI6Im1haWxhYnMuY2xpZW50cyIsImhmLkVucm9sbG1lbnRJRCI6\r\nIjY3YzMwZmNiMjIzMTgyZmVmMWM0NzFhMjY1MjdiZmM0YzUwZDA5M2MiLCJoZi5U\r\neXBlIjoiYWRtaW4ifX0wCgYIKoZIzj0EAwIDRwAwRAIgKRB0llVGZoQ89GZbgagO\r\ntYv5sCUiGZ\/cKAAfG6N+QPQCIHeffmpefpboajp2iUJetEdaNo6yhzPOgTQEnDZK\r\n5nu+\r\n-----END CERTIFICATE-----\r\n";
    // const enrollmentId = "67c30fcb223182fef1c471a26527bfc4c50d093c";
 
    // new testnet gasfees admin
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCBHMEQa6X72tWnFgxYC\r\nRHLVfKK3xsiEYn6Ks5J0uc1BnA==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\r\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEbgrNjO8cHr3kdQ5wTpPgMkl70HvNJe9vzEtZwHKNuAjsYWYPWXa+dz+2ZNTed8Q7wk0dXn7nDv\/EKQT1lBvD+w==\r\n-----END PUBLIC KEY-----";
    // const cert =  "-----BEGIN CERTIFICATE-----\r\nMIIDXzCCAwagAwIBAgIUYZOma\/ravejaTC032+bI1+uIsVMwCgYIKoZIzj0EAwIw\r\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\r\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\r\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\r\nEwZjbGllbnQxGjAYBgNVBAMTEW1haWxhYnMtaW50LWFkbWluMB4XDTI1MDUwODEz\r\nMDgwMFoXDTI2MDUxNDEzNDEwMFowgbwxCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\r\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\r\nb3VyIE9yZ2FuaXphdGlvbjEuMAwGA1UECxMFYWRtaW4wDgYDVQQLEwdjbGllbnRz\r\nMA4GA1UECxMHbWFpbGFiczExMC8GA1UEAxMoZmIyMzA1YTIzNzNmZDlmYTViNWJm\r\nNWFjYzZmZGJmMjJlY2JkZTkzMDBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABG4K\r\nzYzvHB695HUOcE6T4DJJe9B7zSXvb8xLWcByjbgI7GFmD1l2vnc\/tmTU3nfEO8JN\r\nHV5+5w7\/xCkE9ZQbw\/ujge0wgeowDgYDVR0PAQH\/BAQDAgeAMAwGA1UdEwEB\/wQC\r\nMAAwHQYDVR0OBBYEFHuwxzNyOFsRNnFqhhBrCG27BzB9MB8GA1UdIwQYMBaAFOkE\r\nlijqYLEag\/4hKKdcz4UKagfaMIGJBggqAwQFBgcIAQR9eyJhdHRycyI6eyJoZi5B\r\nZmZpbGlhdGlvbiI6Im1haWxhYnMuY2xpZW50cyIsImhmLkVucm9sbG1lbnRJRCI6\r\nImZiMjMwNWEyMzczZmQ5ZmE1YjViZjVhY2M2ZmRiZjIyZWNiZGU5MzAiLCJoZi5U\r\neXBlIjoiYWRtaW4ifX0wCgYIKoZIzj0EAwIDRwAwRAIgXZNu9Hrg7zKAnyUYNg6J\r\nt\/rQ2aYVOJ1oT4cFReaenRICIEwEf0sIUa2hgK6gC3KSGF8ktcVZlApBoqdEFgS5\r\nbJOC\r\n-----END CERTIFICATE-----\r\n";
    // const enrollmentId = "fb2305a2373fd9fa5b5bf5acc6fdbf22ecbde930";
 
    // new testnet bridge admin
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCA6Nf1kiSi9QZ9dWXfI\r\ncSw6ISdmpqT37vPoyTC1JNAVYg==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\r\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAESDeKCb++590re0g9yhLjLxw7XoD3xbmjcHafeU9cnry9KwUkaxhUVEYPtRClMb7A9AvHrRS4fhImcg0M7n08TA==\r\n-----END PUBLIC KEY-----";
    // const enrollmentId = "7aaf07011bf81043918b214b3b592ed067dd6f21";
    // const cert =  "-----BEGIN CERTIFICATE-----\r\nMIIDYTCCAwigAwIBAgIUD4l4IijLQD82K3jF9GivGqJ5Km0wCgYIKoZIzj0EAwIw\r\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\r\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\r\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\r\nEwZjbGllbnQxGjAYBgNVBAMTEW1haWxhYnMtaW50LWFkbWluMB4XDTI1MDUwODEz\r\nMDgwMFoXDTI2MDUxNTA4MzIwMFowgb0xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\r\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\r\nb3VyIE9yZ2FuaXphdGlvbjEvMA0GA1UECxMGY2xpZW50MA4GA1UECxMHY2xpZW50\r\nczAOBgNVBAsTB21haWxhYnMxMTAvBgNVBAMTKDdhYWYwNzAxMWJmODEwNDM5MThi\r\nMjE0YjNiNTkyZWQwNjdkZDZmMjEwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAARI\r\nN4oJv77n3St7SD3KEuMvHDtegPfFuaNwdp95T1yevL0rBSRrGFRURg+1EKUxvsD0\r\nC8etFLh+EiZyDQzufTxMo4HuMIHrMA4GA1UdDwEB\/wQEAwIHgDAMBgNVHRMBAf8E\r\nAjAAMB0GA1UdDgQWBBRBL3klrNCEvl6WiR6aZGzpZPq50jAfBgNVHSMEGDAWgBTp\r\nBJYo6mCxGoP+ISinXM+FCmoH2jCBigYIKgMEBQYHCAEEfnsiYXR0cnMiOnsiaGYu\r\nQWZmaWxpYXRpb24iOiJtYWlsYWJzLmNsaWVudHMiLCJoZi5FbnJvbGxtZW50SUQi\r\nOiI3YWFmMDcwMTFiZjgxMDQzOTE4YjIxNGIzYjU5MmVkMDY3ZGQ2ZjIxIiwiaGYu\r\nVHlwZSI6ImNsaWVudCJ9fTAKBggqhkjOPQQDAgNHADBEAiB3tv5NQffrFECBFgWM\r\n\/ZgBTSSTzB9s6L3m1xT41wBS0AIgJI7qnW4ulbSdlOfm5IsEyT1RpcX5Pf59F8K9\r\n\/jJgJG4=\r\n-----END CERTIFICATE-----";
 
 
    // new testnet faucet admin
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCDCrEuALxhO92zPYgFw\nxiv2/+ilPfFbpos6Sqzi60gl4Q==\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEKMIAcV6F3oHj21WQhQuk+T2TVGdfjarIjdMedScLxtsOBILwLul+YPAbimFwVJOpWNl3OAxF4th8fcaqagL2Ww==\n-----END PUBLIC KEY-----";
    // const enrollmentId = "88016ab3510adc3905d858e08d3c08d8a78041bd";
    // const cert =  "-----BEGIN CERTIFICATE-----\r\nMIIDYDCCAwagAwIBAgIUajSj5VMH0v+s7vReKz39ZoqSvFcwCgYIKoZIzj0EAwIw\r\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\r\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\r\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\r\nEwZjbGllbnQxGjAYBgNVBAMTEW1haWxhYnMtaW50LWFkbWluMB4XDTI1MDUwODEz\r\nMDgwMFoXDTI2MDUxNDE0MDEwMFowgbwxCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\r\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\r\nb3VyIE9yZ2FuaXphdGlvbjEuMAwGA1UECxMFYWRtaW4wDgYDVQQLEwdjbGllbnRz\r\nMA4GA1UECxMHbWFpbGFiczExMC8GA1UEAxMoODgwMTZhYjM1MTBhZGMzOTA1ZDg1\r\nOGUwOGQzYzA4ZDhhNzgwNDFiZDBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABCjC\r\nAHFehd6B49tVkIULpPk9k1RnX42qyI3THnUnC8bbDgSC8C7pfmDwG4phcFSTqVjZ\r\ndzgMReLYfH3GqmoC9lujge0wgeowDgYDVR0PAQH\/BAQDAgeAMAwGA1UdEwEB\/wQC\r\nMAAwHQYDVR0OBBYEFCTSAKzqGZf4CcDnwhPUr7eQ1UEeMB8GA1UdIwQYMBaAFOkE\r\nlijqYLEag\/4hKKdcz4UKagfaMIGJBggqAwQFBgcIAQR9eyJhdHRycyI6eyJoZi5B\r\nZmZpbGlhdGlvbiI6Im1haWxhYnMuY2xpZW50cyIsImhmLkVucm9sbG1lbnRJRCI6\r\nIjg4MDE2YWIzNTEwYWRjMzkwNWQ4NThlMDhkM2MwOGQ4YTc4MDQxYmQiLCJoZi5U\r\neXBlIjoiYWRtaW4ifX0wCgYIKoZIzj0EAwIDSAAwRQIhAMNR3VY2RL1HHZJsizsm\r\nSHxudSdCC2RhUr0K5KUMW43uAiBONP1JQfzFWytLex1GEVBv3woXTlBmIq+uhock\r\nH4QxvQ==\r\n-----END CERTIFICATE-----\r\n";

    // loadnet foundation
    const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\n-----END PUBLIC KEY-----";
    const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";
    const cert =  "-----BEGIN CERTIFICATE-----\nMIIDYDCCAwagAwIBAgIUEJCcj0aOJUXKLtOi6XbjRQms0pQwCgYIKoZIzj0EAwIw\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxGjAYBgNVBAMTEWxvYWRuZXQtaW50LWFkbWluMB4XDTI1MDMyMTEx\nNTQwMFoXDTI2MDMyNDExNTQwMFowgbwxCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\nb3VyIE9yZ2FuaXphdGlvbjEuMAwGA1UECxMFYWRtaW4wDgYDVQQLEwdjbGllbnRz\nMA4GA1UECxMHbG9hZG5ldDExMC8GA1UEAxMoMGI4Nzk3MDQzM2IyMjQ5NGZhZmYx\nY2M3YTgxOWU3MWJkZGM3ODgwYzBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABAGY\nvufqrpTwK9FyfEqQfQzWIWIGqitbdBsB+xmrgfq9QohpV5dxZm7PnwdGKm6W0DAb\ne7tcOuOwNeBA17/guPCjge0wgeowDgYDVR0PAQH/BAQDAgeAMAwGA1UdEwEB/wQC\nMAAwHQYDVR0OBBYEFAPHx9w+8ivIDTXLgfBs3rAy95n6MB8GA1UdIwQYMBaAFD2t\nBYv5SxrtBCRbFk19bTllee7eMIGJBggqAwQFBgcIAQR9eyJhdHRycyI6eyJoZi5B\nZmZpbGlhdGlvbiI6ImxvYWRuZXQuY2xpZW50cyIsImhmLkVucm9sbG1lbnRJRCI6\nIjBiODc5NzA0MzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMiLCJoZi5U\neXBlIjoiYWRtaW4ifX0wCgYIKoZIzj0EAwIDSAAwRQIhANJm5dOULGjxoPJxkoJO\nRGxYr5c2JlGAtk9n6W5j3fSCAiAlc1hMQP/gRW/ncoZm4qFTBgGpRr4Bb08Kdu7q\nsYr6NQ==\n-----END CERTIFICATE-----\n";

    const chainCodeName = "klp-f02611a93e-cc";

    // const channelName = "kalptantra"
    const channelName  = "kalp-loadnet"
    // const chainCodeName = "klp-a3f9c7b1d7-cc"
    // const channelName = "kalp-loadnet"

    // const transactionName = "transfer";
    // const transactionParams = [
    //   "99f571bf286be3fe14f2added4431eb0ae302533",
    //   "1000000000000000000000"
    // ]

//     const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE+STgQPfiVstaqHaArhZZtsuSCzOY\nagVtwTcugG/odpaTpOGT/MtPt2RfyUocGDnbKu08YGhXRkXOnals1U3+7A==\n-----END PUBLIC KEY-----";
// const privateKeyString ="-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCA13P1/t6V2WPWYxu5n\r\n0I0cmky5+LzhFOmet40eOvciLQ==\r\n-----END PRIVATE KEY-----\r\n"
// const enrollmentId = "99f571bf286be3fe14f2added4431eb0ae302533";
// const cert  = "-----BEGIN CERTIFICATE-----\nMIIDXzCCAwagAwIBAgIUf4a25dungO3Zfg4NpU/vBYvsAZEwCgYIKoZIzj0EAwIw\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxGjAYBgNVBAMTEWxvYWRuZXQtaW50LWFkbWluMB4XDTI1MDMyMTEx\nNTQwMFoXDTI2MDcxNjEzMzgwMFowgbwxCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\nb3VyIE9yZ2FuaXphdGlvbjEuMAwGA1UECxMFYWRtaW4wDgYDVQQLEwdjbGllbnRz\nMA4GA1UECxMHbG9hZG5ldDExMC8GA1UEAxMoOTlmNTcxYmYyODZiZTNmZTE0ZjJh\nZGRlZDQ0MzFlYjBhZTMwMjUzMzBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABPkk\n4ED34lbLWqh2gK4WWbbLkgszmGoFbcE3LoBv6HaWk6Thk/zLT7dkX8lKHBg52yrt\nPGBoV0ZFzp2pbNVN/uyjge0wgeowDgYDVR0PAQH/BAQDAgeAMAwGA1UdEwEB/wQC\nMAAwHQYDVR0OBBYEFJiz7LpxUXBEpX6bjcPQQzCSx6huMB8GA1UdIwQYMBaAFD2t\nBYv5SxrtBCRbFk19bTllee7eMIGJBggqAwQFBgcIAQR9eyJhdHRycyI6eyJoZi5B\nZmZpbGlhdGlvbiI6ImxvYWRuZXQuY2xpZW50cyIsImhmLkVucm9sbG1lbnRJRCI6\nIjk5ZjU3MWJmMjg2YmUzZmUxNGYyYWRkZWQ0NDMxZWIwYWUzMDI1MzMiLCJoZi5U\neXBlIjoiYWRtaW4ifX0wCgYIKoZIzj0EAwIDRwAwRAIgCRA2HLDHyibKUYOFy9NU\nyCz15Al3ZhhfFM2AUfJ2aeoCIH9aLJHIpTPdYpTSeFIMsYKjgxkXCckhbp7VZB35\n4NhW\n-----END CERTIFICATE-----\n";
 

    const transactionName = "MintToKwalaAccountOnBehalfOfKawalaAdmin";
    const transactionParams = [
      ("43b28a414ab48b679c0866a00e476f008096cdf9"),
      "3000000000000000000"
    ]

    // const transactionName = "SetKwalaAdmin"
    // const transactionParams = [
    //   "0b87970433b22494faff1cc7a819e71bddc7880c"
    // ]

    // const transactionName = "DeleteKwalaAdmin"
    // const transactionParams = [
    //   "99f571bf286be3fe14f2added4431eb0ae302533"
    // ]

    // const transactionName = "TransferKalpToKwala";
    // const transactionParams = [
    //  "800000000000000000"
    // ];

    console.log(
      cert, enrollmentId, privateKeyString, publicKeyString
    )
    // const transactionName = "TransferGasFeesToFoundation"
    // const transactionParams = [
    //   "kwl-9856740d3382b5fa4cde1f292954fae4d9de6d6f-cc", "60000000000000000"
    // ]

    // const transactionName = "SaveWorkflow"
    // const transactionParams = [
    
    // ]
    
    // const chainCodeName = "dynamic-nft-up";
    // const transactionName = "Initialize";
    // const transactionParams = [];

    // const chainCodeName = "dynamic-nft";
    // const transactionName = "AddPoints";
    // const transactionParams = [
    //  enrollmentId, "1"
    // ]; 

    // const transactionName = "Approve";
    // const transactionParams = [
    //     "12a7272647bf2d8c766cbb4c2cec8855c7baa018", "20000000000000"
    // ];

// const transactionName = "TransferFrom";
// const transactionParams = [
//    "e3ac4b65e0bc0bfff3a88209a16cf06918c36daa", "e372eae01531ce6ca2389c129669be984577e17a", "20000000000000"
//  ];



    // const chainCodeName = "99ba6a67ffb12a880b630a9277eb9567cda5119f";
    // const transactionName = "TriggerWorkflow";
    // const transactionParams = [];


    // const chainCodeName = "8d75f3a77443a523c28934928ffd613453e85ae1";
    // const transactionName = "UpdateExpiresIn";
    // const transactionParams = [
    //   "1749739300"
    // ]; 
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUVbc/NXhJDtDBk//bDucP9pYKAE8wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAyMjE1MjMwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDBiODc5NzA0\nMzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAAQBmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeX\ncWZuz58HRipultAwG3u7XDrjsDXgQNe/4Ljwo4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgx\nOWU3MWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAJhNjbzg+C4ZKZurtOXwCMdx7avwgB+MU5UK6x6aGie7AiADkAw5jXNg\n+DuJ3vGoci9SW8gS9hvpEFvCXVG1bzGKDg==\n-----END CERTIFICATE-----";
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

  //  const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
  //   const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
  //   const cert =  "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUVbc/NXhJDtDBk//bDucP9pYKAE8wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAyMjE1MjMwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDBiODc5NzA0\nMzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAAQBmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeX\ncWZuz58HRipultAwG3u7XDrjsDXgQNe/4Ljwo4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgx\nOWU3MWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAJhNjbzg+C4ZKZurtOXwCMdx7avwgB+MU5UK6x6aGie7AiADkAw5jXNg\n+DuJ3vGoci9SW8gS9hvpEFvCXVG1bzGKDg==\n-----END CERTIFICATE-----";
  //   const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";


    // prd mainnet foundation
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi/V\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\n-----END PUBLIC KEY-----";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDcjCCAxigAwIBAgIUKJiV7m7Sl3BTFw4YrZ7tCnhJSFkwCgYIKoZIzj0EAwIw\ngbcxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxHzAdBgNVBAMTFmthbHBjaGFpbnR3by1pbnQtYWRtaW4wHhcNMjMw\nNzE0MTUyNjAwWhcNMjYwMjA0MTQxNzAwWjCBwjELMAkGA1UEBhMCSU4xFjAUBgNV\nBAgTDVlvdXIgUHJvdmluY2UxFjAUBgNVBAcTDVlvdXIgTG9jYWxpdHkxGjAYBgNV\nBAoTEVlvdXIgT3JnYW5pemF0aW9uMTQwDQYDVQQLEwZjbGllbnQwDgYDVQQLEwdj\nbGllbnRzMBMGA1UECxMMa2FscGNoYWludHdvMTEwLwYDVQQDEygwYjg3OTcwNDMz\nYjIyNDk0ZmFmZjFjYzdhODE5ZTcxYmRkYzc4ODBjMFkwEwYHKoZIzj0CAQYIKoZI\nzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fm\nbs+fB0YqbpbQMBt7u1w647A14EDXv+C48KOB9DCB8TAOBgNVHQ8BAf8EBAMCB4Aw\nDAYDVR0TAQH/BAIwADAdBgNVHQ4EFgQUA8fH3D7yK8gNNcuB8GzesDL3mfowHwYD\nVR0jBBgwFoAUevzhkjuu5jCjJuQbQQqhKuCXw4swgZAGCCoDBAUGBwgBBIGDeyJh\ndHRycyI6eyJoZi5BZmZpbGlhdGlvbiI6ImthbHBjaGFpbnR3by5jbGllbnRzIiwi\naGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgxOWU3\nMWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwIDSAAw\nRQIhAO5zDHqYmlMRqRd/gaOoSOnJiXPnPuj/hd6w92vFeNbmAiBYj/PcKUhnFTmi\nBdOwwHY6n2cGy25IKr8b/Am5hmG+qA==\n-----END CERTIFICATE-----\n";
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";


    
    // 98467733333333333
    // const transactionName = "Initialize";
    // const transactionParams = [
    //   "GINI", "GINI", "klp-43f8f17fc4-cc"
    // ];

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDYjCCAwigAwIBAgIUeNWXXy34IUrkrF6bNT1+OcYi7bMwCgYIKoZIzj0EAwIw\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxGjAYBgNVBAMTEW1haWxhYnMtaW50LWFkbWluMB4XDTI0MDQwMzEy\nNDYwMFoXDTI1MTIxNjE2MzUwMFowgb0xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\nb3VyIE9yZ2FuaXphdGlvbjEvMA0GA1UECxMGY2xpZW50MA4GA1UECxMHY2xpZW50\nczAOBgNVBAsTB21haWxhYnMxMTAvBgNVBAMTKDBiODc5NzA0MzNiMjI0OTRmYWZm\nMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAAQB\nmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeXcWZuz58HRipultAw\nG3u7XDrjsDXgQNe/4Ljwo4HuMIHrMA4GA1UdDwEB/wQEAwIHgDAMBgNVHRMBAf8E\nAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAfBgNVHSMEGDAWgBQL\nV8Mle4nas0fsRK5Am2uPqDP0EjCBigYIKgMEBQYHCAEEfnsiYXR0cnMiOnsiaGYu\nQWZmaWxpYXRpb24iOiJtYWlsYWJzLmNsaWVudHMiLCJoZi5FbnJvbGxtZW50SUQi\nOiIwYjg3OTcwNDMzYjIyNDk0ZmFmZjFjYzdhODE5ZTcxYmRkYzc4ODBjIiwiaGYu\nVHlwZSI6ImNsaWVudCJ9fTAKBggqhkjOPQQDAgNIADBFAiEAinj+oWyE/Ykw/nvA\ngyYHXztATLfxK/+dObVMLdjcyj4CIFkqUuqBf+EOc1H5SpD/yGJeNqi2qj5g703Y\nZyTCCiMR\n-----END CERTIFICATE-----\n"
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7406a4db053f81073922b8d3c1f9692116ea03ef2880c";


    // const privateKeyString = localStorage.getItem("privateKey");
    // const publicKeyString = localStorage.getItem("publicKey");
    // const cert = localStorage.getItem("cert");
    // const enrollmentId = localStorage.getItem("enrollmentId");
      
    // //initialise the contract with kalp foundation -> have 5 min
    // const transactionName = "Initialize";
    // const unixTimestamp = Math.floor(Date.now() / 1000); // Get the current Unix timestamp (in seconds)
    // const updatedTimestamp = unixTimestamp + 10 * 60;
    // // const updatedTimestamp = 6 * 60;

    // const formattedTimestamp = updatedTimestamp.toString();
    // console.log("timestamp ", formattedTimestamp)
    // const transactionParams = [
    //   formattedTimestamp
    // ];

    // const transactionName = "SetGiniToken";
    // const transactionParams = [
    //   "klp-f02611a93e-cc"
    // ];

   

    // const transactionName = "Claim";
    // const transactionParams = [];

    // const transactionName = "RecordActionResult";
    // const transactionParams = ["push_notification", "PENDING"];

    // const transactionName = "StartWorkflowIteration"
    // const transactionParams = []

    // const transactionName = "AddBeneficiaries";
    // const transactionParams = [
    //   'Marketing', `["0d4e550a29c083e970818175e59596ea0bea9016"]`, "[\"1000000000000000000000\"]"
    // ];

    // const transactionName = "Claim";
    // const transactionParams = [
    //   'Team'
    // ];

    // const transactionName = "Claim";
    // const transactionParams = [
    //   'Marketing'
    // ];
    
    
    // const transactionName = "Claim";
    // const transactionParams = [
    //   'EcosystemReserve'
    // ];

    // const transactionName = "ClaimAll";
    // const transactionParams = [
    //   'b1161723844c1c30518ac279f56f93f9cefe085d'
    // ];











    // switch to normal user
    // call claim for normal user before tge

    // const transactionName = "ClaimAll";
    // const transactionParams = [
    //   '0b87970433b22494faff1cc7a819e71bddc7880c'
    // ];


    // const transactionName = "Claim";
    // const transactionParams = [
    //   'EcosystemReserve'
    // ];

   


    // const transactionName = "AddBeneficiaries";
    // const transactionParams = [
    //   'Team', `["32b87f9674d0fbefeb4c37d9381e3f0e7811fe4f"]`, "[\"1000000000000000000\"]"
    // ];

    // switch to kalp foundation
    // call claim for kalp foundation before tge

    // const transactionName = "ClaimAll";
    // const transactionParams = [
    //   '0b87970433b22494faff1cc7a819e71bddc7880c'
    // ];


    // const transactionName = "ClaimAll";
    // const transactionParams = [
    //   '0b87970433b22494faff1cc7a819e71bddc7880c'
    // ];

    // switch to normal user
    // call claim for normal user -> get gini due to cliff

    // const transactionName = "Claim";
    // const transactionParams = [
    //   'Team'
    // ];


    ///=============================================================================================================
    
    
    // const chainCodeName = "klp-abcb102-cc";
    // const chainCodeName = "klp-abae101-cc";
    // const chainCodeName = "klp-f02611a93e-cc";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCC8YKUWOOijd/K5Gqcr\nwA4xDUHlg1niw4AuyoKkfM6dLw==\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEiGmenVSx32wUyvG3A+dpDupelrosb3e2qSHjiauf5VzbeTx23i9B1POyOdlPXymI/MnspCWYk4vyQhj2OI8OkQ==\n-----END PUBLIC KEY-----";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDdDCCAxugAwIBAgIUKMGhMhcLPAzz3jliqG+z4JlKQY8wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAyMjE4NDcwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDY3YzMwZmNi\nMjIzMTgyZmVmMWM0NzFhMjY1MjdiZmM0YzUwZDA5M2MwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAASIaZ6dVLHfbBTK8bcD52kO6l6Wuixvd7apIeOJq5/lXNt5PHbe\nL0HU87I52U9fKYj8yeykJZiTi/JCGPY4jw6Ro4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBT7ZOG1Hhg5qBZPaxn2scVLoxTfjDAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiNjdjMzBmY2IyMjMxODJmZWYxYzQ3MWEyNjUy\nN2JmYzRjNTBkMDkzYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nRwAwRAIgBS08XTqJrlOL4Op1YYybS6KzkzQnOTRlkWDDuzQozTQCIFtrsvgzqbZq\nvLd8FZaLiOvg4ugSCxxIoJO56lsTwCuQ\n-----END CERTIFICATE-----";
    // const enrollmentId = "67c30fcb223182fef1c471a26527bfc4c50d093c";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCDzR/IqdA0f5UG9GbXf\r\nX+UTVpzb2B8Lm1J+vYofuxDz0A==\r\n-----END PRIVATE KEY-----\r\n";
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEsFyBON7MxJqd/y+oeU2GIneEvTHEAWjQVblG8CcYzjWdMo15fSkrEfTm4GuuFJ7U6FGggt9TZ70nOCX/KEYcsQ==\n-----END PUBLIC KEY-----\n";
    // const enrollmentId = "7db506bd8714d0c61a9d9718ac6162207e48c2dc";
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUZHQ0BzMugzPgc0vOa/gpgjmY+GcwCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTIxNzA5MjEwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDdkYjUwNmJk\nODcxNGQwYzYxYTlkOTcxOGFjNjE2MjIwN2U0OGMyZGMwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAASwXIE43szEmp3/L6h5TYYid4S9McQBaNBVuUbwJxjONZ0yjXl9\nKSsR9Obga64UntToUaCC31NnvSc4Jf8oRhyxo4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBSQIL2I784vkDSs4jK7Kyk3otahpzAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiN2RiNTA2YmQ4NzE0ZDBjNjFhOWQ5NzE4YWM2\nMTYyMjA3ZTQ4YzJkYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAKipe29BX+SvhhuYk1SsiafialhXAjyg1O9DVSVxQd/3AiB5aGQQw6ye\nyBbVyzYrToNQxh0io1qLYL6LAplBCIm3HA==\n-----END CERTIFICATE-----\n";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUVbc/NXhJDtDBk//bDucP9pYKAE8wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAyMjE1MjMwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDBiODc5NzA0\nMzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAAQBmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeX\ncWZuz58HRipultAwG3u7XDrjsDXgQNe/4Ljwo4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgx\nOWU3MWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAJhNjbzg+C4ZKZurtOXwCMdx7avwgB+MU5UK6x6aGie7AiADkAw5jXNg\n+DuJ3vGoci9SW8gS9hvpEFvCXVG1bzGKDg==\n-----END CERTIFICATE-----";
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    // const chainCodeName = "klp-abac101-cc";

    // const transactionName = "AddEvent";
    // const transactionParams = ["txID1", "senderAddress1", "receiverAddress1", "1000000000000000000", "FailedWithPendingRetries"];
    // const transactionParams = ["txID2", "senderAddress2", "receiverAddress2", "1000000000000000000", "ReadByEthConnector"];
    // const transactionParams = ["txID3", "senderAddress3", "receiverAddress3", "1000000000000000000", "ReadByKalpMiddleware"];
    
    // const privateKeyString = localStorage.getItem("privateKey");
    // const publicKeyString = localStorage.getItem("publicKey");
    // const cert = localStorage.getItem("cert");
    // const enrollmentId = localStorage.getItem("enrollmentId");
    // const transactionName = "Initialize";
    // const transactionParams = [
    //   "GINI", "GINI", "klp-def100-cc"
    // ];

    // const transactionName = "SetUserRoles";
    // const transactionParams = [
    //   "{\"user\": \"85072392c211329d1181db26c0ad995cc94e2bb9\",\"role\": \"KalpGatewayAdmin\",\"docType\": \"UserRoleMap\",\"desc\": \"This is the foundation admin role\"}"
    // ];

    // const transactionName = "DeleteUserRoles";
    // const transactionParams = [
    //   "gatewayAdmin123"
    // ];


// const transactionName = "BridgeToken";
// const transactionParams = [`78b8bb4998813f39a582c0a29be132f24a653932`, "100000000000000000"];


// const transactionName = "Approve";
// const transactionParams = [`klp-abcb102-cc`, "1000000000000000000"];


// const transactionName = "Transfer";
// const transactionParams = [
//     "f8763ef1e28e3f36b86b5f7988232f88d28a6fcd", "1001000000000000000"
//  ];

// const transactionName = "Transfer";
// const transactionParams = [
//   `${localStorage.getItem("enrollmentId")}`, "10001000000000000000"
//  ];


// for gatewya  admin
// const transactionName = "Transfer";
// const transactionParams = [
//     `{"sender": "abd893b57a28463d4ce4573b7b71c062a7453a18"}`, "2000000000000000"
//  ];

// const transactionName = "";
// const transactionParams = []

////=======================================================================================================================



  // const chainCodeName = "klp-f02611a93e-cc";
    // const chainCodeName = "klp-519fe60d6e-cc";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCC8YKUWOOijd/K5Gqcr\nwA4xDUHlg1niw4AuyoKkfM6dLw==\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEiGmenVSx32wUyvG3A+dpDupelrosb3e2qSHjiauf5VzbeTx23i9B1POyOdlPXymI/MnspCWYk4vyQhj2OI8OkQ==\n-----END PUBLIC KEY-----";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDdDCCAxugAwIBAgIUKMGhMhcLPAzz3jliqG+z4JlKQY8wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAyMjE4NDcwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDY3YzMwZmNi\nMjIzMTgyZmVmMWM0NzFhMjY1MjdiZmM0YzUwZDA5M2MwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAASIaZ6dVLHfbBTK8bcD52kO6l6Wuixvd7apIeOJq5/lXNt5PHbe\nL0HU87I52U9fKYj8yeykJZiTi/JCGPY4jw6Ro4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBT7ZOG1Hhg5qBZPaxn2scVLoxTfjDAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiNjdjMzBmY2IyMjMxODJmZWYxYzQ3MWEyNjUy\nN2JmYzRjNTBkMDkzYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nRwAwRAIgBS08XTqJrlOL4Op1YYybS6KzkzQnOTRlkWDDuzQozTQCIFtrsvgzqbZq\nvLd8FZaLiOvg4ugSCxxIoJO56lsTwCuQ\n-----END CERTIFICATE-----";
    // const enrollmentId = "67c30fcb223182fef1c471a26527bfc4c50d093c";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCDzR/IqdA0f5UG9GbXf\r\nX+UTVpzb2B8Lm1J+vYofuxDz0A==\r\n-----END PRIVATE KEY-----\r\n";
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEsFyBON7MxJqd/y+oeU2GIneEvTHEAWjQVblG8CcYzjWdMo15fSkrEfTm4GuuFJ7U6FGggt9TZ70nOCX/KEYcsQ==\n-----END PUBLIC KEY-----\n";
    // const enrollmentId = "7db506bd8714d0c61a9d9718ac6162207e48c2dc";
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUZHQ0BzMugzPgc0vOa/gpgjmY+GcwCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTIxNzA5MjEwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDdkYjUwNmJk\nODcxNGQwYzYxYTlkOTcxOGFjNjE2MjIwN2U0OGMyZGMwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAASwXIE43szEmp3/L6h5TYYid4S9McQBaNBVuUbwJxjONZ0yjXl9\nKSsR9Obga64UntToUaCC31NnvSc4Jf8oRhyxo4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBSQIL2I784vkDSs4jK7Kyk3otahpzAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiN2RiNTA2YmQ4NzE0ZDBjNjFhOWQ5NzE4YWM2\nMTYyMjA3ZTQ4YzJkYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAKipe29BX+SvhhuYk1SsiafialhXAjyg1O9DVSVxQd/3AiB5aGQQw6ye\nyBbVyzYrToNQxh0io1qLYL6LAplBCIm3HA==\n-----END CERTIFICATE-----\n";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUVbc/NXhJDtDBk//bDucP9pYKAE8wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAyMjE1MjMwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDBiODc5NzA0\nMzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAAQBmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeX\ncWZuz58HRipultAwG3u7XDrjsDXgQNe/4Ljwo4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgx\nOWU3MWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAJhNjbzg+C4ZKZurtOXwCMdx7avwgB+MU5UK6x6aGie7AiADkAw5jXNg\n+DuJ3vGoci9SW8gS9hvpEFvCXVG1bzGKDg==\n-----END CERTIFICATE-----";
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    // // // BRIDGE ADMIN
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCA6Nf1kiSi9QZ9dWXfI\ncSw6ISdmpqT37vPoyTC1JNAVYg==\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAESDeKCb++590re0g9yhLjLxw7XoD3xbmjcHafeU9cnry9KwUkaxhUVEYPtRClMb7A9AvHrRS4fhImcg0M7n08TA==\n-----END PUBLIC KEY-----";
    // const enrollmentId = "7aaf07011bf81043918b214b3b592ed067dd6f21";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUTRSaD47n+B8AtN+5rphueZWNJxAwCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI2MDEwNTE3NTYwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDdhYWYwNzAx\nMWJmODEwNDM5MThiMjE0YjNiNTkyZWQwNjdkZDZmMjEwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAARIN4oJv77n3St7SD3KEuMvHDtegPfFuaNwdp95T1yevL0rBSRr\nGFRURg+1EKUxvsD0C8etFLh+EiZyDQzufTxMo4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBRBL3klrNCEvl6WiR6aZGzpZPq50jAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiN2FhZjA3MDExYmY4MTA0MzkxOGIyMTRiM2I1\nOTJlZDA2N2RkNmYyMSIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAOBS5YJUU+urXbwjub1ZHyzUGiB0w7btPSV2L29njVKJAiAYrYRYPeCc\nyRBoLns/BBRX7flpOEHl2qa7A+Bb/jr7og==\n-----END CERTIFICATE-----\n";

    // const privateKeyString = localStorage.getItem("privateKey");
    // const publicKeyString = localStorage.getItem("publicKey");
    // const cert = localStorage.getItem("cert");
    // const enrollmentId = localStorage.getItem("enrollmentId");
//     const transactionName = "Transfer";
// const transactionParams = [
//   `67c30fcb223182fef1c471a26527bfc4c50d093c`, "100001000000000000000"
//  ];

    // const transactionName = "Initialize";
    // const transactionParams = [
    //   "GINI", "GINI", "klp-def100-cc"
    // ];

    // const transactionName = "SetUserRoles";
    // const transactionParams = [
    //   "{\"user\": \"67c30fcb223182fef1c471a26527bfc4c50d093c\",\"role\": \"KalpGatewayAdmin\",\"docType\": \"UserRoleMap\",\"desc\": \"This is the foundation admin role\"}"
    // ];

    //  const transactionName = "DeleteUserRoles";
    // const transactionParams = [
    //   "67c30fcb223182fef1c471a26527bfc4c50d093c"
    // ];
    // const transactionName = "Initialize";
    // const transactionParams = [];

    //   const transactionName = "SetChainID";
    // const transactionParams = ["1"];

    // const transactionName = "SetGiniToken";
    // const transactionParams = ["klp-f02611a93e-cc"];


// const transactionName = "BridgeToken";
// const transactionParams = [`${enrollmentId}`, "1000000000000000000"];


// const transactionName = "BridgeToken";
// const transactionParams = [`9fd43276b97ec3667350307eba30bf159cfba496`, "100000000000000000000"];

// const transactionName = "HandleBridgeToken";
// const transactionParams = [`9fd43276b97ec3667350307eba30bf159cfba496`, "0b87970433b22494faff1cc7a819e71bddc7880c", "100000000000000000000", "TxId22"];

// const transactionName = "WithdrawToken";
// const transactionParams = [];

// const transactionName = "Approve";
// const transactionParams = [`klp-519fe60d6e-cc`, "100000000000000000000"];


// const transactionName = "Transfer";
// const transactionParams = [
//     "ec1da2da62bc319bfdcc3c6169c4028ff9ee2fdc", "1001000000000000000"
//  ];

// const transactionName = "TransferFrom";
// const transactionParams = [
//    "ec1da2da62bc319bfdcc3c6169c4028ff9ee2fdc", "0b87970433b22494faff1cc7a819e71bddc7880c", "1000000000000000000"
//  ];


// const privateKeyString = "-----BEGIN PRIVATE KEY-----\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCDUjOSbZ1Gwo2cNro+z\ne8AjnlTxBzqeraYpAAcg3+7GTQ==\n-----END PRIVATE KEY-----"
// const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEQ3sc3rb04jQdgmabysd4jyjMRpd5FS/VasgTRm3fuw95RLQRb4OLltHYYWZ7lVTcs6oJe2xiKV1L+VrOjfjcPw==\n-----END PUBLIC KEY-----";
// const cert =  "-----BEGIN CERTIFICATE-----\nMIIDcDCCAxagAwIBAgIUNVDRCRrAwG/oW3xLKdK+k0eLqR0wCgYIKoZIzj0EAwIw\ngbcxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxHzAdBgNVBAMTFmthbHBjaGFpbnR3by1pbnQtYWRtaW4wHhcNMjMw\nNzE0MTUyNjAwWhcNMjYwMjA1MDc0NzAwWjCBwTELMAkGA1UEBhMCSU4xFjAUBgNV\nBAgTDVlvdXIgUHJvdmluY2UxFjAUBgNVBAcTDVlvdXIgTG9jYWxpdHkxGjAYBgNV\nBAoTEVlvdXIgT3JnYW5pemF0aW9uMTMwDAYDVQQLEwVhZG1pbjAOBgNVBAsTB2Ns\naWVudHMwEwYDVQQLEwxrYWxwY2hhaW50d28xMTAvBgNVBAMTKGU0MmJiODZhNTEy\nMGU3N2ZlNDc5ZjMzODdkMjU0MWExZWU2OTIyOTkwWTATBgcqhkjOPQIBBggqhkjO\nPQMBBwNCAARDexzetvTiNB2CZpvKx3iPKMxGl3kVL9VqyBNGbd+7D3lEtBFvg4uW\n0dhhZnuVVNyzqgl7bGIpXUv5Ws6N+Nw/o4HzMIHwMA4GA1UdDwEB/wQEAwIHgDAM\nBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBSzPwWMAECQTe4+yTirT33J1yQTZjAfBgNV\nHSMEGDAWgBR6/OGSO67mMKMm5BtBCqEq4JfDizCBjwYIKgMEBQYHCAEEgYJ7ImF0\ndHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscGNoYWludHdvLmNsaWVudHMiLCJo\nZi5FbnJvbGxtZW50SUQiOiJlNDJiYjg2YTUxMjBlNzdmZTQ3OWYzMzg3ZDI1NDFh\nMWVlNjkyMjk5IiwiaGYuVHlwZSI6ImFkbWluIn19MAoGCCqGSM49BAMCA0gAMEUC\nIQCMMhY7dKOC7lfBg17A9KN4BBRQ0XDzhc1nyN1hddxADwIgKifLKwsuTkM/G9sj\njdS4Y9o4f1yyzI5cOZP/C5sOI14=\n-----END CERTIFICATE-----";
// const enrollmentId = "e42bb86a5120e77fe479f3387d2541a1ee692299";

// const transactionName = "Transfer";
// const transactionParams = [
//   `0b87970433b22494faff1cc7a819e71bddc7880c`, "995384399999999999"
//  ];


// for gatewya  admin
// const transactionName = "Transfer";
// const transactionParams = [
//     `{"sender": "ec1da2da62bc319bfdcc3c6169c4028ff9ee2fdc"}`, "2000000000000000"
//  ];

// const transactionName = "";
// const transactionParams = []





////=======================================================================================================================





















// const chainCodeName = "klp-abac101-cc";
// const transactionName = "Initialize";
// const transactionParams = []

    // const channelName = "kalptantra";
    // const chainCodeName = "klp-6b616c70616363-cc";
    // const transactionName = "transfer";
    // Define the UserRole object
    // const userRole = {
    //   User: "4b89c5e8fdbe15a8e3ceb07ddde17d88419ff531",      // Example user ID
    //   Role: "KalpGatewayAdmin",    // Example role
    //   DocType: "UserRoleMap", // Example document type
    //   Desc: "user roles" // Example description
    // };
 
    // const userRole = {
    //   OffchainTxnId: "123456789",   // Example Offchain Transaction ID
    //   Account: "0x23156a30E545efC2A09212E21EEF2dB24aF84751",     // Example account
    //   Amount: "2000000000000000000000000000",            // Example amount
    //   Desc: "Adding Funds" // Example description
    // };
 
    // const userRole = {
    //   Id: "1234567890",   // Example Offchain Transaction ID
    //   ReceiverAddress: "fb9185edc0e4bdf6ce9b46093dc3fcf4eea61c40",     // Example account
    //   Amount: "10000000000000000000000000",            // Example amount
    // };
 
    // for gas fees deduction using gateway
    // const userRole = {
    //   sender:"3be105a8d48e99fdba89366b3e2af4134f198a2d"
    // }
    
    // const jsonString = JSON.stringify(userRole);
    
    // // Output the JSON string
    // console.log(jsonString);
 
    // const transactionParams = [
    //   "1000000000000000000000000"
    // ];
 
    // const transactionName = "TransferNIU";
    // const transactionParams = ["[\"d1b0dbb12d5cb17c59b690d3aaad44162c1e650d\"]","[\"c928d1b4b50c266e54a02e06ff2f234878e5cf6f\"]","Assetnitss5014","ASSET-MYIPR","1",""];
 
 
    // const chainCodeName = "nftm";
    // const transactionName = "TransferNFTM";
    // const transactionParams = ["[\"d1b0dbb12d5cb17c59b690d3aaad44162c1e650d\"]","[\"c928d1b4b50c266e54a02e06ff2f234878e5cf6f\"]","test0010","1"];
 
    // const chainCodeName = "kyc"FailedWithPendingRetries
    // const transactionName = "CreateKycV1"
    // const transactionParams =[`{"docType":"kyc","userId":"67c30fcb223182fef1c471a26527bfc4c50d093c","kycId":"67c30fcb223182fef1c471a26527bfc4c50d093c","kycHash":"","isAbove18":true,"isAbove21":true,"isAbove60":false,"gender":"Male","kycProvider":"OneTrust","region":"APAC","country":"India"}`]
 
    // const ChainCodeName = "krc20"
    // const TransactionName = "Initialize"
    // const transactionParams =["POC-Test","POCT","8"]
    //{   "chainCodeName": "krc",   "channelName": "kalptantra",   "transactionName": "Initialize",   "transactionType": "submit",   "transactionParams": {     "name": "POC-Test",     "symbol": "POCT",     "decimals": "8",     "account": ["b007f8590468c3fe430c4633c2b2434deb743a61"]   } }
    // const dummyTransactionParams = ["{\"id\":\"Assetgaurav109\",\"docType\":\"ASSET-MYIPR\",\"name\":\"People$1111111111 1111111111111111111111111111\",\"type\":\"Real Estate\",\"desc\":\"Real 1111111\",\"status\":\"COMPLETED\",\"assetDigest\":\"Assetgaurav109\",\"uri\":\"12345678914\",\"account\":[\"cbd63aa04757afe5bb7f82988df60056bd84c3a8\"],\"location\":\"Dubai\",\"address\":\"Jabelali\"}"]
    // if (transactionParams[0]==dummyTransactionParams[0]){
    //   console.log("gaurav transaction param are proper")
    //}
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
      console.log(`transaction data2: ${makeTransaction}`);
    } catch (error) {
      console.log(`error happenned while submitting transaction`,error)
    }
  };

    
  const handleClickEvaluateAllowance = async () => {
    // const privateKeyString = localStorage.getItem("privateKey");
    // const publicKeyString = localStorage.getItem("publicKey");
    // const enrollmentId = localStorage.getItem("enrollmentId");
    // const cert = localStorage.getItem("cert");

    // const privateKeyString = `-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgYyRzHIVimm27q36ET6nKAQMyi1qBsgnze9zb9+nVlfyhRANCAAS2CAArj9tm1NNRO3tkeIc8WlkW065k7H5jftiDfVBH9BYCcDfiyLnl3hl2Inv/544bWSfCHkge0LL58CUVbwVW\n-----END PRIVATE KEY-----`;
    // const publicKeyString = localStorage.getItem("publicKey");
    // const enrollmentId = `9fd43276b97ec3667350307eba30bf159cfba496`;
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUeHgGi77tqBbKj72mYeW+QhpGy68wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAwOTA3MzIwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDlmZDQzMjc2\nYjk3ZWMzNjY3MzUwMzA3ZWJhMzBiZjE1OWNmYmE0OTYwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAATbL7QjKOBwyoxZG+cr2WAlq0arxN229L0hYC//TK43p4ADPAwp\nz7NPcr4MFxY0a6yto7uI6Lpm+hyTJYr3+QN2o4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBSgN9HeNJa82pGggyUaQmmyMXUkvDAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiOWZkNDMyNzZiOTdlYzM2NjczNTAzMDdlYmEz\nMGJmMTU5Y2ZiYTQ5NiIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAOkmGgXoMrBbiaqMmSzsWpAgO1WbogjYF0rtW1xYLDywAiBpJsRnCRkZ\n/NyG+Gl2OyK1vXlU9acpFpVVfIS3wEjgog==\n-----END CERTIFICATE-----\n";

    const chainCodeName = "klp-f02611a93e-cc";

    const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    const cert =  "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUVbc/NXhJDtDBk//bDucP9pYKAE8wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAyMjE1MjMwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDBiODc5NzA0\nMzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAAQBmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeX\ncWZuz58HRipultAwG3u7XDrjsDXgQNe/4Ljwo4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgx\nOWU3MWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAJhNjbzg+C4ZKZurtOXwCMdx7avwgB+MU5UK6x6aGie7AiADkAw5jXNg\n+DuJ3vGoci9SW8gS9hvpEFvCXVG1bzGKDg==\n-----END CERTIFICATE-----";
    const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDYjCCAwigAwIBAgIUeNWXXy34IUrkrF6bNT1+OcYi7bMwCgYIKoZIzj0EAwIw\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxGjAYBgNVBAMTEW1haWxhYnMtaW50LWFkbWluMB4XDTI0MDQwMzEy\nNDYwMFoXDTI1MTIxNjE2MzUwMFowgb0xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\nb3VyIE9yZ2FuaXphdGlvbjEvMA0GA1UECxMGY2xpZW50MA4GA1UECxMHY2xpZW50\nczAOBgNVBAsTB21haWxhYnMxMTAvBgNVBAMTKDBiODc5NzA0MzNiMjI0OTRmYWZm\nMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAAQB\nmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeXcWZuz58HRipultAw\nG3u7XDrjsDXgQNe/4Ljwo4HuMIHrMA4GA1UdDwEB/wQEAwIHgDAMBgNVHRMBAf8E\nAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAfBgNVHSMEGDAWgBQL\nV8Mle4nas0fsRK5Am2uPqDP0EjCBigYIKgMEBQYHCAEEfnsiYXR0cnMiOnsiaGYu\nQWZmaWxpYXRpb24iOiJtYWlsYWJzLmNsaWVudHMiLCJoZi5FbnJvbGxtZW50SUQi\nOiIwYjg3OTcwNDMzYjIyNDk0ZmFmZjFjYzdhODE5ZTcxYmRkYzc4ODBjIiwiaGYu\nVHlwZSI6ImNsaWVudCJ9fTAKBggqhkjOPQQDAgNIADBFAiEAinj+oWyE/Ykw/nvA\ngyYHXztATLfxK/+dObVMLdjcyj4CIFkqUuqBf+EOc1H5SpD/yGJeNqi2qj5g703Y\nZyTCCiMR\n-----END CERTIFICATE-----\n"
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    //info that is provided by Dapp user
    const channelName = "kalp";

    // const transactionName = "GetTotalClaims";
    // const transactionParams = [
    //     "0b87970433b22494faff1cc7a819e71bddc7880c"
    //   ];
    
      // const transactionName = "GetTotalClaims";
      const transactionName = "Allowance";
      const transactionParams = ["0b87970433b22494faff1cc7a819e71bddc7880c", "klp-abcb102-cc"]

      // const transactionName = "GetGatewayAdminAddress";
      // const transactionParams = ["gatewayAdmin123"]

    // const transactionName = "BalanceOf";
    // const transactionParams = [
    //   "5863bef590632fb525b1a8c569d221be2244e16f"
    // ];
    
      // const transactionParams = [
      //   "158b98085326d21fc488f6abd1c1c38334cb4346"
      // ]

      // const transactionParams = [
      //   "b0f04e1e701011bc117605a1d979c5cc8e312d3a"
      // ]
      // const transactionParams = [
      //   "klp-43f8f17fc4-cc"
      // ]
      // const transactionName = "GetAllocationsForAllVestings";
      // const transactionParams = [
      //   "0b87970433b22494faff1cc7a819e71bddc7880c"
      // ]

      // const transactionName = "GetAllocationsForAllVestings";
      // const transactionParams = [
      //   "44347983f159218627451789ef61efd00ee22c17"
      // ]

    // const chainCodeName = "kalpacc";
    // const transactionName = "GetGasFees";
    // const assetValue = "Assetgaurav508909095";
    // const transactionParams = [""]
    //info that is provided by Dapp user
    // const channelName = "kalp";
    // const chainCodeName = "myipr";
    // const transactionName = "IsMinted";
    // const transactionParams = ["Assetgaurav508909095", "ASSET-MYIPR"];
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

  const handleClickEvaluateGetTotalUTXO = async () => {
    // const privateKeyString = localStorage.getItem("privateKey");
    // const publicKeyString = localStorage.getItem("publicKey");
    // const enrollmentId = localStorage.getItem("enrollmentId");
    // const cert = localStorage.getItem("cert");

    // const privateKeyString = `-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgYyRzHIVimm27q36ET6nKAQMyi1qBsgnze9zb9+nVlfyhRANCAAS2CAArj9tm1NNRO3tkeIc8WlkW065k7H5jftiDfVBH9BYCcDfiyLnl3hl2Inv/544bWSfCHkge0LL58CUVbwVW\n-----END PRIVATE KEY-----`;
    // const publicKeyString = localStorage.getItem("publicKey");
    // const enrollmentId = `9fd43276b97ec3667350307eba30bf159cfba496`;
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUeHgGi77tqBbKj72mYeW+QhpGy68wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAwOTA3MzIwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDlmZDQzMjc2\nYjk3ZWMzNjY3MzUwMzA3ZWJhMzBiZjE1OWNmYmE0OTYwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAATbL7QjKOBwyoxZG+cr2WAlq0arxN229L0hYC//TK43p4ADPAwp\nz7NPcr4MFxY0a6yto7uI6Lpm+hyTJYr3+QN2o4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBSgN9HeNJa82pGggyUaQmmyMXUkvDAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiOWZkNDMyNzZiOTdlYzM2NjczNTAzMDdlYmEz\nMGJmMTU5Y2ZiYTQ5NiIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAOkmGgXoMrBbiaqMmSzsWpAgO1WbogjYF0rtW1xYLDywAiBpJsRnCRkZ\n/NyG+Gl2OyK1vXlU9acpFpVVfIS3wEjgog==\n-----END CERTIFICATE-----\n";

    const chainCodeName = "klp-f02611a93e-cc";

    const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    const cert =  "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUVbc/NXhJDtDBk//bDucP9pYKAE8wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAyMjE1MjMwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDBiODc5NzA0\nMzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAAQBmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeX\ncWZuz58HRipultAwG3u7XDrjsDXgQNe/4Ljwo4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgx\nOWU3MWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAJhNjbzg+C4ZKZurtOXwCMdx7avwgB+MU5UK6x6aGie7AiADkAw5jXNg\n+DuJ3vGoci9SW8gS9hvpEFvCXVG1bzGKDg==\n-----END CERTIFICATE-----";
    const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDYjCCAwigAwIBAgIUeNWXXy34IUrkrF6bNT1+OcYi7bMwCgYIKoZIzj0EAwIw\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxGjAYBgNVBAMTEW1haWxhYnMtaW50LWFkbWluMB4XDTI0MDQwMzEy\nNDYwMFoXDTI1MTIxNjE2MzUwMFowgb0xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\nb3VyIE9yZ2FuaXphdGlvbjEvMA0GA1UECxMGY2xpZW50MA4GA1UECxMHY2xpZW50\nczAOBgNVBAsTB21haWxhYnMxMTAvBgNVBAMTKDBiODc5NzA0MzNiMjI0OTRmYWZm\nMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAAQB\nmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeXcWZuz58HRipultAw\nG3u7XDrjsDXgQNe/4Ljwo4HuMIHrMA4GA1UdDwEB/wQEAwIHgDAMBgNVHRMBAf8E\nAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAfBgNVHSMEGDAWgBQL\nV8Mle4nas0fsRK5Am2uPqDP0EjCBigYIKgMEBQYHCAEEfnsiYXR0cnMiOnsiaGYu\nQWZmaWxpYXRpb24iOiJtYWlsYWJzLmNsaWVudHMiLCJoZi5FbnJvbGxtZW50SUQi\nOiIwYjg3OTcwNDMzYjIyNDk0ZmFmZjFjYzdhODE5ZTcxYmRkYzc4ODBjIiwiaGYu\nVHlwZSI6ImNsaWVudCJ9fTAKBggqhkjOPQQDAgNIADBFAiEAinj+oWyE/Ykw/nvA\ngyYHXztATLfxK/+dObVMLdjcyj4CIFkqUuqBf+EOc1H5SpD/yGJeNqi2qj5g703Y\nZyTCCiMR\n-----END CERTIFICATE-----\n"
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    //info that is provided by Dapp user
    const channelName = "kalp";

    // const transactionName = "GetTotalClaims";
    // const transactionParams = [
    //     "0b87970433b22494faff1cc7a819e71bddc7880c"
    //   ];
    
      // const transactionName = "GetTotalClaims";
      const transactionName = "GetTotalUTXO";
      const transactionParams = []

      // const transactionName = "GetGatewayAdminAddress";
      // const transactionParams = ["gatewayAdmin123"]

    // const transactionName = "BalanceOf";
    // const transactionParams = [
    //   "5863bef590632fb525b1a8c569d221be2244e16f"
    // ];
    
      // const transactionParams = [
      //   "158b98085326d21fc488f6abd1c1c38334cb4346"
      // ]

      // const transactionParams = [
      //   "b0f04e1e701011bc117605a1d979c5cc8e312d3a"
      // ]
      // const transactionParams = [
      //   "klp-43f8f17fc4-cc"
      // ]
      // const transactionName = "GetAllocationsForAllVestings";
      // const transactionParams = [
      //   "0b87970433b22494faff1cc7a819e71bddc7880c"
      // ]

      // const transactionName = "GetAllocationsForAllVestings";
      // const transactionParams = [
      //   "44347983f159218627451789ef61efd00ee22c17"
      // ]

    // const chainCodeName = "kalpacc";
    // const transactionName = "GetGasFees";
    // const assetValue = "Assetgaurav508909095";
    // const transactionParams = [""]
    //info that is provided by Dapp user
    // const channelName = "kalp";
    // const chainCodeName = "myipr";
    // const transactionName = "IsMinted";
    // const transactionParams = ["Assetgaurav508909095", "ASSET-MYIPR"];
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

  const handleClickEvaluateGetTotalClaims = async () => {
    const privateKeyString = localStorage.getItem("privateKey");
    const publicKeyString = localStorage.getItem("publicKey");
    const enrollmentId = localStorage.getItem("enrollmentId");
    const cert = localStorage.getItem("cert");

    // const privateKeyString = `-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgYyRzHIVimm27q36ET6nKAQMyi1qBsgnze9zb9+nVlfyhRANCAAS2CAArj9tm1NNRO3tkeIc8WlkW065k7H5jftiDfVBH9BYCcDfiyLnl3hl2Inv/544bWSfCHkge0LL58CUVbwVW\n-----END PRIVATE KEY-----`;
    // const publicKeyString = localStorage.getItem("publicKey");
    // const enrollmentId = `9fd43276b97ec3667350307eba30bf159cfba496`;
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUeHgGi77tqBbKj72mYeW+QhpGy68wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAwOTA3MzIwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDlmZDQzMjc2\nYjk3ZWMzNjY3MzUwMzA3ZWJhMzBiZjE1OWNmYmE0OTYwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAATbL7QjKOBwyoxZG+cr2WAlq0arxN229L0hYC//TK43p4ADPAwp\nz7NPcr4MFxY0a6yto7uI6Lpm+hyTJYr3+QN2o4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBSgN9HeNJa82pGggyUaQmmyMXUkvDAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiOWZkNDMyNzZiOTdlYzM2NjczNTAzMDdlYmEz\nMGJmMTU5Y2ZiYTQ5NiIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAOkmGgXoMrBbiaqMmSzsWpAgO1WbogjYF0rtW1xYLDywAiBpJsRnCRkZ\n/NyG+Gl2OyK1vXlU9acpFpVVfIS3wEjgog==\n-----END CERTIFICATE-----\n";

    const chainCodeName = "klp-43f8f17fc4-cc";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUVbc/NXhJDtDBk//bDucP9pYKAE8wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAyMjE1MjMwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDBiODc5NzA0\nMzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAAQBmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeX\ncWZuz58HRipultAwG3u7XDrjsDXgQNe/4Ljwo4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgx\nOWU3MWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAJhNjbzg+C4ZKZurtOXwCMdx7avwgB+MU5UK6x6aGie7AiADkAw5jXNg\n+DuJ3vGoci9SW8gS9hvpEFvCXVG1bzGKDg==\n-----END CERTIFICATE-----";
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDYjCCAwigAwIBAgIUeNWXXy34IUrkrF6bNT1+OcYi7bMwCgYIKoZIzj0EAwIw\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxGjAYBgNVBAMTEW1haWxhYnMtaW50LWFkbWluMB4XDTI0MDQwMzEy\nNDYwMFoXDTI1MTIxNjE2MzUwMFowgb0xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\nb3VyIE9yZ2FuaXphdGlvbjEvMA0GA1UECxMGY2xpZW50MA4GA1UECxMHY2xpZW50\nczAOBgNVBAsTB21haWxhYnMxMTAvBgNVBAMTKDBiODc5NzA0MzNiMjI0OTRmYWZm\nMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAAQB\nmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeXcWZuz58HRipultAw\nG3u7XDrjsDXgQNe/4Ljwo4HuMIHrMA4GA1UdDwEB/wQEAwIHgDAMBgNVHRMBAf8E\nAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAfBgNVHSMEGDAWgBQL\nV8Mle4nas0fsRK5Am2uPqDP0EjCBigYIKgMEBQYHCAEEfnsiYXR0cnMiOnsiaGYu\nQWZmaWxpYXRpb24iOiJtYWlsYWJzLmNsaWVudHMiLCJoZi5FbnJvbGxtZW50SUQi\nOiIwYjg3OTcwNDMzYjIyNDk0ZmFmZjFjYzdhODE5ZTcxYmRkYzc4ODBjIiwiaGYu\nVHlwZSI6ImNsaWVudCJ9fTAKBggqhkjOPQQDAgNIADBFAiEAinj+oWyE/Ykw/nvA\ngyYHXztATLfxK/+dObVMLdjcyj4CIFkqUuqBf+EOc1H5SpD/yGJeNqi2qj5g703Y\nZyTCCiMR\n-----END CERTIFICATE-----\n"
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    //info that is provided by Dapp user
    const channelName = "kalp";

    // const transactionName = "GetTotalClaims";
    // const transactionParams = [
    //     "0b87970433b22494faff1cc7a819e71bddc7880c"
    //   ];
    
      // const transactionName = "GetTotalClaims";
      const transactionName = "GetTotalClaims";
      const transactionParams = [`${enrollmentId}`]
      

    // const transactionName = "BalanceOf";
    // const transactionParams = [
    //   "5863bef590632fb525b1a8c569d221be2244e16f"
    // ];
    
      // const transactionParams = [
      //   "158b98085326d21fc488f6abd1c1c38334cb4346"
      // ]

      // const transactionParams = [
      //   "b0f04e1e701011bc117605a1d979c5cc8e312d3a"
      // ]
      // const transactionParams = [
      //   "klp-43f8f17fc4-cc"
      // ]
      // const transactionName = "GetAllocationsForAllVestings";
      // const transactionParams = [
      //   "0b87970433b22494faff1cc7a819e71bddc7880c"
      // ]

      // const transactionName = "GetAllocationsForAllVestings";
      // const transactionParams = [
      //   "44347983f159218627451789ef61efd00ee22c17"
      // ]

    // const chainCodeName = "kalpacc";
    // const transactionName = "GetGasFees";
    // const assetValue = "Assetgaurav508909095";
    // const transactionParams = [""]
    //info that is provided by Dapp user
    // const channelName = "kalp";
    // const chainCodeName = "myipr";
    // const transactionName = "IsMinted";
    // const transactionParams = ["Assetgaurav508909095", "ASSET-MYIPR"];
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


  const handleClickEvaluateGetAllocationAfterVesting = async () => {
    const privateKeyString = localStorage.getItem("privateKey");
    const publicKeyString = localStorage.getItem("publicKey");
    const enrollmentId = localStorage.getItem("enrollmentId");
    const cert = localStorage.getItem("cert");

    // const privateKeyString = `-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgYyRzHIVimm27q36ET6nKAQMyi1qBsgnze9zb9+nVlfyhRANCAAS2CAArj9tm1NNRO3tkeIc8WlkW065k7H5jftiDfVBH9BYCcDfiyLnl3hl2Inv/544bWSfCHkge0LL58CUVbwVW\n-----END PRIVATE KEY-----`;
    // const publicKeyString = localStorage.getItem("publicKey");
    // const enrollmentId = `9fd43276b97ec3667350307eba30bf159cfba496`;
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUeHgGi77tqBbKj72mYeW+QhpGy68wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAwOTA3MzIwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDlmZDQzMjc2\nYjk3ZWMzNjY3MzUwMzA3ZWJhMzBiZjE1OWNmYmE0OTYwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAATbL7QjKOBwyoxZG+cr2WAlq0arxN229L0hYC//TK43p4ADPAwp\nz7NPcr4MFxY0a6yto7uI6Lpm+hyTJYr3+QN2o4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBSgN9HeNJa82pGggyUaQmmyMXUkvDAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiOWZkNDMyNzZiOTdlYzM2NjczNTAzMDdlYmEz\nMGJmMTU5Y2ZiYTQ5NiIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAOkmGgXoMrBbiaqMmSzsWpAgO1WbogjYF0rtW1xYLDywAiBpJsRnCRkZ\n/NyG+Gl2OyK1vXlU9acpFpVVfIS3wEjgog==\n-----END CERTIFICATE-----\n";

    const chainCodeName = "klp-43f8f17fc4-cc";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUVbc/NXhJDtDBk//bDucP9pYKAE8wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAyMjE1MjMwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDBiODc5NzA0\nMzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAAQBmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeX\ncWZuz58HRipultAwG3u7XDrjsDXgQNe/4Ljwo4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgx\nOWU3MWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAJhNjbzg+C4ZKZurtOXwCMdx7avwgB+MU5UK6x6aGie7AiADkAw5jXNg\n+DuJ3vGoci9SW8gS9hvpEFvCXVG1bzGKDg==\n-----END CERTIFICATE-----";
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDYjCCAwigAwIBAgIUeNWXXy34IUrkrF6bNT1+OcYi7bMwCgYIKoZIzj0EAwIw\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxGjAYBgNVBAMTEW1haWxhYnMtaW50LWFkbWluMB4XDTI0MDQwMzEy\nNDYwMFoXDTI1MTIxNjE2MzUwMFowgb0xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\nb3VyIE9yZ2FuaXphdGlvbjEvMA0GA1UECxMGY2xpZW50MA4GA1UECxMHY2xpZW50\nczAOBgNVBAsTB21haWxhYnMxMTAvBgNVBAMTKDBiODc5NzA0MzNiMjI0OTRmYWZm\nMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAAQB\nmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeXcWZuz58HRipultAw\nG3u7XDrjsDXgQNe/4Ljwo4HuMIHrMA4GA1UdDwEB/wQEAwIHgDAMBgNVHRMBAf8E\nAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAfBgNVHSMEGDAWgBQL\nV8Mle4nas0fsRK5Am2uPqDP0EjCBigYIKgMEBQYHCAEEfnsiYXR0cnMiOnsiaGYu\nQWZmaWxpYXRpb24iOiJtYWlsYWJzLmNsaWVudHMiLCJoZi5FbnJvbGxtZW50SUQi\nOiIwYjg3OTcwNDMzYjIyNDk0ZmFmZjFjYzdhODE5ZTcxYmRkYzc4ODBjIiwiaGYu\nVHlwZSI6ImNsaWVudCJ9fTAKBggqhkjOPQQDAgNIADBFAiEAinj+oWyE/Ykw/nvA\ngyYHXztATLfxK/+dObVMLdjcyj4CIFkqUuqBf+EOc1H5SpD/yGJeNqi2qj5g703Y\nZyTCCiMR\n-----END CERTIFICATE-----\n"
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    //info that is provided by Dapp user
    const channelName = "kalp";

    // const transactionName = "GetTotalClaims";
    // const transactionParams = [
    //     "0b87970433b22494faff1cc7a819e71bddc7880c"
    //   ];
    
      // const transactionName = "GetTotalClaims";
      const transactionName = "GetAllocationsForAllVestings";
      const transactionParams = [`${enrollmentId}`]

    // const transactionName = "BalanceOf";
    // const transactionParams = [
    //   "5863bef590632fb525b1a8c569d221be2244e16f"
    // ];
    
      // const transactionParams = [
      //   "158b98085326d21fc488f6abd1c1c38334cb4346"
      // ]

      // const transactionParams = [
      //   "b0f04e1e701011bc117605a1d979c5cc8e312d3a"
      // ]
      // const transactionParams = [
      //   "klp-43f8f17fc4-cc"
      // ]
      // const transactionName = "GetAllocationsForAllVestings";
      // const transactionParams = [
      //   "0b87970433b22494faff1cc7a819e71bddc7880c"
      // ]

      // const transactionName = "GetAllocationsForAllVestings";
      // const transactionParams = [
      //   "44347983f159218627451789ef61efd00ee22c17"
      // ]

    // const chainCodeName = "kalpacc";
    // const transactionName = "GetGasFees";
    // const assetValue = "Assetgaurav508909095";
    // const transactionParams = [""]
    //info that is provided by Dapp user
    // const channelName = "kalp";
    // const chainCodeName = "myipr";
    // const transactionName = "IsMinted";
    // const transactionParams = ["Assetgaurav508909095", "ASSET-MYIPR"];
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

  const handleGetChainCode = async () => {
    // const privateKeyString = localStorage.getItem("privateKey");
    // const publicKeyString = localStorage.getItem("publicKey");
    // const enrollmentId = localStorage.getItem("enrollmentId");
    // const cert = localStorage.getItem("cert");

        // new testnet foundation
        const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
        const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\n-----END PUBLIC KEY-----";
        const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";
        const cert =  "-----BEGIN CERTIFICATE-----\r\nMIIDXzCCAwagAwIBAgIUEdyG5n04NiIN5Ivz8P0W7bed3T0wCgYIKoZIzj0EAwIw\r\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\r\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\r\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\r\nEwZjbGllbnQxGjAYBgNVBAMTEW1haWxhYnMtaW50LWFkbWluMB4XDTI1MDUwODEz\r\nMDgwMFoXDTI2MDUxNDEzMzQwMFowgbwxCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\r\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\r\nb3VyIE9yZ2FuaXphdGlvbjEuMAwGA1UECxMFYWRtaW4wDgYDVQQLEwdjbGllbnRz\r\nMA4GA1UECxMHbWFpbGFiczExMC8GA1UEAxMoMGI4Nzk3MDQzM2IyMjQ5NGZhZmYx\r\nY2M3YTgxOWU3MWJkZGM3ODgwYzBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABAGY\r\nvufqrpTwK9FyfEqQfQzWIWIGqitbdBsB+xmrgfq9QohpV5dxZm7PnwdGKm6W0DAb\r\ne7tcOuOwNeBA17\/guPCjge0wgeowDgYDVR0PAQH\/BAQDAgeAMAwGA1UdEwEB\/wQC\r\nMAAwHQYDVR0OBBYEFAPHx9w+8ivIDTXLgfBs3rAy95n6MB8GA1UdIwQYMBaAFOkE\r\nlijqYLEag\/4hKKdcz4UKagfaMIGJBggqAwQFBgcIAQR9eyJhdHRycyI6eyJoZi5B\r\nZmZpbGlhdGlvbiI6Im1haWxhYnMuY2xpZW50cyIsImhmLkVucm9sbG1lbnRJRCI6\r\nIjBiODc5NzA0MzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMiLCJoZi5U\r\neXBlIjoiYWRtaW4ifX0wCgYIKoZIzj0EAwIDRwAwRAIgc86Y7yhrgNXTeugZ72xb\r\nQNZt0ygAc8PmHDXXWN4slWACIBK7vV2e2fQWoEx48EY2RrxAFOIJLER\/drIEnBJ5\r\nOwGr\r\n-----END CERTIFICATE-----\r\n";
     

    // const privateKeyString = `-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgYyRzHIVimm27q36ET6nKAQMyi1qBsgnze9zb9+nVlfyhRANCAAS2CAArj9tm1NNRO3tkeIc8WlkW065k7H5jftiDfVBH9BYCcDfiyLnl3hl2Inv/544bWSfCHkge0LL58CUVbwVW\n-----END PRIVATE KEY-----`;
    // const publicKeyString = localStorage.getItem("publicKey");
    // const enrollmentId = `9fd43276b97ec3667350307eba30bf159cfba496`;
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUeHgGi77tqBbKj72mYeW+QhpGy68wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAwOTA3MzIwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDlmZDQzMjc2\nYjk3ZWMzNjY3MzUwMzA3ZWJhMzBiZjE1OWNmYmE0OTYwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAATbL7QjKOBwyoxZG+cr2WAlq0arxN229L0hYC//TK43p4ADPAwp\nz7NPcr4MFxY0a6yto7uI6Lpm+hyTJYr3+QN2o4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBSgN9HeNJa82pGggyUaQmmyMXUkvDAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiOWZkNDMyNzZiOTdlYzM2NjczNTAzMDdlYmEz\nMGJmMTU5Y2ZiYTQ5NiIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAOkmGgXoMrBbiaqMmSzsWpAgO1WbogjYF0rtW1xYLDywAiBpJsRnCRkZ\n/NyG+Gl2OyK1vXlU9acpFpVVfIS3wEjgog==\n-----END CERTIFICATE-----\n";

    const chainCodeName = "klp-a3f9c7b1d2-cc";
    // const chainCodeName = "newcc";

    
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUVbc/NXhJDtDBk//bDucP9pYKAE8wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAyMjE1MjMwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDBiODc5NzA0\nMzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAAQBmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeX\ncWZuz58HRipultAwG3u7XDrjsDXgQNe/4Ljwo4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgx\nOWU3MWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAJhNjbzg+C4ZKZurtOXwCMdx7avwgB+MU5UK6x6aGie7AiADkAw5jXNg\n+DuJ3vGoci9SW8gS9hvpEFvCXVG1bzGKDg==\n-----END CERTIFICATE-----";
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi/V\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\n-----END PUBLIC KEY-----";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDcjCCAxigAwIBAgIUKJiV7m7Sl3BTFw4YrZ7tCnhJSFkwCgYIKoZIzj0EAwIw\ngbcxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxHzAdBgNVBAMTFmthbHBjaGFpbnR3by1pbnQtYWRtaW4wHhcNMjMw\nNzE0MTUyNjAwWhcNMjYwMjA0MTQxNzAwWjCBwjELMAkGA1UEBhMCSU4xFjAUBgNV\nBAgTDVlvdXIgUHJvdmluY2UxFjAUBgNVBAcTDVlvdXIgTG9jYWxpdHkxGjAYBgNV\nBAoTEVlvdXIgT3JnYW5pemF0aW9uMTQwDQYDVQQLEwZjbGllbnQwDgYDVQQLEwdj\nbGllbnRzMBMGA1UECxMMa2FscGNoYWludHdvMTEwLwYDVQQDEygwYjg3OTcwNDMz\nYjIyNDk0ZmFmZjFjYzdhODE5ZTcxYmRkYzc4ODBjMFkwEwYHKoZIzj0CAQYIKoZI\nzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fm\nbs+fB0YqbpbQMBt7u1w647A14EDXv+C48KOB9DCB8TAOBgNVHQ8BAf8EBAMCB4Aw\nDAYDVR0TAQH/BAIwADAdBgNVHQ4EFgQUA8fH3D7yK8gNNcuB8GzesDL3mfowHwYD\nVR0jBBgwFoAUevzhkjuu5jCjJuQbQQqhKuCXw4swgZAGCCoDBAUGBwgBBIGDeyJh\ndHRycyI6eyJoZi5BZmZpbGlhdGlvbiI6ImthbHBjaGFpbnR3by5jbGllbnRzIiwi\naGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgxOWU3\nMWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwIDSAAw\nRQIhAO5zDHqYmlMRqRd/gaOoSOnJiXPnPuj/hd6w92vFeNbmAiBYj/PcKUhnFTmi\nBdOwwHY6n2cGy25IKr8b/Am5hmG+qA==\n-----END CERTIFICATE-----\n";
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDYjCCAwigAwIBAgIUeNWXXy34IUrkrF6bNT1+OcYi7bMwCgYIKoZIzj0EAwIw\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxGjAYBgNVBAMTEW1haWxhYnMtaW50LWFkbWluMB4XDTI0MDQwMzEy\nNDYwMFoXDTI1MTIxNjE2MzUwMFowgb0xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\nb3VyIE9yZ2FuaXphdGlvbjEvMA0GA1UECxMGY2xpZW50MA4GA1UECxMHY2xpZW50\nczAOBgNVBAsTB21haWxhYnMxMTAvBgNVBAMTKDBiODc5NzA0MzNiMjI0OTRmYWZm\nMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAAQB\nmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeXcWZuz58HRipultAw\nG3u7XDrjsDXgQNe/4Ljwo4HuMIHrMA4GA1UdDwEB/wQEAwIHgDAMBgNVHRMBAf8E\nAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAfBgNVHSMEGDAWgBQL\nV8Mle4nas0fsRK5Am2uPqDP0EjCBigYIKgMEBQYHCAEEfnsiYXR0cnMiOnsiaGYu\nQWZmaWxpYXRpb24iOiJtYWlsYWJzLmNsaWVudHMiLCJoZi5FbnJvbGxtZW50SUQi\nOiIwYjg3OTcwNDMzYjIyNDk0ZmFmZjFjYzdhODE5ZTcxYmRkYzc4ODBjIiwiaGYu\nVHlwZSI6ImNsaWVudCJ9fTAKBggqhkjOPQQDAgNIADBFAiEAinj+oWyE/Ykw/nvA\ngyYHXztATLfxK/+dObVMLdjcyj4CIFkqUuqBf+EOc1H5SpD/yGJeNqi2qj5g703Y\nZyTCCiMR\n-----END CERTIFICATE-----\n"
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";
    
    //info that is provided by Dapp user
    const channelName = "kalptantra";

    // const transactionName = "GetChaincodeAddress";
    const transactionName = "GetDeploymentChaincodeAddress";
    // const transactionName = "GetAllDeployChunks"
    const transactionParams = [
        inputValueGetChainCode
    ];
    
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

  const [inputValueGetWorkflowStatus, setInputValueGetWorkflowStatus] = useState("");

  // GetWorkflowStatus
  const handleGetWorkflowStatus = async () => {
    const privateKeyString = localStorage.getItem("privateKey");
    const publicKeyString = localStorage.getItem("publicKey");
    const enrollmentId = localStorage.getItem("enrollmentId");
    const cert = localStorage.getItem("cert");

    const chainCodeName = inputValueGetWorkflowStatus;
    
    // const channelName = "kalp-loadnet";
    const channelName = "kalptantra";

    const transactionName = "GetWorkflowStatus";
    const transactionParams = [];
    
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

  const handleClickEvaluate = async () => {
    // const privateKeyString = localStorage.getItem("privateKey");
    // const publicKeyString = localStorage.getItem("publicKey");
    // const enrollmentId = localStorage.getItem("enrollmentId");
    // const cert = localStorage.getItem("cert");

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\n-----END PUBLIC KEY-----";
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";
    // const cert =  "-----BEGIN CERTIFICATE-----\r\nMIIDXzCCAwagAwIBAgIUEdyG5n04NiIN5Ivz8P0W7bed3T0wCgYIKoZIzj0EAwIw\r\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\r\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\r\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\r\nEwZjbGllbnQxGjAYBgNVBAMTEW1haWxhYnMtaW50LWFkbWluMB4XDTI1MDUwODEz\r\nMDgwMFoXDTI2MDUxNDEzMzQwMFowgbwxCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\r\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\r\nb3VyIE9yZ2FuaXphdGlvbjEuMAwGA1UECxMFYWRtaW4wDgYDVQQLEwdjbGllbnRz\r\nMA4GA1UECxMHbWFpbGFiczExMC8GA1UEAxMoMGI4Nzk3MDQzM2IyMjQ5NGZhZmYx\r\nY2M3YTgxOWU3MWJkZGM3ODgwYzBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABAGY\r\nvufqrpTwK9FyfEqQfQzWIWIGqitbdBsB+xmrgfq9QohpV5dxZm7PnwdGKm6W0DAb\r\ne7tcOuOwNeBA17\/guPCjge0wgeowDgYDVR0PAQH\/BAQDAgeAMAwGA1UdEwEB\/wQC\r\nMAAwHQYDVR0OBBYEFAPHx9w+8ivIDTXLgfBs3rAy95n6MB8GA1UdIwQYMBaAFOkE\r\nlijqYLEag\/4hKKdcz4UKagfaMIGJBggqAwQFBgcIAQR9eyJhdHRycyI6eyJoZi5B\r\nZmZpbGlhdGlvbiI6Im1haWxhYnMuY2xpZW50cyIsImhmLkVucm9sbG1lbnRJRCI6\r\nIjBiODc5NzA0MzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMiLCJoZi5U\r\neXBlIjoiYWRtaW4ifX0wCgYIKoZIzj0EAwIDRwAwRAIgc86Y7yhrgNXTeugZ72xb\r\nQNZt0ygAc8PmHDXXWN4slWACIBK7vV2e2fQWoEx48EY2RrxAFOIJLER\/drIEnBJ5\r\nOwGr\r\n-----END CERTIFICATE-----\r\n";
 
    const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\n-----END PUBLIC KEY-----";
    const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";
    const cert =  "-----BEGIN CERTIFICATE-----\nMIIDYDCCAwagAwIBAgIUEJCcj0aOJUXKLtOi6XbjRQms0pQwCgYIKoZIzj0EAwIw\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxGjAYBgNVBAMTEWxvYWRuZXQtaW50LWFkbWluMB4XDTI1MDMyMTEx\nNTQwMFoXDTI2MDMyNDExNTQwMFowgbwxCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\nb3VyIE9yZ2FuaXphdGlvbjEuMAwGA1UECxMFYWRtaW4wDgYDVQQLEwdjbGllbnRz\nMA4GA1UECxMHbG9hZG5ldDExMC8GA1UEAxMoMGI4Nzk3MDQzM2IyMjQ5NGZhZmYx\nY2M3YTgxOWU3MWJkZGM3ODgwYzBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABAGY\nvufqrpTwK9FyfEqQfQzWIWIGqitbdBsB+xmrgfq9QohpV5dxZm7PnwdGKm6W0DAb\ne7tcOuOwNeBA17/guPCjge0wgeowDgYDVR0PAQH/BAQDAgeAMAwGA1UdEwEB/wQC\nMAAwHQYDVR0OBBYEFAPHx9w+8ivIDTXLgfBs3rAy95n6MB8GA1UdIwQYMBaAFD2t\nBYv5SxrtBCRbFk19bTllee7eMIGJBggqAwQFBgcIAQR9eyJhdHRycyI6eyJoZi5B\nZmZpbGlhdGlvbiI6ImxvYWRuZXQuY2xpZW50cyIsImhmLkVucm9sbG1lbnRJRCI6\nIjBiODc5NzA0MzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMiLCJoZi5U\neXBlIjoiYWRtaW4ifX0wCgYIKoZIzj0EAwIDSAAwRQIhANJm5dOULGjxoPJxkoJO\nRGxYr5c2JlGAtk9n6W5j3fSCAiAlc1hMQP/gRW/ncoZm4qFTBgGpRr4Bb08Kdu7q\nsYr6NQ==\n-----END CERTIFICATE-----\n";

    const chainCodeName = "klp-f02611a93e-cc";

    // const channelName = "kalptantra"
    const channelName  = "kalp-loadnet"

    // const privateKeyString = `-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgYyRzHIVimm27q36ET6nKAQMyi1qBsgnze9zb9+nVlfyhRANCAAS2CAArj9tm1NNRO3tkeIc8WlkW065k7H5jftiDfVBH9BYCcDfiyLnl3hl2Inv/544bWSfCHkge0LL58CUVbwVW\n-----END PRIVATE KEY-----`;
    // const publicKeyString = localStorage.getItem("publicKey");
    // const enrollmentId = `9fd43276b97ec3667350307eba30bf159cfba496`;
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUeHgGi77tqBbKj72mYeW+QhpGy68wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAwOTA3MzIwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDlmZDQzMjc2\nYjk3ZWMzNjY3MzUwMzA3ZWJhMzBiZjE1OWNmYmE0OTYwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAATbL7QjKOBwyoxZG+cr2WAlq0arxN229L0hYC//TK43p4ADPAwp\nz7NPcr4MFxY0a6yto7uI6Lpm+hyTJYr3+QN2o4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBSgN9HeNJa82pGggyUaQmmyMXUkvDAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiOWZkNDMyNzZiOTdlYzM2NjczNTAzMDdlYmEz\nMGJmMTU5Y2ZiYTQ5NiIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAOkmGgXoMrBbiaqMmSzsWpAgO1WbogjYF0rtW1xYLDywAiBpJsRnCRkZ\n/NyG+Gl2OyK1vXlU9acpFpVVfIS3wEjgog==\n-----END CERTIFICATE-----\n";

    // const chainCodeName = "kalp-workflow-contract-store-3";
    // const chainCodeName = "newcc";

    // const chainCodeName = "1fd80cbc5da5bf61870912fdd763f01046ea4056";
    
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUVbc/NXhJDtDBk//bDucP9pYKAE8wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAyMjE1MjMwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDBiODc5NzA0\nMzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAAQBmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeX\ncWZuz58HRipultAwG3u7XDrjsDXgQNe/4Ljwo4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgx\nOWU3MWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAJhNjbzg+C4ZKZurtOXwCMdx7avwgB+MU5UK6x6aGie7AiADkAw5jXNg\n+DuJ3vGoci9SW8gS9hvpEFvCXVG1bzGKDg==\n-----END CERTIFICATE-----";
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi/V\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\n-----END PUBLIC KEY-----";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDcjCCAxigAwIBAgIUKJiV7m7Sl3BTFw4YrZ7tCnhJSFkwCgYIKoZIzj0EAwIw\ngbcxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxHzAdBgNVBAMTFmthbHBjaGFpbnR3by1pbnQtYWRtaW4wHhcNMjMw\nNzE0MTUyNjAwWhcNMjYwMjA0MTQxNzAwWjCBwjELMAkGA1UEBhMCSU4xFjAUBgNV\nBAgTDVlvdXIgUHJvdmluY2UxFjAUBgNVBAcTDVlvdXIgTG9jYWxpdHkxGjAYBgNV\nBAoTEVlvdXIgT3JnYW5pemF0aW9uMTQwDQYDVQQLEwZjbGllbnQwDgYDVQQLEwdj\nbGllbnRzMBMGA1UECxMMa2FscGNoYWludHdvMTEwLwYDVQQDEygwYjg3OTcwNDMz\nYjIyNDk0ZmFmZjFjYzdhODE5ZTcxYmRkYzc4ODBjMFkwEwYHKoZIzj0CAQYIKoZI\nzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fm\nbs+fB0YqbpbQMBt7u1w647A14EDXv+C48KOB9DCB8TAOBgNVHQ8BAf8EBAMCB4Aw\nDAYDVR0TAQH/BAIwADAdBgNVHQ4EFgQUA8fH3D7yK8gNNcuB8GzesDL3mfowHwYD\nVR0jBBgwFoAUevzhkjuu5jCjJuQbQQqhKuCXw4swgZAGCCoDBAUGBwgBBIGDeyJh\ndHRycyI6eyJoZi5BZmZpbGlhdGlvbiI6ImthbHBjaGFpbnR3by5jbGllbnRzIiwi\naGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgxOWU3\nMWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwIDSAAw\nRQIhAO5zDHqYmlMRqRd/gaOoSOnJiXPnPuj/hd6w92vFeNbmAiBYj/PcKUhnFTmi\nBdOwwHY6n2cGy25IKr8b/Am5hmG+qA==\n-----END CERTIFICATE-----\n";
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDYjCCAwigAwIBAgIUeNWXXy34IUrkrF6bNT1+OcYi7bMwCgYIKoZIzj0EAwIw\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxGjAYBgNVBAMTEW1haWxhYnMtaW50LWFkbWluMB4XDTI0MDQwMzEy\nNDYwMFoXDTI1MTIxNjE2MzUwMFowgb0xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\nb3VyIE9yZ2FuaXphdGlvbjEvMA0GA1UECxMGY2xpZW50MA4GA1UECxMHY2xpZW50\nczAOBgNVBAsTB21haWxhYnMxMTAvBgNVBAMTKDBiODc5NzA0MzNiMjI0OTRmYWZm\nMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAAQB\nmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeXcWZuz58HRipultAw\nG3u7XDrjsDXgQNe/4Ljwo4HuMIHrMA4GA1UdDwEB/wQEAwIHgDAMBgNVHRMBAf8E\nAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAfBgNVHSMEGDAWgBQL\nV8Mle4nas0fsRK5Am2uPqDP0EjCBigYIKgMEBQYHCAEEfnsiYXR0cnMiOnsiaGYu\nQWZmaWxpYXRpb24iOiJtYWlsYWJzLmNsaWVudHMiLCJoZi5FbnJvbGxtZW50SUQi\nOiIwYjg3OTcwNDMzYjIyNDk0ZmFmZjFjYzdhODE5ZTcxYmRkYzc4ODBjIiwiaGYu\nVHlwZSI6ImNsaWVudCJ9fTAKBggqhkjOPQQDAgNIADBFAiEAinj+oWyE/Ykw/nvA\ngyYHXztATLfxK/+dObVMLdjcyj4CIFkqUuqBf+EOc1H5SpD/yGJeNqi2qj5g703Y\nZyTCCiMR\n-----END CERTIFICATE-----\n"
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";
    
    //info that is provided by Dapp user
    // const channelName = "kalp-loadnet";

    // const transactionName = "GetDeploymentChaincodeAddress";
    // const transactionParams = [
    //   "kalp_call_dem"
    // ];

    // const channelName = "kalptantra";

    // const transactionName = "GetExpiresIn";
    // const transactionParams = [
    // ]
    
      // const transactionName = "GetTotalClaims";
      // const transactionName = "GetTotalSUMUTXO";
      // const transactionParams = []

    // const transactionName = "GetEvent";
    // const transactionParams = [
    //   `${localStorage.getItem("enrollmentId")}`
    // ];
    
      // const transactionParams = [
      //   "FailedWithPendingRetries"
      // ]
      
    const transactionName = "BalanceOf";
    //   const transactionParams = [
    //     // "f8763ef1e28e3f36b86b5f7988232f88d28a6fcd"
    //     "0abefaf6f140a1f6d491f946665e7ca722cc4e90"
    //     // "ec1da2da62bc319bfdcc3c6169c4028ff9ee2fdc",
    //     // "7aaf07011bf81043918b214b3b592ed067dd6f21"
    //     // "klp-519fe60d6e-cc"
    //   ]
      // 560002000006000000000000000
      
      const transactionParams = [
        "kwl-2feb539298cccd21eba4ff962db2ff0c4efb33a8-cc"
      ]
      // const transactionName = "GetAllocationsForAllVestings";
      // const transactionParams = [
      //   "0b87970433b22494faff1cc7a819e71bddc7880c"
      // ]
      
      // const transactionName = "GetAllocationsForAllVestings";
      // const transactionParams = [
      //   "44347983f159218627451789ef61efd00ee22c17"
      // ]

    // const chainCodeName = "kalpacc";
    // const transactionName = "GetGasFees";
    // const assetValue = "Assetgaurav508909095";
    // const transactionParams = [""]
    //info that is provided by Dapp user
    // const channelName = "kalp";
    // const chainCodeName = "myipr";
    // const transactionName = "IsMinted";
    // const transactionParams = ["Assetgaurav508909095", "ASSET-MYIPR"];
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

  const handleClickEvaluate1 = async () => {
    const privateKeyString = localStorage.getItem("privateKey");
    const publicKeyString = localStorage.getItem("publicKey");
    const enrollmentId = localStorage.getItem("enrollmentId");
    const cert = localStorage.getItem("cert");

    // const privateKeyString = `-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgYyRzHIVimm27q36ET6nKAQMyi1qBsgnze9zb9+nVlfyhRANCAAS2CAArj9tm1NNRO3tkeIc8WlkW065k7H5jftiDfVBH9BYCcDfiyLnl3hl2Inv/544bWSfCHkge0LL58CUVbwVW\n-----END PRIVATE KEY-----`;
    // const publicKeyString = localStorage.getItem("publicKey");
    // const enrollmentId = `9fd43276b97ec3667350307eba30bf159cfba496`;
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUeHgGi77tqBbKj72mYeW+QhpGy68wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAwOTA3MzIwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDlmZDQzMjc2\nYjk3ZWMzNjY3MzUwMzA3ZWJhMzBiZjE1OWNmYmE0OTYwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAATbL7QjKOBwyoxZG+cr2WAlq0arxN229L0hYC//TK43p4ADPAwp\nz7NPcr4MFxY0a6yto7uI6Lpm+hyTJYr3+QN2o4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBSgN9HeNJa82pGggyUaQmmyMXUkvDAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiOWZkNDMyNzZiOTdlYzM2NjczNTAzMDdlYmEz\nMGJmMTU5Y2ZiYTQ5NiIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAOkmGgXoMrBbiaqMmSzsWpAgO1WbogjYF0rtW1xYLDywAiBpJsRnCRkZ\n/NyG+Gl2OyK1vXlU9acpFpVVfIS3wEjgog==\n-----END CERTIFICATE-----\n";

    const chainCodeName = "klp-f02611a93e-cc";
    // const chainCodeName = "newcc";

    
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUVbc/NXhJDtDBk//bDucP9pYKAE8wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAyMjE1MjMwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDBiODc5NzA0\nMzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAAQBmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeX\ncWZuz58HRipultAwG3u7XDrjsDXgQNe/4Ljwo4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgx\nOWU3MWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAJhNjbzg+C4ZKZurtOXwCMdx7avwgB+MU5UK6x6aGie7AiADkAw5jXNg\n+DuJ3vGoci9SW8gS9hvpEFvCXVG1bzGKDg==\n-----END CERTIFICATE-----";
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi/V\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\n-----END PUBLIC KEY-----";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDcjCCAxigAwIBAgIUKJiV7m7Sl3BTFw4YrZ7tCnhJSFkwCgYIKoZIzj0EAwIw\ngbcxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxHzAdBgNVBAMTFmthbHBjaGFpbnR3by1pbnQtYWRtaW4wHhcNMjMw\nNzE0MTUyNjAwWhcNMjYwMjA0MTQxNzAwWjCBwjELMAkGA1UEBhMCSU4xFjAUBgNV\nBAgTDVlvdXIgUHJvdmluY2UxFjAUBgNVBAcTDVlvdXIgTG9jYWxpdHkxGjAYBgNV\nBAoTEVlvdXIgT3JnYW5pemF0aW9uMTQwDQYDVQQLEwZjbGllbnQwDgYDVQQLEwdj\nbGllbnRzMBMGA1UECxMMa2FscGNoYWludHdvMTEwLwYDVQQDEygwYjg3OTcwNDMz\nYjIyNDk0ZmFmZjFjYzdhODE5ZTcxYmRkYzc4ODBjMFkwEwYHKoZIzj0CAQYIKoZI\nzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fm\nbs+fB0YqbpbQMBt7u1w647A14EDXv+C48KOB9DCB8TAOBgNVHQ8BAf8EBAMCB4Aw\nDAYDVR0TAQH/BAIwADAdBgNVHQ4EFgQUA8fH3D7yK8gNNcuB8GzesDL3mfowHwYD\nVR0jBBgwFoAUevzhkjuu5jCjJuQbQQqhKuCXw4swgZAGCCoDBAUGBwgBBIGDeyJh\ndHRycyI6eyJoZi5BZmZpbGlhdGlvbiI6ImthbHBjaGFpbnR3by5jbGllbnRzIiwi\naGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgxOWU3\nMWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwIDSAAw\nRQIhAO5zDHqYmlMRqRd/gaOoSOnJiXPnPuj/hd6w92vFeNbmAiBYj/PcKUhnFTmi\nBdOwwHY6n2cGy25IKr8b/Am5hmG+qA==\n-----END CERTIFICATE-----\n";
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDYjCCAwigAwIBAgIUeNWXXy34IUrkrF6bNT1+OcYi7bMwCgYIKoZIzj0EAwIw\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxGjAYBgNVBAMTEW1haWxhYnMtaW50LWFkbWluMB4XDTI0MDQwMzEy\nNDYwMFoXDTI1MTIxNjE2MzUwMFowgb0xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\nb3VyIE9yZ2FuaXphdGlvbjEvMA0GA1UECxMGY2xpZW50MA4GA1UECxMHY2xpZW50\nczAOBgNVBAsTB21haWxhYnMxMTAvBgNVBAMTKDBiODc5NzA0MzNiMjI0OTRmYWZm\nMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAAQB\nmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeXcWZuz58HRipultAw\nG3u7XDrjsDXgQNe/4Ljwo4HuMIHrMA4GA1UdDwEB/wQEAwIHgDAMBgNVHRMBAf8E\nAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAfBgNVHSMEGDAWgBQL\nV8Mle4nas0fsRK5Am2uPqDP0EjCBigYIKgMEBQYHCAEEfnsiYXR0cnMiOnsiaGYu\nQWZmaWxpYXRpb24iOiJtYWlsYWJzLmNsaWVudHMiLCJoZi5FbnJvbGxtZW50SUQi\nOiIwYjg3OTcwNDMzYjIyNDk0ZmFmZjFjYzdhODE5ZTcxYmRkYzc4ODBjIiwiaGYu\nVHlwZSI6ImNsaWVudCJ9fTAKBggqhkjOPQQDAgNIADBFAiEAinj+oWyE/Ykw/nvA\ngyYHXztATLfxK/+dObVMLdjcyj4CIFkqUuqBf+EOc1H5SpD/yGJeNqi2qj5g703Y\nZyTCCiMR\n-----END CERTIFICATE-----\n"
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    //info that is provided by Dapp user
    // const channelName = "kalptwo";
    const channelName = "kalp-loadnet"

    // const transactionName = "GetTotalClaims";
    // const transactionParams = [
    //     "0b87970433b22494faff1cc7a819e71bddc7880c"
    //   ];
    
      // const transactionName = "GetTotalClaims";
      // const transactionName = "GetTotalSUMUTXO";
      // const transactionParams = []

    // const transactionName = "GetEvent";
    // const transactionParams = [
    //   `${localStorage.getItem("enrollmentId")}`
    // ];
    
      // const transactionParams = [
      //   "FailedWithPendingRetries"
      // ]
      
    const transactionName = "BalanceOf";
      const transactionParams = [
        // "f8763ef1e28e3f36b86b5f7988232f88d28a6fcd"
        // "0abefaf6f140a1f6d491f946665e7ca722cc4e90"
        "99f571bf286be3fe14f2added4431eb0ae302533",
        // "7aaf07011bf81043918b214b3b592ed067dd6f21"
        // "klp-519fe60d6e-cc"
      ]
      // 560002000006000000000000000
      
      // const transactionParams = [
      //   "klp-43f8f17fc4-cc"
      // ]
      // const transactionName = "GetAllocationsForAllVestings";
      // const transactionParams = [
      //   "0b87970433b22494faff1cc7a819e71bddc7880c"
      // ]
      
      // const transactionName = "GetAllocationsForAllVestings";
      // const transactionParams = [
      //   "44347983f159218627451789ef61efd00ee22c17"
      // ]

    // const chainCodeName = "kalpacc";
    // const transactionName = "GetGasFees";
    // const assetValue = "Assetgaurav508909095";
    // const transactionParams = [""]
    //info that is provided by Dapp user
    // const channelName = "kalp";
    // const chainCodeName = "myipr";
    // const transactionName = "IsMinted";
    // const transactionParams = ["Assetgaurav508909095", "ASSET-MYIPR"];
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

  const handleClickGetBalanceOfBridgeCOntract = async () => {
   // const privateKeyString = localStorage.getItem("privateKey");
    // const publicKeyString = localStorage.getItem("publicKey");
    // const enrollmentId = localStorage.getItem("enrollmentId");
    // const cert = localStorage.getItem("cert");

    // const privateKeyString = `-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgYyRzHIVimm27q36ET6nKAQMyi1qBsgnze9zb9+nVlfyhRANCAAS2CAArj9tm1NNRO3tkeIc8WlkW065k7H5jftiDfVBH9BYCcDfiyLnl3hl2Inv/544bWSfCHkge0LL58CUVbwVW\n-----END PRIVATE KEY-----`;
    // const publicKeyString = localStorage.getItem("publicKey");
    // const enrollmentId = `9fd43276b97ec3667350307eba30bf159cfba496`;
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUeHgGi77tqBbKj72mYeW+QhpGy68wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAwOTA3MzIwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDlmZDQzMjc2\nYjk3ZWMzNjY3MzUwMzA3ZWJhMzBiZjE1OWNmYmE0OTYwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAATbL7QjKOBwyoxZG+cr2WAlq0arxN229L0hYC//TK43p4ADPAwp\nz7NPcr4MFxY0a6yto7uI6Lpm+hyTJYr3+QN2o4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBSgN9HeNJa82pGggyUaQmmyMXUkvDAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiOWZkNDMyNzZiOTdlYzM2NjczNTAzMDdlYmEz\nMGJmMTU5Y2ZiYTQ5NiIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAOkmGgXoMrBbiaqMmSzsWpAgO1WbogjYF0rtW1xYLDywAiBpJsRnCRkZ\n/NyG+Gl2OyK1vXlU9acpFpVVfIS3wEjgog==\n-----END CERTIFICATE-----\n";

    const chainCodeName = "klp-f02611a93e-cc";
    // const chainCodeName = "newcc";

    
    const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    const cert =  "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUVbc/NXhJDtDBk//bDucP9pYKAE8wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAyMjE1MjMwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDBiODc5NzA0\nMzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAAQBmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeX\ncWZuz58HRipultAwG3u7XDrjsDXgQNe/4Ljwo4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgx\nOWU3MWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAJhNjbzg+C4ZKZurtOXwCMdx7avwgB+MU5UK6x6aGie7AiADkAw5jXNg\n+DuJ3vGoci9SW8gS9hvpEFvCXVG1bzGKDg==\n-----END CERTIFICATE-----";
    const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi/V\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\n-----END PUBLIC KEY-----";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDcjCCAxigAwIBAgIUKJiV7m7Sl3BTFw4YrZ7tCnhJSFkwCgYIKoZIzj0EAwIw\ngbcxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxHzAdBgNVBAMTFmthbHBjaGFpbnR3by1pbnQtYWRtaW4wHhcNMjMw\nNzE0MTUyNjAwWhcNMjYwMjA0MTQxNzAwWjCBwjELMAkGA1UEBhMCSU4xFjAUBgNV\nBAgTDVlvdXIgUHJvdmluY2UxFjAUBgNVBAcTDVlvdXIgTG9jYWxpdHkxGjAYBgNV\nBAoTEVlvdXIgT3JnYW5pemF0aW9uMTQwDQYDVQQLEwZjbGllbnQwDgYDVQQLEwdj\nbGllbnRzMBMGA1UECxMMa2FscGNoYWludHdvMTEwLwYDVQQDEygwYjg3OTcwNDMz\nYjIyNDk0ZmFmZjFjYzdhODE5ZTcxYmRkYzc4ODBjMFkwEwYHKoZIzj0CAQYIKoZI\nzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fm\nbs+fB0YqbpbQMBt7u1w647A14EDXv+C48KOB9DCB8TAOBgNVHQ8BAf8EBAMCB4Aw\nDAYDVR0TAQH/BAIwADAdBgNVHQ4EFgQUA8fH3D7yK8gNNcuB8GzesDL3mfowHwYD\nVR0jBBgwFoAUevzhkjuu5jCjJuQbQQqhKuCXw4swgZAGCCoDBAUGBwgBBIGDeyJh\ndHRycyI6eyJoZi5BZmZpbGlhdGlvbiI6ImthbHBjaGFpbnR3by5jbGllbnRzIiwi\naGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgxOWU3\nMWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwIDSAAw\nRQIhAO5zDHqYmlMRqRd/gaOoSOnJiXPnPuj/hd6w92vFeNbmAiBYj/PcKUhnFTmi\nBdOwwHY6n2cGy25IKr8b/Am5hmG+qA==\n-----END CERTIFICATE-----\n";
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDYjCCAwigAwIBAgIUeNWXXy34IUrkrF6bNT1+OcYi7bMwCgYIKoZIzj0EAwIw\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxGjAYBgNVBAMTEW1haWxhYnMtaW50LWFkbWluMB4XDTI0MDQwMzEy\nNDYwMFoXDTI1MTIxNjE2MzUwMFowgb0xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\nb3VyIE9yZ2FuaXphdGlvbjEvMA0GA1UECxMGY2xpZW50MA4GA1UECxMHY2xpZW50\nczAOBgNVBAsTB21haWxhYnMxMTAvBgNVBAMTKDBiODc5NzA0MzNiMjI0OTRmYWZm\nMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAAQB\nmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeXcWZuz58HRipultAw\nG3u7XDrjsDXgQNe/4Ljwo4HuMIHrMA4GA1UdDwEB/wQEAwIHgDAMBgNVHRMBAf8E\nAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAfBgNVHSMEGDAWgBQL\nV8Mle4nas0fsRK5Am2uPqDP0EjCBigYIKgMEBQYHCAEEfnsiYXR0cnMiOnsiaGYu\nQWZmaWxpYXRpb24iOiJtYWlsYWJzLmNsaWVudHMiLCJoZi5FbnJvbGxtZW50SUQi\nOiIwYjg3OTcwNDMzYjIyNDk0ZmFmZjFjYzdhODE5ZTcxYmRkYzc4ODBjIiwiaGYu\nVHlwZSI6ImNsaWVudCJ9fTAKBggqhkjOPQQDAgNIADBFAiEAinj+oWyE/Ykw/nvA\ngyYHXztATLfxK/+dObVMLdjcyj4CIFkqUuqBf+EOc1H5SpD/yGJeNqi2qj5g703Y\nZyTCCiMR\n-----END CERTIFICATE-----\n"
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    //info that is provided by Dapp user
    const channelName = "kalp";

    // const transactionName = "GetTotalClaims";
    // const transactionParams = [
    //     "0b87970433b22494faff1cc7a819e71bddc7880c"
    //   ];
    
      // const transactionName = "GetTotalClaims";
      // const transactionName = "GetTotalSUMUTXO";
      // const transactionParams = []

    // const transactionName = "GetEvent";
    // const transactionParams = [
    //   `${localStorage.getItem("enrollmentId")}`
    // ];
    
      // const transactionParams = [
      //   "FailedWithPendingRetries"
      // ]
      
    const transactionName = "BalanceOf";
      const transactionParams = [
        // "f8763ef1e28e3f36b86b5f7988232f88d28a6fcd"
        // "0abefaf6f140a1f6d491f946665e7ca722cc4e90"
        // "ec1da2da62bc319bfdcc3c6169c4028ff9ee2fdc",
        // "7aaf07011bf81043918b214b3b592ed067dd6f21"
        "klp-519fe60d6e-cc"
      ]
      // 560002000006000000000000000
      
      // const transactionParams = [
      //   "klp-43f8f17fc4-cc"
      // ]
      // const transactionName = "GetAllocationsForAllVestings";
      // const transactionParams = [
      //   "0b87970433b22494faff1cc7a819e71bddc7880c"
      // ]
      
      // const transactionName = "GetAllocationsForAllVestings";
      // const transactionParams = [
      //   "44347983f159218627451789ef61efd00ee22c17"
      // ]

    // const chainCodeName = "kalpacc";
    // const transactionName = "GetGasFees";
    // const assetValue = "Assetgaurav508909095";
    // const transactionParams = [""]
    //info that is provided by Dapp user
    // const channelName = "kalp";
    // const chainCodeName = "myipr";
    // const transactionName = "IsMinted";
    // const transactionParams = ["Assetgaurav508909095", "ASSET-MYIPR"];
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
  const handleClickEvaluateFoundation = async () => {
    const chainCodeName = "klp-f02611a93e-cc";

    const privateKeyString = localStorage.getItem("privateKey");
    const publicKeyString = localStorage.getItem("publicKey");
    const enrollmentId = localStorage.getItem("enrollmentId");
    const cert = localStorage.getItem("cert");

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUVbc/NXhJDtDBk//bDucP9pYKAE8wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAyMjE1MjMwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDBiODc5NzA0\nMzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAAQBmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeX\ncWZuz58HRipultAwG3u7XDrjsDXgQNe/4Ljwo4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgx\nOWU3MWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAJhNjbzg+C4ZKZurtOXwCMdx7avwgB+MU5UK6x6aGie7AiADkAw5jXNg\n+DuJ3vGoci9SW8gS9hvpEFvCXVG1bzGKDg==\n-----END CERTIFICATE-----";
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

 // prd mainnet foundation
    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi/V\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\n-----END PUBLIC KEY-----";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDcjCCAxigAwIBAgIUKJiV7m7Sl3BTFw4YrZ7tCnhJSFkwCgYIKoZIzj0EAwIw\ngbcxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxHzAdBgNVBAMTFmthbHBjaGFpbnR3by1pbnQtYWRtaW4wHhcNMjMw\nNzE0MTUyNjAwWhcNMjYwMjA0MTQxNzAwWjCBwjELMAkGA1UEBhMCSU4xFjAUBgNV\nBAgTDVlvdXIgUHJvdmluY2UxFjAUBgNVBAcTDVlvdXIgTG9jYWxpdHkxGjAYBgNV\nBAoTEVlvdXIgT3JnYW5pemF0aW9uMTQwDQYDVQQLEwZjbGllbnQwDgYDVQQLEwdj\nbGllbnRzMBMGA1UECxMMa2FscGNoYWludHdvMTEwLwYDVQQDEygwYjg3OTcwNDMz\nYjIyNDk0ZmFmZjFjYzdhODE5ZTcxYmRkYzc4ODBjMFkwEwYHKoZIzj0CAQYIKoZI\nzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fm\nbs+fB0YqbpbQMBt7u1w647A14EDXv+C48KOB9DCB8TAOBgNVHQ8BAf8EBAMCB4Aw\nDAYDVR0TAQH/BAIwADAdBgNVHQ4EFgQUA8fH3D7yK8gNNcuB8GzesDL3mfowHwYD\nVR0jBBgwFoAUevzhkjuu5jCjJuQbQQqhKuCXw4swgZAGCCoDBAUGBwgBBIGDeyJh\ndHRycyI6eyJoZi5BZmZpbGlhdGlvbiI6ImthbHBjaGFpbnR3by5jbGllbnRzIiwi\naGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgxOWU3\nMWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwIDSAAw\nRQIhAO5zDHqYmlMRqRd/gaOoSOnJiXPnPuj/hd6w92vFeNbmAiBYj/PcKUhnFTmi\nBdOwwHY6n2cGy25IKr8b/Am5hmG+qA==\n-----END CERTIFICATE-----\n";
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";


    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDYjCCAwigAwIBAgIUeNWXXy34IUrkrF6bNT1+OcYi7bMwCgYIKoZIzj0EAwIw\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxGjAYBgNVBAMTEW1haWxhYnMtaW50LWFkbWluMB4XDTI0MDQwMzEy\nNDYwMFoXDTI1MTIxNjE2MzUwMFowgb0xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\nb3VyIE9yZ2FuaXphdGlvbjEvMA0GA1UECxMGY2xpZW50MA4GA1UECxMHY2xpZW50\nczAOBgNVBAsTB21haWxhYnMxMTAvBgNVBAMTKDBiODc5NzA0MzNiMjI0OTRmYWZm\nMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAAQB\nmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeXcWZuz58HRipultAw\nG3u7XDrjsDXgQNe/4Ljwo4HuMIHrMA4GA1UdDwEB/wQEAwIHgDAMBgNVHRMBAf8E\nAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAfBgNVHSMEGDAWgBQL\nV8Mle4nas0fsRK5Am2uPqDP0EjCBigYIKgMEBQYHCAEEfnsiYXR0cnMiOnsiaGYu\nQWZmaWxpYXRpb24iOiJtYWlsYWJzLmNsaWVudHMiLCJoZi5FbnJvbGxtZW50SUQi\nOiIwYjg3OTcwNDMzYjIyNDk0ZmFmZjFjYzdhODE5ZTcxYmRkYzc4ODBjIiwiaGYu\nVHlwZSI6ImNsaWVudCJ9fTAKBggqhkjOPQQDAgNIADBFAiEAinj+oWyE/Ykw/nvA\ngyYHXztATLfxK/+dObVMLdjcyj4CIFkqUuqBf+EOc1H5SpD/yGJeNqi2qj5g703Y\nZyTCCiMR\n-----END CERTIFICATE-----\n"
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    //info that is provided by Dapp user
    const channelName = "kalptwo";

    // const transactionName = "GetTotalClaims";
    // const transactionParams = [
    //     "0b87970433b22494faff1cc7a819e71bddc7880c"
    //   ];
    
      // const transactionName = "GetTotalClaims";
      // const transactionName = "GetTotalSUMUTXO";
      // const transactionParams = []

    const transactionName = "BalanceOf";
    
      // const transactionParams = [
      //   "158b98085326d21fc488f6abd1c1c38334cb4346"
      // ]

      // const transactionParams = [
      //   "b0f04e1e701011bc117605a1d979c5cc8e312d3a"
      // ]
      // const transactionParams = [
      //   "klp-43f8f17fc4-cc"
      // ]
      // const transactionName = "GetAllocationsForAllVestings";
      const transactionParams = [
        "951d359b6a5dbcd130ea424f4cfb875b81ae2b2f"
      ]

      // const transactionName = "GetAllocationsForAllVestings";
      // const transactionParams = [
      //   "44347983f159218627451789ef61efd00ee22c17"
      // ]

    // const chainCodeName = "kalpacc";
    // const transactionName = "GetGasFees";
    // const assetValue = "Assetgaurav508909095";
    // const transactionParams = [""]
    //info that is provided by Dapp user
    // const channelName = "kalp";
    // const chainCodeName = "myipr";
    // const transactionName = "IsMinted";
    // const transactionParams = ["Assetgaurav508909095", "ASSET-MYIPR"];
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
  const handleClickEvaluateVesting = async () => {
    const privateKeyString = localStorage.getItem("privateKey");
    const publicKeyString = localStorage.getItem("publicKey");
    const enrollmentId = localStorage.getItem("enrollmentId");
    const cert = localStorage.getItem("cert");

    // const privateKeyString = `-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgYyRzHIVimm27q36ET6nKAQMyi1qBsgnze9zb9+nVlfyhRANCAAS2CAArj9tm1NNRO3tkeIc8WlkW065k7H5jftiDfVBH9BYCcDfiyLnl3hl2Inv/544bWSfCHkge0LL58CUVbwVW\n-----END PRIVATE KEY-----`;
    // const publicKeyString = localStorage.getItem("publicKey");
    // const enrollmentId = `9fd43276b97ec3667350307eba30bf159cfba496`;
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUeHgGi77tqBbKj72mYeW+QhpGy68wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAwOTA3MzIwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDlmZDQzMjc2\nYjk3ZWMzNjY3MzUwMzA3ZWJhMzBiZjE1OWNmYmE0OTYwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAATbL7QjKOBwyoxZG+cr2WAlq0arxN229L0hYC//TK43p4ADPAwp\nz7NPcr4MFxY0a6yto7uI6Lpm+hyTJYr3+QN2o4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBSgN9HeNJa82pGggyUaQmmyMXUkvDAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiOWZkNDMyNzZiOTdlYzM2NjczNTAzMDdlYmEz\nMGJmMTU5Y2ZiYTQ5NiIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAOkmGgXoMrBbiaqMmSzsWpAgO1WbogjYF0rtW1xYLDywAiBpJsRnCRkZ\n/NyG+Gl2OyK1vXlU9acpFpVVfIS3wEjgog==\n-----END CERTIFICATE-----\n";

    const chainCodeName = "klp-f02611a93e-cc";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDdTCCAxugAwIBAgIUVbc/NXhJDtDBk//bDucP9pYKAE8wCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MTAyMjE1MjMwMFowgcMxCzAJBgNVBAYTAklOMRYwFAYD\nVQQIEw1Zb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYD\nVQQKExFZb3VyIE9yZ2FuaXphdGlvbjE1MA0GA1UECxMGY2xpZW50MA4GA1UECxMH\nY2xpZW50czAUBgNVBAsTDWthbHBzdGFnZW5ldDExMTAvBgNVBAMTKDBiODc5NzA0\nMzNiMjI0OTRmYWZmMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggq\nhkjOPQMBBwNCAAQBmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeX\ncWZuz58HRipultAwG3u7XDrjsDXgQNe/4Ljwo4H1MIHyMA4GA1UdDwEB/wQEAwIH\ngDAMBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAf\nBgNVHSMEGDAWgBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzCBkQYIKgMEBQYHCAEEgYR7\nImF0dHJzIjp7ImhmLkFmZmlsaWF0aW9uIjoia2FscHN0YWdlbmV0MS5jbGllbnRz\nIiwiaGYuRW5yb2xsbWVudElEIjoiMGI4Nzk3MDQzM2IyMjQ5NGZhZmYxY2M3YTgx\nOWU3MWJkZGM3ODgwYyIsImhmLlR5cGUiOiJjbGllbnQifX0wCgYIKoZIzj0EAwID\nSAAwRQIhAJhNjbzg+C4ZKZurtOXwCMdx7avwgB+MU5UK6x6aGie7AiADkAw5jXNg\n+DuJ3vGoci9SW8gS9hvpEFvCXVG1bzGKDg==\n-----END CERTIFICATE-----";
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    // const privateKeyString = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCCfT4cOgAMixovrMi\/V\r\n2ZunH6Iqhw9IvCqZh+aBgWDFkQ==\r\n-----END PRIVATE KEY-----"
    // const publicKeyString = "-----BEGIN PUBLIC KEY-----\\r\\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEAZi+5+qulPAr0XJ8SpB9DNYhYgaqK1t0GwH7GauB+r1CiGlXl3Fmbs+fB0YqbpbQMBt7u1w647A14EDXv+C48A==\\r\\n-----END PUBLIC KEY-----";
    // const cert = "-----BEGIN CERTIFICATE-----\nMIIDYjCCAwigAwIBAgIUeNWXXy34IUrkrF6bNT1+OcYi7bMwCgYIKoZIzj0EAwIw\ngbIxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxGjAYBgNVBAMTEW1haWxhYnMtaW50LWFkbWluMB4XDTI0MDQwMzEy\nNDYwMFoXDTI1MTIxNjE2MzUwMFowgb0xCzAJBgNVBAYTAklOMRYwFAYDVQQIEw1Z\nb3VyIFByb3ZpbmNlMRYwFAYDVQQHEw1Zb3VyIExvY2FsaXR5MRowGAYDVQQKExFZ\nb3VyIE9yZ2FuaXphdGlvbjEvMA0GA1UECxMGY2xpZW50MA4GA1UECxMHY2xpZW50\nczAOBgNVBAsTB21haWxhYnMxMTAvBgNVBAMTKDBiODc5NzA0MzNiMjI0OTRmYWZm\nMWNjN2E4MTllNzFiZGRjNzg4MGMwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAAQB\nmL7n6q6U8CvRcnxKkH0M1iFiBqorW3QbAfsZq4H6vUKIaVeXcWZuz58HRipultAw\nG3u7XDrjsDXgQNe/4Ljwo4HuMIHrMA4GA1UdDwEB/wQEAwIHgDAMBgNVHRMBAf8E\nAjAAMB0GA1UdDgQWBBQDx8fcPvIryA01y4HwbN6wMveZ+jAfBgNVHSMEGDAWgBQL\nV8Mle4nas0fsRK5Am2uPqDP0EjCBigYIKgMEBQYHCAEEfnsiYXR0cnMiOnsiaGYu\nQWZmaWxpYXRpb24iOiJtYWlsYWJzLmNsaWVudHMiLCJoZi5FbnJvbGxtZW50SUQi\nOiIwYjg3OTcwNDMzYjIyNDk0ZmFmZjFjYzdhODE5ZTcxYmRkYzc4ODBjIiwiaGYu\nVHlwZSI6ImNsaWVudCJ9fTAKBggqhkjOPQQDAgNIADBFAiEAinj+oWyE/Ykw/nvA\ngyYHXztATLfxK/+dObVMLdjcyj4CIFkqUuqBf+EOc1H5SpD/yGJeNqi2qj5g703Y\nZyTCCiMR\n-----END CERTIFICATE-----\n"
    // const enrollmentId = "0b87970433b22494faff1cc7a819e71bddc7880c";

    //info that is provided by Dapp user
    const channelName = "kalptwo";

    // const transactionName = "GetTotalClaims";
    // const transactionParams = [
    //     "0b87970433b22494faff1cc7a819e71bddc7880c"
    //   ];
    
      // const transactionName = "GetTotalClaims";
      // const transactionName = "GetTotalSUMUTXO";
      // const transactionParams = []

    const transactionName = "BalanceOf";
    
      // const transactionParams = [
      //   "158b98085326d21fc488f6abd1c1c38334cb4346"
      // ]

      // const transactionParams = [
      //   "b0f04e1e701011bc117605a1d979c5cc8e312d3a"
      // ]
      const transactionParams = [
        "klp-43f8f17fc4-cc"
      ]
      // const transactionName = "GetAllocationsForAllVestings";
      // const transactionParams = [
      //   "0b87970433b22494faff1cc7a819e71bddc7880c"
      // ]

      // const transactionName = "GetAllocationsForAllVestings";
      // const transactionParams = [
      //   "44347983f159218627451789ef61efd00ee22c17"
      // ]

    // const chainCodeName = "kalpacc";
    // const transactionName = "GetGasFees";
    // const assetValue = "Assetgaurav508909095";
    // const transactionParams = [""]
    //info that is provided by Dapp user
    // const channelName = "kalp";
    // const chainCodeName = "myipr";
    // const transactionName = "IsMinted";
    // const transactionParams = ["Assetgaurav508909095", "ASSET-MYIPR"];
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
    const seed = await getSeedPhrase();
    // const seed = "attack response celery soul during game attend ring paper sure chest sustain";
    // const seed = "able spike survey glue usage income garlic such hip worth limit shift"
    // console.log(`seed is ${seed}`);
    const { pemPublicKey, pemPrivateKey } = await getKeyPairFromSeedPhrase(seed);

    // const pemPublicKey = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE+STgQPfiVstaqHaArhZZtsuSCzOY\nagVtwTcugG/odpaTpOGT/MtPt2RfyUocGDnbKu08YGhXRkXOnals1U3+7A==\n-----END PUBLIC KEY-----"
    // const pemPrivateKey = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCA13P1/t6V2WPWYxu5n\r\n0I0cmky5+LzhFOmet40eOvciLQ==\r\n-----END PRIVATE KEY-----\r\n"
    // const { pemPublicKey, pemPrivateKey } = await getKeyPair();
    // const pemPublicKey = "-----BEGIN PUBLIC KEY----- \r\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEtcE+fd4\/PZ0\/Da10Rz6B03bf395dinSrKt62rPgBaylqIc0fNd7HKDg1oGffFrM3WCZWcLrJR0wm4kKm6HiOfg== \r\n-----END PUBLIC KEY-----";
    // const pemPrivateKey = "-----BEGIN PRIVATE KEY----- \r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCDKHFZFhSXlQI0MjsVm \r\nniEm+1thW2xC1t\/MqJhhhRQ0PQ== \r\n-----END PRIVATE KEY-----";
    
    // const pemPrivateKey = "-----BEGIN PRIVATE KEY-----\r\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCA13P1/t6V2WPWYxu5n\r\n0I0cmky5+LzhFOmet40eOvciLQ==\r\n-----END PRIVATE KEY-----\r\n"
    // const pemPublicKey = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE+STgQPfiVstaqHaArhZZtsuSCzOYagVtwTcugG/odpaTpOGT/MtPt2RfyUocGDnbKu08YGhXRkXOnals1U3+7A==\n-----END PUBLIC KEY-----\n"

    // const pemPrivateKey = "-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgVc2oc5pW7mejdQlY\nchLukxn+KgxDV1bMehrKkXGt37ChRANCAATm5xxYD9r5pp9IXvd5OWDiKe++eH6k\n+P0+mkp0OKIQSfX4WClMeExQ8fF9rvG4nNe37QGJ0tA1/iySxWjfJfIw\n-----END PRIVATE KEY-----\n"
    // const pemPublicKey = "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE5uccWA/a+aafSF73eTlg4invvnh+\npPj9PppKdDiiEEn1+FgpTHhMUPHxfa7xuJzXt+0BidLQNf4sksVo3yXyMA==\n-----END PUBLIC KEY-----\n";
    // const enrollmentId = "78b8bb4998813f39a582c0a29be132f24a653832";
    // const cert =  "-----BEGIN CERTIFICATE-----\nMIIDazCCAxGgAwIBAgIUZGvFgQwqM4glZ1u7Puo4eTnTMdEwCgYIKoZIzj0EAwIw\ngbgxCzAJBgNVBAYTAlVTMREwDwYDVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJF\nIExBQlMgTExDICAxMDA3IE4gT3JhbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIg\nV2lsbWluZ3RvbiBVLlMgMTk4MDExETAPBgNVBAoTCE1BSSBMYWJzMQ8wDQYDVQQL\nEwZjbGllbnQxIDAeBgNVBAMTF2thbHBzdGFnZW5ldDEtaW50LWFkbWluMB4XDTI0\nMDQwMzA3NDIwMFoXDTI1MDQwMzA3NDgwMFowgboxCzAJBgNVBAYTAlVTMREwDwYD\nVQQIEwhEZWxhd2FyZTFQME4GA1UEBxNHUDJFIExBQlMgTExDICAxMDA3IE4gT3Jh\nbmdlIFN0LiA0dGggRmxvb3IgU3RlIDEzODIgV2lsbWluZ3RvbiBVLlMgMTk4MDEx\nETAPBgNVBAoTCE1BSSBMYWJzMQ4wDAYDVQQLEwVhZG1pbjEjMCEGA1UEAwwaa2Fs\ncF9zdGFnZW5ldDEtc3VwZXItYWRtaW4wWTATBgcqhkjOPQIBBggqhkjOPQMBBwNC\nAATm5xxYD9r5pp9IXvd5OWDiKe++eH6k+P0+mkp0OKIQSfX4WClMeExQ8fF9rvG4\nnNe37QGJ0tA1/iySxWjfJfIwo4H0MIHxMA4GA1UdDwEB/wQEAwIHgDAMBgNVHRMB\nAf8EAjAAMB0GA1UdDgQWBBSnnyxRvy7HMHHluNJwuhfiTHC/DjAfBgNVHSMEGDAW\ngBRcR4QSSVDgTfN5sy2w8Rp4bYOjVzAUBgNVHREEDTALgglsb2NhbGhvc3QwewYI\nKgMEBQYHCAEEb3siYXR0cnMiOnsiYWRtaW4iOiJ0cnVlIiwiaGYuQWZmaWxpYXRp\nb24iOiIiLCJoZi5FbnJvbGxtZW50SUQiOiJrYWxwX3N0YWdlbmV0MS1zdXBlci1h\nZG1pbiIsImhmLlR5cGUiOiJhZG1pbiJ9fTAKBggqhkjOPQQDAgNIADBFAiEAjrW9\nFNkmc06bd7rIi1N56OHnpeZCwoMB6pIoAEtyJyUCIDxYp7fB/KqoRCimOtIgsKtd\nmuMi4I/EeXuukHBuNWeB\n-----END CERTIFICATE-----\n"
 
    console.log(`public is ${pemPublicKey}`);
    console.log(`private is ${pemPrivateKey}`);
    const enrollmentID = await getEnrollmentId(pemPublicKey);
    console.log("EnrollmentId:", enrollmentID);
    const createCSRKey = createCsr(enrollmentID, pemPrivateKey, pemPublicKey);
    console.log("createCSRKey:", createCSRKey);
    localStorage.setItem("enrollmentId", enrollmentID);
    localStorage.setItem("csr", createCSRKey);
    localStorage.setItem("privateKey", pemPrivateKey);
    localStorage.setItem("publicKey", pemPublicKey);
    
    try {
      const enrollmentID = localStorage.getItem("enrollmentId");
      const createCSRKey = localStorage.getItem("csr");
      console.log(`enrollment id is :${enrollmentID} and csr:${createCSRKey}`);
      const encryptedWord = await getSecret(enrollmentID);
      const certificate = await registerAndEnrollUser(
        Network.Stagenet,
        enrollmentID,
        createCSRKey
      );

      // const certificate = await enrollCsr(
      //   Network.Stagenet,
      //   enrollmentID,
      //   encryptedWord,
      //   createCSRKey
      // );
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

  const createCsrhe = async () => {
    const balance = await createCsr("fb9185edc0e4bdf6ce9b46093dc3fcf4eea61c40", "-----BEGIN PRIVATE KEY-----\nMEECAQAwEwYHKoZIzj0CAQYIKoZIzj0DAQcEJzAlAgEBBCDKHFZFhSXlQI0MjsVm\nniEm+1thW2xC1t/MqJhhhRQ0PQ==\n-----END PRIVATE KEY-----", "-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEtcE+fd4/PZ0/Da10Rz6B03bf395dinSrKt62rPgBaylqIc0fNd7HKDg1oGffFrM3WCZWcLrJR0wm4kKm6HiOfg==\n-----END PUBLIC KEY-----")
    console.log("csr", balance)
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

  const [workflowSpec, setWorkflowSpec] = useState("");

  const handleWorkflowFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setWorkflowSpec(e.target.result);
      };
      reader.readAsText(file);
    }
  };

  const handleDeployWorkflow = async () => {
    const privateKeyString = localStorage.getItem("privateKey");
    const publicKeyString = localStorage.getItem("publicKey");
    const cert = localStorage.getItem("cert");
    const enrollmentId = localStorage.getItem("enrollmentId");

 
    const channelName = "kalp-loadnet";
    const chainCodeName = "klp-a3f9c7b1d7-cc"

    // const channelName = "kalptantra";
    // const chainCodeName = "klp-a3f9c7b1d2-cc"

    const transactionName = "StoreContractByteCode"
    const transactionParams =[workflowSpec]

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
      console.log(`transaction data2: ${makeTransaction}`);
    } catch (error) {
      console.log(`error happenned while submitting transaction`,error)
    }
  };
  // Fetch data on component mount (optional)
  useEffect(() => {
    
    //handleClick(); // If you want to automatically fetch data on mount
  }, []);

  return (
    <>
    

    <div className="mt-4 flex">


    <br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>

<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>

<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>

<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>



    <input 
        type="text" 
        value={inputValue} 
        onChange={handleInputChange} 
        placeholder="Enter your KYC details" 
      />
      <button className="mt-2" onClick={handleClickKYC}>Get KYC</button>

      <input 
        type="text" 
        value={inputValueWorkflow} 
        onChange={handleInputChangeWorkflow} 
        placeholder="Trigger Workflow" 
      />
      <button className="mt-2" onClick={handleTriggerWorkflow}>Trigger Workflow</button>
      

      <input 
        type="text" 
        value={inputValueGetChainCode} 
        onChange={handleInputChangeGetChainCode} 
        placeholder="Get Chain Code" 
      />
      <button className="mt-2" onClick={handleGetChainCode}>Get Chain Code</button>

      <input 
        type="text" 
        value={inputValueGetWorkflowStatus} 
        onChange={handleInputChangeGetWorkflowStatus} 
        placeholder="Get Workflow Status" 
      />
      <button className="mt-2" onClick={handleGetWorkflowStatus}>Get Workflow Status</button>

      <button onClick={() => testRPCCall()} className="btn btn-orange" >
                testRPCCall
            </button>
      <button onClick={handleClick}>Write Transaction!</button>
      <button onClick={handleClickEvaluate}>EvaluateData</button>
      <button onClick={handleClickEvaluate1}>EvaluateData1</button>


      <button onClick={handleClickEvaluateGetTotalClaims}>Get Total Claims</button>
      <button onClick={handleClickEvaluateGetAllocationAfterVesting}>Get Allocations for all vestings</button>

      <button onClick={handleClickEvaluateAllowance}>Get Allowance</button>
      <button onClick={handleClickEvaluateGetTotalUTXO}>Get Total Sum UTXO</button>
      <button onClick={handleClickEvaluateFoundation}>Get balance of Contract admin</button>
      <button onClick={handleClickEvaluateVesting}>Get balance of Vesting contract</button>
      <button onClick={handleClickCreateKeys}>Create and Register keys</button>
      <button onClick={handleClickCreateRS}>Create R and S</button>
      <button onClick={handleClickGetBalance}>Get Balance</button>
      <button onClick={handleClickGetBalanceOfBridgeCOntract}>Get Balance of bridge contract</button>
      <button onClick={createCsrhe}>createCsr</button>
      <input type="file" onChange={handleRechargeFromFile} className="mb-4" /> 
      <p>{responseData}</p>


      <div className="mt-4">
  <input 
    type="file" 
    onChange={handleWorkflowFileUpload} 
    accept=".txt,.json,.yaml,.yml"
    className="mb-2"
  />
  <button onClick={handleDeployWorkflow}>Deploy Workflow</button>
</div>
    </div>
    </>
  );
}


