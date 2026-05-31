import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { OrderStatus } from "@/types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format number as Indonesian Rupiah currency
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format date to Indonesian locale string
 */
export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Format date to relative time (e.g., "2 jam lalu")
 */
export function formatRelativeDate(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Baru saja";
  if (diffMins < 60) return `${diffMins} menit lalu`;
  if (diffHours < 24) return `${diffHours} jam lalu`;
  if (diffDays < 30) return `${diffDays} hari lalu`;
  return formatDate(dateStr);
}

/**
 * Order status display text and color mapping
 */
export const ORDER_STATUS_MAP: Record<
  OrderStatus,
  { label: string; color: string; bgColor: string }
> = {
  PENDING_PAYMENT: {
    label: "Menunggu Pembayaran",
    color: "text-amber-400",
    bgColor: "bg-amber-400/10",
  },
  PAID: {
    label: "Dibayar",
    color: "text-blue-400",
    bgColor: "bg-blue-400/10",
  },
  PROCESSING: {
    label: "Diproses",
    color: "text-indigo-400",
    bgColor: "bg-indigo-400/10",
  },
  SHIPPED: {
    label: "Dikirim",
    color: "text-purple-400",
    bgColor: "bg-purple-400/10",
  },
  DELIVERED: {
    label: "Terkirim",
    color: "text-teal-400",
    bgColor: "bg-teal-400/10",
  },
  COMPLETED: {
    label: "Selesai",
    color: "text-emerald-400",
    bgColor: "bg-emerald-400/10",
  },
  CANCELLED: {
    label: "Dibatalkan",
    color: "text-red-400",
    bgColor: "bg-red-400/10",
  },
};

/**
 * Generate star rating display array
 */
export function getStarRating(rating: number): ("full" | "half" | "empty")[] {
  const stars: ("full" | "half" | "empty")[] = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) stars.push("full");
    else if (rating >= i - 0.5) stars.push("half");
    else stars.push("empty");
  }
  return stars;
}

/**
 * Truncate text to a maximum length
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
}

/**
 * Generate slug from text
 */
export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}
