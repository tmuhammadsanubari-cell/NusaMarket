import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  CreditCard,
  Headphones,
  Shirt,
  Home,
  Dumbbell,
  UtensilsCrossed,
  HeartPulse,
  BookOpen,
  Sparkles,
  TrendingUp,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/product/ProductCard";
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from "@/lib/mock-data";

const categoryIcons: Record<string, React.ReactNode> = {
  elektronik: <Headphones className="h-6 w-6" />,
  "fashion-pria": <Shirt className="h-6 w-6" />,
  "fashion-wanita": <Sparkles className="h-6 w-6" />,
  "rumah-tangga": <Home className="h-6 w-6" />,
  olahraga: <Dumbbell className="h-6 w-6" />,
  "makanan-minuman": <UtensilsCrossed className="h-6 w-6" />,
  kesehatan: <HeartPulse className="h-6 w-6" />,
  "buku-alat-tulis": <BookOpen className="h-6 w-6" />,
};

export default function LandingPage() {
  const featuredProducts = MOCK_PRODUCTS.slice(0, 4);
  const bestSellingProducts = MOCK_PRODUCTS.slice(4, 8);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* ==================== HERO SECTION ==================== */}
        <section className="relative overflow-hidden bg-gradient-hero">
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[oklch(0.637_0.237_265_/_8%)] blur-3xl animate-pulse-slow" />
            <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[oklch(0.7_0.18_330_/_6%)] blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[oklch(0.637_0.237_265_/_3%)] blur-3xl" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
            <div className="text-center max-w-3xl mx-auto space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm font-medium text-primary animate-in fade-in slide-in-from-bottom-4 duration-700">
                <Sparkles className="h-4 w-4" />
                Marketplace #1 Indonesia
              </div>

              {/* Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
                Belanja Mudah di{" "}
                <span className="text-gradient">NusaMarket</span>
              </h1>

              {/* Subheading */}
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
                Temukan ribuan produk berkualitas dari penjual terpercaya di seluruh Indonesia.
                Pembayaran aman, pengiriman cepat.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
                <Link href="/products">
                  <Button
                    size="lg"
                    className="rounded-2xl px-8 h-13 text-base bg-gradient-to-r from-[oklch(0.637_0.237_265)] to-[oklch(0.7_0.18_330)] hover:opacity-90 text-white shadow-xl shadow-primary/25 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-0.5"
                    id="btn-hero-cta"
                  >
                    Jelajahi Produk
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/register?role=seller">
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-2xl px-8 h-13 text-base border-border/60 hover:bg-secondary/60 transition-all duration-300"
                    id="btn-hero-sell"
                  >
                    Mulai Berjualan
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="flex justify-center gap-8 sm:gap-16 pt-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
                {[
                  { value: "10K+", label: "Produk" },
                  { value: "500+", label: "Penjual" },
                  { value: "50K+", label: "Pelanggan" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-2xl sm:text-3xl font-bold text-gradient">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== CATEGORIES ==================== */}
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                Jelajahi <span className="text-gradient">Kategori</span>
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto">
                Temukan produk sesuai kebutuhan Anda dari berbagai kategori pilihan
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-4">
              {MOCK_CATEGORIES.map((category, index) => (
                <Link href={`/products?category=${category.slug}`} key={category.id}>
                  <Card
                    className="group relative overflow-hidden border-border/50 bg-card hover:border-primary/30 hover:bg-secondary/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 cursor-pointer p-6 rounded-2xl"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative flex flex-col items-center gap-3 text-center">
                      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-500">
                        {categoryIcons[category.slug] || <Sparkles className="h-6 w-6" />}
                      </div>
                      <span className="font-medium text-sm">{category.name}</span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== FEATURED PRODUCTS ==================== */}
        <section className="py-16 sm:py-20 bg-secondary/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium text-primary">Trending</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold">Produk Pilihan</h2>
              </div>
              <Link href="/products">
                <Button
                  variant="ghost"
                  className="group rounded-xl hover:bg-primary/10 hover:text-primary transition-all"
                >
                  Lihat Semua
                  <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* ==================== BEST SELLING ==================== */}
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
                  <span className="text-sm font-medium text-amber-400">Best Seller</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold">Terlaris Minggu Ini</h2>
              </div>
              <Link href="/products?sort=best_selling">
                <Button
                  variant="ghost"
                  className="group rounded-xl hover:bg-primary/10 hover:text-primary transition-all"
                >
                  Lihat Semua
                  <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {bestSellingProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* ==================== TRUST BADGES ==================== */}
        <section className="py-16 sm:py-20 bg-secondary/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                Kenapa <span className="text-gradient">NusaMarket</span>?
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto">
                Kami berkomitmen memberikan pengalaman belanja online terbaik
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: <ShieldCheck className="h-7 w-7" />,
                  title: "Transaksi Aman",
                  desc: "Pembayaran diproses oleh Midtrans yang bersertifikasi PCI-DSS",
                },
                {
                  icon: <Truck className="h-7 w-7" />,
                  title: "Pengiriman Cepat",
                  desc: "Dukungan berbagai ekspedisi terpercaya di seluruh Indonesia",
                },
                {
                  icon: <CreditCard className="h-7 w-7" />,
                  title: "Banyak Pilihan Bayar",
                  desc: "VA, GoPay, OVO, QRIS, dan Kartu Kredit tersedia",
                },
                {
                  icon: <Star className="h-7 w-7" />,
                  title: "Produk Berkualitas",
                  desc: "Ribuan produk terverifikasi dari penjual terpercaya",
                },
              ].map((item, index) => (
                <Card
                  key={index}
                  className="group p-6 rounded-2xl border-border/50 bg-card hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-500">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== CTA SELLER ==================== */}
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="relative overflow-hidden rounded-3xl border-border/50 bg-gradient-to-br from-[oklch(0.637_0.237_265_/_10%)] to-[oklch(0.7_0.18_330_/_5%)] p-8 sm:p-12 lg:p-16">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-[oklch(0.637_0.237_265_/_10%)] blur-3xl" />
                <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-[oklch(0.7_0.18_330_/_8%)] blur-3xl" />
              </div>
              <div className="relative text-center max-w-2xl mx-auto space-y-6">
                <h2 className="text-3xl sm:text-4xl font-bold">
                  Mulai Jual Produkmu di{" "}
                  <span className="text-gradient">NusaMarket</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Bergabung dengan ribuan penjual sukses. Gratis buat toko, kelola produk dengan mudah,
                  dan jangkau jutaan pembeli di seluruh Indonesia.
                </p>
                <Link href="/register?role=seller">
                  <Button
                    size="lg"
                    className="rounded-2xl px-10 h-13 text-base bg-gradient-to-r from-[oklch(0.637_0.237_265)] to-[oklch(0.7_0.18_330)] hover:opacity-90 text-white shadow-xl shadow-primary/25 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-0.5"
                  >
                    Daftar Sebagai Seller
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
