"use client";

import Link from "next/link";
import { Package, ChevronRight, Clock, Truck, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import OrderStatusBadge from "@/components/order/OrderStatusBadge";
import { formatCurrency, formatDate } from "@/lib/utils";
import { MOCK_ORDERS } from "@/lib/mock-data";

export default function OrdersPage() {
  const orders = MOCK_ORDERS;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold mb-2">Pesanan Saya</h1>
          <p className="text-muted-foreground mb-8">
            Pantau status dan riwayat pesanan Anda
          </p>

          {orders.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-24 h-24 rounded-full bg-secondary/60 flex items-center justify-center mx-auto mb-6">
                <Package className="h-10 w-10 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-bold mb-2">Belum Ada Pesanan</h2>
              <p className="text-muted-foreground text-sm mb-6">
                Pesanan Anda akan muncul di sini setelah checkout.
              </p>
              <Link href="/products">
                <Badge className="px-4 py-2 bg-primary text-primary-foreground rounded-xl cursor-pointer">
                  Mulai Belanja
                </Badge>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <Card
                  key={order.id}
                  className="rounded-2xl border-border/50 overflow-hidden hover:border-primary/20 transition-all group"
                >
                  {/* Order Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-3 bg-secondary/30 border-b border-border/50">
                    <div className="flex items-center gap-3">
                      <Package className="h-4 w-4 text-primary" />
                      <span className="font-semibold text-sm">{order.order_number}</span>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(order.created_at)}
                      </span>
                    </div>
                    <OrderStatusBadge status={order.status} />
                  </div>

                  {/* Order Items */}
                  <div className="p-5">
                    <div className="space-y-3">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex items-center justify-between">
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{item.product_name}</p>
                            <p className="text-xs text-muted-foreground">
                              {item.quantity} x {formatCurrency(item.unit_price)}
                            </p>
                          </div>
                          <p className="text-sm font-semibold ml-4">
                            {formatCurrency(item.subtotal)}
                          </p>
                        </div>
                      ))}
                    </div>

                    <Separator className="my-4" />

                    {/* Footer */}
                    <div className="flex items-center justify-between">
                      <div>
                        {order.tracking_number && (
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Truck className="h-3.5 w-3.5" />
                            {order.courier_name}: {order.tracking_number}
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Total Pesanan</p>
                        <p className="text-lg font-bold text-gradient">
                          {formatCurrency(order.total_amount)}
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    {order.status === "DELIVERED" && (
                      <div className="mt-4 flex gap-2 justify-end">
                        <button className="text-sm px-4 py-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors font-medium">
                          <CheckCircle2 className="h-4 w-4 inline mr-1.5 -mt-0.5" />
                          Konfirmasi Diterima
                        </button>
                      </div>
                    )}
                    {order.status === "COMPLETED" && (
                      <div className="mt-4 flex gap-2 justify-end">
                        <button className="text-sm px-4 py-2 rounded-xl bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors font-medium">
                          Beri Ulasan
                        </button>
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
