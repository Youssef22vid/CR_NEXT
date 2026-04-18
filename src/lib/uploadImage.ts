"use server";

import { getUserToken } from "src/getToken";

interface UploadImageResponse {
  status?: string;
  message?: string;
  error?: string;
  data?: unknown;
}

/**
 * Upload image to API with proper token handling
 * Key points:
 * 1. DO NOT set Content-Type header for multipart/form-data
 * 2. Browser will set it automatically with the correct boundary
 * 3. Token MUST be included in headers
 */
export async function uploadProductImage(
  file: File,
  endpoint: string = "/products"
): Promise<UploadImageResponse> {
  try {
    const token = await getUserToken();

    if (!token) {
      return {
        status: "unauthorized",
        message: "Please login first",
        error: "No token found"
      };
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ecommerce.routemisr.com/api/v1";
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: "POST",
      headers: {
        "token": token as string,
        // ❌ DO NOT set Content-Type here
        // ✅ Browser will set it to: multipart/form-data; boundary=...
      },
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        status: "error",
        message: data.message || "Upload failed",
        error: data.error || response.statusText
      };
    }

    return {
      status: "success",
      message: data.message || "Image uploaded successfully",
      data: data.data
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return {
      status: "error",
      message: "Upload failed",
      error: errorMessage
    };
  }
}

/**
 * Upload multiple images
 */
export async function uploadProductImages(
  files: File[],
  endpoint: string = "/products"
): Promise<UploadImageResponse> {
  try {
    const token = await getUserToken();

    if (!token) {
      return {
        status: "unauthorized",
        message: "Please login first",
        error: "No token found"
      };
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ecommerce.routemisr.com/api/v1";
    const formData = new FormData();
    
    files.forEach((file) => {
      formData.append("files", file);
    });

    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: "POST",
      headers: {
        "token": token as string,
      },
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        status: "error",
        message: data.message || "Upload failed",
        error: data.error || response.statusText
      };
    }

    return {
      status: "success",
      message: data.message || "Images uploaded successfully",
      data: data.data
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return {
      status: "error",
      message: "Upload failed",
      error: errorMessage
    };
  }
}
