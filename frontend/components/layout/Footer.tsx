import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  marketplace: [
    { label: "Tentang Kami", href: "/about" },
    { label: "Kebijakan Privasi", href: "/privacy" },
    { label: "Syarat & Ketentuan", href: "/terms" },
    { label: "Karir", href: "/careers" },
  ],
  buyer: [
    { label: "Cara Belanja", href: "/help/how-to-buy" },
    { label: "Metode Pembayaran", href: "/help/payment" },
    { label: "Pengiriman", href: "/help/shipping" },
    { label: "Pengembalian", href: "/help/returns" },
  ],
  seller: [
    { label: "Mulai Berjualan", href: "/register?role=seller" },
    { label: "Panduan Seller", href: "/help/seller-guide" },
    { label: "Pusat Bantuan", href: "/help" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-border/50 bg-[oklch(0.1_0.01_265)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[oklch(0.637_0.237_265)] to-[oklch(0.7_0.18_330)] flex items-center justify-center">
                <span className="text-white font-bold text-sm">N</span>
              </div>
              <span className="text-xl font-bold text-gradient">NusaMarket</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Platform marketplace multi-seller terpercaya di Indonesia. Belanja mudah, aman, dan nyaman.
            </p>
            <div className="flex gap-3">
              {/* Social icons */}
              {["Instagram", "Twitter", "Facebook"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-secondary/60 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all duration-300"
                  aria-label={social}
                >
                  <span className="text-xs font-medium">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Marketplace */}
          <div>
            <h4 className="font-semibold text-sm mb-4 text-foreground">NusaMarket</h4>
            <ul className="space-y-2.5">
              {footerLinks.marketplace.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Buyer */}
          <div>
            <h4 className="font-semibold text-sm mb-4 text-foreground">Bantuan Pembeli</h4>
            <ul className="space-y-2.5">
              {footerLinks.buyer.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Seller */}
          <div>
            <h4 className="font-semibold text-sm mb-4 text-foreground">Jual di NusaMarket</h4>
            <ul className="space-y-2.5">
              {footerLinks.seller.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-border/50" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} NusaMarket. Hak Cipta Dilindungi.
          </p>
          <div className="flex items-center gap-4">
            {["Midtrans", "GoPay", "OVO", "QRIS"].map((payment) => (
              <span
                key={payment}
                className="text-[10px] px-2.5 py-1 rounded-md bg-secondary/60 text-muted-foreground font-medium"
              >
                {payment}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
