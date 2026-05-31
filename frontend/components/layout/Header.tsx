"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Search,
  ShoppingCart,
  Heart,
  Menu,
  X,
  Package,
  LogOut,
  Store,
  LayoutDashboard,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MOCK_BUYER } from "@/lib/mock-data";

// Simulating auth state for demo
const isLoggedIn = true;
const currentUser = MOCK_BUYER;
const cartItemCount = 3;

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Header Row */}
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[oklch(0.637_0.237_265)] to-[oklch(0.7_0.18_330)] flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-sm">N</span>
            </div>
            <span className="text-xl font-bold text-gradient hidden sm:block">
              NusaMarket
            </span>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-xl mx-4">
            <div className="relative w-full group">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
              <Input
                id="search-products"
                type="search"
                placeholder="Cari produk, kategori, atau toko..."
                className="pl-10 pr-4 h-10 bg-secondary/60 border-border/50 rounded-xl focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Wishlist */}
            <Link href="/wishlist">
              <Button
                variant="ghost"
                size="icon"
                className="relative hover:bg-secondary/80 transition-colors"
                id="btn-wishlist"
              >
                <Heart className="h-5 w-5" />
              </Button>
            </Link>

            {/* Cart */}
            <Link href="/cart">
              <Button
                variant="ghost"
                size="icon"
                className="relative hover:bg-secondary/80 transition-colors"
                id="btn-cart"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartItemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] bg-[oklch(0.7_0.18_330)] text-white border-0 rounded-full animate-in zoom-in">
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* User Menu - Desktop */}
            {isLoggedIn ? (
              <DropdownMenu>
                <DropdownMenuTrigger
                  className="hidden sm:flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-secondary/80 transition-colors cursor-pointer outline-none"
                  id="btn-user-menu"
                >
                  <Avatar className="h-8 w-8 ring-2 ring-primary/20">
                    <AvatarImage src={currentUser.avatar_url || undefined} />
                    <AvatarFallback className="bg-primary/20 text-primary text-xs">
                      {currentUser.name.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium max-w-[100px] truncate">
                    {currentUser.name.split(" ")[0]}
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-56 glass-card rounded-xl p-1"
                >
                  <div className="px-3 py-2.5 border-b border-border/50 mb-1">
                    <p className="text-sm font-semibold">{currentUser.name}</p>
                    <p className="text-xs text-muted-foreground">{currentUser.email}</p>
                  </div>
                  <DropdownMenuItem className="cursor-pointer rounded-lg">
                    <Link href="/orders" className="flex items-center gap-2.5 w-full">
                      <Package className="h-4 w-4" />
                      Pesanan Saya
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer rounded-lg">
                    <Link href="/wishlist" className="flex items-center gap-2.5 w-full">
                      <Heart className="h-4 w-4" />
                      Wishlist
                    </Link>
                  </DropdownMenuItem>
                  {currentUser.role === "SELLER" && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="cursor-pointer rounded-lg">
                        <Link href="/seller/dashboard" className="flex items-center gap-2.5 w-full">
                          <Store className="h-4 w-4" />
                          Dashboard Seller
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}
                  {currentUser.role === "ADMIN" && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="cursor-pointer rounded-lg">
                        <Link href="/admin" className="flex items-center gap-2.5 w-full">
                          <LayoutDashboard className="h-4 w-4" />
                          Admin Panel
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="cursor-pointer rounded-lg text-destructive focus:text-destructive">
                    <LogOut className="h-4 w-4 mr-2" />
                    Keluar
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm" className="rounded-lg" id="btn-login">
                    Masuk
                  </Button>
                </Link>
                <Link href="/register">
                  <Button
                    size="sm"
                    className="rounded-lg bg-gradient-to-r from-[oklch(0.637_0.237_265)] to-[oklch(0.7_0.18_330)] hover:opacity-90 text-white shadow-lg shadow-primary/20"
                    id="btn-register"
                  >
                    Daftar
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger
                className="sm:hidden p-2 rounded-md hover:bg-secondary/80 transition-colors cursor-pointer outline-none"
                id="btn-mobile-menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </SheetTrigger>
              <SheetContent side="right" className="w-80 glass-card p-0">
                <SheetTitle className="sr-only">Menu Navigasi</SheetTitle>
                <div className="flex flex-col h-full">
                  {/* Mobile user info */}
                  {isLoggedIn && (
                    <div className="p-6 border-b border-border/50">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-12 w-12 ring-2 ring-primary/30">
                          <AvatarImage src={currentUser.avatar_url || undefined} />
                          <AvatarFallback className="bg-primary/20 text-primary">
                            {currentUser.name.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{currentUser.name}</p>
                          <p className="text-sm text-muted-foreground">{currentUser.email}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <nav className="flex-1 p-4 space-y-1">
                    <Link
                      href="/products"
                      className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary/60 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Search className="h-5 w-5 text-muted-foreground" />
                      <span>Jelajahi Produk</span>
                    </Link>
                    <Link
                      href="/orders"
                      className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary/60 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Package className="h-5 w-5 text-muted-foreground" />
                      <span>Pesanan Saya</span>
                    </Link>
                    <Link
                      href="/wishlist"
                      className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary/60 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Heart className="h-5 w-5 text-muted-foreground" />
                      <span>Wishlist</span>
                    </Link>
                  </nav>

                  <div className="p-4 border-t border-border/50">
                    {isLoggedIn ? (
                      <button
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-destructive hover:bg-destructive/10 transition-colors"
                      >
                        <LogOut className="h-5 w-5" />
                        Keluar
                      </button>
                    ) : (
                      <div className="space-y-2">
                        <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                          <Button variant="outline" className="w-full rounded-xl">
                            Masuk
                          </Button>
                        </Link>
                        <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                          <Button className="w-full rounded-xl bg-gradient-to-r from-[oklch(0.637_0.237_265)] to-[oklch(0.7_0.18_330)] text-white">
                            Daftar
                          </Button>
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-3">
          <div className="relative group">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
            <Input
              id="search-products-mobile"
              type="search"
              placeholder="Cari produk..."
              className="pl-10 pr-4 h-10 bg-secondary/60 border-border/50 rounded-xl focus:ring-2 focus:ring-primary/30 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
