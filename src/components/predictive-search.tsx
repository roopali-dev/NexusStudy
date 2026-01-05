'use client';

import { predictiveSearch } from '@/ai/flows/predictive-search';
import { useSearchHistory } from '@/hooks/use-search-history';
import { allBooks, popularSearches } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Command, Search, X } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, useTransition } from 'react';
import { useDebounce } from '@/hooks/use-debounce';
import {
  Command as CommandPrimitive,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';

export function PredictiveSearch() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();
  const { searchHistory, addSearchTerm } = useSearchHistory();
  const commandRef = useRef<HTMLDivElement>(null);

  const fetchSuggestions = useCallback(async (searchTerm: string) => {
    if (searchTerm.length > 1) {
      try {
        const result = await predictiveSearch({
          searchTerm,
          searchHistory,
          popularSearches,
        });
        setSuggestions(result.suggestions);
      } catch (error) {
        console.error('Error fetching search suggestions:', error);
        setSuggestions([]);
      }
    } else {
      setSuggestions([]);
    }
  }, [searchHistory]);

  useEffect(() => {
    startTransition(() => {
      fetchSuggestions(debouncedQuery);
    });
  }, [debouncedQuery, fetchSuggestions]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);
  
  const runCommand = useCallback((command: () => unknown) => {
    setIsOpen(false);
    command();
  }, []);

  const handleSelect = (value: string) => {
    const book = allBooks.find(b => b.title.toLowerCase() === value.toLowerCase());
    if (book) {
        runCommand(() => router.push(`/dashboard/books/${book.categoryId}/${book.id}`));
        addSearchTerm(book.title);
    }
    setQuery('');
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          'flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm text-muted-foreground ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:w-80'
        )}
      >
        <div className="flex items-center gap-2">
          <Search className="h-4 w-4" />
          <span>Search books...</span>
        </div>
        <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 md:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 animate-in fade-in-0"
          onClick={() => setIsOpen(false)}
        >
          <CommandPrimitive
            ref={commandRef}
            className="absolute left-1/2 top-1/4 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-md border bg-background shadow-lg"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
                if (e.key === 'Escape') setIsOpen(false);
            }}
          >
            <CommandInput
              value={query}
              onValueChange={setQuery}
              placeholder="Search for books, authors..."
            />
            <CommandList>
              {suggestions.length > 0 && (
                <CommandGroup heading="Suggestions">
                  {suggestions.map((suggestion) => (
                    <CommandItem
                      key={suggestion}
                      value={suggestion}
                      onSelect={handleSelect}
                    >
                      {suggestion}
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
               <CommandGroup heading="Popular Books">
                  {allBooks.slice(0, 5).map((book) => (
                    <CommandItem
                      key={book.id}
                      value={book.title}
                      onSelect={handleSelect}
                    >
                      {book.title}
                    </CommandItem>
                  ))}
                </CommandGroup>
            </CommandList>
          </CommandPrimitive>
        </div>
      )}
    </>
  );
}
