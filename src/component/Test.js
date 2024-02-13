import React,{ useState, useEffect } from 'react'

export default function Test() {
  const [responseData, setResponseData] = useState('');

  const handleClick = async () => {
    const url = 'http://localhost:9000/transaction/proposalbytes'; // Replace with your actual URL
    try {
      const response = await fetch(url);
      const data = await response.json();
      setResponseData(data.message || 'Data received'); // Assuming response has a "message" property
    } catch (error) {
      console.error('Error fetching data:', error);
      setResponseData('Error fetching data');
    }
  };

  // Fetch data on component mount (optional)
  useEffect(() => {
    handleClick(); // If you want to automatically fetch data on mount
  }, []);

  return (
    <div>
      <button onClick={handleClick}>Fetch Data!</button>
      <p>{responseData}</p>
    </div>
  );
}
