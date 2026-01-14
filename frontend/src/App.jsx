import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [message, setMessage] = useState('');

  const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000"

  useEffect(() => {
    axios.get(`${BASE_URL}`).then(res => setMessage(res.data.message));
    axios.get(`${BASE_URL}/api/items/5`).then(res => console.log(res.data));
  }, []);

  return (
    <div>
      <h1>FastAPI + React Boilerplate</h1>
      <p>Backend: {message}</p>
    </div>
  );
}

export default App;
