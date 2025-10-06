
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Book, Code, ShoppingCart, BookOpen, LayoutTemplate, Video } from 'lucide-react';
import { products } from '@/lib/data';
import { Product } from '@/lib/types';
import ProductCard from '@/components/shop/product-card';
import { useTranslation } from '@/hooks/use-translation';
import HeroVideo from '@/components/home/hero-video';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Chatbot from '@/components/chatbot';
import SocialProof from '@/components/social-proof';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";


export default function Home() {
  const { t, language } = useTranslation();
  const templateProducts = products.filter(p => p.category === 'Templates');
  const bookProducts = products.filter(p => p.category === 'Books');
  const courseProducts = products.filter(p => p.category === 'Courses');

  const renderProductCarousel = (products: Product[]) => (
    <Carousel
      opts={{
        align: "start",
        loop: products.length > 2,
      }}
      className="w-full"
    >
      <CarouselContent>
        {products.map((product: Product) => (
          <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3">
             <div className="p-1 h-full">
              <ProductCard product={product} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden lg:flex" />
      <CarouselNext className="hidden lg:flex" />
    </Carousel>
  );


  return (
    <div className={`flex min-h-screen flex-col ${language === 'ar' ? 'font-arabic' : 'font-body'}`}>
      <Header />
      <main className="flex-1">
        <HeroVideo />

        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            
            {/* Templates Section */}
            <div className="mb-16">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl flex items-center gap-3"><LayoutTemplate className="w-8 h-8 text-primary" />Featured Templates</h2>
                <Button asChild variant="outline">
                  <Link href="/shop?category=Templates">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
              {renderProductCarousel(templateProducts)}
            </div>

            {/* Books Section */}
            <div className="mb-16">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl flex items-center gap-3"><BookOpen className="w-8 h-8 text-primary" />Bestselling Books</h2>
                <Button asChild variant="outline">
                  <Link href="/shop?category=Books">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
              {renderProductCarousel(bookProducts)}
            </div>

            {/* Courses Section */}
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl flex items-center gap-3"><Video className="w-8 h-8 text-primary" />Popular Courses</h2>
                 <Button asChild variant="outline">
                  <Link href="/shop?category=Courses">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
              {renderProductCarousel(courseProducts)}
            </div>

          </div>
        </section>

        <section className="py-16 md:py-24 bg-secondary/50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              <div>
                <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">{t('home.whyChoose.title')}</h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  {t('home.whyChoose.subtitle')}
                </p>
                <div className="mt-8 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary text-primary-foreground rounded-full p-3">
                      <Code className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-headline text-lg font-semibold">{t('home.whyChoose.item1.title')}</h3>
                      <p className="text-muted-foreground mt-1">{t('home.whyChoose.item1.description')}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-primary text-primary-foreground rounded-full p-3">
                      <Book className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-headline text-lg font-semibold">{t('home.whyChoose.item2.title')}</h3>
                      <p className="text-muted-foreground mt-1">{t('home.whyChoose.item2.description')}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative h-80 w-full lg:h-96">
                  <Image src="https://picsum.photos/seed/dataviz/800/600" alt="Data visualization" data-ai-hint="data visualization" fill className="rounded-lg object-cover shadow-2xl" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-background">
            <div className="container mx-auto px-4 md:px-6 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">{t('home.fromOurBlog.title')}</h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                {t('home.fromOurBlog.subtitle')}
              </p>
              <div className="mt-12">
                 <Card className="max-w-2xl mx-auto text-left overflow-hidden">
                   <Image src="https://picsum.photos/seed/ai-design/800/400" alt="Blog post image" width={800} height={400} className="w-full object-cover" data-ai-hint="AI design" />
                   <CardHeader>
                      <CardTitle className="font-headline">{t('home.fromOurBlog.postTitle')}</CardTitle>
                   </CardHeader>
                   <CardContent>
                      <p className="text-muted-foreground">{t('home.fromOurBlog.postExcerpt')}</p>
                      <Button asChild variant="link" className="px-0 mt-4 font-headline text-accent">
                          <Link href="/blog/the-rise-of-ai-in-digital-design">{t('home.fromOurBlog.readMoreButton')} <ArrowRight className="ml-2" /></Link>
                      </Button>
                   </CardContent>
                 </Card>
              </div>
            </div>
        </section>
      </main>
      <Footer />
      <Chatbot />
      <SocialProof />
    </div>
  );
}
