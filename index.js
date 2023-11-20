const CryptoJS =  require('crypto-js');

const key = CryptoJS.enc.Utf8.parse('my32digitkey12345678901234567890');
const iv = CryptoJS.enc.Utf8.parse('my16digitIvKey12');
//let plaintext = "-----BEGIN PRIVATE KEY-----\nMIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgVpn/2Kt1w8lfPnuDVfq5XIWIMXu22Rx06KcwAlEdJG2hRANCAASc6y2j7t2O1usLrEyYcfQKqgDBeWkn1NOPBF9W8uW9jezUAF2jgLOYi6D68e+RbTyQQtme2fuJ4I9VPHEvI5wL\n-----END PRIVATE KEY-----"
let plaintext = `-----BEGIN PRIVATE KEY-----
MIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQgVpn/2Kt1w8lfPnuDVfq5XIWIMXu22Rx06KcwAlEdJG2hRANCAASc6y2j7t2O1usLrEyYcfQKqgDBeWkn1NOPBF9W8uW9jezUAF2jgLOYi6D68e+RbTyQQtme2fuJ4I9VPHEvI5wL
-----END PRIVATE KEY-----`

function encryptAESCBC(plaintext, key, iv) {
  const cipher = CryptoJS.AES.encrypt(plaintext, key, { iv: iv });
  const ciphertext = cipher.toString();
  console.log(`ciphertext : ${ciphertext}`)
}
encryptAESCBC(plaintext,key,iv)