import React, { useState } from 'react';
import { Video, FileText, Plus, Trash2, CheckCircle, HelpCircle, ShieldAlert, Image as ImageIcon, Loader2 } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const Lecture = () => {
  const { contentList, addContent, deleteContent } = useContent();

  // Content State
  const [title, setTitle] = useState('');
  const [type, setType] = useState('video');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [minAge, setMinAge] = useState(''); 

  // Image Upload State
  const [thumbnail, setThumbnail] = useState(null);
  const [preview, setPreview] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  // Quiz State
  const [questions, setQuestions] = useState([]);
  const [qText, setQText] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [correct, setCorrect] = useState('A');
  const [successMsg, setSuccessMsg] = useState('');

  // Handle Image Selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setThumbnail(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // Upload to Cloudinary
  const uploadToCloudinary = async () => {
    if (!thumbnail) return null;

    const formData = new FormData();
    formData.append('file', thumbnail);
   
      formData.append('upload_preset', 'HerCycle');
    const cloudName = 'doc9pabbs';

    try {
      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      return data.secure_url;
    } catch (error) {
      console.error("Upload failed", error);
      alert("Image upload failed");
      return null;
    }
  };

  // Quiz Logic
  const addQuestionToList = () => {
    if (!qText || !optA || !optB || !optC) return;
    const newQuestion = {
      id: Date.now(),
      text: qText,
      options: [{ id: 'A', text: optA }, { id: 'B', text: optB }, { id: 'C', text: optC }],
      correctAnswer: correct
    };
    setQuestions([...questions, newQuestion]);
    setQText(''); setOptA(''); setOptB(''); setOptC(''); setCorrect('A');
  };

  
  const removeQuestion = (id) => {
    setQuestions(questions.filter(q => q.id !== id));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description) return;

    setIsUploading(true);

    const uploadedImageUrl = await uploadToCloudinary();

    addContent({
      title, type, url, description,
      minAge: Number(minAge), 
      thumbnail: uploadedImageUrl,
      quiz: questions.length > 0 ? questions : null
    });

    setIsUploading(false);

    // Reset Form
    setTitle(''); setUrl(''); setDescription(''); setQuestions([]); setMinAge('');
    setThumbnail(null); setPreview('');
    setSuccessMsg('Content published successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="min-h-screen bg-custom-light py-12 px-4">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">

        {/* Left Col: Form */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-purple-50">
            <h2 className="text-2xl font-bold text-custom-dark mb-6 flex items-center gap-2">
              <Plus className="text-custom-pink" /> Create Lesson
            </h2>
            {successMsg && <div className="mb-4 bg-green-50 text-green-700 p-3 rounded-lg text-sm flex items-center gap-2"><CheckCircle size={16} />{successMsg}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">

              <div className="p-4 bg-gray-50 rounded-xl space-y-4">
                <h3 className="font-bold text-gray-700">1. Details</h3>

                {/* Type Selector */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Type</label>
                  <div className="flex bg-gray-200 p-1 rounded-lg">
                    <button type="button" onClick={() => setType('video')} className={`flex-1 py-2 rounded-md text-xs font-bold transition ${type === 'video' ? 'bg-white text-custom-purple shadow-sm' : 'text-gray-500'}`}>VIDEO</button>
                    <button type="button" onClick={() => setType('article')} className={`flex-1 py-2 rounded-md text-xs font-bold transition ${type === 'article' ? 'bg-white text-custom-pink shadow-sm' : 'text-gray-500'}`}>ARTICLE</button>
                  </div>
                </div>

                <input required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none" placeholder="Title" />

                {/* THUMBNAIL UPLOAD */}
                <div>
                  <label className="flex items-center gap-1 text-xs font-bold text-gray-500 uppercase mb-1">
                    <ImageIcon size={12} /> Thumbnail Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-purple-50 file:text-custom-purple hover:file:bg-purple-100"
                  />
                  {preview && (
                    <div className="mt-2 w-full h-32 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                      <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                <input value={url} onChange={(e) => setUrl(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none" placeholder="Video/Article URL" />
                <textarea required value={description} onChange={(e) => setDescription(e.target.value)} rows="2" className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none" placeholder="Description..." />

                <div>
                  <label className="flex items-center gap-1 text-xs font-bold text-gray-500 uppercase mb-1">
                    <ShieldAlert size={12} /> Minimum Age
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="99"
                    value={minAge}
                    onChange={(e) => setMinAge(e.target.value)}
                    placeholder="0 for all ages"
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none"
                  />
                </div>
              </div>

              {/* Quiz Section */}
              <div className="p-4 bg-purple-50 rounded-xl space-y-4 border border-purple-100">
                <h3 className="font-bold text-custom-purple flex items-center gap-2"><HelpCircle size={16} /> 2. Quiz</h3>

                <div className="space-y-2">
                  <input value={qText} onChange={(e) => setQText(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none" placeholder="Question" />
                  <div className="grid grid-cols-3 gap-2">
                    <input value={optA} onChange={(e) => setOptA(e.target.value)} className="px-2 py-2 rounded-lg border text-sm" placeholder="Opt A" />
                    <input value={optB} onChange={(e) => setOptB(e.target.value)} className="px-2 py-2 rounded-lg border text-sm" placeholder="Opt B" />
                    <input value={optC} onChange={(e) => setOptC(e.target.value)} className="px-2 py-2 rounded-lg border text-sm" placeholder="Opt C" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-gray-500">Correct:</span>
                    <select value={correct} onChange={(e) => setCorrect(e.target.value)} className="flex-1 px-2 py-1 rounded border">
                      <option value="A">Option A</option><option value="B">Option B</option><option value="C">Option C</option>
                    </select>
                  </div>
                  <button type="button" onClick={addQuestionToList} className="w-full py-2 bg-custom-purple text-white rounded-lg text-sm font-bold">+ Add Question</button>
                </div>

                {questions.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-purple-200">
                    <p className="text-xs font-bold text-custom-purple mb-2">{questions.length} Questions Added:</p>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {questions.map((q, idx) => (
                        <div key={q.id} className="flex justify-between items-center bg-white p-2 rounded border border-purple-100 text-sm">
                          <span className="truncate w-40 text-gray-600">{idx + 1}. {q.text}</span>
                          <button type="button" onClick={() => removeQuestion(q.id)} className="text-red-400 hover:text-red-600 transition">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button
                disabled={isUploading}
                className="w-full bg-custom-dark text-white py-3 rounded-xl font-bold shadow-lg hover:bg-custom-purple transition flex items-center justify-center gap-2"
              >
                {isUploading ? <><Loader2 className="animate-spin" /> Uploading...</> : 'Publish Lesson'}
              </button>
            </form>
          </div>
        </div>

        {/* Right Col: Library Preview */}
        <div className="lg:col-span-2">
          <div className="bg-white p-8 rounded-3xl shadow-lg">
            <h2 className="text-2xl font-bold text-custom-dark mb-6">Classroom Library</h2>
            <div className="space-y-4">
              {contentList.map((item) => (
                <div key={item.id} className="flex items-start justify-between p-4 border border-gray-100 rounded-xl hover:border-purple-100 transition">
                  <div className="flex items-start gap-4">
                    <div className={`w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 ${!item.thumbnail && (item.type === 'video' ? 'bg-purple-100' : 'bg-pink-100')} flex items-center justify-center`}>
                      {item.thumbnail ? (
                        <img src={item.thumbnail} alt="thumb" className="w-full h-full object-cover" />
                      ) : (
                        item.type === 'video' ? <Video size={24} className="text-custom-purple" /> : <FileText size={24} className="text-custom-pink" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">{item.title}</h3>
                      <p className="text-xs text-gray-500">
                        Age: {item.minAge > 0 ? `${item.minAge}+` : 'All'} | Quiz: {item.quiz ? item.quiz.length : 0} Qs
                      </p>
                    </div>
                  </div>
                  <button onClick={() => deleteContent(item.id)} className="p-2 text-gray-400 hover:text-red-500 transition"><Trash2 size={18} /></button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lecture;