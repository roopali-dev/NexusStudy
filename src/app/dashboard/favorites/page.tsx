'use client';

import { BookCard } from '@/components/book-card';
import { useFavorites } from '@/hooks/use-favorites';
import { allBooks, categories } from '@/lib/data';
import { BookHeart } from 'lucide-react';

export default function FavoritesPage() {
  const { favorites, isLoaded } = useFavorites();
  const favoriteBooks = allBooks.filter((book) => favorites.includes(book.id));
  const categoryMap = new Map(categories.map(c => [c.id, c]));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Your Favorite Books</h1>
        <p className="text-muted-foreground">
          A collection of books you've saved for later.
        </p>
      </div>

      {isLoaded && favoriteBooks.length > 0 && (
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favoriteBooks.map((book) => {
            const category = categoryMap.get(book.categoryId);
            return category ? (
                <BookCard key={book.id} book={book} category={category} />
            ) : null;
          })}
        </div>
      )}

      {isLoaded && favoriteBooks.length === 0 && (
        <div className="flex min-h-[40vh] flex-col items-center justify-center rounded-md border border-dashed p-8 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                <BookHeart className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="mt-6 text-xl font-semibold">No Favorites Yet</h2>
            <p className="mt-2 text-center text-sm text-muted-foreground">
              Click the heart icon on any book to add it to your favorites.
            </p>
        </div>
      )}
    </div>
  );
}
