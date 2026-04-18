"use server";

import { getUserToken } from "src/getToken";
import { buildApiUrl } from "src/lib/utils";

export async function addToWishlist(id: string) {
  const token = await getUserToken();

  if (!token) {
    return { message: "Please login first", status: "unauthorized" };
  }

  const res = await fetch(buildApiUrl("/wishlist"), {
    method: "POST",
    headers: {
      token: token as string,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      productId: id,
    }),
  });

  const data = await res.json();
  return data;
}

export async function getWishlistData() {
  const token = await getUserToken();

  if (!token) return { status: "fail", message: "No token found" };

  const res = await fetch(buildApiUrl("/wishlist"), {
    method: "GET",
    headers: {
      token: token as string,
    },
  });

  const data = await res.json();
  return data;
}

export async function removeWish(id: string) {
  const token = await getUserToken();

  if (!token) return { status: "fail", message: "No token found" };

  const res = await fetch(buildApiUrl(`/wishlist/${id}`), {
    method: "DELETE",
    headers: {
      token: token as string,
    },
  });

  const data = await res.json();
  return data;
}