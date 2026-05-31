"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  CreditCard,
  CheckCircle2,
  ArrowLeft,
  Shield,
  ShoppingBag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { formatCurrency } from "@/lib/utils";
import { MOCK_CART_ITEMS } from "@/lib/mock-data";

type Step = "address" | "review" | "success";

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState<Step>("address");
  const [isProcessing, setIsProcessing] = useState(false);
  const [shippingData, setShippingData] = useState({
    shipping_name: "",
    shipping_phone: "",
    shipping_address: "",
    shipping_city: "",
    shipping_postal_code: "",
  });

  const cartItems = MOCK_CART_ITEMS;
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleAddressChange = (field: string, value: string) => {
    setShippingData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep("review");
  };

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setCurrentStep("success");
    }, 2000);
  };

  const steps = [
    { id: "address", label: "Alamat", icon: MapPin },
    { id: "review", label: "Pembayaran", icon: CreditCard },
    { id: "success", label: "Selesai", icon: CheckCircle2 },
  ];

  const stepIndex = steps.findIndex((s) => s.id === currentStep);

  // Success State
  if (currentStep === "success") {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 flex items-center justify-center py-20">
          <div className="text-center max-w-md mx-auto px-4 animate-in fade-in zoom-in duration-500">
            <div className="w-24 h-24 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-12 w-12 text-emerald-400" />
            </div>
            <h1 className="text-3xl font-bold mb-3">Pembayaran Berhasil! 🎉</h1>
            <p className="text-muted-foreground mb-2">
              Pesanan Anda telah dikonfirmasi dan sedang diproses.
            </p>
            <p className="text-sm text-muted-foreground mb-8">
              Nomor pesanan: <span className="text-foreground font-semibold">NM-20260601-0003</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/orders">
                <Button className="rounded-2xl px-6 bg-gradient-to-r from-[oklch(0.637_0.237_265)] to-[oklch(0.7_0.18_330)] hover:opacity-90 text-white shadow-lg shadow-primary/20">
                  Lihat Pesanan Saya
                </Button>
              </Link>
              <Link href="/products">
                <Button variant="outline" className="rounded-2xl px-6 border-border/50">
                  Lanjut Belanja
                </Button>
              </Link>
            </div>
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back Button */}
          <Link href="/cart" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke keranjang
          </Link>

          <h1 className="text-3xl font-bold mb-8">Checkout</h1>

          {/* Step Indicator */}
          <div className="flex items-center gap-2 mb-10">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const isActive = i === stepIndex;
              const isDone = i < stepIndex;
              return (
                <div key={step.id} className="flex items-center gap-2 flex-1">
                  <div
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all text-sm font-medium ${
                      isActive
                        ? "bg-primary/10 text-primary border border-primary/30"
                        : isDone
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : "bg-secondary/40 text-muted-foreground border border-border/50"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{step.label}</span>
                  </div>
                  {i < steps.length - 1 && (
                    <div
                      className={`flex-1 h-0.5 rounded-full ${
                        isDone ? "bg-emerald-400/50" : "bg-border/50"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {currentStep === "address" && (
                <Card className="p-6 rounded-2xl border-border/50">
                  <h2 className="font-bold text-lg mb-1">Alamat Pengiriman</h2>
                  <p className="text-sm text-muted-foreground mb-6">
                    Masukkan alamat tujuan pengiriman pesanan Anda
                  </p>

                  <form onSubmit={handleAddressSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="shipping_name">Nama Penerima</Label>
                        <Input
                          id="shipping_name"
                          placeholder="Nama lengkap penerima"
                          className="bg-secondary/40 border-border/50 rounded-xl h-11"
                          value={shippingData.shipping_name}
                          onChange={(e) => handleAddressChange("shipping_name", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="shipping_phone">Nomor HP</Label>
                        <Input
                          id="shipping_phone"
                          placeholder="08xxxxxxxxxx"
                          className="bg-secondary/40 border-border/50 rounded-xl h-11"
                          value={shippingData.shipping_phone}
                          onChange={(e) => handleAddressChange("shipping_phone", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="shipping_address">Alamat Lengkap</Label>
                      <Textarea
                        id="shipping_address"
                        placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, kecamatan"
                        className="bg-secondary/40 border-border/50 rounded-xl min-h-[80px]"
                        value={shippingData.shipping_address}
                        onChange={(e) => handleAddressChange("shipping_address", e.target.value)}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="shipping_city">Kota / Kabupaten</Label>
                        <Input
                          id="shipping_city"
                          placeholder="Contoh: Jakarta Selatan"
                          className="bg-secondary/40 border-border/50 rounded-xl h-11"
                          value={shippingData.shipping_city}
                          onChange={(e) => handleAddressChange("shipping_city", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="shipping_postal_code">Kode Pos</Label>
                        <Input
                          id="shipping_postal_code"
                          placeholder="12345"
                          className="bg-secondary/40 border-border/50 rounded-xl h-11"
                          value={shippingData.shipping_postal_code}
                          onChange={(e) => handleAddressChange("shipping_postal_code", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full h-12 rounded-2xl bg-gradient-to-r from-[oklch(0.637_0.237_265)] to-[oklch(0.7_0.18_330)] hover:opacity-90 text-white shadow-lg shadow-primary/20 mt-4"
                    >
                      Lanjut ke Pembayaran
                    </Button>
                  </form>
                </Card>
              )}

              {currentStep === "review" && (
                <Card className="p-6 rounded-2xl border-border/50">
                  <h2 className="font-bold text-lg mb-1">Review Pesanan</h2>
                  <p className="text-sm text-muted-foreground mb-6">
                    Periksa pesanan Anda sebelum melanjutkan pembayaran
                  </p>

                  {/* Shipping Info */}
                  <div className="p-4 rounded-xl bg-secondary/30 border border-border/50 mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="font-semibold text-sm">Alamat Pengiriman</span>
                    </div>
                    <p className="text-sm">{shippingData.shipping_name}</p>
                    <p className="text-sm text-muted-foreground">{shippingData.shipping_phone}</p>
                    <p className="text-sm text-muted-foreground">
                      {shippingData.shipping_address}, {shippingData.shipping_city}{" "}
                      {shippingData.shipping_postal_code}
                    </p>
                  </div>

                  {/* Items */}
                  <div className="space-y-3 mb-6">
                    {cartItems.map((item) => {
                      const img = item.product.images[0];
                      return (
                        <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl bg-secondary/20">
                          <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-secondary/30 flex-shrink-0">
                            {img ? (
                              <Image src={img.image_url} alt={item.product.name} fill className="object-cover" sizes="56px" />
                            ) : (
                              <div className="absolute inset-0 flex items-center justify-center">
                                <ShoppingBag className="h-5 w-5 text-muted-foreground/30" />
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{item.product.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {item.quantity} x {formatCurrency(item.product.price)}
                            </p>
                          </div>
                          <p className="text-sm font-semibold">
                            {formatCurrency(item.product.price * item.quantity)}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="rounded-2xl border-border/50"
                      onClick={() => setCurrentStep("address")}
                    >
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Ubah Alamat
                    </Button>
                    <Button
                      className="flex-1 h-12 rounded-2xl bg-gradient-to-r from-[oklch(0.637_0.237_265)] to-[oklch(0.7_0.18_330)] hover:opacity-90 text-white shadow-lg shadow-primary/20"
                      onClick={handlePayment}
                      disabled={isProcessing}
                      id="btn-pay-now"
                    >
                      {isProcessing ? (
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Memproses...
                        </div>
                      ) : (
                        <>
                          <CreditCard className="h-5 w-5 mr-2" />
                          Bayar Sekarang — {formatCurrency(totalPrice)}
                        </>
                      )}
                    </Button>
                  </div>
                </Card>
              )}
            </div>

            {/* Sidebar Summary */}
            <div className="lg:col-span-2">
              <Card className="sticky top-24 p-6 rounded-2xl border-border/50">
                <h3 className="font-bold mb-4">Ringkasan Pesanan</h3>
                <div className="space-y-3 text-sm">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <span className="text-muted-foreground truncate max-w-[180px]">
                        {item.product.name} x{item.quantity}
                      </span>
                      <span>{formatCurrency(item.product.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <Separator className="my-4" />
                <div className="flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span className="text-gradient">{formatCurrency(totalPrice)}</span>
                </div>

                <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
                  <Shield className="h-4 w-4 text-emerald-400" />
                  Pembayaran aman oleh Midtrans
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
