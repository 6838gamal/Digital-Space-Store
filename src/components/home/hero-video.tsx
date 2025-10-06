
'use client';

import { useState, useEffect } from 'react';
import ReactPlayer from 'react-player/lazy';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { Loader } from 'lucide-react';

const HeroVideo = () => {
  const [isClient, setIsClient] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <section className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden flex items-center justify-center text-center bg-black">
      {isClient && (
        <>
          {!videoLoaded && (
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <Loader className="w-12 h-12 text-white animate-spin" />
            </div>
          )}
          <ReactPlayer
            url="https://www.youtube.com/watch?v=U2uH-jrsSxs"
            playing
            loop
            muted
            width="100%"
            height="100%"
            onReady={() => setVideoLoaded(true)}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full object-cover"
            config={{
                youtube: {
                    playerVars: {
                        controls: 0,
                        showinfo: 0,
                        modestbranding: 1,
                        rel: 0
                    }
                }
            }}
          />
        </>
      )}
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-white">
          {t('home.hero.title')}
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-white/80">
          {t('home.hero.subtitle')}
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg" className="font-headline bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/shop">{t('home.hero.exploreButton')} <ShoppingCart className="ml-2" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="font-headline text-white border-white hover:bg-white/10">
            <Link href="/blog">{t('home.hero.visitBlogButton')} <ArrowRight className="ml-2" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroVideo;
