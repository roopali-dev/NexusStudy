'use client';

import { Heart } from 'lucide-react';
import { useFavorites } from '@/hooks/use-favorites';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Skeleton } from './ui/skeleton';

interface FavoriteButtonProps {
  bookId: string;
}

export function FavoriteButton({ bookId }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite, isLoaded } = useFavorites();
  const favorited = isFavorite(bookId);

  if (!isLoaded) {
    return <Skeleton className="h-10 w-10 rounded-full" />;
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-10 w-10 rounded-full bg-background/70 hover:bg-background"
      onClick={() => toggleFavorite(bookId)}
      aria-pressed={favorited}
    >
      <Heart
        className={cn(
          'h-5 w-5 text-destructive transition-all duration-300',
          favorited ? 'fill-destructive' : 'fill-none'
        )}
      />
      <span className="sr-only">
        {favorited ? 'Remove from favorites' : 'Add to favorites'}
      </span>
    </Button>
  );
}
