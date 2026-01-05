import Link from 'next/link';
import { notFound } from 'next/navigation';
import { categories } from '@/lib/data';
import { BookCard } from '@/components/book-card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

interface CategoryPageProps {
  params: {
    category: string;
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = categories.find((c) => c.id === params.category);

  if (!category) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div>
        <Button asChild variant="ghost" className="-ml-4 mb-4">
          <Link href="/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Categories
          </Link>
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">{category.name}</h1>
        <p className="text-muted-foreground">
          Browse the collection of books for {category.name}.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {category.books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            category={category}
          />
        ))}
      </div>
    </div>
  );
}

export async function generateStaticParams() {
    return categories.map((category) => ({
      category: category.id,
    }));
}
