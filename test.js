// var pbkdf2 = require('pbkdf2')
const CryptoJS = require('crypto-js');

// var randomstring = require("randomstring");

// function convertToRandomAlphanumeric(inputString, length) {
//   const alphanumericChars = 'abcdefghijklmnopqrstuvwxyz0123456789';
//   let alphanumericString = '';

//   for (let i = 0; i < length; i++) {
//     const randomIndex = Math.floor(Math.random() * alphanumericChars.length);
//     alphanumericString += alphanumericChars.charAt(randomIndex);
//   }

//   return alphanumericString;
// }

// const originalString = "Password@1234";
// const randomAlphanumericString = convertToRandomAlphanumeric(originalString, 16);
// console.log(`Original String: ${originalString}`);
// console.log(`Random Alphanumeric String: ${randomAlphanumericString}`);


// var derivedKey = CryptoJS.PBKDF2('Password@1234', 'salt', {
//     keySize: 256 / 64,
//     iterations: 2
//   }).toString()
// var derivediv = CryptoJS.PBKDF2(randomAlphanumericString, 'salt', {
//     keySize: 256 / 128,
//     iterations: 1
//   }).toString()
// const key = CryptoJS.enc.Utf8.parse(derivedKey);
// console.log(`key is :${key}`)

// const iv = CryptoJS.enc.Utf8.parse(randomAlphanumericString);
// console.log(`iv is ${iv}`)


// const plaintext = "-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgIMazKAzsCISnDcOWb5Hz7fa1O+LtG5GV/3wfNYFAnO+hRANCAAR2MGEzIjPumDG1NdpKugdnc6zMgRW+3yDBntj/ArrA9FgPseGjIsdxf0o0tHYtmQ6T0E4kQnTlEKBcb3ZPQrOx\n-----END PRIVATE KEY-----"
// function encryptAESCBC(plaintext, key, iv) {
//     const cipher = CryptoJS.AES.encrypt(plaintext, key, { iv: iv });
//     const ciphertext = cipher.toString();
//     console.log(`ciphertext : ${ciphertext}`)
//   }
// encryptAESCBC(plaintext,key,iv)

// console.log(derivedKey.length)
// console.log(randomAlphanumericString.length)
// console.log(derivedKey)
// console.log(randomAlphanumericString)


const CryptoJS = require('crypto-js');

//this secret is your password .The password that user will give (later we will derived iv and key from password which willbe used to encrypt private key)
const secret = "Password@123"

//derived key or key
const derivedKey = CryptoJS.PBKDF2(secret, 'salt', {
  keySize: 256 / 64,
  iterations: 2
}).toString()

//derived iv or iv
const derivediv = CryptoJS.PBKDF2(secret, 'salt', {
  keySize: 256 / 128,
  iterations: 1
}).toString()
const key = CryptoJS.enc.Utf8.parse(derivedKey);
const iv = CryptoJS.enc.Utf8.parse(derivediv);


//this is user private key
const plaintext = "-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgIMazKAzsCISnDcOWb5Hz7fa1O+LtG5GV/3wfNYFAnO+hRANCAAR2MGEzIjPumDG1NdpKugdnc6zMgRW+3yDBntj/ArrA9FgPseGjIsdxf0o0tHYtmQ6T0E4kQnTlEKBcb3ZPQrOx\n-----END PRIVATE KEY-----"
function encryptAESCBC(plaintext, key, iv) {
  const cipher = CryptoJS.AES.encrypt(plaintext, key, { iv: iv });
  const ciphertext = cipher.toString();
  console.log(`encrypted private key is  : ${ciphertext}`)
  console.log(`derived key is :${derivedKey}`)
  console.log(`derived iv is :${derivediv}`)
}
encryptAESCBC(plaintext,key,iv)
