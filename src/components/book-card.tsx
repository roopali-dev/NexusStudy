import Image from 'next/image';
import Link from 'next/link';
import type { Book, Category } from '@/lib/data';
import { placeholderImageMap } from '@/lib/placeholder-images';
import { FavoriteButton } from './favorite-button';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';

interface BookCardProps {
  book: Book;
  category: Category;
}

export function BookCard({ book, category }: BookCardProps) {
  const image = placeholderImageMap[book.coverImage];

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-lg">
      <CardHeader className="relative p-0">
        <Link
          href={`/dashboard/books/${category.id}/${book.id}`}
          className="block"
        >
          {image && (
            <Image
              src={image.imageUrl}
              alt={`Cover of ${book.title}`}
              width={300}
              height={400}
              className="w-full object-cover aspect-[3/4]"
              data-ai-hint={image.imageHint}
            />
          )}
        </Link>
        <div className="absolute right-2 top-2">
            <FavoriteButton bookId={book.id} />
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <Link
          href={`/dashboard/books/${category.id}/${book.id}`}
          className="group"
        >
          <CardTitle className="mb-1 text-lg leading-tight group-hover:text-primary">
            {book.title}
          </CardTitle>
          <p className="text-sm text-muted-foreground">{book.author}</p>
        </Link>
      </CardContent>
    </Card>
  );
}
