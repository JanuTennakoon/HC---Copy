import React from 'react';
import { BookOpen, PlayCircle, Clock, ArrowRight, CheckCircle, Sparkles, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';
import { useAuth } from '../context/AuthContext';

const Education = () => {
  const { contentList } = useContent();
  const { user } = useAuth();


  const visibleContent = contentList.filter((item) => {
    const minAge = Number(item.minAge || 0);
    if (minAge === 0) return true;
    const userAge = Number(user?.age || 0);
    return userAge >= minAge;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-custom-dark to-[#4D1885] font-sans selection:bg-custom-pink selection:text-white">
      
      {/* --- HERO SECTION --- */}
      <div className="relative bg-custom-dark text-white pb-32 pt-20 overflow-hidden rounded-b-[3rem] shadow-2xl">
     
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-custom-purple opacity-30 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-custom-pink opacity-20 blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-pink-200 text-sm font-medium mb-6">
            <Sparkles size={14} /> Learning Hub
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight">
            Grow With <span className="text-transparent bg-clip-text bg-gradient-to-r from-custom-pink to-custom-purple">Knowledge.</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Curated lessons, expert videos, and articles designed to help you understand your body and health better.
          </p>
        </div>
      </div>

      {/* --- CONTENT GRID --- */}
      <div className="max-w-7xl mx-auto px-6 -mt-20 relative z-20 pb-20">
        
       
        <div className="bg-[#111827] p-2 rounded-2xl shadow-xl mb-12 flex items-center justify-between max-w-4xl mx-auto border border-gray-100/50">
          <div className="flex items-center px-6 py-4 text-gray-400 gap-3 w-full">
            <Search size={20} />
            <span className="text-sm font-medium">Browse {visibleContent.length} resources available for you...</span>
          </div>
          <div className="hidden sm:flex gap-2 pr-2">
            <span className="px-4 py-2 rounded-xl bg-custom-light text-custom-purple font-bold text-sm">All</span>
            <span className="px-4 py-2 rounded-xl hover:bg-gray-50 text-gray-500 font-medium text-sm transition cursor-pointer">Videos</span>
            <span className="px-4 py-2 rounded-xl hover:bg-gray-50 text-gray-500 font-medium text-sm transition cursor-pointer">Articles</span>
          </div>
        </div>

        {visibleContent.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center shadow-lg border border-gray-100 max-w-2xl mx-auto">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
              <BookOpen size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">It's quiet in here</h3>
            <p className="text-gray-500">There are no lessons available for your age group right now. Check back later!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {visibleContent.map((item) => {
              const isCompleted = user?.completedLessons?.includes(item.id);

              return (
                <div 
                  key={item.id} 
                  className="bg-gradient-to-b from-[#250144] to-[#111827] rounded-3xl shadow-lg border border-gray-200 overflow-hidden flex flex-col group hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-100/50 transition-all duration-300 ease-out"
                >
                  
                  {/* --- CARD HEADER (IMAGE) --- */}
                  <div className={`h-52 relative overflow-hidden ${item.type === 'video' ? 'bg-slate-900' : 'bg-gradient-to-br from-pink-400 to-rose-400'}`}>
              
                    {item.thumbnail ? (
                      <img 
                        src={item.thumbnail} 
                        alt={item.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white/90">
                           {item.type === 'video' ? <PlayCircle size={40} /> : <BookOpen size={40} />}
                        </div>
                      </div>
                    )}
                    

                    <div className="absolute inset-0 bg-gradient-to-t from-[#242424]/60 to-transparent opacity-60"></div>

                    {/* Badges */}
                    <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                      {isCompleted ? (
                         <span className="bg-green-500/90 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                           <CheckCircle size={12} fill="white" className="text-green-500" /> COMPLETED
                         </span>
                      ) : <div></div>}
                      
                      <span className="bg-white/20 backdrop-blur-md border border-white/30 text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wide shadow-lg">
                        {item.type}
                      </span>
                    </div>
                  </div>

                  {/* --- CARD BODY --- */}
                  <div className="p-7 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#a69c9c] mb-3 uppercase tracking-wider">
                      <Clock size={14} /> {item.date} 

                      {item.minAge > 0 && ` • Age ${item.minAge}+`}
                    </div>
                    
                    <h3 className="text-xl font-bold text-[#cebaba] mb-3 line-clamp-2 leading-tight group-hover:text-custom-purple transition-colors">
                      {item.title}
                    </h3>
                    
                    <p className="text-[#a69c9c] text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                      {item.description}
                    </p>

              
                    <Link 
                      to={`/lesson/${item.id}`} 
                      className={`mt-auto w-full py-4 rounded-xl font-bold text-sm tracking-wide flex items-center justify-center gap-2 transition-all duration-300 ${
                        isCompleted 
                          ? 'bg-green-50 text-green-700 border border-green-200 hover:bg-green-100'
                          : 'bg-custom-dark text-white shadow-lg shadow-black hover:bg-custom-purple hover:shadow-custom-purple/25'
                      }`}
                    >
                      {isCompleted ? 'Revisit Lesson' : (item.type === 'video' ? 'Watch Video' : 'Read Article')} 
                      {!isCompleted && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Education;