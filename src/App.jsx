import React, { useState, useEffect } from 'react';

// --- Componentes de la Página ---

const LoginPage = ({ setToken }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const response = await fetch('https://jwt-demo-backend-kevin.onrender.com/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await response.json();
    if (response.ok) {
      localStorage.setItem('token', data.token);
      setToken(data.token);
    } else {
      setError(data.message);
    }
  };

  return (
    <div className="w-full max-w-sm">
      <div className="flex items-start p-4 mb-6 text-sm text-blue-200 bg-blue-900/50 rounded-lg border border-blue-500" role="alert">
        <svg className="w-5 h-5 inline mr-3" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path></svg>
        <div>
          <h3 className="font-bold">Demo Credentials</h3>
          <p>First, register a user with the provided `curl` command, then log in using those credentials (e.g., `testuser` / `password123`).</p>
        </div>
      </div>
      <h2 className="text-3xl font-bold mb-6 text-center">Login</h2>
      <form onSubmit={handleSubmit} className="bg-white/10 p-8 rounded-lg shadow-lg">
        {error && <p className="text-red-400 mb-4">{error}</p>}
        <input type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" className="w-full p-3 mb-4 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:border-pink-500" />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="w-full p-3 mb-4 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:border-pink-500" />
        <button type="submit" className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 rounded">Login</button>
      </form>
    </div>
  );
};

// --- Componente del Dashboard (ACTUALIZADO) ---
const DashboardPage = ({ setToken }) => {
  const [message, setMessage] = useState('');
  // Nuevo estado para guardar el token
  const [sessionToken, setSessionToken] = useState(localStorage.getItem('token'));
  
  useEffect(() => {
    const fetchDashboard = async () => {
      const token = localStorage.getItem('token');
      const response = await fetch('https://jwt-demo-backend-kevin.onrender.com/api/auth/login', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if(response.ok) {
        setMessage(data.message);
      } else {
        handleLogout();
      }
    };
    fetchDashboard();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  return (
    <div className="text-center w-full max-w-2xl">
      <h1 className="text-4xl font-bold mb-4">Dashboard</h1>
      <p className="text-xl text-pink-400 mb-8">{message}</p>
      
      {/* --- NUEVA SECCIÓN PARA MOSTRAR EL TOKEN --- */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-2">Your Session JWT:</h2>
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 break-words text-left">
          <p className="text-green-400 text-sm">{sessionToken}</p>
        </div>
      </div>
      {/* --- FIN DE LA SECCIÓN DEL TOKEN --- */}
      
      <button onClick={handleLogout} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-6 rounded">Logout</button>
    </div>
  );
};


function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center font-sans p-4">
      {token ? <DashboardPage setToken={setToken} /> : <LoginPage setToken={setToken} />}
    </div>
  );
}

export default App; 