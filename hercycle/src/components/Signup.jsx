import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Calendar, ArrowRight, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [dob, setDob] = useState('');
  
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    signup(name, email, password, dob);
    navigate('/'); 
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-custom-light p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl border border-white">
        <div className="text-center mb-8">
          <div className="inline-block p-3 bg-pink-100 rounded-full mb-4">
            <Heart className="text-custom-pink fill-current" size={32} />
          </div>
          <h2 className="text-3xl font-bold text-custom-dark">Join HerCycle</h2>
          <p className="text-gray-500 mt-2">Create your free account today</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
            <div className="relative">
              <User size={18} className="absolute left-3 top-3 text-gray-400" />
              <input required type="text" value={name} onChange={(e)=>setName(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-custom-pink" placeholder="Jane Doe" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Email</label>
            <div className="relative">
              <Mail size={18} className="absolute left-3 top-3 text-gray-400" />
              <input required type="email" value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-custom-pink" placeholder="jane@example.com" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Date of Birth</label>
            <div className="relative">
              <Calendar size={18} className="absolute left-3 top-3 text-gray-400" />
              <input required type="date" value={dob} onChange={(e)=>setDob(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-custom-pink text-gray-600" />
            </div>
            <p className="text-xs text-gray-400 mt-1">We use this to curate age-appropriate content.</p>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Password</label>
            <div className="relative">
              <Lock size={18} className="absolute left-3 top-3 text-gray-400" />
              <input required type="password" value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-custom-pink" placeholder="••••••••" />
            </div>
          </div>

          <button type="submit" className="w-full bg-custom-dark text-white py-3 rounded-xl font-bold text-lg hover:bg-custom-purple transition flex items-center justify-center gap-2 mt-6">
            Create Account <ArrowRight size={20} />
          </button>
        </form>

        <p className="mt-6 text-center text-gray-600">
          Already have an account? <Link to="/login" className="text-custom-pink font-bold hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;