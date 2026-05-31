"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ProductImage } from "@/types";

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
}

export default function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [imageError, setImageError] = useState<Record<number, boolean>>({});

  const currentImage = images[selectedIndex];

  const goToPrev = () => {
    setSelectedIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const goToNext = () => {
    setSelectedIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-secondary/30 group">
        {currentImage && !imageError[selectedIndex] ? (
          <Image
            src={currentImage.image_url}
            alt={`${productName} - Gambar ${selectedIndex + 1}`}
            fill
            className="object-cover transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
            onError={() =>
              setImageError((prev) => ({ ...prev, [selectedIndex]: true }))
            }
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
            <span className="text-lg">Gambar tidak tersedia</span>
          </div>
        )}

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-3 top-1/2 -translate-y-1/2 glass rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 h-10 w-10"
              onClick={goToPrev}
              aria-label="Gambar sebelumnya"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-3 top-1/2 -translate-y-1/2 glass rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 h-10 w-10"
              onClick={goToNext}
              aria-label="Gambar berikutnya"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </>
        )}

        {/* Image Counter */}
        {images.length > 1 && (
          <div className="absolute bottom-3 right-3 glass rounded-full px-3 py-1 text-xs font-medium">
            {selectedIndex + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((img, index) => (
            <button
              key={img.id}
              className={`relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all duration-300 ${
                index === selectedIndex
                  ? "border-primary ring-2 ring-primary/20"
                  : "border-border/50 hover:border-primary/50 opacity-60 hover:opacity-100"
              }`}
              onClick={() => setSelectedIndex(index)}
              aria-label={`Lihat gambar ${index + 1}`}
            >
              {!imageError[index] ? (
                <Image
                  src={img.image_url}
                  alt={`${productName} thumbnail ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="80px"
                  onError={() =>
                    setImageError((prev) => ({ ...prev, [index]: true }))
                  }
                />
              ) : (
                <div className="absolute inset-0 bg-secondary flex items-center justify-center">
                  <span className="text-[10px] text-muted-foreground">N/A</span>
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
