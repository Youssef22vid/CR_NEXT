"use server";
import { auth } from "./lib/auth";

export async function getUserToken() {
  const session = await auth();
  if (!session) return null;

  // Return the token from the session
  return (session as { token?: string }).token || null;
}

export async function getUserId() {
  const session = await auth();
  if (!session || !(session as any).user) return null;

  // The user ID might be stored in the session user data
  // Since the API response structure may vary, we access it safely
  const user = (session as any).user as { id?: string; _id?: string; [key: string]: unknown };
  return user.id || user._id || null;
}
