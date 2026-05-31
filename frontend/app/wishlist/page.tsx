"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingCart, Trash2, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StarRating from "@/components/product/StarRating";
import { formatCurrency } from "@/lib/utils";
import { MOCK_WISHLIST } from "@/lib/mock-data";
import type { WishlistItem } from "@/types";

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>(MOCK_WISHLIST);

  const removeFromWishlist = (itemId: string) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-3 mb-2">
            <Heart className="h-7 w-7 text-[oklch(0.7_0.18_330)] fill-[oklch(0.7_0.18_330)]" />
            <h1 className="text-3xl font-bold">Wishlist Saya</h1>
          </div>
          <p className="text-muted-foreground mb-8">
            {wishlistItems.length} produk disimpan
          </p>

          {wishlistItems.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-24 h-24 rounded-full bg-secondary/60 flex items-center justify-center mx-auto mb-6">
                <Heart className="h-10 w-10 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-bold mb-2">Wishlist Kosong</h2>
              <p className="text-muted-foreground text-sm mb-6 max-w-sm mx-auto">
                Simpan produk favorit Anda ke wishlist agar mudah ditemukan kembali nanti.
              </p>
              <Link href="/products">
                <Button className="rounded-2xl px-8 bg-gradient-to-r from-[oklch(0.637_0.237_265)] to-[oklch(0.7_0.18_330)] hover:opacity-90 text-white shadow-lg shadow-primary/20">
                  <ShoppingBag className="h-4 w-4 mr-2" />
                  Jelajahi Produk
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistItems.map((item) => {
                const product = item.product;
                const primaryImage =
                  product.images.find((img) => img.is_primary) || product.images[0];
                const isOutOfStock = product.stock === 0;

                return (
                  <Card
                    key={item.id}
                    className="group rounded-2xl border-border/50 overflow-hidden hover:border-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5"
                  >
                    {/* Image */}
                    <Link href={`/products/${product.slug}`}>
                      <div className="relative aspect-[4/3] overflow-hidden bg-secondary/30">
                        {primaryImage ? (
                          <Image
                            src={primaryImage.image_url}
                            alt={product.name}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <ShoppingBag className="h-10 w-10 text-muted-foreground/20" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        {isOutOfStock && (
                          <div className="absolute top-3 left-3">
                            <span className="px-2.5 py-1 rounded-md bg-destructive/90 text-white text-xs font-medium">
                              Stok Habis
                            </span>
                          </div>
                        )}
                      </div>
                    </Link>

                    {/* Content */}
                    <div className="p-4 space-y-3">
                      <Link href={`/products/${product.slug}`}>
                        <h3 className="font-medium text-sm line-clamp-2 hover:text-primary transition-colors min-h-[2.5rem]">
                          {product.name}
                        </h3>
                      </Link>

                      <p className="text-xl font-bold text-gradient">
                        {formatCurrency(product.price)}
                      </p>

                      <StarRating
                        rating={product.average_rating}
                        reviewCount={product.review_count}
                        size="sm"
                      />

                      {product.store && (
                        <p className="text-xs text-muted-foreground">{product.store.name}</p>
                      )}

                      {/* Actions */}
                      <div className="flex gap-2 pt-1">
                        <Button
                          size="sm"
                          className="flex-1 rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all border border-primary/20 hover:border-primary"
                          disabled={isOutOfStock}
                        >
                          <ShoppingCart className="h-4 w-4 mr-1.5" />
                          {isOutOfStock ? "Habis" : "Tambah"}
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                          onClick={() => removeFromWishlist(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
