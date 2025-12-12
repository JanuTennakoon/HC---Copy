import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, Award, Play, Check } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useAuth } from '../context/AuthContext';

const Lesson = () => {
  const { id } = useParams();

  const { contentList } = useContent();
  const { user, markLessonComplete } = useAuth();

  const lesson = contentList.find((item) => String(item.id) === id);

  
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQIndex, setCurrentQIndex] = useState(0); 
  const [score, setScore] = useState(0); 
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizFinished, setQuizFinished] = useState(false);


  const isCompleted = user?.completedLessons?.includes(Number(id));

  const getVideoSrc = (url) => {
    if (!url) return null;
    const ytMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:.*v=\/?|embed\/|v\/))([^?&"'>]+)/);
    if (ytMatch && ytMatch[1]) return { type: 'iframe', src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=0` };
    if (url.match(/\.(mp4|webm|ogg)$/)) return { type: 'video', src: url };
    return { type: 'iframe', src: url };
  };

  if (!lesson) return (
    <div className="min-h-screen flex flex-col items-center justify-center text-gray-500">
      <h2 className="text-2xl font-bold mb-4">Lesson not found</h2>
      <Link to="/education" className="text-custom-purple hover:underline">Return to Library</Link>
    </div>
  );

  const videoData = getVideoSrc(lesson.url);

  const handleNextQuestion = () => {
    const currentQuestion = lesson.quiz[currentQIndex];
    

    let newScore = score;
    if (selectedOption === currentQuestion.correctAnswer) {
      newScore = score + 1;
      setScore(newScore);
    }

    
    if (currentQIndex + 1 < lesson.quiz.length) {
      setCurrentQIndex(prev => prev + 1);
      setSelectedOption(null);
    } else {
      
      setQuizFinished(true);
      

      if (newScore >= lesson.quiz.length / 2) {
        markLessonComplete(lesson.id);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#242424] p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        
    
        <div className="flex justify-between items-center mb-6">
          <Link to="/education" className="inline-flex items-center gap-2 text-gray-500 hover:text-custom-purple font-medium">
            <ArrowLeft size={20} /> Back to Library
          </Link>
          
        
          {isCompleted && (
             <div className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full font-bold text-sm">
               <CheckCircle size={16} /> Completed
             </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
        
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-black rounded-2xl overflow-hidden shadow-2xl">
               <div className="relative w-full aspect-video">
                {videoData && videoData.type === 'iframe' ? (
                  <iframe src={videoData.src} title={lesson.title} className="absolute inset-0 w-full h-full" allowFullScreen></iframe>
                ) : (
                  <div className="flex items-center justify-center h-full text-white">No Video Available</div>
                )}
               </div>
            </div>
            <div className="bg-[#111827] p-6 rounded-2xl shadow-sm border border-gray-100">
              <h1 className="text-3xl font-bold text-[#cbabab]">{lesson.title}</h1>
              <p className="text-gray-400 text-sm mt-2">Posted on {lesson.date}</p>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="lg:col-span-1">
            <div className="bg-[#111827] p-6 rounded-2xl shadow-lg border border-purple-50 h-full flex flex-col">
              <h3 className="text-xl font-bold text-[#cbabab] mb-4 border-b pb-2">Lesson Content</h3>
              <div className="text-[#c7c7c7] leading-relaxed whitespace-pre-wrap flex-grow mb-8 text-sm md:text-base">
                {lesson.description}
              </div>

              <div className="mt-auto pt-6 border-t border-gray-100">
                {isCompleted ? (
                   <button disabled className="w-full bg-green-500 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 opacity-80 cursor-default">
                     <CheckCircle /> Lesson Completed!
                   </button>
                ) : (
                  <button 
                    onClick={() => {
                        if(lesson.quiz && lesson.quiz.length > 0) {
                            setShowQuiz(true);
     
                            setCurrentQIndex(0);
                            setScore(0);
                            setQuizFinished(false);
                            setSelectedOption(null);
                        } else {
                            // If no quiz, just mark complete immediately
                            markLessonComplete(lesson.id);
                        }
                    }}
                    className="w-full bg-custom-purple text-white py-4 rounded-xl font-bold text-lg hover:bg-custom-dark transition shadow-lg shadow-purple-200 flex items-center justify-center gap-2"
                  >
                    {lesson.quiz && lesson.quiz.length > 0 ? <Play size={20}/> : <Check size={20}/>}
                    {lesson.quiz && lesson.quiz.length > 0 ? 'Start Quiz' : 'Mark Complete'}
                  </button>
                )}
                <p className="text-center text-xs text-gray-400 mt-3">
                  {lesson.quiz && lesson.quiz.length > 0 ? 'Pass the quiz to complete.' : 'Click to finish.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- MULTI-QUESTION QUIZ MODAL --- */}
      {showQuiz && lesson.quiz && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 animate-bounce-in relative">
            
 
            <button onClick={() => setShowQuiz(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
              <XCircle size={24} />
            </button>

         
            {!quizFinished && (
              <>
                <div className="text-center mb-6">
                  <div className="flex justify-between text-xs font-bold text-custom-purple uppercase mb-2">
                    <span>Question {currentQIndex + 1} of {lesson.quiz.length}</span>
                    <span>Score: {score}</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full mb-4">
                    <div className="bg-custom-purple h-2 rounded-full transition-all duration-300" style={{width: `${((currentQIndex+1) / lesson.quiz.length) * 100}%`}}></div>
                  </div>
                  <h2 className="text-xl font-bold text-custom-dark">{lesson.quiz[currentQIndex].text}</h2>
                </div>

                <div className="space-y-3 mb-6">
                  {lesson.quiz[currentQIndex].options.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setSelectedOption(opt.id)}
                      className={`w-full p-4 rounded-xl border-2 text-left transition font-medium ${
                        selectedOption === opt.id 
                          ? 'border-custom-purple bg-purple-50 text-custom-purple' 
                          : 'border-gray-100 hover:border-purple-200 text-gray-600'
                      }`}
                    >
                      <span className="font-bold mr-2">{opt.id}.</span> {opt.text}
                    </button>
                  ))}
                </div>

                <button 
                  onClick={handleNextQuestion}
                  disabled={!selectedOption}
                  className={`w-full py-3 rounded-xl font-bold text-white transition ${
                    selectedOption ? 'bg-custom-dark hover:bg-custom-purple' : 'bg-gray-300 cursor-not-allowed'
                  }`}
                >
                  {currentQIndex + 1 === lesson.quiz.length ? 'Finish Quiz' : 'Next Question'}
                </button>
              </>
            )}

            {/* B: QUIZ RESULTS */}
            {quizFinished && (
              <div className="text-center py-6">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
                  (score >= lesson.quiz.length / 2) ? 'bg-green-100 text-green-500' : 'bg-red-100 text-red-500'
                }`}>
                  <Award size={40} />
                </div>
                
                <h2 className="text-2xl font-bold text-custom-dark mb-2">Quiz Completed!</h2>
                <p className="text-lg text-gray-600 mb-6">
                  You scored <span className="font-bold text-custom-purple">{score}</span> out of {lesson.quiz.length}
                </p>

                {(score >= lesson.quiz.length / 2) ? (
                    <div className="bg-green-50 text-green-700 p-4 rounded-xl mb-6 font-medium">
                        Congratulations! Lesson marked as complete.
                    </div>
                ) : (
                    <div className="bg-red-50 text-red-700 p-4 rounded-xl mb-6 font-medium">
                        Keep trying! You need 50% to pass.
                    </div>
                )}

                <div className="flex gap-2">
                    <button onClick={() => setShowQuiz(false)} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-200">
                      Close
                    </button>
                    {(score < lesson.quiz.length / 2) && (
                        <button 
                            onClick={() => {
                                setQuizFinished(false);
                                setCurrentQIndex(0);
                                setScore(0);
                                setSelectedOption(null);
                            }} 
                            className="flex-1 bg-custom-purple text-white py-3 rounded-xl font-bold hover:bg-custom-dark"
                        >
                            Retry
                        </button>
                    )}
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
};

export default Lesson;