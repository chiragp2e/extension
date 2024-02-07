import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ImportWallet = () => {
    const navigate = useNavigate();
    const [seedPhrase, setSeedPhrase] = useState('');
    const [socket, setSocket] = useState(null);
    const [socketReady, setSocketReady] = useState(false);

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

    const handleConfirmationClick = async() => {
        const enrollmentId = localStorage.getItem('enrollmentId')
          console.log(`enrollment id is ${enrollmentId}`)
          const endpoint = 'https://dev-userreg-gov.p2eppl.com/v1/pki/isuserenrolled';
          const headers = {
              'Authorization': 'f5b1aca0717e01d0dbca408d281e9e5145250acb146ff9f0844d53e95aab30b5',
              'Content-Type': 'application/json'
          };
          const body = {
              "enrollmentid": enrollmentId,
          };
          const response = await fetch(endpoint, {
              method: 'POST',
              headers: headers,
              body: JSON.stringify(body)
          });

          if (response.ok) {
              console.log("correct enrollmentid")
              navigate('/Signup');
          } else {
            console.log("Invalid Seedphrase");
          }
    };
    const next = () => {
        navigate('/Signup');
    };

    return (
        <div style={{ maxWidth: '400px', margin: 'auto', marginTop: '50px', padding: '20px', border: '1px solid #ccc' }}>
            <label htmlFor="importSeedPhrase">Enter 12-word Seed Phrase:</label>
            <textarea
                id="importSeedPhrase"
                rows="3"
                style={{ width: '100%', marginTop: '5px' }}
                placeholder="Type or paste 12-word seed phrase here..."
                value={seedPhrase}
                onChange={(e) => setSeedPhrase(e.target.value)}
            />
            <div style={{ marginTop: '10px' }}>
                <button onClick={handleConfirmationClick} style={{ padding: '5px 10px' }}>
                    Confirm
                </button>
                <button onClick={next} style={{ padding: '5px 10px' }}>
                    Next
                </button>
            </div>
        </div>
    );
};

export default ImportWallet;
