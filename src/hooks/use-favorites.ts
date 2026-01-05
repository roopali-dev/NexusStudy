'use client';

import { useState, useEffect, useCallback } from 'react';
import { useToast } from './use-toast';

const FAVORITES_KEY = 'nexus_favorites';

export const useFavorites = () => {
  const { toast } = useToast();
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem(FAVORITES_KEY);
      if (storedFavorites) {
        setFavorites(new Set(JSON.parse(storedFavorites)));
      }
    } catch (error) {
      console.error('Failed to load favorites from localStorage', error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const updateLocalStorage = (newFavorites: Set<string>) => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(newFavorites)));
    } catch (error) {
      console.error('Failed to save favorites to localStorage', error);
    }
  };

  const addFavorite = useCallback(
    (bookId: string) => {
      setFavorites((prev) => {
        const newFavorites = new Set(prev);
        newFavorites.add(bookId);
        updateLocalStorage(newFavorites);
        toast({ title: 'Added to favorites!' });
        return newFavorites;
      });
    },
    [toast]
  );

  const removeFavorite = useCallback(
    (bookId: string) => {
      setFavorites((prev) => {
        const newFavorites = new Set(prev);
        newFavorites.delete(bookId);
        updateLocalStorage(newFavorites);
        toast({ title: 'Removed from favorites' });
        return newFavorites;
      });
    },
    [toast]
  );

  const isFavorite = useCallback((bookId: string) => favorites.has(bookId), [favorites]);

  const toggleFavorite = useCallback(
    (bookId: string) => {
      if (isFavorite(bookId)) {
        removeFavorite(bookId);
      } else {
        addFavorite(bookId);
      }
    },
    [addFavorite, isFavorite, removeFavorite]
  );

  return { favorites: Array.from(favorites), isFavorite, toggleFavorite, isLoaded };
};
