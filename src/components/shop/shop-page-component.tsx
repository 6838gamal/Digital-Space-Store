
'use client';

import { useState, useMemo, useEffect } from 'react';
import { products as allProducts } from '@/lib/data';
import ProductCard from '@/components/shop/product-card';
import ProductListItem from '@/components/shop/product-list-item';
import ProductFilters from '@/components/shop/product-filters';
import { Frown, LayoutGrid, List } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Product } from '@/lib/types';

type ViewMode = 'grid' | 'list';

export default function ShopPageComponent() {
  const { t, language } = useTranslation();
  const searchParams = useSearchParams();
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  useEffect(() => {
    const querySearchTerm = searchParams.get('search');
    if (querySearchTerm) {
      setSearchTerm(querySearchTerm);
    }
     const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategories([categoryParam]);
    }
  }, [searchParams]);

  const productCategories = useMemo(() => Array.from(new Set(allProducts.map(p => p.category))), []);

  const handleCategoryChange = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const filteredProducts = useMemo(() => {
    return allProducts.filter(product => {
      const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(product.category);
      const searchMatch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
      return categoryMatch && searchMatch;
    });
  }, [selectedCategories, searchTerm]);
  
  const ViewSwitcher = () => (
    <div className="flex items-center gap-2">
       <Button variant="outline" size="icon" onClick={() => setViewMode('grid')} className={cn(viewMode === 'grid' && 'bg-accent text-accent-foreground')}>
        <LayoutGrid className="h-5 w-5" />
      </Button>
      <Button variant="outline" size="icon" onClick={() => setViewMode('list')} className={cn(viewMode === 'list' && 'bg-accent text-accent-foreground')}>
        <List className="h-5 w-5" />
      </Button>
    </div>
  );


  return (
      <div className={`container mx-auto px-4 md:px-6 py-8 md:py-12 grid grid-cols-1 lg:grid-cols-4 gap-8 ${language === 'ar' ? 'font-arabic' : 'font-body'}`}>
        <aside className="lg:col-span-1">
            <div className="sticky top-20">
               <div className="text-center mb-12 lg:hidden">
                  <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">{t('shop.title')}</h1>
                  <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                    {t('shop.subtitle')}
                  </p>
                </div>
                <ProductFilters
                    categories={productCategories}
                    selectedCategories={selectedCategories}
                    onCategoryChange={handleCategoryChange}
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                />
            </div>
        </aside>

        <main className="lg:col-span-3">
           <div className="hidden lg:block text-center mb-12">
              <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">{t('shop.title')}</h1>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                {t('shop.subtitle')}
              </p>
            </div>
           <div className="flex justify-between items-center mb-6">
              <p className="text-sm text-muted-foreground">Showing {filteredProducts.length} products</p>
              <ViewSwitcher />
           </div>
          {filteredProducts.length > 0 ? (
              <>
              {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                      {filteredProducts.map(product => (
                      <ProductCard key={product.id} product={product} />
                      ))}
                  </div>
              ) : (
                  <div className="flex flex-col gap-6">
                      {filteredProducts.map(product => (
                          <ProductListItem key={product.id} product={product} />
                      ))}
                  </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full min-h-[40vh] bg-card rounded-lg">
                <Frown className="w-16 h-16 text-muted-foreground/50" />
                <h2 className="mt-4 font-headline text-2xl font-semibold">{t('shop.noProductsFound.title')}</h2>
                <p className="mt-2 text-muted-foreground">{t('shop.noProductsFound.subtitle')}</p>
            </div>
          )}
        </main>
      </div>
  );
};
