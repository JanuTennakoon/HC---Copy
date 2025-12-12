import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('hercycle_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('hercycle_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('hercycle_user');
    }
  }, [user]);

  // Helper: Calculate Age
  const getAge = (dob) => {
    if (!dob) return 0;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const login = (email, password) => {
    // Hardcoded logins 
    if (password === '123') {
      if (email === 'lecturer@hercycle.com') {
        setUser({ email, role: 'lecturer', name: 'Dr. Sahara', completedLessons: [], dob: '1980-01-01', age: 44 });
        return true;
      } else if (email === 'student@hercycle.com') {
        setUser({ email, role: 'student', name: 'Jessica', completedLessons: [], dob: '2008-01-01', age: 16 });
        return true;
      }
    }
    return false;
  };

  //  Sign Up Function
  const signup = (name, email, password, dob) => {

    const age = getAge(dob);
    const newUser = {
      name,
      email,
      role: 'student', 
      dob,
      age,
      completedLessons: []
    };
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const markLessonComplete = (lessonId) => {
    if (!user) return;
    if (!user.completedLessons.includes(lessonId)) {
      const updatedUser = { 
        ...user, 
        completedLessons: [...user.completedLessons, lessonId] 
      };
      setUser(updatedUser);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, signup, markLessonComplete }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);