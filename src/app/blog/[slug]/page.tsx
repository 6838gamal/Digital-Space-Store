
'use client';

import { posts } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';

type PostPageProps = {
  params: {
    slug: string;
  };
};

export default function PostPage({ params }: PostPageProps) {
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <>
    <Header />
    <article>
        <header className="relative w-full h-96">
             <Image
                src={post.image.imageUrl.replace('800/600', '1600/800')}
                alt={post.image.description}
                fill
                className="object-cover"
                priority
                data-ai-hint={post.image.imageHint}
            />
             <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
             <div className="absolute bottom-0 left-0 right-0">
                <div className="container mx-auto px-4 md:px-6 py-12 text-foreground">
                    <h1 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight">{post.title}</h1>
                    <p className="mt-4 text-lg text-muted-foreground">
                        By {post.author} on {new Date(post.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                        })}
                    </p>
                </div>
            </div>
        </header>
        <div 
            className="container mx-auto px-4 md:px-6 py-12 prose dark:prose-invert prose-lg max-w-4xl"
            dangerouslySetInnerHTML={{ __html: post.content }}
        />
    </article>
    <Footer />
    </>
  );
}
