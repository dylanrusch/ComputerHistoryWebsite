import React, { useState } from 'react';
import axios from 'axios';

const Login = ({ setStep }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8080/api/auth/login', {
        email,
        password,
      });
  
      console.log("Login Response:", response.data);
  
      const { user } = response.data;
      // Save user data (no password)
      localStorage.setItem('user', JSON.stringify({
        username: user.username,
        email: user.email,
      }));
     localStorage.setItem('userEmail', user.email);

      setStep('home');
    } catch (err) {
      console.error("Login Error:", err.response?.data || err.message);
      setError('Invalid email or password');
    }
  };
  

  return (
    <div className="p-6 max-w-md mx-auto bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
          required
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded">Login</button>
        <button type="button" onClick={() => setStep('signup')} className="w-full mt-2 text-blue-600">Create an account</button>
      </form>
    </div>
  );
};

export default Login;
