import React from 'react';
import { Clock, Users, Target, Filter } from 'lucide-react';

// Reusable Card Component
const CampaignCard = ({ title, raised, goal, category, daysLeft, donorCount, imageColor }) => {
  const percentage = Math.min((raised / goal) * 100, 100);
  
  return (
    <div className="bg-[#ffffdb] rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition duration-300 border border-gray-100 flex flex-col h-full">
      {/* Card Image Area */}
      <div className={`h-48 ${imageColor} relative`}>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-custom-dark shadow-sm">
          {category}
        </div>
      </div>
      
      {/* Card Content */}
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-custom-dark mb-2">{title}</h3>
        
        {/* Metadata Row */}
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
          <div className="flex items-center gap-1">
            <Clock size={14} className="text-custom-pink"/>
            <span>{daysLeft} days left</span>
          </div>
          <div className="flex items-center gap-1">
            <Users size={14} className="text-custom-purple"/>
            <span>{donorCount} donors</span>
          </div>
        </div>
        
        {/* Progress Section */}
        <div className="mt-auto">
          <div className="flex justify-between items-end mb-2">
            <div>
              <span className="text-2xl font-bold text-custom-dark">${raised.toLocaleString()}</span>
              <span className="text-xs text-gray-500 ml-1">raised</span>
            </div>
            <div className="text-right">
              <span className="text-sm font-semibold text-gray-600">Goal: ${goal.toLocaleString()}</span>
            </div>
          </div>
          
          <div className="w-full bg-gray-100 rounded-full h-3 mb-4">
            <div 
              className="bg-gradient-to-r from-custom-pink to-custom-purple h-3 rounded-full shadow-md" 
              style={{width: `${percentage}%`}}
            ></div>
          </div>
          
          <button className="w-full group bg-white border-2 border-custom-dark text-custom-dark py-2.5 rounded-xl font-bold hover:bg-custom-dark hover:text-white transition flex items-center justify-center gap-2">
            <Target size={18} /> Donate Now
          </button>
        </div>
      </div>
    </div>
  );
}

const Fundraiser = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header with Filters */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-bold text-custom-dark mb-2">Impact Campaigns</h1>
            <p className="text-gray-600">Directly fund hygiene kits, education, and infrastructure.</p>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:border-custom-purple text-gray-700">
              <Filter size={16} /> Filter
            </button>
            <select className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium outline-none focus:border-custom-purple text-gray-700">
              <option>Most Urgent</option>
              <option>Newest</option>
              <option>Almost Funded</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <CampaignCard 
            title="Sanitary Kits for Rural Schools" 
            raised={12500} 
            goal={15000} 
            category="Hygiene"
            daysLeft={12}
            donorCount={340}
            imageColor="bg-gradient-to-tr from-pink-400 to-pink-300"
          />
          <CampaignCard 
            title="Menstrual Health Workshops" 
            raised={3200} 
            goal={8000} 
            category="Education"
            daysLeft={45}
            donorCount={89}
            imageColor="bg-gradient-to-tr from-purple-400 to-purple-300"
          />
          <CampaignCard 
            title="Build School Restrooms" 
            raised={45000} 
            goal={50000} 
            category="Infrastructure"
            daysLeft={5}
            donorCount={1205}
            imageColor="bg-gradient-to-tr from-gray-700 to-gray-600"
          />
        </div>
      </div>
    </div>
  );
};

export default Fundraiser;