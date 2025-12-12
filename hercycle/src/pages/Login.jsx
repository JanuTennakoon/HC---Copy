import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; 

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  
  // State for form inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const { login } = useAuth(); 
  const navigate = useNavigate(); 

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    const success = login(email, password);

    if (success) {
      navigate('/'); 
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex bg-white">
       {/* Left Side (Same as before, abbreviated for brevity) */}
      <div className="hidden lg:flex w-1/2 bg-custom-dark relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-custom-dark/90 via-purple-900/80 to-custom-purple/60"></div>
        <div className="relative z-10 p-16 text-white max-w-xl">
           <h2 className="text-5xl font-bold mb-6">Welcome Back</h2>
           <p className="text-xl text-gray-200">Student or Lecturer, your portal awaits.</p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-custom-light/30">
        <div className="max-w-md w-full bg-white p-10 rounded-3xl shadow-xl border border-white">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-custom-dark mb-2">Sign In</h2>
            <p className="text-gray-500">Enter your credentials to access the portal</p>
          </div>
          
          {/* Error Message */}
          {error && (
            <div className="mb-4 bg-red-50 text-red-600 p-3 rounded-lg flex items-center gap-2 text-sm">
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail size={20} className="text-gray-400" />
                </div>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-custom-purple focus:ring-4 focus:ring-purple-100 outline-none transition bg-gray-50 focus:bg-white"
                  placeholder="lecturer@hercycle.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock size={20} className="text-gray-400" />
                </div>
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 rounded-xl border border-gray-200 focus:border-custom-purple focus:ring-4 focus:ring-purple-100 outline-none transition bg-gray-50 focus:bg-white"
                  placeholder="••••••••"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-custom-purple"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button type="submit" className="w-full bg-custom-dark text-white py-3.5 rounded-xl font-bold text-lg hover:bg-custom-purple transition duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group">
              Log In <ArrowRight size={20} className="group-hover:translate-x-1 transition"/>
            </button>
          </form>
          
          <div className="mt-6 text-center text-xs text-gray-400">
             <p>Test Creds: lecturer@hercycle.com / 123</p>
             <p>Test Creds: student@hercycle.com / 123</p>
             <p className="mt-8 text-center text-gray-600">
  Don't have an account? <Link to="/signup" className="text-custom-pink font-bold hover:underline">Sign up for free</Link>
</p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;