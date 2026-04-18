/**
 * 📖 كيفية استخدام Image Upload Component
 * 
 * اتبع هذه الخطوات لاستخدام الـ Component الجديد في صفحة
 */

// ============================================
// مثال 1: استخدام في صفحة عادية
// ============================================

// ملف: src/app/(main)/products/upload/page.tsx
"use client";

import ImageUploadComponent from "@/app/_Components/ImageUpload/ImageUploadComponent";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProductUploadPage() {
  const [uploadedData, setUploadedData] = useState<any>(null);
  const router = useRouter();

  const handleUploadSuccess = (data: any) => {
    setUploadedData(data);
    console.log("Upload successful:", data);

    // اختياري: أعد التوجيه بعد النجاح
    // setTimeout(() => {
    //   router.push("/products");
    // }, 2000);
  };

  const handleUploadError = (error: string) => {
    console.error("Upload error:", error);

    // إذا كان الخطأ authentication، اذهب لصفحة تسجيل الدخول
    if (error.includes("login") || error.includes("unauthorized")) {
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    }
  };

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-8">Upload Product Image</h1>

      {/* ✅ استخدم الـ Component */}
      <ImageUploadComponent
        endpoint="/products"
        onSuccess={handleUploadSuccess}
        onError={handleUploadError}
      />

      {/* عرض البيانات المرفوعة */}
      {uploadedData && (
        <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-lg">
          <h2 className="font-bold mb-2">Upload Data:</h2>
          <pre className="text-sm overflow-auto">
            {JSON.stringify(uploadedData, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

// ============================================
// مثال 2: استخدام في Product Details
// ============================================

// ملف: src/app/(main)/products/[id]/page.tsx
"use client";

import ImageUploadComponent from "@/app/_Components/ImageUpload/ImageUploadComponent";
import { useParams } from "next/navigation";

export default function ProductDetailsPage() {
  const params = useParams();
  const productId = params.id as string;

  const handleSuccess = (data: any) => {
    console.log("Image added to product:", productId, data);
    // أعد تحميل بيانات المنتج
  };

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-8">Product Details</h1>

      {/* عرض تفاصيل المنتج */}
      <div className="mb-8 p-4 bg-gray-50 rounded-lg">
        <p>Product ID: {productId}</p>
      </div>

      {/* قسم رفع الصور */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Add Product Images</h2>
        <ImageUploadComponent
          endpoint={`/products/${productId}/images`}
          onSuccess={handleSuccess}
        />
      </div>
    </div>
  );
}

// ============================================
// مثال 3: استخدام custom endpoints
// ============================================

// ملف: src/app/(main)/brands/[id]/page.tsx
"use client";

import ImageUploadComponent from "@/app/_Components/ImageUpload/ImageUploadComponent";

export default function BrandDetailsPage() {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-8">Brand Logo Upload</h1>

      {/* ✅ استخدم endpoint مختلف */}
      <ImageUploadComponent
        endpoint="/brands/logo"  // ← endpoint مختلف
        onSuccess={(data) => console.log("Brand logo uploaded:", data)}
        onError={(error) => console.error("Logo upload failed:", error)}
      />
    </div>
  );
}

// ============================================
// مثال 4: استخدام مع validation إضافي
// ============================================

// ملف: src/app/(main)/categories/[id]/page.tsx
"use client";

import ImageUploadComponent from "@/app/_Components/ImageUpload/ImageUploadComponent";
import { useState } from "react";
import { toast } from "sonner";

export default function CategoryPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // ✅ validation مخصص قبل الـ upload
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size must be less than 5MB");
      return;
    }

    if (!file.type.startsWith("image/")) {
      toast.error("File must be an image");
      return;
    }

    setSelectedFile(file);
  };

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-8">Category Image</h1>

      <div className="space-y-4">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="block w-full"
        />

        {selectedFile && (
          <ImageUploadComponent
            endpoint="/categories/image"
            onSuccess={() => {
              setSelectedFile(null);
              toast.success("Image updated!");
            }}
          />
        )}
      </div>
    </div>
  );
}

// ============================================
// مثال 5: إنشاء custom hook للـ upload
// ============================================

// ملف: src/hooks/useImageUpload.ts
"use client";

import { useState } from "react";
import { uploadProductImage } from "@/lib/uploadImage";

interface UseImageUploadOptions {
  endpoint?: string;
  onSuccess?: (data: any) => void;
  onError?: (error: string) => void;
}

export function useImageUpload({
  endpoint = "/products",
  onSuccess,
  onError,
}: UseImageUploadOptions = {}) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const upload = async (file: File) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await uploadProductImage(file, endpoint);

      if (result.status === "success") {
        onSuccess?.(result.data);
        return result;
      } else {
        const errorMsg = result.message || "Upload failed";
        setError(errorMsg);
        onError?.(errorMsg);
        return result;
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Unknown error";
      setError(errorMsg);
      onError?.(errorMsg);
      return { status: "error", message: errorMsg };
    } finally {
      setIsLoading(false);
    }
  };

  return { upload, isLoading, error };
}

// ============================================
// مثال 6: استخدام Custom Hook
// ============================================

// ملف: src/app/(main)/products/custom-upload/page.tsx
"use client";

import { useImageUpload } from "@/hooks/useImageUpload";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";

export default function CustomUploadPage() {
  const [file, setFile] = useState<File | null>(null);

  const { upload, isLoading, error } = useImageUpload({
    endpoint: "/products",
    onSuccess: (data) => {
      toast.success("Image uploaded!");
      console.log("Data:", data);
    },
    onError: (error) => {
      if (error.includes("login")) {
        window.location.href = "/login";
      }
    },
  });

  const handleUpload = async () => {
    if (!file) return;
    await upload(file);
    if (!error) setFile(null);
  };

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-8">Custom Upload Example</h1>

      <div className="space-y-4">
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          disabled={isLoading}
        />

        {error && <div className="text-red-500">{error}</div>}

        <Button onClick={handleUpload} disabled={!file || isLoading}>
          {isLoading ? "Uploading..." : "Upload"}
        </Button>
      </div>
    </div>
  );
}

// ============================================
// 🎯 Quick Start
// ============================================
/*

1️⃣ الاستخدام الأساسي:
   <ImageUploadComponent />

2️⃣ مع custom endpoint:
   <ImageUploadComponent endpoint="/brands/logo" />

3️⃣ مع callbacks:
   <ImageUploadComponent
     onSuccess={(data) => console.log(data)}
     onError={(error) => console.error(error)}
   />

4️⃣ استخدام custom hook:
   const { upload, isLoading, error } = useImageUpload();
   await upload(file);

5️⃣ في Server Action:
   const result = await uploadProductImage(file);
   if (result.status === "success") { ... }

*/
