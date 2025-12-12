import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Fundraiser from './pages/Fundraiser';
import Login from './pages/Login';
import Footer from './components/Footer';
import Education from './pages/Education'; 
import Lecture from './pages/Lecture';   
import Lesson from './components/Lesson';  
import Signup from './components/Signup';


import { AuthProvider } from './context/AuthContext'; 
import { ContentProvider } from './context/ContentContext';

function App() {
  return (
    <AuthProvider>
      <ContentProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-custom-light">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/fundraiser" element={<Fundraiser />} />
              <Route path="/login" element={<Login />} />
              <Route path="/education" element={<Education />} />
              <Route path="/lecture" element={<Lecture />} />
              <Route path="/lesson/:id" element={<Lesson />} />
              <Route path="/signup" element={<Signup />} /> 
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
      </ContentProvider>
    </AuthProvider>
  );
}

export default App;