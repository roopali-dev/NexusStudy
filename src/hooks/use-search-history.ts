'use client';

import { useState, useEffect, useCallback } from 'react';

const SEARCH_HISTORY_KEY = 'nexus_search_history';
const MAX_HISTORY_LENGTH = 10;

export const useSearchHistory = () => {
  const [searchHistory, setSearchHistory] = useState<string[]>([]);

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem(SEARCH_HISTORY_KEY);
      if (storedHistory) {
        setSearchHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error('Failed to retrieve search history from localStorage', error);
    }
  }, []);

  const addSearchTerm = useCallback((term: string) => {
    try {
      setSearchHistory((prevHistory) => {
        const newHistory = [
          term,
          ...prevHistory.filter((t) => t.toLowerCase() !== term.toLowerCase()),
        ].slice(0, MAX_HISTORY_LENGTH);

        localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(newHistory));
        return newHistory;
      });
    } catch (error) {
      console.error('Failed to save search history to localStorage', error);
    }
  }, []);

  return { searchHistory, addSearchTerm };
};
