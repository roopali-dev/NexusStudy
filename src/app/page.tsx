import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { placeholderImages } from '@/lib/placeholder-images';
import Logo from '@/components/logo';

export default function WelcomePage() {
  const heroImage = placeholderImages.find((img) => img.id === 'heroLanding');

  return (
    <div className="flex min-h-screen flex-col">
      <header className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold">NexusStudy</span>
        </Link>
        <Button asChild>
          <Link href="/login">Get Started</Link>
        </Button>
      </header>
      <main className="flex-1">
        <section className="container mx-auto grid grid-cols-1 items-center gap-8 px-4 py-12 md:grid-cols-2 md:px-6 md:py-24">
          <div className="space-y-6">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl">
              Unlock Your BCA Potential with{' '}
              <span className="text-primary">NexusStudy</span>
            </h1>
            <p className="max-w-[600px] text-lg text-muted-foreground md:text-xl">
              Your all-in-one digital library for BCA. Dive into a vast
              collection of books, take smart notes, and ace your exams with
              resources tailored just for you.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/login">Access Your Library</Link>
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={600}
                height={400}
                className="rounded-lg object-cover shadow-2xl"
                data-ai-hint={heroImage.imageHint}
                priority
              />
            )}
          </div>
        </section>
      </main>
      <footer className="bg-muted py-6">
        <div className="container mx-auto px-4 text-center text-muted-foreground md:px-6">
          <p>&copy; 2024 NexusStudy. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
