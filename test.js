var pbkdf2 = require('pbkdf2')
const CryptoJS = require('crypto-js');

// var derivedKey = CryptoJS.PBKDF2('Password@1234', 'salt', {
//     keySize: 256 / 64,
//     iterations: 2
//   }).toString()
// var derivediv = CryptoJS.PBKDF2('Password@1234', 'salt', {
//     keySize: 256 / 128,
//     iterations: 1
//   }).toString()
// const key = CryptoJS.enc.Utf8.parse(derivedKey);
// console.log(`key is :${key}`)

// const iv = CryptoJS.enc.Utf8.parse(derivediv);
// //const plaintext = "-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgIMazKAzsCISnDcOWb5Hz7fa1O+LtG5GV/3wfNYFAnO+hRANCAAR2MGEzIjPumDG1NdpKugdnc6zMgRW+3yDBntj/ArrA9FgPseGjIsdxf0o0tHYtmQ6T0E4kQnTlEKBcb3ZPQrOx\n-----END PRIVATE KEY-----"
// const plaintext = "-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgK4aFPFmCk1XDNcPg2Mj52i1oB/HaOB9McuwWfValZwihRANCAARSpiUUXNDBvPu2aQDCmMlND3uO56jc22oROfxfmmUbOp8gGQJB4RMxhLJS3CYk82cxz1c7VUm7Sr3MRCaBtjnw\n-----END PRIVATE KEY-----"

// function encryptAESCBC(plaintext, key, iv) {
//     const cipher = CryptoJS.AES.encrypt(plaintext, key, { iv: iv });
//     const ciphertext = cipher.toString();
//     console.log(`ciphertext : ${ciphertext}`)
//   }
// encryptAESCBC(plaintext,key,iv)

// console.log(derivedKey)
// console.log(derivediv)

// // const word = "-----BEGIN PRIVATE KEY-----MIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgK4aFPFmCk1XDNcPg2Mj52i1oB/HaOB9McuwWfValZwihRANCAARSpiUUXNDBvPu2aQDCmMlND3uO56jc22oROfxfmmUbOp8gGQJB4RMxhLJS3CYk82cxz1c7VUm7Sr3MRCaBtjnw-----END PRIVATE KEY-----";
// // const newWord = word.slice(0, 27) + "\\n" + word.slice(27) 
// // const targetLetter = "-----END PRIVATE KEY-----";
// // const longnewword= newWord.replace(targetLetter, `\\n${targetLetter}`);
// // console.log(longnewword); 


// //this secret is your password .The password that user will give (later we will derived iv and key from password which willbe used to encrypt private key)
// // const secret = "Password@123"

// // //derived key or key
// // const derivedKey = CryptoJS.PBKDF2(secret, 'salt', {
// //   keySize: 256 / 64,
// //   iterations: 2
// // }).toString()

// // //derived iv or iv
// // const derivediv = CryptoJS.PBKDF2(secret, 'salt', {
// //   keySize: 256 / 128,
// //   iterations: 1
// // }).toString()
// // const key = CryptoJS.enc.Utf8.parse(derivedKey);
// // const iv = CryptoJS.enc.Utf8.parse(derivediv);


// // //this is user private key
// // const plaintext = "-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgIMazKAzsCISnDcOWb5Hz7fa1O+LtG5GV/3wfNYFAnO+hRANCAAR2MGEzIjPumDG1NdpKugdnc6zMgRW+3yDBntj/ArrA9FgPseGjIsdxf0o0tHYtmQ6T0E4kQnTlEKBcb3ZPQrOx\n-----END PRIVATE KEY-----"
// // function encryptAESCBC(plaintext, key, iv) {
// //   const cipher = CryptoJS.AES.encrypt(plaintext, key, { iv: iv });
// //   const ciphertext = cipher.toString();
// //   console.log(`encrypted private key is  : ${ciphertext}`)
// //   console.log(`derived key is :${derivedKey}`)
// //   console.log(`derived iv is :${derivediv}`)
// // }
// // encryptAESCBC(plaintext,key,iv)




// test 2

// class WordEncryptor {
//   encryptWord(word) {
//       const baseCharacterSet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+-=[]{}|;:,.<>?0123456789';
//       const baseLength = baseCharacterSet.length;

//       // Function to get a random character from a given character set
//       const getRandomChar = (charSet) => {
//           return charSet.charAt(Math.floor(Math.random() * charSet.length));
//       };

//       // Randomly generate characters to meet encryption criteria
//       let encryptedString = word;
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
// const encryptor = new WordEncryptor();
// const encryptedWord = encryptor.encryptWord("vishal");
// console.log(encryptedWord);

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

// Create an instance of WordEncryptor with a fixed seed (e.g., 42)
const encryptor = new WordEncryptor(90);


const encryptedWord = encryptor.encryptWord("e1646dcd0b72587ae3ae56e426fe5ef78164b8e0");

console.log(encryptedWord);







