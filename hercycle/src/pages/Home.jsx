import React from 'react';
import { PlayCircle, ArrowRight, BookOpen, Activity, Users, CheckCircle2, Star } from 'lucide-react';
import { Link } from 'react-router-dom';


const Home = () => {
  return (
    <div className="bg-custom-light min-h-screen font-sans text-custom-dark">
      
      {/* Hero Section */}
      <div className="relative bg-custom-dark text-white pt-24 pb-32 overflow-hidden">
      
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-custom-purple opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-custom-pink opacity-20 blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-custom-pink animate-ping"></span>
              <span className="text-sm font-medium text-purple-200">New: Cycle AI Assistant is live</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              Understand Your Flow.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-custom-pink to-custom-purple">
                Empower Your Life.
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed">
              Join 10,000+ girls using HerCycle to track their health, access hygiene education, and break the stigma surrounding menstruation.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/login" className="flex items-center justify-center gap-2 bg-gradient-to-r from-custom-pink to-custom-purple text-white px-8 py-4 rounded-full font-bold text-lg hover:opacity-90 transition shadow-lg shadow-custom-purple/25">
                Start Tracking Free <ArrowRight size={20} />
              </Link>
              <button className="flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition backdrop-blur-sm">
                <PlayCircle size={20} /> Watch Demo
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Stats Bar */}
      <div className="bg-custom-purple relative z-20 -mt-10 mx-4 md:mx-auto max-w-6xl rounded-2xl shadow-xl grid grid-cols-2 md:grid-cols-4 gap-8 py-8 px-8 text-white text-center">
        <div>
          <div className="text-3xl font-bold mb-1">10k+</div>
          <div className="text-purple-200 text-sm">Active Users</div>
        </div>
        <div>
          <div className="text-3xl font-bold mb-1">500+</div>
          <div className="text-purple-200 text-sm">Videos Watched</div>
        </div>
        <div>
          <div className="text-3xl font-bold mb-1">$150k</div>
          <div className="text-purple-200 text-sm">Raised for Charity</div>
        </div>
        <div>
          <div className="text-3xl font-bold mb-1">50+</div>
          <div className="text-purple-200 text-sm">Medical Experts</div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-24 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-custom-dark mb-4">Everything You Need</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">We combine medical accuracy with a supportive community to give you the best experience.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-purple-50 hover:border-custom-purple/30 transition group">
            <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 text-custom-purple group-hover:scale-110 transition">
              <BookOpen size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3">Expert Education</h3>
            <p className="text-gray-600">Bite-sized articles and videos created by certified gynecologists to explain your body's changes.</p>
            <ul className="mt-4 space-y-2">
              <li className="flex items-center gap-2 text-sm text-gray-500"><CheckCircle2 size={16} className="text-custom-pink"/> Biology Basics</li>
              <li className="flex items-center gap-2 text-sm text-gray-500"><CheckCircle2 size={16} className="text-custom-pink"/> Hygiene Tips</li>
            </ul>
          </div>

          {/* Feature 2 */}
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-purple-50 hover:border-custom-purple/30 transition group">
            <div className="w-14 h-14 bg-pink-100 rounded-2xl flex items-center justify-center mb-6 text-custom-pink group-hover:scale-110 transition">
              <Activity size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3">Smart Tracking</h3>
            <p className="text-gray-600">Log symptoms, mood, and flow to get accurate predictions for your next cycle and fertile window.</p>
            <ul className="mt-4 space-y-2">
              <li className="flex items-center gap-2 text-sm text-gray-500"><CheckCircle2 size={16} className="text-custom-purple"/> Symptom Logging</li>
              <li className="flex items-center gap-2 text-sm text-gray-500"><CheckCircle2 size={16} className="text-custom-purple"/> Health Alerts</li>
            </ul>
          </div>

          {/* Feature 3 */}
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-purple-50 hover:border-custom-purple/30 transition group">
            <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 text-custom-purple group-hover:scale-110 transition">
              <Users size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3">Safe Community</h3>
            <p className="text-gray-600">A judgment-free zone to ask questions anonymously and share experiences with girls globally.</p>
            <ul className="mt-4 space-y-2">
              <li className="flex items-center gap-2 text-sm text-gray-500"><CheckCircle2 size={16} className="text-custom-pink"/> Moderated Forums</li>
              <li className="flex items-center gap-2 text-sm text-gray-500"><CheckCircle2 size={16} className="text-custom-pink"/> Peer Support</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;