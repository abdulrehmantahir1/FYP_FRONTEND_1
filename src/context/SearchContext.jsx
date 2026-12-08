import React, { createContext, useContext, useState, useEffect } from 'react';

const SearchContext = createContext();

export const SearchProvider = ({ children }) => {
  const [searches, setSearches] = useState(() => {
    const stored = localStorage.getItem('neuroarch_searches');
    // Default mock data if empty
    return stored ? JSON.parse(stored) : [
      { id: 1, dataset: 'CIFAR-10', type: 'CNN', accuracy: '94.2%', params: '3.4M', status: 'Completed', date: '2026-11-17' },
      { id: 2, dataset: 'Titanic', type: 'MLP', accuracy: '88.1%', params: '0.2M', status: 'Running', date: '2026-11-18' },
    ];
  });

  useEffect(() => {
    localStorage.setItem('neuroarch_searches', JSON.stringify(searches));
  }, [searches]);

  // Add a new search when the user clicks "Start NAS"
  const addSearch = (searchData) => {
    const newSearch = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      status: 'Running',
      ...searchData,
    };
    setSearches((prev) => [newSearch, ...prev]);
    return newSearch.id;
  };

  // Update the search when it finishes
  const completeSearch = (id, finalData) => {
    setSearches((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...finalData, status: 'Completed' } : s))
    );
  };

  return (
    <SearchContext.Provider value={{ searches, addSearch, completeSearch }}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => useContext(SearchContext);