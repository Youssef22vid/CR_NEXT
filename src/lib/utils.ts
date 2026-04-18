import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function buildApiUrl(endpoint: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL?.replace(/\/+$/, "") || "https://ecommerce.routemisr.com/api/v1"
  const normalizedEndpoint = endpoint.replace(/^\/+/, "")
  
  if (baseUrl.endsWith("/api/v1")) {
    return `${baseUrl}/${normalizedEndpoint}`
  }
  
  return `${baseUrl}/api/v1/${normalizedEndpoint}`
}
