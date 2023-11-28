var pbkdf2 = require('pbkdf2')
const CryptoJS = require('crypto-js');

var randomstring = require("randomstring");

function convertToRandomAlphanumeric(inputString, length) {
  const alphanumericChars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let alphanumericString = '';

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * alphanumericChars.length);
    alphanumericString += alphanumericChars.charAt(randomIndex);
  }

  return alphanumericString;
}

const originalString = "Password@1234";
const randomAlphanumericString = convertToRandomAlphanumeric(originalString, 16);
console.log(`Original String: ${originalString}`);
console.log(`Random Alphanumeric String: ${randomAlphanumericString}`);


var derivedKey = CryptoJS.PBKDF2('Password@1234', 'salt', {
    keySize: 256 / 64,
    iterations: 2
  }).toString()
var derivediv = CryptoJS.PBKDF2(randomAlphanumericString, 'salt', {
    keySize: 256 / 128,
    iterations: 1
  }).toString()
const key = CryptoJS.enc.Utf8.parse(derivedKey);
console.log(`key is :${key}`)
// const iv = CryptoJS.enc.Utf8.parse(derivediv);
// console.log(`iv is ${iv}`)

const iv = CryptoJS.enc.Utf8.parse(randomAlphanumericString);
console.log(`iv is ${iv}`)


const plaintext ="-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgVpn/2Kt1w8lfPnuDVfq5XIWIMXu22Rx06KcwAlEdJG2hRANCAASc6y2j7t2O1usLrEyYcfQKqgDBeWkn1NOPBF9W8uW9jezUAF2jgLOYi6D68e+RbTyQQtme2fuJ4I9VPHEvI5wL\n-----END PRIVATE KEY-----"
//const plaintext ="-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgBIvYM3D9cRijONL3Tbe2MYybREAJv6yTzCuWyxN9sDChRANCAASpogWIqTXnX0tDmMtdqkQFoczV9U1N3RhiWvrOkULX2lfze3eUKn5//mzdQ9hI/CBUGvk2vxBIVoiD97vsfzSf\n-----END PRIVATE KEY-----"
function encryptAESCBC(plaintext, key, iv) {
    const cipher = CryptoJS.AES.encrypt(plaintext, key, { iv: iv });
    const ciphertext = cipher.toString();
    console.log(`ciphertext : ${ciphertext}`)
  }
encryptAESCBC(plaintext,key,iv)

console.log(derivedKey.length)
// console.log(derivediv.length)
console.log(randomAlphanumericString.length)
console.log(derivedKey)
console.log(randomAlphanumericString)