import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8000/').then(res => setMessage(res.data.message));
    axios.get('http://localhost:8000/api/items/5').then(res => console.log(res.data));
  }, []);

  return (
    <div>
      <h1>FastAPI + React Boilerplate</h1>
      <p>Backend: {message}</p>
    </div>
  );
}

export default App;
