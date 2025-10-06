'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Post } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';

interface PostCardProps {
  post: Post;
}

const PostCard = ({ post }: PostCardProps) => {
  return (
    <Card className="flex h-full flex-col overflow-hidden transition-all hover:shadow-lg">
      <Link href={`/blog/${post.slug}`} className="flex flex-col h-full">
        <CardHeader className="p-0">
          <div className="relative aspect-video w-full">
            <Image
              src={post.image.imageUrl}
              alt={post.image.description}
              fill
              className="object-cover"
              data-ai-hint={post.image.imageHint}
            />
          </div>
        </CardHeader>
        <CardContent className="p-6 flex-1 flex flex-col">
          <p className="text-sm text-muted-foreground mb-2">
            {new Date(post.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
          <CardTitle className="font-headline text-xl mb-3">{post.title}</CardTitle>
          <p className="text-muted-foreground flex-1">{post.excerpt}</p>
        </CardContent>
        <CardFooter className="p-6 pt-0">
            <Button variant="link" className="p-0 font-headline">Read More <ArrowRight className="ml-2 h-4 w-4"/></Button>
        </CardFooter>
      </Link>
    </Card>
  );
};

export default PostCard;
