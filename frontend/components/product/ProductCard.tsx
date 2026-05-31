"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StarRating from "@/components/product/StarRating";
import { formatCurrency } from "@/lib/utils";
import type { Product } from "@/types";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageError, setImageError] = useState(false);
  const primaryImage = product.images.find((img) => img.is_primary) || product.images[0];
  const isOutOfStock = product.stock === 0;

  return (
    <div className="group relative rounded-2xl overflow-hidden bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1">
      {/* Wishlist Button */}
      <button
        className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
        onClick={(e) => {
          e.preventDefault();
          setIsWishlisted(!isWishlisted);
        }}
        aria-label="Toggle wishlist"
      >
        <Heart
          className={`h-4 w-4 transition-colors ${
            isWishlisted
              ? "fill-[oklch(0.7_0.18_330)] text-[oklch(0.7_0.18_330)]"
              : "text-foreground"
          }`}
        />
      </button>

      {/* Image */}
      <Link href={`/products/${product.slug}`}>
        <div className="relative aspect-square overflow-hidden bg-secondary/30">
          {!imageError && primaryImage ? (
            <Image
              src={primaryImage.image_url}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
              <ShoppingCart className="h-12 w-12 opacity-20" />
            </div>
          )}

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {isOutOfStock && (
              <Badge variant="destructive" className="text-[10px] px-2 py-0.5 rounded-md">
                Habis
              </Badge>
            )}
            {product.condition === "USED" && (
              <Badge variant="secondary" className="text-[10px] px-2 py-0.5 rounded-md">
                Bekas
              </Badge>
            )}
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4 space-y-2">
        {/* Product Name */}
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-medium text-sm leading-snug line-clamp-2 hover:text-primary transition-colors min-h-[2.5rem]">
            {product.name}
          </h3>
        </Link>

        {/* Price */}
        <p className="text-lg font-bold text-gradient">
          {formatCurrency(product.price)}
        </p>

        {/* Rating */}
        <StarRating
          rating={product.average_rating}
          reviewCount={product.review_count}
          size="sm"
        />

        {/* Store Name */}
        {product.store && (
          <p className="text-xs text-muted-foreground truncate">
            {product.store.name}
          </p>
        )}

        {/* Add to Cart */}
        <Button
          size="sm"
          className="w-full mt-2 rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 border border-primary/20 hover:border-primary group/btn"
          disabled={isOutOfStock}
          id={`btn-add-cart-${product.id}`}
        >
          <ShoppingCart className="h-4 w-4 mr-2 transition-transform group-hover/btn:scale-110" />
          {isOutOfStock ? "Stok Habis" : "Tambah ke Keranjang"}
        </Button>
      </div>
    </div>
  );
}
