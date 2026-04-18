# 🚀 Image Upload Fix - ملفات جديدة وحل شامل

## 📋 الملخص

تم إنشاء حل شامل لمشكلة **"Invalid Token. please login again"** عند رفع الصور. المشكلة كانت بسبب عدم إرسال الـ Token بشكل صحيح مع FormData requests.

---

## 📁 الملفات الجديدة

### 1. **Server-side Upload Function** 🔧
**ملف**: `src/lib/uploadImage.ts`

```typescript
export async function uploadProductImage(file: File, endpoint: string)
export async function uploadProductImages(files: File[], endpoint: string)
```

**الميزات:**
- ✅ احصل على Token من server-side بشكل آمن
- ✅ معالجة الأخطاء الشاملة
- ✅ لا يحدد Content-Type يدويّ
- ✅ يتعامل مع FormData بشكل صحيح

**الاستخدام:**
```typescript
const result = await uploadProductImage(file, "/products");
if (result.status === "success") {
    console.log("Uploaded:", result.data);
}
```

---

### 2. **Upload Component** 🎨
**ملف**: `src/app/_Components/ImageUpload/ImageUploadComponent.tsx`

**الميزات:**
- ✅ Component جاهز للاستخدام
- ✅ دعم الرفع الفردي والجماعي
- ✅ loading states و error handling
- ✅ toast notifications

**الاستخدام:**
```typescript
<ImageUploadComponent
  endpoint="/products"
  onSuccess={(data) => console.log(data)}
  onError={(error) => console.error(error)}
/>
```

---

### 3. **التوثيق الشامل** 📚
**ملف**: `UPLOAD_IMAGE_FIX.md`

يشرح:
- ❌ الأخطاء الشائعة
- ✅ الحل الصحيح
- 🔐 نصائح الأمان
- 🆘 استكشاف الأخطاء

---

### 4. **أمثلة عملية** 💡
**ملف**: `USAGE_EXAMPLES.md`

يتضمن:
- 6 أمثلة مختلفة
- استخدام في صفحات مختلفة
- Custom hooks
- Validation مخصص

---

### 5. **أمثلة مقارنة** 🔄
**ملف**: `src/lib/uploadImageExamples.ts`

يقارن:
- ❌ 4 طرق خاطئة
- ✅ الطريقة الصحيحة
- 📝 ملخص الفروقات

---

## 🔧 الملفات المعدلة

### `src/lib/utils.ts` ✏️
أضيفت دالة `buildApiUrl()` لتوحيد جميع الـ API URLs:

```typescript
export function buildApiUrl(endpoint: string): string {
  // يتعامل مع التنسيق الصحيح للـ URLs
}
```

**استخدام سابق:**
```typescript
const res = await fetch('https://ecommerce.routemisr.com/api/v1/products');
```

**استخدام جديد:**
```typescript
const res = await fetch(buildApiUrl('/products'));
```

---

## 🎯 الفروقات الرئيسية

| المشكلة | الخطأ | الحل |
|--------|------|------|
| **Token غير صحيح** | Token من localStorage | Token من cookies (next-auth) |
| **عدم إرسال Token** | بدون headers | `headers: { "token": token }` |
| **Content-Type يدويّ** | `"Content-Type": "multipart/form-data"` | ❌ حذفه واترك المتصفح يضيفه |
| **في Client Component** | `await getUserToken()` ❌ | استخدم Server Action ✅ |
| **Endpoint hardcoded** | `'https://ecommerce.routemisr.com/api/v1/...'` | استخدم `buildApiUrl()` |

---

## 📝 التغييرات في الملفات الموجودة

### `src/app/(main)/products/page.tsx`
**قبل:**
```typescript
const res = await fetch('https://ecommerce.routemisr.com/api/v1/products');
```

**بعد:**
```typescript
import { buildApiUrl } from 'src/lib/utils';
const res = await fetch(buildApiUrl('/products'));
```

### نفس التغيير في:
- ✅ `src/app/(main)/categories/page.tsx`
- ✅ `src/app/(main)/brands/page.tsx`
- ✅ `src/app/(main)/category/[id]/page.tsx`
- ✅ `src/app/(auth)/register/page.tsx`
- ✅ `src/app/api/auth/[...nextauth]/route.ts`

---

## 🚀 كيفية الاستخدام

### الخطوة 1: استخدم الـ Component مباشرة
```typescript
import ImageUploadComponent from "@/app/_Components/ImageUpload/ImageUploadComponent";

export default function MyPage() {
  return (
    <ImageUploadComponent
      endpoint="/products"
      onSuccess={(data) => console.log("Success:", data)}
      onError={(error) => console.error("Error:", error)}
    />
  );
}
```

### الخطوة 2: أو استخدم Server Action
```typescript
import { uploadProductImage } from "@/lib/uploadImage";

export async function handleUpload(file: File) {
  const result = await uploadProductImage(file, "/products");
  
  if (result.status === "success") {
    console.log("Uploaded successfully!");
  } else if (result.status === "unauthorized") {
    // أعد التوجيه لصفحة تسجيل الدخول
    window.location.href = "/login";
  }
}
```

---

## ✅ التحقق من الحل

تأكد من:
- [ ] أنت مسجل دخول
- [ ] `process.env.NEXT_PUBLIC_BASE_URL` صحيح
- [ ] الـ token يُرسل من server-side
- [ ] لم تحدد Content-Type يدويّ
- [ ] استخدمت FormData بشكل صحيح
- [ ] الـ endpoint صحيح

---

## 🔐 نصائح الأمان

✅ **ما يجب فعله:**
```typescript
// ✓ استخدم Server Action
"use server"
const token = await getUserToken(); // آمن
```

❌ **ما لا يجب فعله:**
```typescript
// ✗ لا تستخدم localStorage
const token = localStorage.getItem('token'); // غير آمن

// ✗ لا تحدد Content-Type
headers: { 'Content-Type': 'multipart/form-data' } // خطأ
```

---

## 📚 المراجع

| الملف | الوصف |
|------|-------|
| [UPLOAD_IMAGE_FIX.md](UPLOAD_IMAGE_FIX.md) | شرح شامل للمشكلة والحل |
| [USAGE_EXAMPLES.md](USAGE_EXAMPLES.md) | 6 أمثلة عملية |
| [src/lib/uploadImage.ts](src/lib/uploadImage.ts) | Server-side functions |
| [src/lib/uploadImageExamples.ts](src/lib/uploadImageExamples.ts) | مقارنة الطرق الخاطئة والصحيحة |
| [src/app/_Components/ImageUpload/ImageUploadComponent.tsx](src/app/_Components/ImageUpload/ImageUploadComponent.tsx) | Component جاهز |
| [src/lib/utils.ts](src/lib/utils.ts) | دالة buildApiUrl() |

---

## 🆘 استكشاف الأخطاء

### إذا استمرت مشكلة "Invalid Token":

1. **تحقق من الـ Session:**
   - اذهب إلى `/login`
   - سجل دخول مرة أخرى
   - حاول الرفع مرة أخرى

2. **تحقق من الـ Console:**
   ```javascript
   console.log("Token exists:", !!document.cookie.includes("next-auth"));
   ```

3. **تحقق من الـ Endpoint:**
   ```javascript
   console.log("Base URL:", process.env.NEXT_PUBLIC_BASE_URL);
   ```

4. **اختبر الـ Upload:**
   - استخدم Network tab في DevTools
   - تأكد أن Request يحتوي على `token` في Headers
   - تأكد أن Body يحتوي على FormData

---

## 📊 الإحصائيات

| المتر | القيمة |
|------|--------|
| **ملفات جديدة** | 4 |
| **ملفات معدلة** | 6 |
| **دوال جديدة** | 2 |
| **Components جديدة** | 1 |
| **أمثلة موثقة** | 6+ |
| **مشاكل تم حلها** | ✅ Invalid Token issue |

---

## 🎓 الخلاصة

✅ **قبل (❌ خطأ):**
```typescript
fetch('https://ecommerce.routemisr.com/api/v1/products', {
  method: 'POST',
  body: formData
  // ❌ بدون token
  // ❌ hardcoded URL
  // ❌ في Client Component
})
```

✅ **بعد (✅ صحيح):**
```typescript
"use server"
import { uploadProductImage } from '@/lib/uploadImage';

const result = await uploadProductImage(file, "/products");
// ✅ token من server
// ✅ buildApiUrl
// ✅ Server Action
// ✅ معالجة أخطاء شاملة
```

---

**آخر تحديث**: 17 أبريل 2026
**الإصدار**: 1.0
**الحالة**: ✅ مكتمل

