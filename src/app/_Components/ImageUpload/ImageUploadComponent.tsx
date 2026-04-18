"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "src/components/ui/button";
import { uploadProductImage, uploadProductImages } from "src/lib/uploadImage";

interface UploadResponse {
  status?: string;
  message?: string;
  data?: unknown;
  error?: string;
}

interface ImageUploadProps {
  endpoint?: string;
  onSuccess?: (data: UploadResponse) => void;
  onError?: (error: string) => void;
}

/**
 * ✅ Image Upload Component - الطريقة الصحيحة
 * 
 * مشاكل شائعة تم تجنبها:
 * 1. ✓ Token يُرسل من server-side (getToken)
 * 2. ✓ FormData لا يحتوي على Content-Type يدويّ
 * 3. ✓ المتصفح سيحدد Content-Type تلقائياً
 */
export default function ImageUploadComponent({
  endpoint = "/products",
  onSuccess,
  onError,
}: ImageUploadProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const handleSingleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleMultipleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedFiles(Array.from(e.target.files));
    }
  };

  const handleSingleUpload = async () => {
    if (!selectedFile) {
      toast.error("Please select a file first");
      return;
    }

    setIsLoading(true);
    try {
      const result = await uploadProductImage(selectedFile, endpoint);

      if (result.status === "success") {
        toast.success(result.message || "Image uploaded successfully!");
        setSelectedFile(null);
        onSuccess?.(result);
      } else if (result.status === "unauthorized") {
        toast.error("🔒 Invalid Token. Please login again");
        onError?.(result.message || "Authentication failed");
      } else {
        toast.error(result.message || "Upload failed");
        onError?.(result.error || "Unknown error");
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Upload failed";
      toast.error(message);
      onError?.(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleMultipleUpload = async () => {
    if (selectedFiles.length === 0) {
      toast.error("Please select at least one file");
      return;
    }

    setIsLoading(true);
    try {
      const result = await uploadProductImages(selectedFiles, endpoint);

      if (result.status === "success") {
        toast.success(result.message || "Images uploaded successfully!");
        setSelectedFiles([]);
        onSuccess?.(result);
      } else if (result.status === "unauthorized") {
        toast.error("🔒 Invalid Token. Please login again");
        onError?.(result.message || "Authentication failed");
      } else {
        toast.error(result.message || "Upload failed");
        onError?.(result.error || "Unknown error");
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Upload failed";
      toast.error(message);
      onError?.(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Single Image Upload */}
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Upload Single Image</h3>
        <input
          type="file"
          accept="image/*"
          onChange={handleSingleFileChange}
          disabled={isLoading}
          className="mb-3 block w-full text-sm"
        />
        {selectedFile && (
          <p className="text-sm text-gray-600 mb-3">
            Selected: {selectedFile.name} ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
          </p>
        )}
        <Button
          onClick={handleSingleUpload}
          disabled={!selectedFile || isLoading}
          className="w-full"
        >
          {isLoading ? "Uploading..." : "Upload Image"}
        </Button>
      </div>

      {/* Multiple Images Upload */}
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Upload Multiple Images</h3>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleMultipleFileChange}
          disabled={isLoading}
          className="mb-3 block w-full text-sm"
        />
        {selectedFiles.length > 0 && (
          <div className="mb-3">
            <p className="text-sm text-gray-600 mb-2">Selected {selectedFiles.length} file(s):</p>
            <ul className="list-disc list-inside text-sm text-gray-600">
              {selectedFiles.map((file, idx) => (
                <li key={idx}>
                  {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                </li>
              ))}
            </ul>
          </div>
        )}
        <Button
          onClick={handleMultipleUpload}
          disabled={selectedFiles.length === 0 || isLoading}
          className="w-full"
        >
          {isLoading ? "Uploading..." : "Upload Images"}
        </Button>
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-semibold text-blue-900 mb-2">ℹ️ كيفية حل مشكلة Invalid Token:</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>✓ تأكد أنك مسجل دخول</li>
          <li>✓ الـ token يُرسل تلقائياً من server-side</li>
          <li>✓ لا تحدد Content-Type يدويّ (المتصفح يفعله تلقائياً)</li>
          <li>✓ تأكد أن session لم تنتهي (سجل دخول مرة أخرى إن لزم)</li>
        </ul>
      </div>
    </div>
  );
}
