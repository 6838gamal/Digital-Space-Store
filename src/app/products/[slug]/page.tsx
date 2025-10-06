
'use client';

import { products } from '@/lib/data';
import { notFound, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, StarHalf, ShoppingCart, Video, FileText, PlayCircle, Heart } from 'lucide-react';
import ProductCard from '@/components/shop/product-card';
import ProductImageGallery from '@/components/products/product-image-gallery';
import { useTranslation } from '@/hooks/use-translation';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { useUser } from '@/firebase/auth/use-user';
import { useFirestore } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { collection, addDoc, serverTimestamp, query, where, getDocs } from 'firebase/firestore';
import { useCart } from '@/context/cart-context';


type ProductPageProps = {
  params: {
    slug: string;
  };
};

const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    return (
      <div className="flex items-center gap-1">
        {Array(fullStars).fill(0).map((_, i) => <Star key={`full_${i}`} className="h-5 w-5 fill-amber-400 text-amber-400" />)}
        {halfStar && <StarHalf className="h-5 w-5 fill-amber-400 text-amber-400" />}
        {Array(emptyStars).fill(0).map((_, i) => <Star key={`empty_${i}`} className="h-5 w-5 text-muted-foreground/50" />)}
      </div>
    );
};

export default function ProductPage({ params }: ProductPageProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  const [isWishlistLoading, setIsWishlistLoading] = useState(false);
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === params.slug);

  if (!product) {
    notFound();
  }

  const similarProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);
  
  const galleryImages = [
      product.image,
      {...product.image, id: product.id + '-2', imageUrl: product.image.imageUrl.replace(/seed=([^&]+)/, 'seed=$1-view2')},
      {...product.image, id: product.id + '-3', imageUrl: product.image.imageUrl.replace(/seed=([^&]+)/, 'seed=$1-view3')}
  ];

  const handleAddToWishlist = async () => {
    if (!user || !db) {
        router.push('/login');
        return;
    }

    setIsWishlistLoading(true);

    try {
        const wishlistRef = collection(db, 'users', user.uid, 'wishlist');
        const q = query(wishlistRef, where("productId", "==", product.id));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            toast({
                title: 'Already in Wishlist',
                description: `${product.name} is already in your wishlist.`,
            });
        } else {
            await addDoc(wishlistRef, {
                productId: product.id,
                addedAt: serverTimestamp(),
            });
            toast({
                title: 'Added to Wishlist',
                description: `${product.name} has been added to your wishlist.`,
            });
        }
    } catch (error) {
        console.error("Error adding to wishlist: ", error);
        toast({
            variant: 'destructive',
            title: 'Uh oh! Something went wrong.',
            description: 'Could not add item to wishlist. Please try again.',
        });
    } finally {
        setIsWishlistLoading(false);
    }
  };
  
  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product);
    toast({
      title: 'Added to Cart',
      description: `${product.name} has been added to your cart.`,
    });
  };


  return (
    <>
      <Header />
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          <ProductImageGallery images={galleryImages} />
          
          <div className="flex flex-col">
              <Badge variant="outline" className="w-fit mb-2">{product.category}</Badge>
              <h1 className="font-headline text-4xl lg:text-5xl font-bold tracking-tight">{product.name}</h1>
              
              <div className="flex items-center gap-4 mt-4">
                  {renderStars(product.rating)}
                  <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
              </div>
              
              <p className="mt-6 text-lg text-muted-foreground">{product.description}</p>
              
              <div className="mt-8">
                  <p className="text-4xl font-bold font-headline">
                      ${product.price.toFixed(2)}
                  </p>
              </div>

              <div className="mt-8 space-y-4">
                  <p className="text-muted-foreground">{product.longDescription}</p>
              </div>
              
              {/* Normal Add to Cart for Desktop */}
              <div className="hidden md:flex items-center gap-2 mt-8">
                      <Button size="lg" className="font-headline flex-grow" onClick={handleAddToCart}>
                          <ShoppingCart className="mr-2" /> {t('product.addToCart')}
                      </Button>
                      {user && (
                         <Button size="lg" variant="outline" className="font-headline" onClick={handleAddToWishlist} disabled={isWishlistLoading}>
                            <Heart className="mr-2" /> Add to Wishlist
                        </Button>
                      )}
              </div>
          </div>
        </div>

        {/* Sticky Add to Cart for Mobile */}
        <div className="fixed bottom-0 left-0 right-0 md:hidden bg-background/80 backdrop-blur-sm p-4 border-t z-50 flex items-center gap-2">
              <Button size="lg" className="w-full font-headline" onClick={handleAddToCart}>
                  <ShoppingCart className="mr-2" /> {t('product.addToCart')}
              </Button>
              {user && (
                <Button size="icon" variant="outline" className="flex-shrink-0" onClick={handleAddToWishlist} disabled={isWishlistLoading}>
                    <Heart />
                </Button>
              )}
        </div>


        <div className="mt-16 md:mt-24">
          <Card>
              <CardHeader>
                  <CardTitle className="font-headline text-3xl">Product Details & Features</CardTitle>
              </CardHeader>
              <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                      <div className="prose dark:prose-invert max-w-none">
                          <h3 className="font-headline text-xl">Emotional Appeal</h3>
                          <p>Imagine the satisfaction of launching your project with a flawless design that captivates your audience from the first click. This isn't just a template; it's a launchpad for your success, saving you countless hours while delivering a premium experience.</p>
                          <h3 className="font-headline text-xl mt-8">Technical Specifications</h3>
                          <ul>
                              <li>Compatible with React 18+ and Next.js 14+</li>
                              <li>Built with TypeScript for type safety</li>
                              <li>Includes Storybook for component documentation</li>
                              <li>Fully responsive and accessibility tested</li>
                          </ul>
                      </div>
                      <div className="relative aspect-video rounded-lg overflow-hidden group cursor-pointer shadow-lg">
                          <Image
                              src={product.image.imageUrl.replace('600/400', '800/450')}
                              alt={`Video thumbnail for ${product.name}`}
                              fill
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                              data-ai-hint={product.image.imageHint}
                          />
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                              <PlayCircle className="w-16 h-16 text-white/80 transform transition-transform duration-300 group-hover:scale-110" />
                          </div>
                      </div>
                  </div>

                  <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                      <div className="flex flex-col items-center p-4 bg-muted/50 rounded-lg">
                          <Video className="h-8 w-8 text-primary mb-2" />
                          <h4 className="font-semibold">Video Guides</h4>
                          <p className="text-sm text-muted-foreground">Step-by-step tutorials included.</p>
                      </div>
                      <div className="flex flex-col items-center p-4 bg-muted/50 rounded-lg">
                          <FileText className="h-8 w-8 text-primary mb-2" />
                          <h4 className="font-semibold">Full Documentation</h4>
                          <p className="text-sm text-muted-foreground">Comprehensive guides to get you started.</p>
                      </div>
                      <div className="flex flex-col items-center p-4 bg-muted/50 rounded-lg">
                          <Star className="h-8 w-8 text-primary mb-2" />
                          <h4 className="font-semibold">Premium Support</h4>
                          <p className="text-sm text-muted-foreground">6 months of support included.</p>
                      </div>
                  </div>
              </CardContent>
          </Card>
        </div>
        
        <div className="mt-16 md:mt-24">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-center">You might also like</h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {similarProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
              ))}
          </div>
        </div>

      </div>
      <Footer />
    </>
  );
}
