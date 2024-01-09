var pbkdf2 = require('pbkdf2')
const CryptoJS = require('crypto-js');

var derivedKey = CryptoJS.PBKDF2('Password@1234', 'salt', {
    keySize: 256 / 64,
    iterations: 2
  }).toString()
var derivediv = CryptoJS.PBKDF2('Password@1234', 'salt', {
    keySize: 256 / 128,
    iterations: 1
  }).toString()
const key = CryptoJS.enc.Utf8.parse(derivedKey);
console.log(`key is :${key}`)

const iv = CryptoJS.enc.Utf8.parse(derivediv);
//const plaintext = "-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgIMazKAzsCISnDcOWb5Hz7fa1O+LtG5GV/3wfNYFAnO+hRANCAAR2MGEzIjPumDG1NdpKugdnc6zMgRW+3yDBntj/ArrA9FgPseGjIsdxf0o0tHYtmQ6T0E4kQnTlEKBcb3ZPQrOx\n-----END PRIVATE KEY-----"
const plaintext = "-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgK4aFPFmCk1XDNcPg2Mj52i1oB/HaOB9McuwWfValZwihRANCAARSpiUUXNDBvPu2aQDCmMlND3uO56jc22oROfxfmmUbOp8gGQJB4RMxhLJS3CYk82cxz1c7VUm7Sr3MRCaBtjnw\n-----END PRIVATE KEY-----"

function encryptAESCBC(plaintext, key, iv) {
    const cipher = CryptoJS.AES.encrypt(plaintext, key, { iv: iv });
    const ciphertext = cipher.toString();
    console.log(`ciphertext : ${ciphertext}`)
  }
encryptAESCBC(plaintext,key,iv)

console.log(derivedKey)
console.log(derivediv)

// const word = "-----BEGIN PRIVATE KEY-----MIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgK4aFPFmCk1XDNcPg2Mj52i1oB/HaOB9McuwWfValZwihRANCAARSpiUUXNDBvPu2aQDCmMlND3uO56jc22oROfxfmmUbOp8gGQJB4RMxhLJS3CYk82cxz1c7VUm7Sr3MRCaBtjnw-----END PRIVATE KEY-----";
// const newWord = word.slice(0, 27) + "\\n" + word.slice(27) 
// const targetLetter = "-----END PRIVATE KEY-----";
// const longnewword= newWord.replace(targetLetter, `\\n${targetLetter}`);
// console.log(longnewword); 


//this secret is your password .The password that user will give (later we will derived iv and key from password which willbe used to encrypt private key)
// const secret = "Password@123"

// //derived key or key
// const derivedKey = CryptoJS.PBKDF2(secret, 'salt', {
//   keySize: 256 / 64,
//   iterations: 2
// }).toString()

// //derived iv or iv
// const derivediv = CryptoJS.PBKDF2(secret, 'salt', {
//   keySize: 256 / 128,
//   iterations: 1
// }).toString()
// const key = CryptoJS.enc.Utf8.parse(derivedKey);
// const iv = CryptoJS.enc.Utf8.parse(derivediv);


// //this is user private key
// const plaintext = "-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgIMazKAzsCISnDcOWb5Hz7fa1O+LtG5GV/3wfNYFAnO+hRANCAAR2MGEzIjPumDG1NdpKugdnc6zMgRW+3yDBntj/ArrA9FgPseGjIsdxf0o0tHYtmQ6T0E4kQnTlEKBcb3ZPQrOx\n-----END PRIVATE KEY-----"
// function encryptAESCBC(plaintext, key, iv) {
//   const cipher = CryptoJS.AES.encrypt(plaintext, key, { iv: iv });
//   const ciphertext = cipher.toString();
//   console.log(`encrypted private key is  : ${ciphertext}`)
//   console.log(`derived key is :${derivedKey}`)
//   console.log(`derived iv is :${derivediv}`)
// }
// encryptAESCBC(plaintext,key,iv)




//test 2

// class WordEncryptor {
//   encryptWord(word) {
//       const baseCharacterSet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+-=[]{}|;:,.<>?0123456789';
//       const baseLength = baseCharacterSet.length;

//       // Function to get a random character from a given character set
//       const getRandomChar = (charSet) => {
//           return charSet.charAt(Math.floor(Math.random() * charSet.length));
//       };

//       // Randomly generate characters to meet encryption criteria
//       let encryptedString = '';
//       encryptedString += getRandomChar('ABCDEFGHIJKLMNOPQRSTUVWXYZ'); // Uppercase
//       encryptedString += getRandomChar('abcdefghijklmnopqrstuvwxyz'); // Lowercase
//       encryptedString += getRandomChar('!@#$%^&*+-='); // Special character
//       encryptedString += getRandomChar('0123456789'); // Number

//       const remainingLength = Math.max(8 - 4, Math.floor(Math.random() * (16 - 4 + 1))); // Ensuring minimum length is 8

//       for (let i = 0; i < remainingLength; i++) {
//           encryptedString += getRandomChar(baseCharacterSet);
//       }

//       // Shuffle the characters to create a random string
//       encryptedString = encryptedString.split('').sort(() => Math.random() - 0.5).join('');
//       return encryptedString;
//   }
// }





