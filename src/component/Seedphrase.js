import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ethers } from 'ethers';

const Seedphrase = () => {
  const [seedPhrase, setSeedPhrase] = useState('');
  const [socket, setSocket] = useState(null);
  const [socketReady, setSocketReady] = useState(false);
  const navigate = useNavigate();

  const handleCopyClick = () => {
    navigator.clipboard.writeText(seedPhrase);
    alert('Seed phrase copied to clipboard!');
  };

  const handleNextClick = () => {
    navigate('/Signup');
  };

  const handlePreClick = () =>{
    navigate('/');
  }

  useEffect(() => {
    const generateRandomMnemonic = async () => {
      try {
        // const response = await fetch('http://localhost:1270/generate-mnemonic');
        // const data = await response.json();
        //setSeedPhrase(data.mnemonic);
        const mnemonic = ethers.Wallet.createRandom().mnemonic.phrase;
        console.log(`seedphrase by ethers is ${mnemonic}`)
        setSeedPhrase(mnemonic);
      } catch (error) {
        console.error('Error fetching mnemonic:', error);
      }
    };
    generateRandomMnemonic();
  }, []);

  useEffect(() => {
    console.log("start 1st page ");
    const newSocket = new WebSocket("ws://localhost:5000/ws");
    setSocket(newSocket);
    newSocket.onopen = () => {
      setSocketReady(true); // WebSocket is ready
    };
    newSocket.onmessage = (event) => {
      const response1 = JSON.parse(event.data);
      const response = JSON.stringify(response1);
      console.log(`response is ${response}`);
      const enrollmentId1 = JSON.stringify(response1.enrollmentId);
      let enrollmentId = enrollmentId1.replace(/^"(.*)"$/, "$1");
      const privateKey = response1.privateKey;
      console.log(privateKey);
      const csr = response1.csr;
      console.log(csr);
      localStorage.setItem("enrollmentId", enrollmentId);
      localStorage.setItem("csr", csr);
      localStorage.setItem("privateKey", privateKey);
    };
    return () => {
      newSocket.close();
    };
  }, [navigate]);
  const sendMessage = async () => {
    if (socket && socket.readyState === WebSocket.OPEN) {
      const newSeedphrase = seedPhrase
      console.log(`seedphrase inside socket is ${newSeedphrase}`)
      const messageObject =`keygen ${newSeedphrase}` ;
      console.log(`finla messageobject is :${messageObject}`);
      await socket.send(messageObject);
    }
  };
  sendMessage();


  return (
    <div style={{ maxWidth: '400px', margin: 'auto', marginTop: '50px', padding: '20px', border: '1px solid #ccc' }}>
      <label htmlFor="seedPhrase">Enter 12-word Seed Phrase:</label>
      <textarea
        id="seedPhrase"
        rows="3"
        style={{ width: '100%', marginTop: '5px' }}
        placeholder="Type or paste 12-word seed phrase here..."
        value={seedPhrase}
        onChange={(e) => setSeedPhrase(e.target.value)}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
        <button onClick={handleCopyClick} style={{ padding: '5px 10px' }}>
          Copy to Clipboard
        </button>
        <button onClick={handleNextClick} style={{ padding: '5px 10px' }}>
          Next
        </button>
        <button onClick={handlePreClick} style={{ padding: '5px 10px' }}>
          Previous
        </button>
      </div>
    </div>
  );
};

export default Seedphrase;
