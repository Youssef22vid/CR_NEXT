"use client";
import React, { useContext } from "react";
import Image from "next/image";
import { Heart } from "lucide-react";
import { addToWishlist } from "src/WishlistAction/WishlistAction"; // المسار الأضمن عندك
import { WishContext } from "src/WishProvider";
import AddCartBtn from "./AddCartBtn";
import { toast } from "sonner";

interface Product {
  id?: string;
  _id?: string;
  idMeal?: string;
  imageCover?: string;
  image?: string;
  strMealThumb?: string;
  title?: string;
  strMeal?: string;
  description?: string;
  category?: { name?: string };
  price?: number;
  ratingsAverage?: number;
}

interface ProductCardProps {
  product: Product;
}

// ... واجهة الـ Props وكود الـ Cart

export default function ProductCard({ product }: ProductCardProps) {
  const wishContext = useContext(WishContext);

  const productId = product?.id || product?._id || product?.idMeal || "";
  const imageSrc = product?.imageCover || product?.image || product?.strMealThumb || "";
  const title = product?.title || product?.strMeal || "No title";
  const description = product?.description || product?.category?.name || "";
  const price = product?.price ? `${product.price} EGP` : "";
  const rating = product?.ratingsAverage?.toFixed(1) || "0.0";

  async function handleWishlist(id: string) {
    const res = await addToWishlist(id);
    if (res.status === "success") {
      toast.success(res.message);
      if (wishContext) {
        wishContext.setWishlistCount((prev) => prev + 1);
      }
    } else {
      toast.error(res.message);
    }
  }

  if (!product) {
    return null;
  }

  return (
    <div className="relative border p-3 rounded-3xl shadow-sm hover:shadow-md transition duration-200 bg-white">
      {productId && (
        <button
          onClick={() => handleWishlist(productId)}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow hover:text-red-500 transition-colors"
        >
          <Heart size={20} />
        </button>
      )}

      <div className="overflow-hidden rounded-2xl bg-slate-100">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={title}
            width={400}
            height={400}
            className="w-full h-52 object-cover"
          />
        ) : (
          <div className="w-full h-52 flex items-center justify-center text-sm text-slate-500">
            No image available
          </div>
        )}
      </div>

      <div className="mt-4">
        <h3 className="text-base font-semibold mb-1">{title}</h3>
        <p className="text-sm text-slate-600 mb-3">{description}</p>
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className="text-lg font-bold">{price}</span>
          <span className="text-sm text-amber-600">{rating}</span>
        </div>
        {productId ? <AddCartBtn id={productId} /> : null}
      </div>
    </div>
  );
}