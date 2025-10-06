
'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, StarHalf, ShoppingCart, Heart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useTranslation } from '@/hooks/use-translation';
import { useUser } from '@/firebase/auth/use-user';
import { useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp, query, where, getDocs } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/cart-context';

interface ProductCardProps {
  product: Product;
}

const renderStars = (rating: number) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
  return (
    <div className="flex items-center gap-0.5">
      {Array(fullStars).fill(0).map((_, i) => <Star key={`full_${i}`} className="h-4 w-4 fill-amber-400 text-amber-400" />)}
      {halfStar && <StarHalf className="h-4 w-4 fill-amber-400 text-amber-400" />}
      {Array(emptyStars).fill(0).map((_, i) => <Star key={`empty_${i}`} className="h-4 w-4 text-muted-foreground/30" />)}
    </div>
  );
};


const ProductCard = ({ product }: ProductCardProps) => {
  const { t, language } = useTranslation();
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  const [isWishlistLoading, setIsWishlistLoading] = useState(false);
  const router = useRouter();
  const { addToCart } = useCart();


  const handleAddToWishlist = async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();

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

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    addToCart(product);
    toast({
      title: 'Added to Cart',
      description: `${product.name} has been added to your cart.`,
    })
  }

  return (
    <Card className="group relative flex h-full flex-col overflow-hidden rounded-lg border-0 shadow-sm transition-all hover:shadow-xl">
      <Link href={`/products/${product.id}`} className="flex flex-col h-full">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src={product.image.imageUrl}
              alt={product.image.description}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={product.image.imageHint}
            />
             <Badge variant="secondary" className="absolute top-3 right-3">{product.category}</Badge>
              {user && (
                <Button size="icon" aria-label="Add to Wishlist" variant="secondary" onClick={handleAddToWishlist} disabled={isWishlistLoading} className="absolute top-3 left-3 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Heart className="h-4 w-4"/>
                </Button>
              )}
        </div>
        <CardContent className={`p-4 flex-1 flex flex-col bg-card ${language === 'ar' ? 'font-arabic text-right' : 'font-body'}`}>
            <h3 className="font-headline text-lg font-semibold leading-tight mb-2 truncate">{product.name}</h3>
            <div className="flex items-center gap-2 mb-3">
              {renderStars(product.rating)}
              <span className="text-xs text-muted-foreground">({product.reviews})</span>
            </div>
            <div className="flex items-center justify-between mt-auto">
                 <p className="text-xl font-bold text-primary">
                    ${product.price.toFixed(2)}
                </p>
                 <Button size="sm" variant="secondary" onClick={handleAddToCart} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    {t('product.addToCart')}
                  </Button>
            </div>
        </CardContent>
      </Link>
    </Card>
  );
};

export default ProductCard;
