
import { Suspense } from 'react';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import ShopPageComponent from '@/components/shop/shop-page-component';
import { Skeleton } from '@/components/ui/skeleton';

function ShopPageFallback() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-8 md:py-12 grid grid-cols-1 lg:grid-cols-4 gap-8">
      <aside className="lg:col-span-1">
        <div className="sticky top-20">
           <Skeleton className="h-[280px] w-full" />
        </div>
      </aside>
      <main className="lg:col-span-3">
        <div className="hidden lg:block text-center mb-12">
            <Skeleton className="h-12 w-1/2 mx-auto" />
            <Skeleton className="h-6 w-3/4 mx-auto mt-4" />
        </div>
        <div className="flex justify-between items-center mb-6">
            <Skeleton className="h-6 w-32" />
            <div className="flex gap-2">
              <Skeleton className="h-10 w-10" />
              <Skeleton className="h-10 w-10" />
            </div>
        </div>
         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            <Skeleton className="h-[350px] w-full" />
            <Skeleton className="h-[350px] w-full" />
            <Skeleton className="h-[350px] w-full" />
            <Skeleton className="h-[350px] w-full" />
            <Skeleton className="h-[350px] w-full" />
            <Skeleton className="h-[350px] w-full" />
         </div>
      </main>
    </div>
  )
}


export default function ShopPage() {
  return (
    <>
      <Header />
      <Suspense fallback={<ShopPageFallback />}>
        <ShopPageComponent />
      </Suspense>
      <Footer />
    </>
  );
};
