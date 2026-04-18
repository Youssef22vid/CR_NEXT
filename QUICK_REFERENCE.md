#!/usr/bin/env node
/**
 * 📌 QUICK REFERENCE - الحل السريع لمشكلة "Invalid Token"
 * 
 * انسخ والصق الكود المناسب من هنا
 */

// ============================================
// 🚀 الحل الأسرع - 30 ثانية فقط
// ============================================

// 1️⃣ في server action:
"use server"
import { getUserToken } from "src/getToken";
import { buildApiUrl } from "src/lib/utils";

export async function uploadImage(file: File) {
  const token = await getUserToken();
  if (!token) return { status: "unauthorized", message: "Login first" };

  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(buildApiUrl("/products"), {
    method: "POST",
    headers: { "token": token as string }, // ✅ فقط هذا
    body: formData, // ✅ بدون تحديد Content-Type
  });

  return await res.json();
}

// 2️⃣ في component:
"use client"
import { uploadImage } from "./actions"; // استدعِ الـ server action

export default function Upload() {
  const handleUpload = async (file: File) => {
    const result = await uploadImage(file);
    if (result.status === "unauthorized") {
      window.location.href = "/login";
    }
  };

  return <input type="file" onChange={(e) => handleUpload(e.target.files[0])} />;
}

// ============================================
// ✅ CHECKLIST - تحقق قبل الرفع
// ============================================

const CHECKLIST = {
  "Token": {
    "✓": "من getUserToken()",
    "✗": "من localStorage"
  },
  "Headers": {
    "✓": `{ "token": token }`,
    "✗": `{ "token": token, "Content-Type": "multipart/form-data" }`
  },
  "Function": {
    "✓": '"use server" Server Action',
    "✗": "Client Component مباشرة"
  },
  "URL": {
    "✓": "buildApiUrl('/products')",
    "✗": "hardcoded: 'https://...'"
  },
  "FormData": {
    "✓": "formData.append('file', file)",
    "✗": "JSON.stringify()"
  }
};

// ============================================
// 🎯 الأخطاء الشائعة والحل
// ============================================

const COMMON_ERRORS = {
  "Invalid Token. please login again": {
    السبب: "Token غير صحيح أو غير موجود",
    الحل: `const token = await getUserToken();
if (!token) return error("Please login");`
  },

  "multipart/form-data boundary error": {
    السبب: "تحديد Content-Type يدويّ",
    الحل: `// ❌ احذف هذا:
headers: { "Content-Type": "multipart/form-data" }
// ✅ اترك المتصفح يضيفه`
  },

  "403 Forbidden": {
    السبب: "Token قديم أو انتهت صلاحيته",
    الحل: "سجل دخول مرة أخرى"
  },

  "400 Bad Request": {
    السبب: "Endpoint خاطئ أو format خاطئ",
    الحل: "تحقق من API documentation"
  }
};

// ============================================
// 📂 هيكل الملفات
// ============================================

const FILES_STRUCTURE = `
src/
├── lib/
│   ├── utils.ts (جديد: buildApiUrl)
│   └── uploadImage.ts (جديد: server actions)
│
├── app/
│   └── _Components/
│       └── ImageUpload/
│           └── ImageUploadComponent.tsx (جديد)
│
└── getToken.ts (موجود: احصل على token)

توثيق:
├── IMAGE_UPLOAD_README.md (شامل)
├── UPLOAD_IMAGE_FIX.md (تفاصيل)
├── USAGE_EXAMPLES.md (أمثلة)
└── (هذا الملف) QUICK_REFERENCE.md
`;

// ============================================
// 💡 مثال مكتمل
// ============================================

// ملف: src/app/products/upload/page.tsx
export const COMPLETE_EXAMPLE = `
"use client";

import { useState } from "react";
import { uploadProductImage } from "@/lib/uploadImage";
import { toast } from "sonner";

export default function ProductUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      toast.error("Select a file first");
      return;
    }

    setLoading(true);
    const result = await uploadProductImage(file, "/products");

    if (result.status === "success") {
      toast.success("✅ Image uploaded!");
      setFile(null);
    } else if (result.status === "unauthorized") {
      toast.error("🔒 " + result.message);
      window.location.href = "/login";
    } else {
      toast.error("❌ " + result.message);
    }

    setLoading(false);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Upload Product Image</h1>
      
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
        disabled={loading}
      />

      <button
        onClick={handleUpload}
        disabled={!file || loading}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        {loading ? "Uploading..." : "Upload"}
      </button>
    </div>
  );
}
`;

// ============================================
// 🔧 Debugging Tips
// ============================================

const DEBUGGING_TIPS = `
1️⃣ تحقق من الـ Token:
   console.log("Token from server:", await getUserToken());

2️⃣ تحقق من الـ Request Headers (DevTools > Network):
   - ✓ يجب أن يكون هناك header: token
   - ✓ يجب أن يكون Content-Type: multipart/form-data (من المتصفح)

3️⃣ تحقق من الـ Request Body:
   - ✓ يجب أن يحتوي على FormData
   - ✓ يجب أن تظهر الملفات مع بياناتها

4️⃣ استخدم curl للاختبار:
   curl -X POST \\
     -H "token: YOUR_TOKEN" \\
     -F "file=@image.jpg" \\
     https://ecommerce.routemisr.com/api/v1/products

5️⃣ في Server Log:
   console.log("Token received:", req.headers.token);
   console.log("Body:", req.body);
`;

// ============================================
// 📋 الخطوات (Step by Step)
// ============================================

const STEPS = [
  {
    الخطوة: 1,
    العملية: "إنشاء Server Action",
    الملف: "src/lib/uploadImage.ts",
    الكود: `
"use server"
import { getUserToken } from "src/getToken";

export async function uploadProductImage(file: File) {
  const token = await getUserToken();
  if (!token) return { status: "unauthorized" };
  // ... باقي الكود
}
    `
  },
  {
    الخطوة: 2,
    العملية: "استدعاء من Component",
    الملف: "src/app/products/page.tsx",
    الكود: `
import { uploadProductImage } from "@/lib/uploadImage";

const result = await uploadProductImage(file);
    `
  },
  {
    الخطوة: 3,
    العملية: "معالجة الأخطاء",
    الملف: "نفس الـ Component",
    الكود: `
if (result.status === "unauthorized") {
  window.location.href = "/login";
}
    `
  }
];

// ============================================
// 🎓 الخلاصة في سطر واحد
// ============================================

const ONE_LINER = `
استخدم uploadProductImage من src/lib/uploadImage.ts (Server Action)
التي تحصل على Token من getUserToken()
وترسله في headers.token بدون تحديد Content-Type
`;

// ============================================
// ⚡ الأوامر السريعة
// ============================================

const QUICK_COMMANDS = {
  "استخدام Component": `
import ImageUploadComponent from "@/app/_Components/ImageUpload/ImageUploadComponent";
<ImageUploadComponent endpoint="/products" />
  `,

  "استخدام Server Action": `
import { uploadProductImage } from "@/lib/uploadImage";
const result = await uploadProductImage(file, "/products");
  `,

  "استخدام Hook": `
const { upload, isLoading } = useImageUpload();
await upload(file);
  `
};

// ============================================
// 📊 Comparison Table
// ============================================

const COMPARISON = `
┌─────────────┬──────────────────────┬──────────────────────┐
│   المعيار   │     ❌ خطأ            │       ✅ صحيح         │
├─────────────┼──────────────────────┼──────────────────────┤
│ Token       │ localStorage.get()   │ await getUserToken() │
│ Location    │ Client Component     │ Server Action        │
│ Headers     │ Content-Type manual  │ بدون Content-Type    │
│ FormData    │ JSON.stringify()     │ FormData()           │
│ URL         │ hardcoded            │ buildApiUrl()        │
│ امان        │ غير آمن             │ آمن جداً             │
│ Performance │ بطيء                │ سريع                 │
└─────────────┴──────────────────────┴──────────────────────┘
`;

// Export للاستخدام
export {
  CHECKLIST,
  COMMON_ERRORS,
  FILES_STRUCTURE,
  COMPLETE_EXAMPLE,
  DEBUGGING_TIPS,
  STEPS,
  ONE_LINER,
  QUICK_COMMANDS,
  COMPARISON,
};

console.log("✅ Quick Reference Loaded!");
console.log("استخدم: COMPLETE_EXAMPLE, CHECKLIST, COMMON_ERRORS");
