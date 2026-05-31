"use client";

import { use, useState } from "react";
import Link from "next/link";
import {
  ShoppingCart,
  Heart,
  Minus,
  Plus,
  Store,
  Shield,
  Truck,
  ArrowLeft,
  Share2,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductGallery from "@/components/product/ProductGallery";
import StarRating from "@/components/product/StarRating";
import ProductCard from "@/components/product/ProductCard";
import { formatCurrency, formatDate } from "@/lib/utils";
import { MOCK_PRODUCTS, MOCK_REVIEWS } from "@/lib/mock-data";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product = MOCK_PRODUCTS.find((p) => p.slug === slug) || MOCK_PRODUCTS[0];
  const relatedProducts = MOCK_PRODUCTS.filter(
    (p) => p.category_id === product.category_id && p.id !== product.id
  ).slice(0, 4);

  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const maxQuantity = Math.min(product.stock, 99);
  const isOutOfStock = product.stock === 0;

  const decreaseQuantity = () => setQuantity((q) => Math.max(1, q - 1));
  const increaseQuantity = () => setQuantity((q) => Math.min(maxQuantity, q + 1));

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href="/" className="hover:text-primary transition-colors">
              Beranda
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-primary transition-colors">
              Produk
            </Link>
            <span>/</span>
            {product.category && (
              <>
                <Link
                  href={`/products?category=${product.category.slug}`}
                  className="hover:text-primary transition-colors"
                >
                  {product.category.name}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-foreground truncate max-w-[200px]">{product.name}</span>
          </div>

          {/* Product Detail Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
            {/* Left: Gallery */}
            <ProductGallery images={product.images} productName={product.name} />

            {/* Right: Product Info */}
            <div className="space-y-6">
              {/* Badges */}
              <div className="flex items-center gap-2">
                {product.condition === "USED" && (
                  <Badge variant="secondary" className="rounded-lg">Bekas</Badge>
                )}
                {isOutOfStock && (
                  <Badge variant="destructive" className="rounded-lg">Stok Habis</Badge>
                )}
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl font-bold leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-4">
                <StarRating
                  rating={product.average_rating}
                  reviewCount={product.review_count}
                  size="md"
                />
                <Separator orientation="vertical" className="h-5" />
                <span className="text-sm text-muted-foreground">
                  Terjual <span className="text-foreground font-medium">500+</span>
                </span>
              </div>

              {/* Price */}
              <div className="p-4 rounded-2xl bg-secondary/40 border border-border/50">
                <p className="text-3xl sm:text-4xl font-bold text-gradient">
                  {formatCurrency(product.price)}
                </p>
              </div>

              {/* Quantity */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Jumlah</Label>
                <div className="flex items-center gap-3">
                  <div className="flex items-center rounded-xl border border-border/50 overflow-hidden">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-10 w-10 rounded-none hover:bg-secondary/60"
                      onClick={decreaseQuantity}
                      disabled={quantity <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-14 text-center font-semibold text-sm tabular-nums">
                      {quantity}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-10 w-10 rounded-none hover:bg-secondary/60"
                      onClick={increaseQuantity}
                      disabled={quantity >= maxQuantity}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    Stok: <span className="text-foreground font-medium">{product.stock}</span>
                  </span>
                </div>
              </div>

              {/* Subtotal */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-xl font-bold">
                  {formatCurrency(product.price * quantity)}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  size="lg"
                  className="flex-1 rounded-2xl h-13 bg-gradient-to-r from-[oklch(0.637_0.237_265)] to-[oklch(0.7_0.18_330)] hover:opacity-90 text-white shadow-lg shadow-primary/20 transition-all"
                  disabled={isOutOfStock}
                  id="btn-add-to-cart-detail"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Tambah ke Keranjang
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className={`rounded-2xl h-13 border-border/50 transition-all ${
                    isWishlisted
                      ? "bg-[oklch(0.7_0.18_330_/_10%)] border-[oklch(0.7_0.18_330_/_30%)] text-[oklch(0.7_0.18_330)]"
                      : "hover:bg-secondary/60"
                  }`}
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  id="btn-wishlist-detail"
                >
                  <Heart
                    className={`h-5 w-5 mr-2 ${
                      isWishlisted ? "fill-current" : ""
                    }`}
                  />
                  {isWishlisted ? "Disimpan" : "Wishlist"}
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: <Shield className="h-4 w-4" />, label: "Pembayaran Aman" },
                  { icon: <Truck className="h-4 w-4" />, label: "Pengiriman Cepat" },
                  { icon: <MessageCircle className="h-4 w-4" />, label: "Support 24/7" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-secondary/30 border border-border/30"
                  >
                    <span className="text-primary">{item.icon}</span>
                    <span className="text-[10px] text-muted-foreground text-center leading-tight">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <Separator />

              {/* Store Info */}
              {product.store && (
                <Link href={`/stores/${product.store.slug}`}>
                  <Card className="p-4 rounded-2xl border-border/50 hover:border-primary/30 transition-all group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12 ring-2 ring-primary/20">
                        <AvatarImage src={product.store.logo_url || undefined} />
                        <AvatarFallback className="bg-primary/20 text-primary text-sm">
                          {product.store.name.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <Store className="h-3.5 w-3.5 text-primary" />
                          <span className="font-semibold text-sm group-hover:text-primary transition-colors">
                            {product.store.name}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5 truncate">
                          {product.store.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </Link>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="mb-16">
            <h2 className="text-xl font-bold mb-4">Deskripsi Produk</h2>
            <Card className="p-6 rounded-2xl border-border/50">
              <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </Card>
          </div>

          {/* Reviews */}
          <div className="mb-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">
                Ulasan Pembeli ({product.review_count})
              </h2>
            </div>

            <div className="space-y-4">
              {MOCK_REVIEWS.map((review) => (
                <Card
                  key={review.id}
                  className="p-5 rounded-2xl border-border/50"
                >
                  <div className="flex items-start gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-secondary text-xs">
                        {review.buyer?.name.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm">{review.buyer?.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {formatDate(review.created_at)}
                        </span>
                      </div>
                      <StarRating rating={review.rating} showCount={false} size="sm" />
                      {review.comment && (
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {review.comment}
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div>
              <h2 className="text-xl font-bold mb-6">Produk Serupa</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <label className={className}>{children}</label>;
}
