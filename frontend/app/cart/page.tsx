"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  ArrowRight,
  Store,
  ShoppingCart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { formatCurrency } from "@/lib/utils";
import { MOCK_CART_ITEMS } from "@/lib/mock-data";
import type { CartItem } from "@/types";

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>(MOCK_CART_ITEMS);

  // Group items by store
  const groupedItems = cartItems.reduce(
    (groups, item) => {
      const storeId = item.product.store_id;
      const storeName = item.product.store?.name || "Unknown Store";
      if (!groups[storeId]) {
        groups[storeId] = { storeName, storeSlug: item.product.store?.slug || "", items: [] };
      }
      groups[storeId].items.push(item);
      return groups;
    },
    {} as Record<string, { storeName: string; storeSlug: string; items: CartItem[] }>
  );

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const updateQuantity = (itemId: string, newQty: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, quantity: Math.max(1, Math.min(newQty, item.product.stock)) } : item
      )
    );
  };

  const removeItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center max-w-sm mx-auto px-4">
            <div className="w-24 h-24 rounded-full bg-secondary/60 flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Keranjang Kosong</h2>
            <p className="text-muted-foreground text-sm mb-6">
              Belum ada produk di keranjang Anda. Mulai belanja sekarang!
            </p>
            <Link href="/products">
              <Button className="rounded-2xl px-8 bg-gradient-to-r from-[oklch(0.637_0.237_265)] to-[oklch(0.7_0.18_330)] hover:opacity-90 text-white shadow-lg shadow-primary/20">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Jelajahi Produk
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold mb-2">Keranjang Belanja</h1>
          <p className="text-muted-foreground mb-8">
            {totalItems} produk dari {Object.keys(groupedItems).length} toko
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {Object.entries(groupedItems).map(([storeId, group]) => (
                <Card key={storeId} className="rounded-2xl border-border/50 overflow-hidden">
                  {/* Store Header */}
                  <div className="flex items-center gap-2 px-5 py-3 bg-secondary/30 border-b border-border/50">
                    <Store className="h-4 w-4 text-primary" />
                    <Link
                      href={`/stores/${group.storeSlug}`}
                      className="font-semibold text-sm hover:text-primary transition-colors"
                    >
                      {group.storeName}
                    </Link>
                  </div>

                  {/* Items */}
                  <div className="divide-y divide-border/50">
                    {group.items.map((item) => {
                      const primaryImage =
                        item.product.images.find((img) => img.is_primary) ||
                        item.product.images[0];

                      return (
                        <div
                          key={item.id}
                          className="flex gap-4 p-5 hover:bg-secondary/10 transition-colors"
                        >
                          {/* Image */}
                          <Link href={`/products/${item.product.slug}`}>
                            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-secondary/30 flex-shrink-0">
                              {primaryImage ? (
                                <Image
                                  src={primaryImage.image_url}
                                  alt={item.product.name}
                                  fill
                                  className="object-cover"
                                  sizes="96px"
                                />
                              ) : (
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <ShoppingBag className="h-6 w-6 text-muted-foreground/30" />
                                </div>
                              )}
                            </div>
                          </Link>

                          {/* Info */}
                          <div className="flex-1 min-w-0">
                            <Link href={`/products/${item.product.slug}`}>
                              <h3 className="font-medium text-sm line-clamp-2 hover:text-primary transition-colors">
                                {item.product.name}
                              </h3>
                            </Link>
                            <p className="text-lg font-bold text-gradient mt-1">
                              {formatCurrency(item.product.price)}
                            </p>

                            {/* Quantity & Delete */}
                            <div className="flex items-center justify-between mt-3">
                              <div className="flex items-center rounded-xl border border-border/50 overflow-hidden">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 rounded-none"
                                  onClick={() =>
                                    updateQuantity(item.id, item.quantity - 1)
                                  }
                                  disabled={item.quantity <= 1}
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </Button>
                                <span className="w-10 text-center text-sm font-medium tabular-nums">
                                  {item.quantity}
                                </span>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 rounded-none"
                                  onClick={() =>
                                    updateQuantity(item.id, item.quantity + 1)
                                  }
                                  disabled={item.quantity >= item.product.stock}
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </Button>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                                onClick={() => removeItem(item.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24 p-6 rounded-2xl border-border/50">
                <h3 className="font-bold text-lg mb-4">Ringkasan Belanja</h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Total Harga ({totalItems} barang)
                    </span>
                    <span className="font-medium">{formatCurrency(totalPrice)}</span>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="flex justify-between text-base font-bold">
                  <span>Total</span>
                  <span className="text-gradient text-lg">{formatCurrency(totalPrice)}</span>
                </div>

                <Link href="/checkout" className="block mt-6">
                  <Button
                    className="w-full h-12 rounded-2xl bg-gradient-to-r from-[oklch(0.637_0.237_265)] to-[oklch(0.7_0.18_330)] hover:opacity-90 text-white shadow-lg shadow-primary/20 text-base transition-all"
                    id="btn-checkout"
                  >
                    Checkout
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
