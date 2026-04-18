"use client";

import React, { createContext, useEffect, useState } from "react";
import { getWishlistData } from "./WishlistAction/WishlistAction"; // تم تعديل الاسم هنا

type WishContextType = {
  wishlistCount: number;
  
  setWishlistCount: React.Dispatch<React.SetStateAction<number>>;
};

export const WishContext = createContext<WishContextType | null>(null);

export default function WishProvider({ children }: { children: React.ReactNode }) {
  const [wishlistCount, setWishlistCount] = useState(0);

  async function updateCount() {
    const data = await getWishlistData();
    if (data?.status === "success") {
      setWishlistCount(data.count || 0);
    }
  }

  useEffect(() => {
    updateCount();
  }, []);

  return (
    <WishContext.Provider value={{ wishlistCount, setWishlistCount }}>
      {children}
    </WishContext.Provider>
  );
}