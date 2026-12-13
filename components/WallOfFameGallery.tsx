'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { IoImageOutline } from 'react-icons/io5';

interface WallOfFameGalleryProps {
  limit?: number; // Optional limit for number of images to show
  showAll?: boolean; // If true, show all images
}

const IMAGE_ALT_MAP: Record<string, string> = {
  '1.jpg': 'Knights Curry Express partition platter with curries, basmati rice, warm naan, and gulab jamun next to study books and a laptop',
  '2.jpg': 'Knights Curry Express promotional flyer: Spice up your life — coming soon, Veg Biryani',
  '3.jpg': 'Knights Curry Express announcement graphic: Coming Soon in December — Bold Flavors, Affordable Prices, Happy Knights',
  '4.jpg': 'Late-night Indian meal and platters served at Knights Curry Express',
  '6.jpg': 'Late-night student dinner with Knights Curry Express platters near UCF',
};

export default function WallOfFameGallery({ limit, showAll = false }: WallOfFameGalleryProps) {
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchImages() {
      try {
        const response = await fetch('/api/wall-of-fame-images');
        const data = await response.json();
        setImages(data.images || []);
      } catch (error) {
        console.error('Error fetching wall of fame images:', error);
        setImages([]);
      } finally {
        setLoading(false);
      }
    }

    fetchImages();
  }, []);

  if (loading) {
    const loadingGridCols = showAll 
      ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5' 
      : 'grid-cols-2 sm:grid-cols-2 md:grid-cols-4';
    return (
      <div role="status" aria-label="Loading Late Night Wall of Fame photos">
        <span className="sr-only">Loading photos...</span>
        <div className={`grid ${loadingGridCols} gap-4`}>
          {Array.from({ length: showAll ? 20 : (limit || 4) }).map((_, i) => (
            <div
              key={i}
              aria-hidden="true"
              className="aspect-square rounded-lg overflow-hidden bg-neutral-200 animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div role="status" className="text-center py-12 text-neutral-700">
        <IoImageOutline aria-hidden="true" className="text-5xl mx-auto mb-4 opacity-70" />
        <p className="text-lg">No images yet. Check back soon for late-night photos!</p>
      </div>
    );
  }

  const displayImages = showAll ? images : (limit ? images.slice(0, limit) : images.slice(0, 4));
  
  // Adjust grid columns based on number of images and showAll flag
  const gridCols = showAll 
    ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5' 
    : 'grid-cols-2 sm:grid-cols-2 md:grid-cols-4';

  return (
    <ul className={`grid ${gridCols} gap-4`}>
      {displayImages.map((imagePath, index) => {
        const fileName = imagePath.split('/').pop() || '';
        const altText =
          IMAGE_ALT_MAP[fileName] ||
          `Knights Curry Express Late Night Wall of Fame photo ${index + 1}`;
        return (
          <li
            key={imagePath}
            className="aspect-square rounded-lg overflow-hidden relative group transition-all hover:scale-105 shadow-lg"
            style={{
              border: '2px solid rgba(220, 38, 38, 0.2)',
            }}
          >
            <Image
              src={imagePath}
              alt={altText}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              quality={85}
            />
          </li>
        );
      })}
    </ul>
  );
}
