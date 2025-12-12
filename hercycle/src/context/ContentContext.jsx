import React, { createContext, useState, useEffect, useContext } from 'react';

const ContentContext = createContext();

export const ContentProvider = ({ children }) => {
  // Initialize state from LocalStorage if available, else empty array
  const [contentList, setContentList] = useState(() => {
    const savedContent = localStorage.getItem('hercycle_content');
    return savedContent ? JSON.parse(savedContent) : [];
  });

  // Save to LocalStorage whenever contentList changes
  useEffect(() => {
    localStorage.setItem('hercycle_content', JSON.stringify(contentList));
  }, [contentList]);

  const addContent = (newContent) => {
    // Add ID and Timestamp
    const contentWithMeta = { 
      ...newContent, 
      id: Date.now(), 
      date: new Date().toLocaleDateString() 
    };
    setContentList([contentWithMeta, ...contentList]); // Newest first
  };

  const deleteContent = (id) => {
    setContentList(contentList.filter(item => item.id !== id));
  };

  return (
    <ContentContext.Provider value={{ contentList, addContent, deleteContent }}>
      {children}
    </ContentContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useContent = () => useContext(ContentContext);