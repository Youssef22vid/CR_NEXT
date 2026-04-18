'use server'

import { getUserToken } from "src/getToken"
import { buildApiUrl } from "src/lib/utils"

export async function getCartData() {
    try {
        const token = await getUserToken();
        if (!token) return null;

        const res = await fetch(buildApiUrl("/cart"), {
            headers: { "token": token as string }
        });

        if (!res.ok) return null;
        return await res.json();
    } catch {
        return null;
    }
}

export async function addToCart(id: string) {
    const token = await getUserToken();
    if (!token) {
        return { message: "please login first", status: "unauthorized" };
    }

  
    const res = await fetch(buildApiUrl("/cart"), {
        method: "POST",
        headers: {
            "token": token as string,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ productId: id })
    });

    const data = await res.json();
    return data;
}

export async function removeFromCart(id: string) {
    const token = await getUserToken();
    if (!token) {
        return { message: "please login first", status: "unauthorized" };
    }

    const res = await fetch(buildApiUrl(`/cart/${id}`), {
        method: "DELETE",
        headers: {
            "token": token as string,
            "Content-Type": "application/json"
        }
    });

    const data = await res.json();
    return data;
}

export async function updateCart(productId: string, count: number) {
    const token = await getUserToken();
    if (!token) {
        return { message: "please login first", status: "unauthorized" };
    }

    const res = await fetch(buildApiUrl(`/cart/${productId}`), {
        method: "PUT",
        headers: {
            "token": token as string,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ count })
    });

    const data = await res.json();
    return data;
}

export async function clearCart() {
    const token = await getUserToken();
    if (!token) {
        return { message: "please login first", status: "unauthorized" };
    }

    const res = await fetch(buildApiUrl("/cart"), {
        method: "DELETE",
        headers: {
            "token": token as string,
            "Content-Type": "application/json"
        }
    });

    const data = await res.json();
    return data;
}
