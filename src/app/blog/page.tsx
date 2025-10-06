
'use client';

import { posts } from '@/lib/data';
import PostCard from '@/components/blog/post-card';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';

const BlogPage = () => {
  return (
    <>
      <Header />
      <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">Digital Space Blog</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Technical, motivational, and practical articles to engage and inform.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map(post => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default BlogPage;
