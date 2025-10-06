
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { EmblaCarouselType } from 'embla-carousel';
import useEmblaCarousel from 'embla-carousel-react';
import { ImagePlaceholder } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';

type ProductImageGalleryProps = {
  images: ImagePlaceholder[];
};

const ProductImageGallery: React.FC<ProductImageGalleryProps> = ({ images }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emblaMainRef, emblaMainApi] = useEmblaCarousel({ loop: true });
  const [emblaThumbsRef, emblaThumbsApi] = useEmblaCarousel({
    containScroll: 'keepSnaps',
    dragFree: true,
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  const onThumbClick = useCallback(
    (index: number) => {
      if (!emblaMainApi || !emblaThumbsApi) return;
      emblaMainApi.scrollTo(index);
    },
    [emblaMainApi, emblaThumbsApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaMainApi || !emblaThumbsApi) return;
    setSelectedIndex(emblaMainApi.selectedScrollSnap());
    emblaThumbsApi.scrollTo(emblaMainApi.selectedScrollSnap());
  }, [emblaMainApi, emblaThumbsApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaMainApi) return;
    onSelect();
    emblaMainApi.on('select', onSelect);
    emblaMainApi.on('reInit', onSelect);
  }, [emblaMainApi, onSelect]);

  const scrollPrev = useCallback(() => emblaMainApi?.scrollPrev(), [emblaMainApi]);
  const scrollNext = useCallback(() => emblaMainApi?.scrollNext(), [emblaMainApi]);

  return (
    <div className="relative flex flex-col gap-4">
       <div className="overflow-hidden rounded-lg" ref={emblaMainRef}>
        <div className="flex">
          {images.map((image, index) => (
            <div className="relative aspect-square flex-[0_0_100%] min-w-0" key={image.id + '-main'}>
              <Image
                src={image.imageUrl.replace('600/400', '800/800')}
                alt={image.description}
                fill
                className="object-cover cursor-pointer"
                data-ai-hint={image.imageHint}
                onClick={() => setIsModalOpen(true)}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute top-1/2 left-2 right-2 -translate-y-1/2 flex justify-between">
            <Button variant="secondary" size="icon" className="rounded-full h-8 w-8 opacity-80 hover:opacity-100" onClick={scrollPrev}>
                <ChevronLeft className="h-5 w-5" />
            </Button>
             <Button variant="secondary" size="icon" className="rounded-full h-8 w-8 opacity-80 hover:opacity-100" onClick={scrollNext}>
                <ChevronRight className="h-5 w-5" />
            </Button>
      </div>

       <div className="absolute top-3 right-3">
          <Button variant="secondary" size="icon" className="rounded-full h-8 w-8 opacity-80 hover:opacity-100" onClick={() => setIsModalOpen(true)}>
             <ZoomIn className="h-5 w-5" />
          </Button>
       </div>

      <div className="overflow-hidden" ref={emblaThumbsRef}>
        <div className="flex gap-2">
          {images.map((image, index) => (
            <div
              className={cn(
                'relative aspect-square h-20 flex-[0_0_22%] cursor-pointer rounded-md overflow-hidden transition-opacity',
                index === selectedIndex ? 'opacity-100' : 'opacity-50 hover:opacity-100'
              )}
              key={image.id + '-thumb'}
              onClick={() => onThumbClick(index)}
            >
              <Image
                src={image.imageUrl.replace('600/400', '200/200')}
                alt={image.description}
                fill
                className="object-cover"
                data-ai-hint={image.imageHint}
              />
            </div>
          ))}
        </div>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl p-0 border-0">
          <Image
            src={images[selectedIndex].imageUrl.replace('600/400', '1600/1200')}
            alt={images[selectedIndex].description}
            width={1600}
            height={1200}
            className="rounded-lg object-contain"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ProductImageGallery;
