import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Start() {
    const navigate = useNavigate();
    const [selectedFile, setSelectedFile] = useState(null);
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        const hasAccount = localStorage.getItem('Password');
        if (hasAccount) {
            navigate('/Login');
        }
    }, []);

    const createAccount = () => {
        navigate('/Seedphrase');
    };
    const importSeedPhrase = () => {
        navigate('/Importwallet');
    };

    // const handleFileChange = (event) => {
    //     const file = event.target.files[0];
    //     // Validate if the selected file is a JSON file
    //     if (file && file.type === 'application/json') {
    //         setSelectedFile(file);
    //         const reader = new FileReader();
    //         reader.onload = async (e) => {
    //             const fileContents = e.target.result;
    //             try {
    //                 const parsedData = JSON.parse(fileContents);
    //                 const structuredData = {
    //                     enrollmentId: parsedData.enrollmentId,
    //                     PrivateKey: parsedData.privateKey,
    //                     csr: parsedData.csr,
    //                     iv: parsedData.iv,
    //                     key: parsedData.key,
    //                     publicCertificate: parsedData.publicCertificate,
    //                     secret: parsedData.secret,
    //                     assets:parsedData.assets
    //                 };
    //                 console.log('Structured File Contents:', structuredData);

    //                 const {
    //                     enrollmentId,
    //                     PrivateKey,
    //                     csr,
    //                     iv,
    //                     key,
    //                     publicCertificate,
    //                     secret,
    //                     assets
    //                 } = structuredData;

                    // const endpoint = 'https://dev-userreg-gov.p2eppl.com/v1/pki/isuserenrolled';
                    // const headers = {
                    //     'Authorization': 'f5b1aca0717e01d0dbca408d281e9e5145250acb146ff9f0844d53e95aab30b5',
                    //     'Content-Type': 'application/json'
                    // };
                    // const body = {
                    //     "enrollmentid": enrollmentId,
                    // };
                    // const response = await fetch(endpoint, {
                    //     method: 'POST',
                    //     headers: headers,
                    //     body: JSON.stringify(body)
                    // });

                    // if (response.ok) {
                    //     console.log("correct enrollmentid")
                    //     localStorage.setItem('enrollmentId', enrollmentId);
                    //     localStorage.setItem('privateKey', PrivateKey);
                    //     localStorage.setItem('csr', csr);
                    //     localStorage.setItem('iv', iv);
                    //     localStorage.setItem('key', key);
                    //     localStorage.setItem('publicCertificate', publicCertificate);
                    //     localStorage.setItem('secret', secret);
                    //     localStorage.setItem('assets', assets);
                    //     navigate('/Signup');
                    // } else {
                    //     setErrorMessage("Invalid data. Please select a valid JSON file.");
                    // }

    //             } catch (error) {
    //                 console.error('Error parsing JSON:', error);
    //                 setErrorMessage("Error parsing JSON. Please select a valid JSON file.");
    //             }
    //         };
    //         reader.readAsText(file);
    //     } else {
    //         // Alert the user about selecting only JSON files
    //         setErrorMessage("Please select a JSON file.");
    //     }
    // };

    return (
        <div className="my-2">
            {errorMessage && <p className="error-message">{errorMessage}</p>}
            <button type="button" className="btn btn-primary d-block mb-2" onClick={createAccount}>
                Create new Wallet
            </button>
            <button type="button" className="btn btn-primary d-block mb-2" onClick={importSeedPhrase}>
            Import existing wallet
            </button>
            {/* <label className="btn btn-primary d-block">
                Import existing wallet
                <input
                    type="file"
                    style={{ display: 'none' }}
                    accept=".json"
                    onChange={handleFileChange}
                />
            </label> */}
        </div>
    );
}
