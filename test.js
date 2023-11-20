// var pbkdf2 = require('pbkdf2')
// const CryptoJS = require('crypto-js');
// // const crypto = require('crypto')

// var derivedKey = CryptoJS.PBKDF2('Password@123', 'salt', {
//     keySize: 256 / 64,
//     iterations: 2
//   }).toString()
// var derivediv = CryptoJS.PBKDF2('Password@123', 'salt', {
//     keySize: 256 / 128,
//     iterations: 1
//   }).toString()

// const key = CryptoJS.enc.Utf8.parse(derivedKey);
// const iv = CryptoJS.enc.Utf8.parse(derivediv);
// const plaintext ="-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgVpn/2Kt1w8lfPnuDVfq5XIWIMXu22Rx06KcwAlEdJG2hRANCAASc6y2j7t2O1usLrEyYcfQKqgDBeWkn1NOPBF9W8uW9jezUAF2jgLOYi6D68e+RbTyQQtme2fuJ4I9VPHEvI5wL\n-----END PRIVATE KEY-----"
// function encryptAESCBC(plaintext, key, iv) {
//     const cipher = CryptoJS.AES.encrypt(plaintext, key, { iv: iv });
//     const ciphertext = cipher.toString();
//     console.log(`ciphertext : ${ciphertext}`)
//   }
// encryptAESCBC(plaintext,key,iv)

// console.log(derivedKey.length)
// console.log(derivediv.length)
// console.log(derivedKey)
// console.log(derivediv)

var randomstring = require("randomstring");
function b (){
 const finalValue =  randomstring.generate({
    length: 16,
    charset: 'alphabetic'
  });
  console.log(`finla value is ${finalValue}`)
}
b()