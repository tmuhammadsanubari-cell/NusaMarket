"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Store,
  Package,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  Shield,
  UserCheck,
  UserX,
  Eye,
  Trash2,
  ChevronRight,
  BarChart3,
  Activity,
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
import { MOCK_ADMIN_STATS, MOCK_PRODUCTS, MOCK_ORDERS } from "@/lib/mock-data";

type MockUserRole = "BUYER" | "SELLER" | "ADMIN";
const mockUsers: { id: string; name: string; email: string; role: MockUserRole; is_active: boolean; created_at: string }[] = [
  { id: "u0", name: "Admin NusaMarket", email: "admin@nusamarket.id", role: "ADMIN", is_active: true, created_at: "2025-12-01T10:00:00Z" },
  { id: "u1", name: "Ahmad Rizki", email: "ahmad@example.com", role: "BUYER", is_active: true, created_at: "2026-01-01T10:00:00Z" },
  { id: "u2", name: "TechNusa (Seller)", email: "tech@example.com", role: "SELLER", is_active: true, created_at: "2026-01-15T10:00:00Z" },
  { id: "u3", name: "FashionKita (Seller)", email: "fashion@example.com", role: "SELLER", is_active: true, created_at: "2026-02-20T10:00:00Z" },
  { id: "u4", name: "Siti Nurhaliza", email: "siti@example.com", role: "BUYER", is_active: false, created_at: "2026-03-10T10:00:00Z" },
  { id: "u5", name: "Budi Santoso", email: "budi@example.com", role: "BUYER", is_active: true, created_at: "2026-04-01T10:00:00Z" },
];

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const stats = MOCK_ADMIN_STATS;

  const statCards = [
    {
      label: "Total User",
      value: stats.total_users.toLocaleString("id-ID"),
      icon: <Users className="h-5 w-5" />,
      color: "text-blue-400",
      bgColor: "bg-blue-400/10",
      change: "+12%",
    },
    {
      label: "Toko Aktif",
      value: stats.total_stores.toString(),
      icon: <Store className="h-5 w-5" />,
      color: "text-purple-400",
      bgColor: "bg-purple-400/10",
      change: "+8%",
    },
    {
      label: "Total Produk",
      value: stats.total_products.toLocaleString("id-ID"),
      icon: <Package className="h-5 w-5" />,
      color: "text-amber-400",
      bgColor: "bg-amber-400/10",
      change: "+15%",
    },
    {
      label: "Pesanan Hari Ini",
      value: stats.total_orders_today.toString(),
      icon: <ShoppingBag className="h-5 w-5" />,
      color: "text-teal-400",
      bgColor: "bg-teal-400/10",
      change: "+5%",
    },
    {
      label: "Revenue Bulan Ini",
      value: formatCurrency(stats.total_revenue_month),
      icon: <DollarSign className="h-5 w-5" />,
      color: "text-emerald-400",
      bgColor: "bg-emerald-400/10",
      change: "+22%",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[oklch(0.637_0.237_265)] to-[oklch(0.7_0.18_330)] flex items-center justify-center">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Admin Dashboard</h1>
              <p className="text-sm text-muted-foreground">Panel pengelolaan platform NusaMarket</p>
            </div>
          </div>

          <Separator className="my-6" />

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            {statCards.map((stat, index) => (
              <Card key={index} className="p-4 sm:p-5 rounded-2xl border-border/50 hover:border-primary/20 transition-all group">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl ${stat.bgColor} flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform`}>
                    {stat.icon}
                  </div>
                  <Badge className="bg-emerald-500/10 text-emerald-400 border-0 text-[10px] font-semibold px-1.5 py-0.5">
                    {stat.change}
                  </Badge>
                </div>
                <p className="text-lg sm:text-xl font-bold truncate">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
              </Card>
            ))}
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="bg-secondary/40 border border-border/50 rounded-xl p-1 mb-6 flex-wrap">
              <TabsTrigger value="overview" className="rounded-lg data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
                <BarChart3 className="h-4 w-4 mr-2" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="users" className="rounded-lg data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
                <Users className="h-4 w-4 mr-2" />
                Users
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
                {/* Revenue Chart Placeholder */}
                <Card className="p-6 rounded-2xl border-border/50">
                  <h3 className="font-bold mb-4 flex items-center gap-2">
                    <Activity className="h-4 w-4 text-primary" />
                    Grafik Revenue
                  </h3>
                  <div className="h-48 rounded-xl bg-secondary/20 border border-border/30 flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="h-10 w-10 text-primary/40 mx-auto mb-2" />
                      <p className="text-xs text-muted-foreground">Grafik revenue akan ditampilkan di sini</p>
                      <p className="text-sm font-semibold text-gradient mt-1">{formatCurrency(stats.total_revenue_month)}</p>
                    </div>
                  </div>
                </Card>

                {/* Recent Activity */}
                <Card className="p-6 rounded-2xl border-border/50">
                  <h3 className="font-bold mb-4 flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    Aktivitas Terbaru
                  </h3>
                  <div className="space-y-3">
                    {[
                      { text: "User baru: Budi Santoso mendaftar sebagai Buyer", time: "5 menit lalu", color: "text-blue-400" },
                      { text: "Pesanan NM-20260530-0002 berhasil dibayar", time: "1 jam lalu", color: "text-emerald-400" },
                      { text: "TechNusa Store menambah 3 produk baru", time: "3 jam lalu", color: "text-purple-400" },
                      { text: "Pesanan NM-20260528-0001 selesai", time: "1 hari lalu", color: "text-teal-400" },
                    ].map((activity, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-secondary/20 hover:bg-secondary/30 transition-colors">
                        <div className={`w-2 h-2 rounded-full mt-1.5 ${activity.color.replace("text-", "bg-")}`} />
                        <div className="flex-1">
                          <p className="text-sm">{activity.text}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </TabsContent>

            {/* Users Tab */}
            <TabsContent value="users">
              <Card className="rounded-2xl border-border/50 overflow-hidden">
                {/* Table Header */}
                <div className="hidden sm:grid grid-cols-12 gap-4 px-5 py-3 bg-secondary/30 border-b border-border/50 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  <span className="col-span-3">Nama</span>
                  <span className="col-span-3">Email</span>
                  <span className="col-span-2">Role</span>
                  <span className="col-span-2">Terdaftar</span>
                  <span className="col-span-2 text-right">Aksi</span>
                </div>
                <div className="divide-y divide-border/50">
                  {mockUsers.map((user) => (
                    <div key={user.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-center p-5 hover:bg-secondary/10 transition-colors">
                      <div className="sm:col-span-3">
                        <p className="font-medium text-sm">{user.name}</p>
                      </div>
                      <div className="sm:col-span-3">
                        <p className="text-sm text-muted-foreground truncate">{user.email}</p>
                      </div>
                      <div className="sm:col-span-2">
                        <Badge className={`text-xs border-0 rounded-lg ${
                          user.role === "SELLER"
                            ? "bg-purple-400/10 text-purple-400"
                            : user.role === "ADMIN"
                            ? "bg-amber-400/10 text-amber-400"
                            : "bg-blue-400/10 text-blue-400"
                        }`}>
                          {user.role}
                        </Badge>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-xs text-muted-foreground">{formatDate(user.created_at)}</p>
                      </div>
                      <div className="sm:col-span-2 flex items-center justify-end gap-2">
                        <Badge className={`text-xs border-0 rounded-lg cursor-pointer transition-colors ${
                          user.is_active
                            ? "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                            : "bg-red-500/10 text-red-400 hover:bg-red-500/20"
                        }`}>
                          {user.is_active ? (
                            <><UserCheck className="h-3 w-3 mr-1" />Aktif</>
                          ) : (
                            <><UserX className="h-3 w-3 mr-1" />Nonaktif</>
                          )}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            {/* Products Tab */}
            <TabsContent value="products">
              <Card className="rounded-2xl border-border/50 overflow-hidden">
                <div className="hidden sm:grid grid-cols-12 gap-4 px-5 py-3 bg-secondary/30 border-b border-border/50 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  <span className="col-span-4">Produk</span>
                  <span className="col-span-2">Toko</span>
                  <span className="col-span-2">Harga</span>
                  <span className="col-span-1">Stok</span>
                  <span className="col-span-1">Rating</span>
                  <span className="col-span-2 text-right">Aksi</span>
                </div>
                <div className="divide-y divide-border/50">
                  {MOCK_PRODUCTS.map((product) => (
                    <div key={product.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-center p-5 hover:bg-secondary/10 transition-colors">
                      <div className="sm:col-span-4">
                        <p className="font-medium text-sm truncate">{product.name}</p>
                        <p className="text-xs text-muted-foreground">{product.category?.name}</p>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-sm text-muted-foreground truncate">{product.store?.name}</p>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-sm font-semibold">{formatCurrency(product.price)}</p>
                      </div>
                      <div className="sm:col-span-1">
                        <p className="text-sm">{product.stock}</p>
                      </div>
                      <div className="sm:col-span-1">
                        <p className="text-sm">⭐ {product.average_rating}</p>
                      </div>
                      <div className="sm:col-span-2 flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-primary/10 hover:text-primary">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-destructive/10 hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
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
                        <div className="flex items-center gap-2">
                          <OrderStatusBadge status={order.status} />
                          <span className="text-sm font-bold">{formatCurrency(order.total_amount)}</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-muted-foreground">
                        <div>
                          <span className="font-medium text-foreground">Pembeli:</span> {order.shipping_name}
                        </div>
                        <div>
                          <span className="font-medium text-foreground">Toko:</span> {order.store?.name}
                        </div>
                        <div>
                          <span className="font-medium text-foreground">Metode:</span> {order.payment_method || "-"}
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
