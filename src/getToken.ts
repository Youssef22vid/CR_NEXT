"use server";
import { auth, type Session } from "./lib/auth";

export async function getUserToken() {
  const session: Session | null = await auth();
  if (!session) return null;

  // Return the token from the session
  return session.token || null;
}

export async function getUserId() {
  const session: Session | null = await auth();
  if (!session || !session.user) return null;

  // The user ID might be stored in the session user data
  // Since the API response structure may vary, we access it safely
  const user = session.user;
  return user.id || user._id || null;
}
