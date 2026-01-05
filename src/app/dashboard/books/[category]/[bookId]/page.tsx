import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allBooks } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { NotesPanel } from '@/components/notes-panel';
import { FavoriteButton } from '@/components/favorite-button';

interface BookPageProps {
  params: {
    category: string;
    bookId: string;
  };
}

export default function BookPage({ params }: BookPageProps) {
  const book = allBooks.find((b) => b.id === params.bookId && b.categoryId === params.category);

  if (!book) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl">
      <Button asChild variant="ghost" className="-ml-4 mb-4">
        <Link href={`/dashboard/books/${book.categoryId}`}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to {book.categoryName}
        </Link>
      </Button>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="prose prose-lg dark:prose-invert lg:col-span-2 max-w-none">
          <div className="mb-8 flex items-start justify-between">
            <div>
              <h1 className="mb-0">{book.title}</h1>
              <p className="mt-2 text-muted-foreground">by {book.author}</p>
            </div>
            <div className='flex-shrink-0 ml-4'>
                <FavoriteButton bookId={book.id} />
            </div>
          </div>
          {book.content.split('\n\n').map((paragraph, index) => (
             paragraph.startsWith('#') ? (
                <h2 key={index} className='text-2xl font-semibold mt-8 mb-4'>{paragraph.replace(/#/g, '').trim()}</h2>
             ) : (
                <p key={index}>{paragraph}</p>
             )
          ))}
        </div>
        <aside className="relative">
          <NotesPanel bookId={book.id} />
        </aside>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
    return allBooks.map((book) => ({
      category: book.categoryId,
      bookId: book.id,
    }));
}
