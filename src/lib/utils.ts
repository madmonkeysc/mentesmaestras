import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { MM_DATA } from "@/data/editorialData";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function waLink(message: string): string {
  return `https://api.whatsapp.com/send?phone=+${MM_DATA.contact.whatsappPhone}&text=${encodeURIComponent(message)}`;
}

export function validEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
}

export function formatMXN(price: number, hasUnpriced = false): string {
  if (price <= 0) return hasUnpriced ? "Por confirmar" : "Gratuito";
  return `$${price.toLocaleString("es-MX")} MXN`;
}
