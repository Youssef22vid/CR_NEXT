"use client";
import React, { useContext, useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { item, Wishlistdata } from "src/types/wishlist.type";
import { getWishlistData } from "src/WishlistAction/WishlistAction";
import { WishContext } from "src/WishProvider";

export default function Wishlist() {
  const [wishlist, setwishlist] = useState<item[]>([]);
  const [wishloading, setwishloading] = useState(true);
  const wishContext = useContext(WishContext);

  const getWishlistDataFromApi = useCallback(async () => {
    setwishloading(true);
    try {
      const data: Wishlistdata = await getWishlistData();
      if (data && data.status === "success") {
        setwishlist(data.data);
        // تحديث العداد في الناف بار فوراً
        if (wishContext) {
          wishContext.setWishlistCount(data.count || 0);
        }
      }
    } catch {
      console.error("Error fetching wishlist");
    } finally {
      setwishloading(false);
    }
  }, [wishContext]);

  useEffect(() => {
    getWishlistDataFromApi();
  }, [getWishlistDataFromApi]);

  if (wishloading) return <p className="text-center p-10">جاري التحميل...</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">قائمة أمنياتك</h1>
      {wishlist.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {wishlist.map((product) => (
            <div key={product._id} className="border p-4 rounded shadow">
              <Image src={product.imageCover} alt={product.title} width={300} height={192} className="w-full h-48 object-contain" />
              <h2 className="mt-2 font-semibold">{product.title}</h2>
              <p className="text-green-600">{product.price} EGP</p>
            </div>
          ))}
        </div>
      ) : (
        <p>قائمة المفضلة فارغة حالياً.</p>
      )}
    </div>
  );
}