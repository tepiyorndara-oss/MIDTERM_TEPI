import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AppContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(username, password)) {
      navigate('/admin');
    } else {
      setError('Invalid username or password. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] flex items-center justify-center p-4">
      
      <div className="bg-[#F3EEE6] border border-[#E5DFD5] p-8 md:p-10 rounded-2xl shadow-sm w-full max-w-md">
        
       
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif font-bold tracking-widest text-[#2D312E]">
            SEAN SKIN
          </h1>
          <p className="text-xs font-sans tracking-wider uppercase text-[#7F8C7D] mt-2">
            Natural • Minimal • Glowing
          </p>
          <div className="w-12 h-[1px] bg-[#E5DFD5] mx-auto mt-4"></div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-600 p-3 rounded-lg text-sm mb-6 text-center font-medium">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-[#4A4E4B] mb-2">
              Username
            </label>
            <input
              type="text"
              className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-3 rounded-lg text-[#2D312E] placeholder-[#A3A8A4] focus:outline-none focus:border-[#7F8C7D] transition-colors"
              placeholder="admin"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-[#4A4E4B] mb-2">
              Password
            </label>
            <input
              type="password"
              className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-3 rounded-lg text-[#2D312E] placeholder-[#A3A8A4] focus:outline-none focus:border-[#7F8C7D] transition-colors"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#2D312E] hover:bg-[#4A4E4B] text-[#FBF9F5] font-medium py-3 rounded-lg transition-all duration-200 shadow-sm mt-2 tracking-wider"
          >
            SIGN IN TO ADMIN
          </button>
        </form>


        <p className="text-center text-xs text-[#7F8C7D] mt-8">
          Username admin | Password 123456
        </p>
        
        <p className="text-center text-xs text-[#7F8C7D] mt-2">
          © 2026 SEAN SKIN. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Login;