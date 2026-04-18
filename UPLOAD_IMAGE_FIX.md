# 🔧 حل مشكلة "Invalid Token. please login again" عند رفع الصور

## 📋 المشكلة

عند محاولة رفع صورة منتج في المشروع، تحصل على الرسالة:
```
Invalid Token. please login again
```

---

## 🔍 أسباب المشكلة

### 1. ❌ عدم إرسال الـ Token بشكل صحيح مع FormData
```typescript
// ❌ WRONG - Token قد لا يُرسل
const formData = new FormData();
formData.append('image', file);

fetch(url, {
    method: 'POST',
    body: formData
    // ❌ لا يوجد headers مع token
});
```

### 2. ❌ تحديد Content-Type يدويّ
```typescript
// ❌ WRONG - هذا سيسبب مشكلة
fetch(url, {
    method: 'POST',
    headers: {
        'Content-Type': 'multipart/form-data'  // ❌ لا تفعل هذا!
    },
    body: formData
});
```

### 3. ❌ عدم التحقق من صلاحية الـ Token
```typescript
// ❌ WRONG - لا تتحقق من الـ token
const token = localStorage.getItem('token');  // ❌ Unsafe!
// ❌ قد يكون Token منتهي الصلاحية أو غير صحيح
```

### 4. ❌ استخدام Token من localStorage بدلاً من cookies
```typescript
// ❌ WRONG - Security risk
const token = localStorage.getItem('token');

// ✅ CORRECT - استخدم cookies (next-auth)
const token = await getUserToken();  // من src/getToken.ts
```

---

## ✅ الحل الصحيح

### **الخطوة 1: استخدام `getUserToken()` من Server-side**

```typescript
// src/lib/uploadImage.ts
"use server";

import { getUserToken } from "src/getToken";

export async function uploadProductImage(file: File, endpoint: string) {
    const token = await getUserToken();  // ✅ احصل على الـ token من server
    
    if (!token) {
        return {
            status: "unauthorized",
            message: "Please login first"
        };
    }

    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(url, {
        method: "POST",
        headers: {
            "token": token as string  // ✅ أرسل الـ token هنا
            // ❌ لا تحدد Content-Type - المتصفح سيفعله تلقائياً
        },
        body: formData
    });

    return await response.json();
}
```

### **الخطوة 2: استخدام Component صحيح**

```typescript
// src/app/_Components/ImageUpload/ImageUploadComponent.tsx
"use client";

import { uploadProductImage } from "src/lib/uploadImage";
import { toast } from "sonner";

export default function ImageUpload() {
    const [file, setFile] = useState<File | null>(null);

    const handleUpload = async () => {
        if (!file) return;

        // ✅ استدعِ الـ server action
        const result = await uploadProductImage(file);

        if (result.status === "success") {
            toast.success("Image uploaded!");
        } else if (result.status === "unauthorized") {
            toast.error("🔒 Invalid Token. Please login again");
            // ✅ أعد التوجيه لصفحة تسجيل الدخول
            window.location.href = "/login";
        } else {
            toast.error(result.message);
        }
    };

    return (
        <div>
            <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
            <button onClick={handleUpload}>Upload</button>
        </div>
    );
}
```

---

## 🎯 قائمة التحقق (Checklist)

قبل رفع صورة، تأكد من:

- [ ] ✅ أنت مسجل دخول (`next-auth` session نشطة)
- [ ] ✅ استخدمت `getUserToken()` من server-side فقط
- [ ] ✅ أرسلت الـ token في `headers.token`
- [ ] ✅ **لم تحدد** `Content-Type` يدويّ في FormData
- [ ] ✅ استخدمت `FormData()` بشكل صحيح
- [ ] ✅ الـ API endpoint صحيح (`/products`, `/upload`, إلخ)
- [ ] ✅ حجم الملف أقل من الحد المسموح

---

## 📂 الملفات الجديدة

### 1. **Server-side Upload Function**
**ملف**: `src/lib/uploadImage.ts`
- دالة `uploadProductImage()` - رفع صورة واحدة
- دالة `uploadProductImages()` - رفع عدة صور
- ✅ تتعامل مع الـ token بشكل آمن
- ✅ معالجة الأخطاء الصحيحة

### 2. **Component للرفع**
**ملف**: `src/app/_Components/ImageUpload/ImageUploadComponent.tsx`
- Component جاهز للاستخدام
- مثال كامل للرفع الفردي والجماعي
- معالجة الأخطاء والـ loading states

---

## 🔐 نصائح الأمان

```typescript
// ✅ SECURE - الطريقة الآمنة
export async function uploadProductImage(file: File) {
    // 1. تحقق من Token من cookies (آمن)
    const token = await getUserToken();
    if (!token) throw new Error("Not authenticated");

    // 2. تحقق من نوع الملف
    if (!file.type.startsWith('image/')) {
        throw new Error("File must be an image");
    }

    // 3. تحقق من حجم الملف
    if (file.size > 5 * 1024 * 1024) {  // 5MB
        throw new Error("File size exceeds 5MB limit");
    }

    // 4. أرسل مع الـ token
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'token': token as string },
        body: formData
    });

    return await response.json();
}
```

---

## 🆘 إذا استمرت المشكلة

1. **تحقق من الـ Session:**
   ```bash
   # في Console - تأكد أن session نشط
   ```

2. **تحقق من الـ Token:**
   ```typescript
   // في File > _Components/ImageUpload/ImageUploadComponent.tsx
   // أضف console.log لـ debug
   const result = await uploadProductImage(file);
   console.log("Upload Result:", result);
   ```

3. **جرّب تسجيل الدخول مرة أخرى:**
   - اذهب إلى `/login`
   - اخروج ثم دخول مرة أخرى
   - جرّب الرفع مرة أخرى

4. **تحقق من الـ API Endpoint:**
   - تأكد أن الـ endpoint صحيح في `process.env.NEXT_PUBLIC_BASE_URL`
   - مثال: `https://ecommerce.routemisr.com/api/v1/products`

---

## 📖 المراجع

- **[src/lib/uploadImage.ts](../../../lib/uploadImage.ts)** - Server-side upload functions
- **[src/app/_Components/ImageUpload/ImageUploadComponent.tsx](../../_Components/ImageUpload/ImageUploadComponent.tsx)** - Upload component
- **[src/getToken.ts](../../../getToken.ts)** - Token retrieval
- **[next-auth docs](https://next-auth.js.org/)** - Authentication library

---

## 🎓 ملخص سريع

| المشكلة | الحل |
|--------|------|
| ❌ Token غير صحيح | ✅ استخدم `getUserToken()` |
| ❌ لم يتم إرسال Token | ✅ أضفه في `headers.token` |
| ❌ Content-Type يدويّ | ✅ احذفه واترك المتصفح يضيفه |
| ❌ Session منتهية | ✅ سجل دخول مرة أخرى |
| ❌ Endpoint خاطئ | ✅ تحقق من `NEXT_PUBLIC_BASE_URL` |

