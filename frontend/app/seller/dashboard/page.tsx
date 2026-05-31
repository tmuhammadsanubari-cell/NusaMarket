"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  Plus,
  Edit,
  Eye,
  ToggleLeft,
  ToggleRight,
  Store,
  Truck,
  Clock,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import OrderStatusBadge from "@/components/order/OrderStatusBadge";
import { formatCurrency, formatDate } from "@/lib/utils";
import { MOCK_PRODUCTS, MOCK_ORDERS, MOCK_STORES } from "@/lib/mock-data";

const sellerStore = MOCK_STORES[0];
const sellerProducts = MOCK_PRODUCTS.filter((p) => p.store_id === sellerStore.id);

export default function SellerDashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");

  const stats = [
    {
      label: "Total Produk",
      value: sellerProducts.length.toString(),
      icon: <Package className="h-5 w-5" />,
      color: "text-blue-400",
      bgColor: "bg-blue-400/10",
    },
    {
      label: "Pesanan Masuk",
      value: "24",
      icon: <ShoppingBag className="h-5 w-5" />,
      color: "text-amber-400",
      bgColor: "bg-amber-400/10",
    },
    {
      label: "Pendapatan Bulan Ini",
      value: formatCurrency(12500000),
      icon: <DollarSign className="h-5 w-5" />,
      color: "text-emerald-400",
      bgColor: "bg-emerald-400/10",
    },
    {
      label: "Rating Toko",
      value: "4.8",
      icon: <TrendingUp className="h-5 w-5" />,
      color: "text-purple-400",
      bgColor: "bg-purple-400/10",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Store Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[oklch(0.637_0.237_265)] to-[oklch(0.7_0.18_330)] flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary/20">
                {sellerStore.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  {sellerStore.name}
                  <Badge className="bg-emerald-500/10 text-emerald-400 border-0 text-xs">Aktif</Badge>
                </h1>
                <p className="text-sm text-muted-foreground">{sellerStore.description}</p>
              </div>
            </div>
            <Button className="rounded-xl bg-gradient-to-r from-[oklch(0.637_0.237_265)] to-[oklch(0.7_0.18_330)] hover:opacity-90 text-white shadow-lg shadow-primary/20">
              <Plus className="h-4 w-4 mr-2" />
              Tambah Produk
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (
              <Card key={index} className="p-5 rounded-2xl border-border/50 hover:border-primary/20 transition-all group">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl ${stat.bgColor} flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform`}>
                    {stat.icon}
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
              </Card>
            ))}
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="bg-secondary/40 border border-border/50 rounded-xl p-1 mb-6">
              <TabsTrigger value="overview" className="rounded-lg data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
                <LayoutDashboard className="h-4 w-4 mr-2" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="products" className="rounded-lg data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
                <Package className="h-4 w-4 mr-2" />
                Produk
              </TabsTrigger>
              <TabsTrigger value="orders" className="rounded-lg data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Pesanan
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Orders */}
                <Card className="p-6 rounded-2xl border-border/50">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold">Pesanan Terbaru</h3>
                    <Button variant="ghost" size="sm" className="text-xs text-primary rounded-lg" onClick={() => setActiveTab("orders")}>
                      Lihat Semua <ChevronRight className="h-3.5 w-3.5 ml-1" />
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {MOCK_ORDERS.slice(0, 3).map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-3 rounded-xl bg-secondary/20 hover:bg-secondary/30 transition-colors">
                        <div>
                          <p className="text-sm font-medium">{order.order_number}</p>
                          <p className="text-xs text-muted-foreground">{formatDate(order.created_at)}</p>
                        </div>
                        <div className="text-right">
                          <OrderStatusBadge status={order.status} />
                          <p className="text-sm font-semibold mt-1">{formatCurrency(order.total_amount)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Top Products */}
                <Card className="p-6 rounded-2xl border-border/50">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold">Produk Terlaris</h3>
                    <Button variant="ghost" size="sm" className="text-xs text-primary rounded-lg" onClick={() => setActiveTab("products")}>
                      Lihat Semua <ChevronRight className="h-3.5 w-3.5 ml-1" />
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {sellerProducts.slice(0, 3).map((product, i) => (
                      <div key={product.id} className="flex items-center gap-3 p-3 rounded-xl bg-secondary/20 hover:bg-secondary/30 transition-colors">
                        <span className="text-lg font-bold text-muted-foreground w-6 text-center">
                          {i + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{product.name}</p>
                          <p className="text-xs text-muted-foreground">Stok: {product.stock}</p>
                        </div>
                        <p className="text-sm font-semibold">{formatCurrency(product.price)}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </TabsContent>

            {/* Products Tab */}
            <TabsContent value="products">
              <Card className="rounded-2xl border-border/50 overflow-hidden">
                <div className="divide-y divide-border/50">
                  {sellerProducts.map((product) => (
                    <div key={product.id} className="flex items-center gap-4 p-5 hover:bg-secondary/10 transition-colors">
                      <div className="w-16 h-16 rounded-xl bg-secondary/30 flex-shrink-0 overflow-hidden relative">
                        {product.images[0] ? (
                          <img src={product.images[0].image_url} alt={product.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Package className="h-6 w-6 text-muted-foreground/30" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">{product.name}</h4>
                        <p className="text-sm font-bold text-gradient mt-0.5">{formatCurrency(product.price)}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xs text-muted-foreground">Stok: {product.stock}</span>
                          <span className="text-xs text-muted-foreground">⭐ {product.average_rating}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={`text-xs border-0 rounded-lg ${product.is_active ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"}`}>
                          {product.is_active ? "Aktif" : "Nonaktif"}
                        </Badge>
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-primary/10 hover:text-primary">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            {/* Orders Tab */}
            <TabsContent value="orders">
              <Card className="rounded-2xl border-border/50 overflow-hidden">
                <div className="divide-y divide-border/50">
                  {MOCK_ORDERS.map((order) => (
                    <div key={order.id} className="p-5 hover:bg-secondary/10 transition-colors">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-sm">{order.order_number}</span>
                          <span className="text-xs text-muted-foreground">{formatDate(order.created_at)}</span>
                        </div>
                        <OrderStatusBadge status={order.status} />
                      </div>

                      <div className="space-y-2">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex justify-between text-sm">
                            <span className="text-muted-foreground">
                              {item.product_name} x{item.quantity}
                            </span>
                            <span>{formatCurrency(item.subtotal)}</span>
                          </div>
                        ))}
                      </div>

                      <Separator className="my-3" />

                      <div className="flex items-center justify-between">
                        <div className="text-xs text-muted-foreground">
                          <Truck className="h-3.5 w-3.5 inline mr-1" />
                          {order.shipping_city}
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-bold">{formatCurrency(order.total_amount)}</span>
                          {order.status === "PAID" && (
                            <Button size="sm" className="rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground border border-primary/20 transition-all text-xs">
                              Proses Pesanan
                            </Button>
                          )}
                          {order.status === "PROCESSING" && (
                            <Button size="sm" className="rounded-xl bg-purple-400/10 text-purple-400 hover:bg-purple-500 hover:text-white border border-purple-400/20 transition-all text-xs">
                              Input Resi
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
}
