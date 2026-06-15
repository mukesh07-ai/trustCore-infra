import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  if (price >= 10000000) {
    // Crore
    const cr = price / 10000000;
    return `₹${cr % 1 === 0 ? cr : cr.toFixed(2)} Cr*`;
  } else if (price >= 100000) {
    // Lakh
    const lk = price / 100000;
    return `₹${lk % 1 === 0 ? lk : lk.toFixed(2)} Lakh*`;
  }
  return `₹${price.toLocaleString('en-IN')}`;
}

export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/[^\w\-]+/g, '') // Remove all non-word chars
    .replace(/\-\-+/g, '-'); // Replace multiple - with single -
}
