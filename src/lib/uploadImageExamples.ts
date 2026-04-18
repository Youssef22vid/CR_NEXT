
export async function wrongWay1_NoToken(file: File) {
  const formData = new FormData();
  formData.append("image", file);

  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/products", {
      method: "POST",
      body: formData,
      // ❌ لا يوجد headers مع token
    });

    const data: unknown = await res.json();
    console.log(data); 
  } catch (error: unknown) {
    console.error(error);
  }
}


export async function wrongWay2_ManualContentType(file: File, token: string) {
  const formData = new FormData();
  formData.append("image", file);

  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/products", {
      method: "POST",
      headers: {
        "token": token,
        "Content-Type": "multipart/form-data", 
      },
      body: formData,
    });

    const data: unknown = await res.json();
    console.log(data); 
  } catch {
    console.error("Upload failed");
  }
}


export async function wrongWay3_InsecureToken(file: File) {

  const token = localStorage.getItem("userToken");

  if (!token) {
    console.error("No token found");
    return;
  }

  const formData = new FormData();
  formData.append("image", file);

  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/products", {
      method: "POST",
      headers: {
        "token": token,
      },
      body: formData,
    });

    const data: unknown = await res.json();
    console.log(data); 
  } catch (error: unknown) {
    console.error(error);
  }
}


"use client"; // eslint-disable-line @typescript-eslint/no-unused-expressions 

export async function wrongWay4_ClientSideToken(file: File) {

  const token = document.cookie
    .split("; ")
    .find((row) => row.startsWith("next-auth.session-token="))
    ?.split("=")[1];

  const formData = new FormData();
  formData.append("image", file);

  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/products", {
      method: "POST",
      headers: {
        "token": token || "", 
      },
      body: formData,
    });

    const data = await res.json();
    console.log(data); // قد يرجع "Invalid Token"
  } catch {
    console.error("Upload failed");
  }
}


"use server"; // eslint-disable-line @typescript-eslint/no-unused-expressions -- Next.js directive

import { getUserToken } from "src/getToken";
import { buildApiUrl } from "src/lib/utils";

export async function correctWay_ServerAction(file: File) {
 
  const token = await getUserToken();

  if (!token) {
    return {
      status: "unauthorized",
      message: "Please login first",
    };
  }


  const endpoint = buildApiUrl("/products");

  const formData = new FormData();
  formData.append("image", file);

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "token": token as string, 
      },
      body: formData,
    });

    const data: unknown = await res.json();

    if (!res.ok) {
      const errorData = data as { message?: string; error?: string };
      return {
        status: "error",
        message: errorData?.message || "Upload failed",
        error: errorData?.error,
      };
    }

    const successData = data as { data?: unknown };
    return {
      status: "success",
      message: "Image uploaded successfully",
      data: successData?.data,
    };
  } catch (error) {
    return {
      status: "error",
      message: "Upload failed",
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

