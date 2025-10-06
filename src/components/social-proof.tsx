"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { products } from '@/lib/data';
import { ShoppingCart, X } from 'lucide-react';
import { Product } from '@/lib/types';

const cities = ["New York", "London", "Paris", "Tokyo", "Sydney", "Dubai", "Singapore", "Los Angeles"];

const getRandomItem = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const SocialProof = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [currentCity, setCurrentCity] = useState<string>('');

  const showNotification = () => {
    const product = getRandomItem(products);
    const city = getRandomItem(cities);
    setCurrentProduct(product);
    setCurrentCity(city);
    setIsVisible(true);
  };

  useEffect(() => {
    const showInterval = setInterval(() => {
      // First, hide the current notification if it's visible
      if (isVisible) {
        setIsVisible(false);
        // Then, after a short delay for the exit animation, show the new one
        setTimeout(() => {
          showNotification();
        }, 1000); // Wait for exit animation
      } else {
        // If not visible, just show it
        showNotification();
      }
    }, Math.random() * 10000 + 8000); // Show a notification every 8-18 seconds

    // Initially show one after a short delay
    const initialTimeout = setTimeout(showNotification, 5000);

    return () => {
      clearInterval(showInterval);
      clearTimeout(initialTimeout);
    };
  }, [isVisible]);
  
  useEffect(() => {
    if (isVisible) {
      const hideTimeout = setTimeout(() => {
        setIsVisible(false);
      }, 6000); // Hide after 6 seconds

      return () => clearTimeout(hideTimeout);
    }
  }, [isVisible]);

  if (!currentProduct) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed bottom-4 left-4 z-50 hidden md:block"
        >
          <div className="flex items-center gap-4 rounded-lg bg-background/80 p-3 shadow-2xl backdrop-blur-lg border">
             <Image
                src={currentProduct.image.imageUrl}
                alt={currentProduct.name}
                width={48}
                height={48}
                className="rounded-md object-cover"
                data-ai-hint={currentProduct.image.imageHint}
            />
            <div className="text-sm">
              <p className="font-semibold text-foreground">
                Someone in {currentCity}
              </p>
              <p className="text-muted-foreground">
                just purchased {currentProduct.name}
              </p>
            </div>
            <button 
              onClick={() => setIsVisible(false)}
              className="p-1 rounded-full text-muted-foreground hover:bg-muted"
            >
                <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SocialProof;
