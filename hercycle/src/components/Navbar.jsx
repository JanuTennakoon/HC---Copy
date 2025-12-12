import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Home, LogIn, LogOut, Menu, GraduationCap, Presentation } from 'lucide-react';
import { useAuth } from '../context/AuthContext'; 

import favicon from '../assets/this.png';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth(); 
  
  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-[#242424] backdrop-blur-md sticky top-0 z-50 border-b border-gray-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          

          <Link to="/" className="flex items-center gap-2 group">
            {/* <div className="bg-gradient-to-br from-custom-pink to-custom-purple p-2 rounded-lg group-hover:rotate-12 transition duration-300 shadow-md">
              <Heart className="text-white w-6 h-6 fill-current" />
            </div> */}
            <div>
              <img src={favicon} alt="HerCycle Logo" className="w-9 h-8" />
            </div>
            <span className="text-3xl font-logo font-normal bg-clip-text text-transparent bg-gradient-to-r from-[#ff55e3] via-custom-purple to-custom-pink pb-1">
              HerCycle
            </span>
          </Link>


          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`flex items-center gap-2  font-medium transition ${isActive('/') ? 'text-custom-purple' : 'text-[#D7D1D0] hover:text-custom-pink'}`}
            >
              <Home size={18} /> Home
            </Link>
            
            <Link 
              to="/fundraiser" 
              className={`flex items-center  gap-2 font-medium transition ${isActive('/fundraiser') ? 'text-custom-purple' : 'text-[#D7D1D0] hover:text-custom-pink'}`}
            >
              <Heart size={18} /> Fundraiser
            </Link>


            {user && (
              <Link 
                to="/education" 
                className={`flex items-center gap-2 font-medium transition ${isActive('/education') ? 'text-custom-purple' : 'text-gray-600 hover:text-custom-pink'}`}
              >
                <GraduationCap size={18} /> Education
              </Link>
            )}

           
            {user && user.role === 'lecturer' && (
              <Link 
                to="/lecture" 
                className={`flex items-center gap-2 font-medium transition ${isActive('/lecture') ? 'text-custom-purple' : 'text-gray-600 hover:text-custom-pink'}`}
              >
                <Presentation size={18} /> Lecture
              </Link>
            )}

           

            {/* Login / Logout Logic */}
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-custom-purple">Hi, {user.name}</span>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-gray-100 text-gray-700 px-5 py-2 rounded-full hover:bg-gray-200 transition font-medium"
                >
                  <LogOut size={18} /> Logout
                </button>
              </div>
            ) : (
              <Link 
                to="/login" 
                className="flex items-center gap-2 bg-custom-dark text-white px-6 py-2.5 rounded-full hover:bg-custom-purple transition duration-300 font-semibold shadow-lg hover:shadow-custom-purple/30 group"
              >
                <LogIn size={18} className="group-hover:translate-x-1 transition" /> Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button className="text-custom-dark hover:text-custom-purple">
              <Menu size={28} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;