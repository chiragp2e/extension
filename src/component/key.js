import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CryptoJS from 'crypto-js';

export default function Key() {
  const [privateKey, setPrivateKey] = useState('');
  const [message, setMessage] = useState('');
  
  const navigate = useNavigate();
  const backSign = () =>{
    navigate('/Sign');
  }
  const handleSubmit = () => {
    const key = CryptoJS.enc.Utf8.parse('my32digitkey12345678901234567890');
    const iv = CryptoJS.enc.Utf8.parse('my16digitIvKey12');
    let plaintext = privateKey;
    function encryptAESCBC(plaintext, key, iv) {
      const cipher = CryptoJS.AES.encrypt(plaintext, key, { iv: iv });
      const ciphertext = cipher.toString();
      console.log(`ciphertext : ${ciphertext}`)
      localStorage.setItem('privateKey', ciphertext);
    }
    encryptAESCBC(plaintext,key,iv)
    console.log('Private Key:', privateKey);
    setMessage('Data stored successfully');
  };

  return (
    <>
      <div>
        <label htmlFor="privateKey">Private Key:</label>
        <textarea
          id="privateKey"
          value={privateKey}
          onChange={(e) => setPrivateKey(e.target.value)}
          className="customTextarea"
        />
      </div>

      <button onClick={handleSubmit}>Submit</button>
      <button onClick={backSign}>back</button>
      {message && <p>{message}</p>}
    </>
  );
}
