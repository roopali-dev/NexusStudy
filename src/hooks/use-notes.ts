'use client';

import { useState, useEffect, useCallback } from 'react';
import { useDebounce } from './use-debounce';

const NOTES_PREFIX = 'nexus_note_';

export const useNotes = (bookId: string) => {
  const [note, setNote] = useState<string>('');
  const [isLoaded, setIsLoaded] = useState(false);
  const debouncedNote = useDebounce(note, 500);

  // Load initial note from localStorage
  useEffect(() => {
    try {
      const storedNote = localStorage.getItem(`${NOTES_PREFIX}${bookId}`);
      if (storedNote) {
        setNote(storedNote);
      }
    } catch (error) {
      console.error('Failed to load note from localStorage', error);
    } finally {
        setIsLoaded(true);
    }
  }, [bookId]);

  // Save note to localStorage on change (debounced)
  useEffect(() => {
    if(!isLoaded) return;
    try {
      localStorage.setItem(`${NOTES_PREFIX}${bookId}`, debouncedNote);
    } catch (error) {
      console.error('Failed to save note to localStorage', error);
    }
  }, [bookId, debouncedNote, isLoaded]);

  return { note, setNote, isLoaded };
};
