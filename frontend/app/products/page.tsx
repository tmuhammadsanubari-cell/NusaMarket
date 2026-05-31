"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/product/ProductCard";
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from "@/lib/mock-data";

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("newest");
  const [conditionFilter, setConditionFilter] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let filtered = [...MOCK_PRODUCTS];

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.store?.name.toLowerCase().includes(q)
      );
    }

    // Category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((p) => p.category?.slug === selectedCategory);
    }

    // Condition
    if (conditionFilter !== "all") {
      filtered = filtered.filter((p) => p.condition === conditionFilter);
    }

    // Sort
    switch (sortBy) {
      case "price_low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price_high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.average_rating - a.average_rating);
        break;
      case "newest":
      default:
        filtered.sort(
          (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        break;
    }

    return filtered;
  }, [searchQuery, selectedCategory, sortBy, conditionFilter]);

  const activeFiltersCount = [
    selectedCategory !== "all",
    conditionFilter !== "all",
  ].filter(Boolean).length;

  const clearFilters = () => {
    setSelectedCategory("all");
    setConditionFilter("all");
    setSearchQuery("");
    setSortBy("newest");
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Katalog Produk</h1>
            <p className="text-muted-foreground">
              Temukan {MOCK_PRODUCTS.length}+ produk dari berbagai kategori
            </p>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="catalog-search"
                type="search"
                placeholder="Cari produk..."
                className="pl-10 h-11 bg-secondary/60 border-border/50 rounded-xl"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Sort */}
            <Select value={sortBy} onValueChange={(v) => v && setSortBy(v)}>
              <SelectTrigger className="w-full sm:w-[200px] h-11 bg-secondary/60 border-border/50 rounded-xl" id="sort-select">
                <ChevronDown className="h-4 w-4 mr-2 text-muted-foreground" />
                <SelectValue placeholder="Urutkan" />
              </SelectTrigger>
              <SelectContent className="rounded-xl glass-card">
                <SelectItem value="newest">Terbaru</SelectItem>
                <SelectItem value="price_low">Harga Terendah</SelectItem>
                <SelectItem value="price_high">Harga Tertinggi</SelectItem>
                <SelectItem value="rating">Rating Tertinggi</SelectItem>
              </SelectContent>
            </Select>

            {/* Filter Toggle */}
            <Button
              variant="outline"
              className="relative h-11 rounded-xl border-border/50 hover:bg-secondary/60 transition-all sm:w-auto"
              onClick={() => setShowFilters(!showFilters)}
              id="btn-toggle-filters"
            >
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filter
              {activeFiltersCount > 0 && (
                <Badge className="ml-2 h-5 w-5 p-0 flex items-center justify-center text-[10px] bg-primary text-primary-foreground rounded-full">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <Card className="p-6 mb-6 rounded-2xl border-border/50 bg-card animate-in slide-in-from-top-2 duration-300">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Filter Produk</h3>
                {activeFiltersCount > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs text-muted-foreground hover:text-primary rounded-lg"
                    onClick={clearFilters}
                  >
                    <X className="h-3.5 w-3.5 mr-1" />
                    Reset Filter
                  </Button>
                )}
              </div>
              <Separator className="mb-4" />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Category */}
                <div>
                  <Label className="text-sm font-medium mb-2 block">Kategori</Label>
                  <Select value={selectedCategory} onValueChange={(v) => v && setSelectedCategory(v)}>
                    <SelectTrigger className="bg-secondary/60 border-border/50 rounded-xl" id="filter-category">
                      <SelectValue placeholder="Semua Kategori" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl glass-card">
                      <SelectItem value="all">Semua Kategori</SelectItem>
                      {MOCK_CATEGORIES.map((cat) => (
                        <SelectItem key={cat.id} value={cat.slug}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Condition */}
                <div>
                  <Label className="text-sm font-medium mb-2 block">Kondisi</Label>
                  <Select value={conditionFilter} onValueChange={(v) => v && setConditionFilter(v)}>
                    <SelectTrigger className="bg-secondary/60 border-border/50 rounded-xl" id="filter-condition">
                      <SelectValue placeholder="Semua Kondisi" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl glass-card">
                      <SelectItem value="all">Semua Kondisi</SelectItem>
                      <SelectItem value="NEW">Baru</SelectItem>
                      <SelectItem value="USED">Bekas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>
          )}

          {/* Active Filter Tags */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedCategory !== "all" && (
                <Badge
                  variant="secondary"
                  className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary border border-primary/20 cursor-pointer hover:bg-primary/20 transition-colors"
                  onClick={() => setSelectedCategory("all")}
                >
                  {MOCK_CATEGORIES.find((c) => c.slug === selectedCategory)?.name}
                  <X className="h-3 w-3 ml-1.5" />
                </Badge>
              )}
              {conditionFilter !== "all" && (
                <Badge
                  variant="secondary"
                  className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary border border-primary/20 cursor-pointer hover:bg-primary/20 transition-colors"
                  onClick={() => setConditionFilter("all")}
                >
                  {conditionFilter === "NEW" ? "Baru" : "Bekas"}
                  <X className="h-3 w-3 ml-1.5" />
                </Badge>
              )}
            </div>
          )}

          {/* Results Count */}
          <p className="text-sm text-muted-foreground mb-6">
            Menampilkan <span className="text-foreground font-medium">{filteredProducts.length}</span> produk
          </p>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 rounded-full bg-secondary/60 flex items-center justify-center mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Produk tidak ditemukan</h3>
              <p className="text-muted-foreground text-sm max-w-sm">
                Coba ubah kata kunci pencarian atau filter untuk menemukan produk yang Anda cari.
              </p>
              <Button
                variant="outline"
                className="mt-4 rounded-xl"
                onClick={clearFilters}
              >
                Reset Semua Filter
              </Button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
